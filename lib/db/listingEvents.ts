// Events about a pressing (stories 41 and 48, table listing_events). Reads every row of the version
// (story 48: events link to a version, so selling or removing a listing never hides them);
// which ones show, and in what order, is the rule in lib/rules/listingEvents.ts.
import { db } from "./client";
import type { ListingEvent } from "@/lib/rules/listingEvents";
import type { PageEvent } from "@/lib/rules/eventsPage";
import type { NewEvent } from "@/lib/rules/newEvent";
import type { MyEvent } from "@/lib/rules/accountEvents";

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
    .select("id, kind, title, starts_at, place, going_count, status, version_id, version:versions (album:albums (cover_url))");
  if (result.error) throw result.error;
  return (result.data ?? []).map((r) => {
    const v = r.version as unknown as { album: { cover_url: string } };
    return {
      id: r.id,
      kind: r.kind,
      title: r.title,
      startsAt: r.starts_at,
      place: r.place,
      goingCount: r.going_count,
      status: r.status,
      versionId: r.version_id,
      coverUrl: v.album.cover_url,
    };
  });
}

// ---------------------------------------------------------------------------------------------------------
// Story 40 · the seller's own events: create from a listing, cancel, and the Events tab of Your account.
// create_listing_event and cancel_listing_event (0017_create_cancel_event.sql) do the checks, all or nothing.

export const CREATE_REFUSALS = [
  "not_your_listing",
  "listing_not_on_sale",
  "onplan_not_connected",
  "starts_in_past",
  "duplicate_event",
] as const;
export type CreateRefusal = (typeof CREATE_REFUSALS)[number];

// A refusal comes back as its code; anything else is thrown (the screen shows the shared ErrorScreen).
export async function createListingEvent(
  sellerId: string,
  listingId: string,
  e: NewEvent,
  onplanEventId: string,
): Promise<{ eventId: string } | { refusal: CreateRefusal }> {
  const { data, error } = await db().rpc("create_listing_event", {
    p_seller_id: sellerId,
    p_listing_id: listingId,
    p_kind: e.kind,
    p_title: e.title,
    p_starts_at: e.startsAt,
    p_place: e.place,
    p_description: e.description,
    p_onplan_event_id: onplanEventId,
  });
  if (error) {
    const refusal = CREATE_REFUSALS.find((code) => error.message === code);
    if (refusal) return { refusal };
    throw new Error(`Could not create the event: ${error.message}`);
  }
  return { eventId: data as string };
}

// The same refusals, before calling OnPlan (story 55). Returns the pressing the event is about.
export async function checkNewListingEvent(
  sellerId: string,
  listingId: string,
  startsAt: string,
): Promise<{ versionId: string } | { refusal: CreateRefusal }> {
  const { data, error } = await db().rpc("check_new_listing_event", {
    p_seller_id: sellerId,
    p_listing_id: listingId,
    p_starts_at: startsAt,
  });
  if (error) {
    const refusal = CREATE_REFUSALS.find((code) => error.message === code);
    if (refusal) return { refusal };
    throw new Error(`Could not check the event: ${error.message}`);
  }
  return { versionId: data as string };
}

// Every OnPlan event id already saved, of any seller.
export async function getSavedOnplanEventIds(): Promise<Set<string>> {
  const result = await db().from("listing_events").select("onplan_event_id").not("onplan_event_id", "is", null);
  if (result.error) throw result.error;
  return new Set((result.data ?? []).map((r) => r.onplan_event_id as string));
}

// The seller's own published event that has not started (as cancel_listing_event), or null.
export async function getCancellableEvent(sellerId: string, eventId: string): Promise<{ onplanEventId: string | null } | null> {
  const { data, error } = await db()
    .from("listing_events")
    .select("onplan_event_id, listings!inner (seller_id)")
    .eq("id", eventId)
    .eq("listings.seller_id", sellerId)
    .eq("status", "published")
    .gt("starts_at", new Date().toISOString())
    .maybeSingle();
  if (error) throw new Error(`Could not load the event: ${error.message}`);
  return data ? { onplanEventId: data.onplan_event_id } : null;
}

// OnPlan ids of the events "Disconnect" cancels (as disconnect_onplan).
export async function getUpcomingOnplanEventIds(sellerId: string): Promise<string[]> {
  const result = await db()
    .from("listing_events")
    .select("onplan_event_id, listings!inner (seller_id)")
    .eq("listings.seller_id", sellerId)
    .eq("status", "published")
    .gt("starts_at", new Date().toISOString())
    .not("onplan_event_id", "is", null);
  if (result.error) throw result.error;
  return (result.data ?? []).map((r) => r.onplan_event_id as string);
}

// "cancelled", or "not_your_event" when it is not the seller's, already cancelled or already started (nothing changes).
export async function cancelListingEvent(sellerId: string, eventId: string): Promise<"cancelled" | "not_your_event"> {
  const { error } = await db().rpc("cancel_listing_event", { p_seller_id: sellerId, p_event_id: eventId });
  if (!error) return "cancelled";
  if (error.message === "not_your_event") return "not_your_event";
  throw new Error(`Could not cancel the event: ${error.message}`);
}

// Every event of the seller's listings, with the record it is about. Order and status: lib/rules/accountEvents.ts.
export async function getMyEvents(sellerId: string): Promise<MyEvent[]> {
  const result = await db()
    .from("listing_events")
    .select("id, kind, title, starts_at, place, status, listings!inner (seller_id), version:versions (name, album:albums (title, cover_url))")
    .eq("listings.seller_id", sellerId);
  if (result.error) throw result.error;
  return (result.data ?? []).map((r) => {
    const v = r.version as unknown as { name: string; album: { title: string; cover_url: string | null } };
    return {
      id: r.id,
      kind: r.kind,
      title: r.title,
      startsAt: r.starts_at,
      place: r.place,
      status: r.status,
      albumTitle: v.album.title,
      versionName: v.name,
      coverUrl: v.album.cover_url,
    };
  });
}

// The start and status of each of the seller's events, for the number on the Events tab (rule: activeEventCount).
export async function getMyEventStates(sellerId: string): Promise<Pick<MyEvent, "startsAt" | "status">[]> {
  const result = await db().from("listing_events").select("starts_at, status, listings!inner (seller_id)").eq("listings.seller_id", sellerId);
  if (result.error) throw result.error;
  return (result.data ?? []).map((r) => ({ startsAt: r.starts_at, status: r.status }));
}
