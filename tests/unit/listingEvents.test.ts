// Decision table from story 41 · "Hear it before you buy" (acceptance criteria and non-functional:
// published and not started, no limit, soonest first; dates in Lisbon time).
import { describe, expect, it } from "vitest";
import { eventCards, eventWhen, upcomingEvents, type ListingEvent } from "@/lib/rules/listingEvents";

const NOW = new Date("2026-12-11T12:00:00Z");

const ev = (id: string, startsAt: string, over: Partial<ListingEvent> = {}): ListingEvent => ({
  id,
  kind: "listening_session",
  title: `Event ${id}`,
  startsAt,
  place: "Porto · Rua das Flores 12",
  goingCount: 8,
  status: "published",
  url: "https://onplan.example/events/1",
  ...over,
});

describe("upcomingEvents · which events show", () => {
  const cases: { name: string; event: ListingEvent; shows: boolean }[] = [
    { name: "published, later today", event: ev("a", "2026-12-11T16:00:00Z"), shows: true },
    { name: "published, next year", event: ev("b", "2027-03-01T10:00:00Z"), shows: true },
    { name: "published, already started", event: ev("c", "2026-12-11T11:59:00Z"), shows: false },
    { name: "published, starts exactly now", event: ev("d", "2026-12-11T12:00:00Z"), shows: false },
    { name: "published, three days ago", event: ev("e", "2026-12-08T16:00:00Z"), shows: false },
    { name: "cancelled, upcoming", event: ev("f", "2026-12-20T16:00:00Z", { status: "cancelled" }), shows: false },
    { name: "cancelled, past", event: ev("g", "2026-12-01T16:00:00Z", { status: "cancelled" }), shows: false },
  ];
  for (const c of cases) {
    it(`${c.name} → ${c.shows ? "shows" : "hidden"}`, () => {
      expect(upcomingEvents([c.event], NOW).map((e) => e.id)).toEqual(c.shows ? [c.event.id] : []);
    });
  }

  it("soonest first, whatever order they come in", () => {
    const list = [ev("late", "2026-12-26T16:00:00Z"), ev("soon", "2026-12-12T09:00:00Z"), ev("mid", "2026-12-19T16:00:00Z")];
    expect(upcomingEvents(list, NOW).map((e) => e.id)).toEqual(["soon", "mid", "late"]);
  });

  it("no limit: twelve upcoming events all show", () => {
    const list = Array.from({ length: 12 }, (_, i) => ev(`e${i}`, `2027-01-${String(i + 1).padStart(2, "0")}T18:00:00Z`));
    expect(upcomingEvents(list, NOW)).toHaveLength(12);
  });

  it("no events → empty (the area shows 'Nothing coming up yet')", () => {
    expect(upcomingEvents([], NOW)).toEqual([]);
  });
});

describe("eventWhen · date and time in Lisbon time", () => {
  it("winter (Lisbon = UTC): 19 Dec 16:00 UTC → Sat 19 Dec · 16:00", () => {
    expect(eventWhen("2026-12-19T16:00:00Z")).toBe("Sat 19 Dec · 16:00");
  });
  it("summer (Lisbon = UTC+1): 4 Jul 17:30 UTC → Sat 4 Jul · 18:30", () => {
    expect(eventWhen("2026-07-04T17:30:00Z")).toBe("Sat 4 Jul · 18:30");
  });
  it("late at night in UTC is the next day in summer: 31 Jul 23:30 UTC → Sat 1 Aug · 00:30", () => {
    expect(eventWhen("2026-07-31T23:30:00Z")).toBe("Sat 1 Aug · 00:30");
  });
  it("an offset from the database is read correctly", () => {
    expect(eventWhen("2026-12-19T16:00:00+00:00")).toBe("Sat 19 Dec · 16:00");
  });
});

describe("eventCards · what each card says", () => {
  it("type, title, date and time, place and '[n] going'", () => {
    const [card] = eventCards([ev("a", "2026-12-19T16:00:00Z", { title: "Ziggy Stardust: hear this copy" })], NOW);
    expect(card).toEqual({
      id: "a",
      url: "https://onplan.example/events/1",
      kind: "Listening session",
      title: "Ziggy Stardust: hear this copy",
      startsAt: "2026-12-19T16:00:00Z",
      when: "Sat 19 Dec · 16:00",
      place: "Porto · Rua das Flores 12",
      going: "8 going",
    });
  });
  it("a demonstration reads 'Demonstration'; nobody going reads '0 going'", () => {
    const [card] = eventCards([ev("a", "2026-12-19T16:00:00Z", { kind: "demonstration", goingCount: 0 })], NOW);
    expect(card.kind).toBe("Demonstration");
    expect(card.going).toBe("0 going");
  });
});
