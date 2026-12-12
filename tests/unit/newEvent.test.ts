// Decision tables from story 40: an event about my pressing.
import { describe, expect, it } from "vitest";
import {
  DUPLICATE_MESSAGE,
  MESSAGES,
  PAST_MESSAGE,
  checkNewEvent,
  eventFormAccess,
  lisbonToIso,
  refusalFor,
  showCreateEvent,
  type EventInput,
} from "@/lib/rules/newEvent";

const ME = "p-me";
const OTHER = "p-other";

describe("showCreateEvent: only my own listing, only while on sale", () => {
  it.each([
    [{ sellerId: ME, status: "on_sale" }, ME, true],
    [{ sellerId: ME, status: "sold" }, ME, false],
    [{ sellerId: ME, status: "removed" }, ME, false],
    [{ sellerId: OTHER, status: "on_sale" }, ME, false], // someone else's
    [{ sellerId: ME, status: "on_sale" }, null, false], // signed out
  ] as const)("%j viewed by %s → %s", (listing, me, expected) => {
    expect(showCreateEvent(listing, me)).toBe(expected);
  });
});

describe("eventFormAccess: the form's own address", () => {
  const mine = { sellerId: ME, status: "on_sale" } as const;
  it.each([
    ["signed out", mine, null, false, true, "login"],
    ["my listing, connected", mine, ME, true, true, "form"],
    ["my listing, not connected", mine, ME, true, false, "not_connected"],
    ["sold", { sellerId: ME, status: "sold" }, ME, true, true, "back_to_listing"],
    ["removed", { sellerId: ME, status: "removed" }, ME, true, true, "back_to_listing"],
    ["someone else's", { sellerId: OTHER, status: "on_sale" }, ME, true, true, "back_to_listing"],
    ["someone else's, not connected", { sellerId: OTHER, status: "on_sale" }, ME, true, false, "back_to_listing"],
    ["no such listing", null, ME, true, true, "back_to_listing"],
  ] as const)("%s → %s", (_case, listing, me, signedIn, connected, expected) => {
    expect(eventFormAccess(listing, me, signedIn, connected)).toBe(expected);
  });
});

describe("lisbonToIso: the date and time are typed in Lisbon time", () => {
  it.each([
    ["2026-12-20", "18:00", "2026-12-20T18:00:00.000Z"], // winter: Lisbon = UTC
    ["2027-07-10", "18:00", "2027-07-10T17:00:00.000Z"], // summer: Lisbon = UTC+1
    ["2027-03-28", "00:30", "2027-03-28T00:30:00.000Z"], // the night the clocks go forward, before
    ["2027-03-28", "02:30", "2027-03-28T01:30:00.000Z"], // the night the clocks go forward, after
    ["2027-03-28", "01:30", null], // the hour that does not exist
    ["2026-02-30", "18:00", null], // not a real date
    ["2026-12-20", "24:00", null], // not a real time
    ["20/12/2026", "18:00", null], // wrong format
    ["2026-12-20", "6pm", null],
  ])("%s %s → %s", (date, time, expected) => {
    expect(lisbonToIso(date, time)).toBe(expected);
  });
});

describe("checkNewEvent", () => {
  const now = new Date("2026-12-12T20:00:00Z"); // 20:00 in Lisbon
  const good: EventInput = {
    kind: "listening_session",
    title: "Listening session: OK Computer",
    date: "2026-12-20",
    time: "18:00",
    place: "Loja Discos, Rua X, Porto",
    description: "Bring your headphones.",
  };
  const errorsOf = (change: Partial<EventInput>) => {
    const r = checkNewEvent({ ...good, ...change }, now);
    return r.ok ? null : r.errors;
  };

  it("a complete form is accepted, with the start in UTC", () => {
    expect(checkNewEvent(good, now)).toEqual({
      ok: true,
      event: {
        kind: "listening_session",
        title: "Listening session: OK Computer",
        startsAt: "2026-12-20T18:00:00.000Z",
        place: "Loja Discos, Rua X, Porto",
        description: "Bring your headphones.",
      },
    });
  });

  it.each([
    // [case, change, errors]
    ["no type", { kind: "" }, { kind: MESSAGES.kind }],
    ["unknown type", { kind: "fair" }, { kind: MESSAGES.kind }],
    ["no title", { title: "" }, { title: MESSAGES.title }],
    ["title of spaces", { title: "   " }, { title: MESSAGES.title }],
    ["title 80", { title: "a".repeat(80) }, null],
    ["title 81", { title: "a".repeat(81) }, { title: MESSAGES.titleLong }],
    ["title 80 with spaces around", { title: `  ${"a".repeat(80)}  ` }, null],
    ["title 80 emoji", { title: "🎵".repeat(80) }, null], // characters, not bytes
    ["no place", { place: "" }, { place: MESSAGES.place }],
    ["place 120", { place: "a".repeat(120) }, null],
    ["place 121", { place: "a".repeat(121) }, { place: MESSAGES.placeLong }],
    ["no description", { description: "" }, null],
    ["description 500", { description: "a".repeat(500) }, null],
    ["description 501", { description: "a".repeat(501) }, { description: MESSAGES.descriptionLong }],
    ["no date", { date: "" }, { date: MESSAGES.date }],
    ["no time", { time: "" }, { time: MESSAGES.time }],
    ["no date and no time", { date: "", time: "" }, { date: MESSAGES.date, time: MESSAGES.time }],
    ["yesterday", { date: "2026-12-11" }, { time: PAST_MESSAGE }],
    ["today, earlier", { date: "2026-12-12", time: "19:59" }, { time: PAST_MESSAGE }],
    ["today, exactly now", { date: "2026-12-12", time: "20:00" }, { time: PAST_MESSAGE }],
    ["today, a minute from now", { date: "2026-12-12", time: "20:01" }, null],
    ["a time that does not exist", { date: "2027-03-28", time: "01:30" }, { time: PAST_MESSAGE }],
    [
      "everything wrong at once",
      { kind: "", title: "", place: "", date: "2026-12-11" },
      { kind: MESSAGES.kind, title: MESSAGES.title, place: MESSAGES.place, time: PAST_MESSAGE },
    ],
  ] as const)("%s", (_case, change, expected) => {
    expect(errorsOf(change)).toEqual(expected);
  });

  it("spaces around the text are taken off; an empty description is saved as none", () => {
    const r = checkNewEvent({ ...good, title: "  Hi  ", place: " Porto ", description: "   " }, now);
    expect(r.ok && r.event).toMatchObject({ title: "Hi", place: "Porto", description: null });
  });
});

describe("refusalFor: what the seller sees when the database refuses", () => {
  it.each([
    ["starts_in_past", { field: "time", message: PAST_MESSAGE }],
    ["duplicate_event", { field: "time", message: DUPLICATE_MESSAGE }],
    ["not_your_listing", { backToListing: true }],
    ["listing_not_on_sale", { backToListing: true }],
    ["onplan_not_connected", { notConnected: true }],
    ["something else", null], // the shared ErrorScreen
  ])("%s", (code, expected) => {
    expect(refusalFor(code)).toEqual(expected);
  });
});
