// Events about a pressing (stories 41 and 48, table listing_events). Reads every row of the version
// (story 48: events link to a version, so selling or removing a listing never hides them);
// which ones show, and in what order, is the rule in lib/rules/listingEvents.ts.
import { db } from "./client";
import type { ListingEvent } from "@/lib/rules/listingEvents";
import type { PageEvent } from "@/lib/rules/eventsPage";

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

// Every event with the record it is about, for the Events page (story 45). Which ones show, the filters
// and the order are the rule in lib/rules/eventsPage.ts.
export async function getEventsWithRecords(): Promise<PageEvent[]> {
  const result = await db()
    .from("listing_events")
    .select("id, kind, title, starts_at, place, going_count, status, version_id, version:versions (country, release_year, album:albums (title, cover_url))");
  if (result.error) throw result.error;
  return (result.data ?? []).map((r) => {
    const v = r.version as unknown as { country: string; release_year: number; album: { title: string; cover_url: string } };
    return {
      id: r.id,
      kind: r.kind,
      title: r.title,
      startsAt: r.starts_at,
      place: r.place,
      goingCount: r.going_count,
      status: r.status,
      versionId: r.version_id,
      albumTitle: v.album.title,
      coverUrl: v.album.cover_url,
      country: v.country,
      releaseYear: v.release_year,
    };
  });
}
