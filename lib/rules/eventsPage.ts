// Story 45 · Vinyl events in one place (/events): which events show, the filters, "Next" and the cells.
// Pure rule: the page and the database never re-implement it. Reuses story 41's rule for which events
// are upcoming, their order and how the date reads (lib/rules/listingEvents.ts).
import { eventWhen, upcomingEvents, type ListingEvent, type ListingEventKind } from "./listingEvents";

// An event with the record it is about (story 48: events link to a version).
export type PageEvent = ListingEvent & {
  versionId: string;
  albumTitle: string;
  coverUrl: string;
  country: string;
  releaseYear: number;
};

export type EventFilter = "all" | ListingEventKind;

export type EventCell = {
  id: string;
  kind: string; // "Listening session" / "Demonstration"
  title: string;
  startsAt: string; // ISO, for <time dateTime>
  when: string; // "Sat 19 Dec · 16:00", Lisbon time
  place: string;
  going: string; // "8 going"
  coverUrl: string;
  albumTitle: string;
  recordHref: string; // the version page (DECISIONS 2026-12-11: events link to a version)
  record: string; // "Ziggy Stardust, EU 2012, Porto", for the "Next" block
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
  return {
    id: e.id,
    kind: KIND[e.kind],
    title: e.title,
    startsAt: e.startsAt,
    when: eventWhen(e.startsAt),
    place: e.place,
    going: `${e.goingCount} going`,
    coverUrl: e.coverUrl,
    albumTitle: e.albumTitle,
    recordHref: `/versions/${e.versionId}`,
    record: `${e.albumTitle}, ${e.country} ${e.releaseYear}, ${e.place.split(" · ")[0]}`,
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
