// Story 40 · Your account, Events tab (/account/events): the order of the seller's events, the status word on each,
// which ones can be cancelled, and the number on the tab. Design: docs/design/account-events-approved.html.
// Covered by tests/unit/accountEvents.test.ts.
import { eventWhen, type ListingEventKind, type ListingEventStatus } from "./listingEvents";

export type MyEvent = {
  id: string;
  kind: ListingEventKind;
  title: string;
  startsAt: string; // ISO, as the database returns it
  place: string;
  status: ListingEventStatus;
  albumTitle: string;
  versionName: string;
  coverUrl: string | null;
};

export type EventPill = "Published" | "Cancelled" | "Past";

export type MyEventRow = {
  id: string;
  kind: string; // "Listening session" / "Demonstration"
  pill: EventPill;
  title: string;
  record: string; // "OK Computer · 2012 Reissue"
  startsAt: string;
  when: string; // "Sun 20 Dec · 18:00", Lisbon time
  place: string;
  coverUrl: string | null;
  canCancel: boolean; // only "Published" (published and not started)
  greyed: boolean; // "Cancelled" and "Past": over, with no action
};

const KIND: Record<ListingEventKind, string> = {
  listening_session: "Listening session",
  demonstration: "Demonstration",
};

// An event that starts exactly now has started (as in stories 41 and 43).
const notStarted = (e: MyEvent, now: Date) => new Date(e.startsAt).getTime() > now.getTime();

// The status word: a cancelled event stays "Cancelled", even after its date; a published one that has started is "Past".
export function eventPill(e: MyEvent, now: Date): EventPill {
  if (e.status === "cancelled") return "Cancelled";
  return notStarted(e, now) ? "Published" : "Past";
}

// One list: events not started (published or cancelled) soonest first; then the ones whose date has passed
// (published or cancelled), most recent first. The same start: the title decides, so the order never jumps.
export function myEventRows(events: MyEvent[], now: Date): MyEventRow[] {
  const t = (e: MyEvent) => new Date(e.startsAt).getTime();
  const byTitle = (a: MyEvent, b: MyEvent) => a.title.localeCompare(b.title) || a.id.localeCompare(b.id);
  const upcoming = events.filter((e) => notStarted(e, now)).sort((a, b) => t(a) - t(b) || byTitle(a, b));
  const past = events.filter((e) => !notStarted(e, now)).sort((a, b) => t(b) - t(a) || byTitle(a, b));
  return [...upcoming, ...past].map((e) => {
    const pill = eventPill(e, now);
    return {
      id: e.id,
      kind: KIND[e.kind],
      pill,
      title: e.title,
      record: `${e.albumTitle} · ${e.versionName}`,
      startsAt: e.startsAt,
      when: eventWhen(e.startsAt),
      place: e.place,
      coverUrl: e.coverUrl,
      canCancel: pill === "Published",
      greyed: pill !== "Published",
    };
  });
}

// The number on the Events tab: only published events that have not started.
export function activeEventCount(events: Pick<MyEvent, "startsAt" | "status">[], now: Date): number {
  return events.filter((e) => e.status === "published" && new Date(e.startsAt).getTime() > now.getTime()).length;
}
