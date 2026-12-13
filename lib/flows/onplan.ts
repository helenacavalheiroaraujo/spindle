// Story 55 · the order of the steps when something changes on both sides: OnPlan first, then Spindle's
// database, so Spindle never saves what OnPlan did not accept. Server only.
// Covered by tests/unit/onplanFlows.test.ts.
import { callOnplan } from "@/lib/external/onplan";
import {
  cancelListingEvent,
  checkNewListingEvent,
  createListingEvent,
  getCancellableEvent,
  getSavedOnplanEventIds,
  getUpcomingOnplanEventIds,
  type CreateRefusal,
} from "@/lib/db/listingEvents";
import { disconnectOnplan, removeOnplanLink, saveOnplanLink } from "@/lib/db/onplanLinks";
import type { NewEvent } from "@/lib/rules/newEvent";
import {
  connectOutcome,
  createOutcome,
  lisbonDateTime,
  removeOutcome,
  sameEventOutcome,
  type Failure,
} from "@/lib/rules/onplanAnswer";

export async function connect(userId: string, nameIfMissing: string, code: string): Promise<"done" | "invalid_code" | "already_linked" | Failure> {
  const outcome = connectOutcome(await callOnplan("POST", "/account-links", { code, spindle_account_id: userId }));
  if (typeof outcome === "string") return outcome;
  await saveOnplanLink(userId, nameIfMissing, outcome.user);
  return "done";
}

export async function publishEvent(
  userId: string,
  sellerId: string,
  listingId: string,
  event: NewEvent,
): Promise<"published" | "not_linked" | { refusal: CreateRefusal } | Failure> {
  // Spindle's own refusals first, so nothing reaches OnPlan that Spindle would not save.
  const target = await checkNewListingEvent(sellerId, listingId, event.startsAt);
  if ("refusal" in target) return target;

  const { date, time } = lisbonDateTime(event.startsAt);
  const record = `spindle:${target.versionId}`;
  const list = await callOnplan("GET", `/events?record=${record}&limit=50`);
  const same = sameEventOutcome(list, { versionId: target.versionId, date, time }, await getSavedOnplanEventIds());
  if (typeof same === "string") return same;

  let eventId = same.eventId;
  const sent = eventId === null;
  if (eventId === null) {
    const created = createOutcome(
      await callOnplan("POST", "/events", {
        spindle_account_id: userId,
        title: event.title,
        date,
        start_time: time,
        location: event.place,
        ...(event.description ? { description: event.description } : {}),
        record: { source: "spindle", ref: target.versionId },
      }),
    );
    if (created === "not_linked") {
      await removeOnplanLink(userId); // the events stay (owner's choice, 13 Dec 2026)
      return "not_linked";
    }
    if (typeof created === "string") return created;
    eventId = created.eventId;
  }

  const saved = await createListingEvent(sellerId, listingId, event, eventId);
  if ("refusal" in saved) {
    // Something changed while OnPlan was answering: take back the event just created there.
    if (sent) await callOnplan("DELETE", `/events/${eventId}`, { spindle_account_id: userId });
    return saved;
  }
  return "published";
}

export async function cancelEvent(userId: string, sellerId: string, eventId: string): Promise<"cancelled" | "not_your_event" | "not_linked" | Failure> {
  const event = await getCancellableEvent(sellerId, eventId);
  if (!event) return "not_your_event";
  if (event.onplanEventId) {
    const outcome = removeOutcome(await callOnplan("DELETE", `/events/${event.onplanEventId}`, { spindle_account_id: userId }));
    if (outcome === "not_linked") await removeOnplanLink(userId);
    if (outcome !== "done") return outcome;
  }
  return cancelListingEvent(sellerId, eventId);
}

export async function disconnect(userId: string, sellerId: string): Promise<"done" | Failure> {
  for (const id of await getUpcomingOnplanEventIds(sellerId)) {
    const outcome = removeOutcome(await callOnplan("DELETE", `/events/${id}`, { spindle_account_id: userId }));
    if (outcome === "not_linked") break; // nothing left to cancel on OnPlan's side
    if (outcome !== "done") return outcome;
  }
  const unlinked = removeOutcome(await callOnplan("DELETE", `/account-links/${userId}`));
  if (unlinked !== "done" && unlinked !== "not_linked") return unlinked;
  await disconnectOnplan(userId);
  return "done";
}
