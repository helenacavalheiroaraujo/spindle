// Story 41 · "Hear it before you buy": which events about a listing show, in what order, and how they read.
// Pure rule: the page and the database never re-implement it.

export type ListingEventKind = "demonstration" | "listening_session";
export type ListingEventStatus = "published" | "cancelled";

export type ListingEvent = {
  id: string;
  kind: ListingEventKind | null; // null: created on OnPlan, not in Spindle (story 56)
  url: string; // the event's public page on OnPlan
  title: string;
  startsAt: string; // ISO 8601 with time zone, as the database returns it
  place: string;
  goingCount: number;
  status: ListingEventStatus;
};

export type EventCard = {
  id: string;
  kind: string | null; // "Listening session" / "Demonstration"; null: no type known
  url: string;
  title: string;
  startsAt: string; // ISO, for <time dateTime>
  when: string; // "Sat 19 Dec · 16:00", Lisbon time
  place: string;
  going: string; // "8 going"
};

const KIND: Record<ListingEventKind, string> = {
  listening_session: "Listening session",
  demonstration: "Demonstration",
};

// Every published event that has not started yet, with no limit; cancelled and past events never show;
// soonest first. An event that starts exactly now has started.
export function upcomingEvents(events: ListingEvent[], now: Date): ListingEvent[] {
  const t = now.getTime();
  return events
    .filter((e) => e.status === "published" && new Date(e.startsAt).getTime() > t)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
}

const LISBON = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// "Sat 19 Dec · 16:00", in Lisbon time whatever the server's time zone.
// The parts of an event's date, in Lisbon time: { weekday: "Sat", day: "19", month: "Dec", time: "16:00" }.
export function eventDateParts(startsAt: string): { weekday: string; day: string; month: string; time: string } {
  const p = Object.fromEntries(LISBON.formatToParts(new Date(startsAt)).map((x) => [x.type, x.value]));
  return { weekday: p.weekday, day: p.day, month: p.month, time: `${p.hour}:${p.minute}` };
}

export function eventWhen(startsAt: string): string {
  const p = eventDateParts(startsAt);
  return `${p.weekday} ${p.day} ${p.month} · ${p.time}`;
}

export function eventCards(events: ListingEvent[], now: Date): EventCard[] {
  return upcomingEvents(events, now).map((e) => ({
    id: e.id,
    kind: e.kind ? KIND[e.kind] : null,
    url: e.url,
    title: e.title,
    startsAt: e.startsAt,
    when: eventWhen(e.startsAt),
    place: e.place,
    going: `${e.goingCount} going`,
  }));
}
