// Decision tables from story 40: the Events tab of Your account (order, status word, Cancel, tab count).
import { describe, expect, it } from "vitest";
import { activeEventCount, eventPill, myEventRows, type MyEvent } from "@/lib/rules/accountEvents";

const NOW = new Date("2026-12-12T12:00:00Z");
const ev = (id: string, startsAt: string, status: MyEvent["status"] = "published", title = id): MyEvent => ({
  id,
  kind: "listening_session",
  title,
  startsAt,
  place: "Loja Discos, Porto",
  status,
  albumTitle: "OK Computer",
  versionName: "2012 Reissue",
  coverUrl: "/covers/ok.jpg",
});

describe("eventPill: the status is always a word", () => {
  it.each([
    ["published, not started", ev("a", "2026-12-20T18:00:00Z"), "Published"],
    ["cancelled, not started", ev("a", "2026-12-20T18:00:00Z", "cancelled"), "Cancelled"],
    ["published, started", ev("a", "2026-12-05T17:00:00Z"), "Past"],
    ["cancelled, date passed: stays Cancelled", ev("a", "2026-12-05T17:00:00Z", "cancelled"), "Cancelled"],
    ["starts exactly now: has started", ev("a", NOW.toISOString()), "Past"],
    ["starts one minute from now", ev("a", "2026-12-12T12:01:00Z"), "Published"],
  ] as const)("%s → %s", (_, e, expected) => {
    expect(eventPill(e, NOW)).toBe(expected);
  });
});

describe("myEventRows: one list, not started soonest first, then past most recent first", () => {
  it("orders the design's example", () => {
    const rows = myEventRows(
      [
        ev("opening", "2026-12-05T17:00:00Z", "published", "Opening night"), // past
        ev("ziggy", "2027-01-09T16:00:00Z", "published", "Ziggy on a Rega"),
        ev("first", "2026-12-27T18:00:00Z", "cancelled", "First listen"),
        ev("ok", "2026-12-20T18:00:00Z", "published", "Listening session: OK Computer"),
      ],
      NOW,
    );
    expect(rows.map((r) => [r.title, r.pill])).toEqual([
      ["Listening session: OK Computer", "Published"],
      ["First listen", "Cancelled"],
      ["Ziggy on a Rega", "Published"],
      ["Opening night", "Past"],
    ]);
  });

  it("past events (published or cancelled) go to the end, most recent first", () => {
    const rows = myEventRows(
      [
        ev("old", "2026-11-01T10:00:00Z"),
        ev("oldCancelled", "2026-12-01T10:00:00Z", "cancelled"),
        ev("soon", "2026-12-13T10:00:00Z"),
        ev("recent", "2026-12-10T10:00:00Z"),
      ],
      NOW,
    );
    expect(rows.map((r) => [r.id, r.pill])).toEqual([
      ["soon", "Published"],
      ["recent", "Past"],
      ["oldCancelled", "Cancelled"],
      ["old", "Past"],
    ]);
  });

  it("the same start: by title, so the order never jumps", () => {
    const rows = myEventRows([ev("b", "2026-12-20T18:00:00Z", "published", "B"), ev("a", "2026-12-20T18:00:00Z", "published", "A")], NOW);
    expect(rows.map((r) => r.title)).toEqual(["A", "B"]);
  });

  it("no events → empty list", () => {
    expect(myEventRows([], NOW)).toEqual([]);
  });
});

describe("myEventRows: what each row shows", () => {
  it.each([
    ["Published", ev("a", "2026-12-20T18:00:00Z"), true, false],
    ["Cancelled", ev("a", "2026-12-20T18:00:00Z", "cancelled"), false, true],
    ["Past", ev("a", "2026-12-05T17:00:00Z"), false, true],
    ["Cancelled and past", ev("a", "2026-12-05T17:00:00Z", "cancelled"), false, true],
  ] as const)("%s → Cancel event %s, greyed %s", (_, e, canCancel, greyed) => {
    const [row] = myEventRows([e], NOW);
    expect(row.canCancel).toBe(canCancel);
    expect(row.greyed).toBe(greyed);
  });

  it("type, record and Lisbon date, as in the design", () => {
    const [row] = myEventRows([{ ...ev("a", "2026-12-20T18:00:00Z"), kind: "demonstration" }], NOW);
    expect(row.kind).toBe("Demonstration");
    expect(row.record).toBe("OK Computer · 2012 Reissue");
    expect(row.when).toBe("Sun 20 Dec · 18:00"); // winter: Lisbon = UTC
  });

  it("summer time: Lisbon is one hour ahead", () => {
    const [row] = myEventRows([ev("a", "2027-07-03T17:00:00Z")], NOW);
    expect(row.when).toBe("Sat 3 Jul · 18:00");
  });
});

describe("activeEventCount: the number on the Events tab", () => {
  it.each([
    ["none", [], 0],
    ["one published, not started", [ev("a", "2026-12-20T18:00:00Z")], 1],
    ["cancelled does not count", [ev("a", "2026-12-20T18:00:00Z", "cancelled")], 0],
    ["past does not count", [ev("a", "2026-12-05T17:00:00Z")], 0],
    ["starting now does not count", [ev("a", NOW.toISOString())], 0],
    [
      "the design's example → 2",
      [
        ev("1", "2026-12-20T18:00:00Z"),
        ev("2", "2026-12-27T18:00:00Z", "cancelled"),
        ev("3", "2027-01-09T16:00:00Z"),
        ev("4", "2026-12-05T17:00:00Z"),
      ],
      2,
    ],
  ] as const)("%s → %s", (_, events, expected) => {
    expect(activeEventCount([...events], NOW)).toBe(expected);
  });
});
