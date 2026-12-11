// Events about a listing (story 41, table listing_events). Reads every row of the listing;
// which ones show, and in what order, is the rule in lib/rules/listingEvents.ts.
import { db } from "./client";
import type { ListingEvent } from "@/lib/rules/listingEvents";

export async function getListingEvents(listingId: string): Promise<ListingEvent[]> {
  const result = await db()
    .from("listing_events")
    .select("id, kind, title, starts_at, place, going_count, status")
    .eq("listing_id", listingId);
  if (result.error) throw result.error;
  return (result.data ?? []).map((r) => ({
    id: r.id,
    kind: r.kind,
    title: r.title,
    startsAt: r.starts_at,
    place: r.place,
    goingCount: r.going_count,
    status: r.status,
  }));
}
