// Events about a pressing (stories 41 and 48, table listing_events). Reads every row of the version
// (story 48: events link to a version, so selling or removing a listing never hides them);
// which ones show, and in what order, is the rule in lib/rules/listingEvents.ts.
import { db } from "./client";
import type { ListingEvent } from "@/lib/rules/listingEvents";

export async function getVersionEvents(versionId: string): Promise<ListingEvent[]> {
  const result = await db()
    .from("listing_events")
    .select("id, kind, title, starts_at, place, going_count, status")
    .eq("version_id", versionId);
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
