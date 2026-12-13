// Story 45 · Vinyl events in one place (/events): which events show, the filters, "Next" and the cells.
// The page shows Next and the cells as one date-led list, Next first (DECISIONS 2026-12-12).
// Pure rule: the page and the database never re-implement it. Reuses story 41's rule for which events
// are upcoming, their order and how the date reads (lib/rules/listingEvents.ts).
import { eventDateParts, eventWhen, upcomingEvents, type ListingEvent, type ListingEventKind } from "./listingEvents";

// An event with the record it is about (story 48: events link to a version).
export type PageEvent = ListingEvent & {
  versionId: string;
  coverUrl: string;
};

export type EventFilter = "all" | ListingEventKind;

export type EventCell = {
  id: string;
  kind: string | null; // "Listening session" / "Demonstration"; null: no type known
  url: string;
  title: string;
  startsAt: string; // ISO, for <time dateTime>
  when: string; // "Sat 19 Dec · 16:00", Lisbon time
  day: string; // "19": the date column of the list (DECISIONS 2026-12-12, a date-led list)
  month: string; // "Dec"
  dayTime: string; // "Sat · 16:00": the weekday and time beside the cover
  place: string;
  going: string; // "8 going"
  coverUrl: string;
  recordHref: string; // the version page (DECISIONS 2026-12-11: events link to a version)
};

export type EventsPage = {
  filters: { id: EventFilter; label: string; href: string }[]; // empty when nothing is coming up
  chosen: EventFilter;
  next: EventCell | null;
  cells: EventCell[];
};

const KIND: Record<ListingEventKind, string> = {
  listening_session: "Listening session",
  demonstration: "Demonstration",
};
const FILTERS: { id: EventFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "listening_session", label: "Listening sessions" },
  { id: "demonstration", label: "Demonstrations" },
];

const hrefOf = (id: EventFilter) => (id === "all" ? "/events" : `/events?type=${id}`);

function cellOf(e: PageEvent): EventCell {
  const d = eventDateParts(e.startsAt);
  return {
    id: e.id,
    kind: e.kind ? KIND[e.kind] : null,
    url: e.url,
    title: e.title,
    startsAt: e.startsAt,
    when: eventWhen(e.startsAt),
    day: d.day,
    month: d.month,
    dayTime: `${d.weekday} · ${d.time}`,
    place: e.place,
    going: `${e.goingCount} going`,
    coverUrl: e.coverUrl,
    recordHref: `/versions/${e.versionId}`,
  };
}

// type: the "type" in the address. Unknown, or a type with no upcoming events (no filter for it), means All.
export function eventsPage(events: PageEvent[], now: Date, type?: string): EventsPage {
  const upcoming = upcomingEvents(events, now) as PageEvent[];
  const filters =
    upcoming.length === 0
      ? []
      : FILTERS.filter((f) => f.id === "all" || upcoming.some((e) => e.kind === f.id)).map((f) => ({ ...f, href: hrefOf(f.id) }));
  const chosen = filters.find((f) => f.id === type && f.id !== "all")?.id ?? "all";
  const shown = (chosen === "all" ? upcoming : upcoming.filter((e) => e.kind === chosen)).map(cellOf);
  return { filters, chosen, next: shown[0] ?? null, cells: shown.slice(1) };
}
