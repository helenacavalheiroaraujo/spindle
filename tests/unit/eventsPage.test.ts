// Decision table from story 45 · Vinyl events in one place (acceptance criteria: every upcoming event, no
// limit, soonest first; "Next" is the soonest and not repeated; filters All / Listening sessions /
// Demonstrations, All chosen at first; no filter for a type with no upcoming events; "See the record"
// opens the version page; a sold listing's event still shows).
import { describe, expect, it } from "vitest";
import { eventsPage, type PageEvent } from "@/lib/rules/eventsPage";

const NOW = new Date("2026-12-11T12:00:00Z");

const ev = (id: string, startsAt: string, over: Partial<PageEvent> = {}): PageEvent => ({
  id,
  kind: "listening_session",
  title: `Event ${id}`,
  startsAt,
  place: "Porto · Rua das Flores 12",
  goingCount: 8,
  status: "published",
  url: "https://onplan.example/events/1",
  versionId: "v-ziggy",
  coverUrl: "/cover.jpg",
  ...over,
});

const SESSION_SOON = ev("s1", "2026-12-19T16:00:00Z");
const DEMO_MID = ev("d1", "2026-12-26T18:30:00Z", { kind: "demonstration" });
const SESSION_LATE = ev("s2", "2027-01-09T17:00:00Z", { versionId: "v-ok", place: "Lisboa · Rua do Norte 40" });
const PAST = ev("p", "2026-12-08T16:00:00Z");
const CANCELLED = ev("c", "2026-12-20T16:00:00Z", { status: "cancelled" });
const ALL = [SESSION_LATE, CANCELLED, DEMO_MID, PAST, SESSION_SOON];

const ids = (page: ReturnType<typeof eventsPage>) => [page.next?.id, ...page.cells.map((c) => c.id)];

describe("eventsPage · which events, in what order, and 'Next'", () => {
  const cases: { name: string; events: PageEvent[]; type?: string; next: string | null; cells: string[] }[] = [
    { name: "All: upcoming only, soonest first; the soonest is Next and not in the list", events: ALL, next: "s1", cells: ["d1", "s2"] },
    { name: "Listening sessions only", events: ALL, type: "listening_session", next: "s1", cells: ["s2"] },
    { name: "Demonstrations only: Next follows the filter", events: ALL, type: "demonstration", next: "d1", cells: [] },
    { name: "An unknown type means All", events: ALL, type: "fairs", next: "s1", cells: ["d1", "s2"] },
    { name: "A type with no filter (no upcoming demonstrations) means All", events: [SESSION_SOON, SESSION_LATE], type: "demonstration", next: "s1", cells: ["s2"] },
    { name: "Only past and cancelled: nothing coming up", events: [PAST, CANCELLED], next: null, cells: [] },
    { name: "No events at all", events: [], next: null, cells: [] },
    { name: "One upcoming event: it is Next, the list is empty", events: [DEMO_MID], next: "d1", cells: [] },
  ];
  for (const c of cases) {
    it(c.name, () => {
      const page = eventsPage(c.events, NOW, c.type);
      expect(page.next?.id ?? null).toBe(c.next);
      expect(page.cells.map((x) => x.id)).toEqual(c.cells);
    });
  }

  it("no limit: 30 upcoming events all show", () => {
    const many = Array.from({ length: 30 }, (_, i) => ev(`e${i}`, new Date(NOW.getTime() + (i + 1) * 3600_000).toISOString()));
    expect(ids(eventsPage(many, NOW))).toHaveLength(30);
  });
});

describe("eventsPage · filters", () => {
  const cases: { name: string; events: PageEvent[]; type?: string; filters: string[]; chosen: string }[] = [
    { name: "both types upcoming: All, Listening sessions, Demonstrations; All chosen at first", events: ALL, filters: ["All", "Listening sessions", "Demonstrations"], chosen: "all" },
    { name: "Demonstrations chosen", events: ALL, type: "demonstration", filters: ["All", "Listening sessions", "Demonstrations"], chosen: "demonstration" },
    { name: "a cancelled demonstration does not make a filter", events: [SESSION_SOON, ev("dc", "2026-12-20T10:00:00Z", { kind: "demonstration", status: "cancelled" })], filters: ["All", "Listening sessions"], chosen: "all" },
    { name: "a past demonstration does not make a filter", events: [SESSION_SOON, ev("dp", "2026-12-01T10:00:00Z", { kind: "demonstration" })], filters: ["All", "Listening sessions"], chosen: "all" },
    { name: "nothing coming up: no filters", events: [PAST], filters: [], chosen: "all" },
  ];
  for (const c of cases) {
    it(c.name, () => {
      const page = eventsPage(c.events, NOW, c.type);
      expect(page.filters.map((f) => f.label)).toEqual(c.filters);
      expect(page.chosen).toBe(c.chosen);
    });
  }

  it("each filter links to its address", () => {
    expect(eventsPage(ALL, NOW).filters.map((f) => f.href)).toEqual(["/events", "/events?type=listening_session", "/events?type=demonstration"]);
  });
});

describe("eventsPage · each cell", () => {
  it("type, title, date and time in Lisbon, place, '[n] going', cover", () => {
    const next = eventsPage([SESSION_SOON], NOW).next!;
    expect(next).toMatchObject({
      kind: "Listening session",
      title: "Event s1",
      startsAt: "2026-12-19T16:00:00Z",
      when: "Sat 19 Dec · 16:00",
      day: "19",
      month: "Dec",
      dayTime: "Sat · 16:00",
      place: "Porto · Rua das Flores 12",
      going: "8 going",
      coverUrl: "/cover.jpg",
    });
    expect(eventsPage([DEMO_MID], NOW).next!.kind).toBe("Demonstration");
  });

  it("the date column reads in Lisbon time, also across midnight UTC", () => {
    // 23:30 UTC on 31 Dec is 23:30 in Lisbon (winter, UTC+0); 23:30 UTC on 30 Jun is 00:30 on 1 Jul (summer, UTC+1).
    expect(eventsPage([ev("w", "2026-12-31T23:30:00Z")], NOW).next).toMatchObject({ day: "31", month: "Dec", dayTime: "Thu · 23:30" });
    expect(eventsPage([ev("s", "2027-06-30T23:30:00Z")], NOW).next).toMatchObject({ day: "1", month: "Jul", dayTime: "Thu · 00:30" });
  });

  it("'See the record' opens the version page of the event", () => {
    expect(eventsPage([SESSION_LATE], NOW).next!.recordHref).toBe("/versions/v-ok");
  });
});
