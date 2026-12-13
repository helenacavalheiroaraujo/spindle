// Runs once before every end-to-end run (playwright.config.ts → globalSetup).
// Puts every seed listing back to its status in supabase/seed.sql and cancels any order on those
// listings that is not cancelled yet, so purchases made by hand or in a demo rehearsal do not break
// the specs that count the seed's listings (DECISIONS 2026-12-11). Only updates rows: nothing is deleted,
// and listings created by tests or by hand (ids not in the seed) are left as they are.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

function env(name: string) {
  if (process.env[name]) return process.env[name]!;
  const line = readFileSync(".env.local", "utf8").split("\n").findLast((l) => l.startsWith(`${name}=`));
  return line?.slice(name.length + 1).trim() ?? "";
}

type Status = "on_sale" | "sold" | "removed";

// Seed listing id → its status in supabase/seed.sql.
export function seedListingStatuses(seed: string): Map<string, Status> {
  const out = new Map<string, Status>();
  for (const m of seed.matchAll(/\('(40000000-0000-0000-0000-\d{12})'[^\n]*?'(on_sale|sold|removed)'/g)) {
    out.set(m[1], m[2] as Status);
  }
  return out;
}

export default async function globalSetup() {
  const db = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SECRET_KEY"), {
    auth: { persistSession: false },
  });
  // Story 56 · the seed's upcoming events get the ids of the fake OnPlan's events, so their type is known.
  for (const [seedId, onplanId] of [["1", "990000001"], ["2", "990000002"], ["5", "990000003"]]) {
    const { error: eventError } = await db
      .from("listing_events")
      .update({ onplan_event_id: onplanId })
      .eq("id", `50000000-0000-0000-0000-00000000000${seedId}`);
    if (eventError) throw new Error(`Seed reset: could not set the OnPlan id of event ${seedId} (${eventError.message})`);
  }

  const seed = seedListingStatuses(readFileSync("supabase/seed.sql", "utf8"));
  const ids = [...seed.keys()];

  const { data: rows, error } = await db.from("listings").select("id, status").in("id", ids);
  if (error) throw new Error(`Seed reset: could not read listings (${error.message})`);

  const changed = (rows ?? []).filter((r) => r.status !== seed.get(r.id));
  if (changed.length === 0) return;

  // Orders first: a listing back on sale must not keep an open order.
  const { error: ordersError } = await db
    .from("orders")
    .update({ status: "cancelled" })
    .in("listing_id", changed.map((r) => r.id))
    .neq("status", "cancelled");
  if (ordersError) throw new Error(`Seed reset: could not cancel orders (${ordersError.message})`);

  for (const r of changed) {
    const { error: listingError } = await db.from("listings").update({ status: seed.get(r.id) }).eq("id", r.id);
    if (listingError) throw new Error(`Seed reset: could not reset listing ${r.id} (${listingError.message})`);
  }
  console.log(`Seed reset: ${changed.length} seed listing(s) put back (${changed.map((r) => r.id.slice(-3)).join(", ")})`);
}
