// Decision table from story 56 · Events come from OnPlan (OnPlan's answer and the saved events → what shows).
import { describe, expect, it } from "vitest";
import { onplanEvents, onplanVersionIds } from "@/lib/rules/onplanEvents";

const KINDS = new Map([["1", "demonstration" as const]]);
const COVERS = new Map([["v-ok", "/cover.jpg"]]);

const event = (over: Record<string, unknown> = {}) => ({
  id: 1,
  url: "https://onplan.alwaysdata.net/events/1",
  title: "OK Computer night",
  date: "2026-12-20",
  start_time: "18:00",
  location: "Porto",
  going_count: 7,
  record: { source: "spindle", ref: "v-ok" },
  ...over,
});
const ok = (...data: unknown[]) => ({ status: 200, body: { data } });

describe("onplanEvents · which events show", () => {
  const cases: { name: string; over: Record<string, unknown>; shows: boolean }[] = [
    { name: "about a known Spindle version", over: {}, shows: true },
    { name: "about a version Spindle does not know", over: { record: { source: "spindle", ref: "v-other" } }, shows: false },
    { name: "about a record of another source", over: { record: { source: "discogs", ref: "v-ok" } }, shows: false },
    { name: "about no record", over: { record: null }, shows: false },
    { name: "without a real date", over: { date: "soon" }, shows: false },
    { name: "without a title", over: { title: null }, shows: false },
    { name: "with a link that is not a web address", over: { url: "javascript:alert(1)" }, shows: false },
  ];
  for (const c of cases) {
    it(`${c.name} → ${c.shows ? "shows" : "hidden"}`, () => {
      expect(onplanEvents(ok(event(c.over)), KINDS, COVERS)).toHaveLength(c.shows ? 1 : 0);
    });
  }

  it("reads the fields; Lisbon date and time become the instant; the cover is Spindle's", () => {
    expect(onplanEvents(ok(event({ date: "2027-07-01" })), KINDS, COVERS)[0]).toEqual({
      id: "1",
      kind: "demonstration",
      title: "OK Computer night",
      startsAt: "2027-07-01T17:00:00.000Z",
      place: "Porto",
      goingCount: 7,
      status: "published",
      url: "https://onplan.alwaysdata.net/events/1",
      versionId: "v-ok",
      coverUrl: "/cover.jpg",
    });
  });

  it("an event Spindle did not create has no type", () => {
    expect(onplanEvents(ok(event({ id: 2 })), KINDS, COVERS)[0].kind).toBeNull();
  });

  const failures = [
    { name: "no answer", answer: { status: null, body: null } },
    { name: "a refused key", answer: { status: 403, body: null } },
    { name: "500", answer: { status: 500, body: null } },
    { name: "200 without a list", answer: { status: 200, body: {} } },
  ];
  for (const f of failures) {
    it(`${f.name} → an error, never an empty list`, () => {
      expect(() => onplanEvents(f.answer, KINDS, COVERS)).toThrow();
    });
  }

  it("lists each Spindle version once", () => {
    expect(onplanVersionIds(ok(event(), event({ id: 2 }), event({ record: null })))).toEqual(["v-ok"]);
  });
});
