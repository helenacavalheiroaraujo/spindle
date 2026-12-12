// The seller's OnPlan link (story 43): one per seller, in onplan_links (0016_onplan_links.sql).
// Server key only; the browser never reads the table. The code itself is never stored or sent in this phase.
import { db } from "./client";
import { getSellerProfile } from "./profiles";
import { DEMO_ONPLAN_USERNAME } from "@/lib/rules/onplanLink";

export type OnplanLink = { username: string; activeEvents: number };

async function profileIdOf(userId: string): Promise<string | null> {
  const { data, error } = await db().from("profiles").select("id").eq("user_id", userId).maybeSingle();
  if (error) throw new Error(`Could not load the profile: ${error.message}`);
  return data?.id ?? null;
}

// Null = not connected. activeEvents: the seller's published events that have not started yet, the ones
// "Disconnect" would cancel (same rule as disconnect_onplan in the migration).
export async function getOnplanLink(userId: string): Promise<OnplanLink | null> {
  const profileId = await profileIdOf(userId);
  if (!profileId) return null;
  const { data, error } = await db().from("onplan_links").select("onplan_username").eq("seller_id", profileId).maybeSingle();
  if (error) throw new Error(`Could not load the OnPlan link: ${error.message}`);
  if (!data) return null;
  const events = await db()
    .from("listing_events")
    .select("id, listings!inner(seller_id)", { count: "exact", head: true })
    .eq("listings.seller_id", profileId)
    .eq("status", "published")
    .gt("starts_at", new Date().toISOString());
  if (events.error) throw new Error(`Could not count the events: ${events.error.message}`);
  return { username: data.onplan_username, activeEvents: events.count ?? 0 };
}

// Links the fixed illustrative username. Connecting twice keeps the one link.
export async function connectOnplan(userId: string, nameIfMissing: string): Promise<void> {
  const profile = await getSellerProfile(userId, nameIfMissing);
  if (!profile) throw new Error("Could not find the profile.");
  const { error } = await db()
    .from("onplan_links")
    .upsert({ seller_id: profile.id, onplan_username: DEMO_ONPLAN_USERNAME }, { onConflict: "seller_id", ignoreDuplicates: true });
  if (error) throw new Error(`Could not save the OnPlan link: ${error.message}`);
}

// Cancels the seller's events that have not started and removes the link, all or nothing. Returns how many were cancelled.
export async function disconnectOnplan(userId: string): Promise<number> {
  const profileId = await profileIdOf(userId);
  if (!profileId) return 0;
  const { data, error } = await db().rpc("disconnect_onplan", { p_seller_id: profileId });
  if (error) throw new Error(`Could not disconnect OnPlan: ${error.message}`);
  return data as number;
}
