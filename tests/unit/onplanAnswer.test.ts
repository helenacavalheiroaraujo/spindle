// Decision tables from story 55: each OnPlan answer → what Spindle saves and shows.
import { describe, expect, it } from "vitest";
import {
  connectOutcome,
  createOutcome,
  failureMessage,
  lisbonDateTime,
  NO_ANSWER,
  removeOutcome,
  sameEventOutcome,
  TOO_MANY,
  type OnplanAnswer,
} from "@/lib/rules/onplanAnswer";

const answer = (status: number | null, body: unknown = null): OnplanAnswer => ({ status, body });
const error = (status: number, code: string) => answer(status, { error: { code } });

describe("connectOutcome", () => {
  it.each([
    ["accepted", answer(200, { onplan_user: { id: 3, username: "sofia.sa" } }), { user: { id: 3, username: "@sofia.sa" } }],
    ["'@' already there, capitals and hyphen", answer(200, { onplan_user: { id: 3, username: "@Sofia-SA" } }), { user: { id: 3, username: "@Sofia-SA" } }],
    ["username with a space", answer(200, { onplan_user: { id: 3, username: "sofia sa" } }), "failed"],
    ["no id", answer(200, { onplan_user: { username: "sofia.sa" } }), "failed"],
    ["refused code", error(422, "invalid_code"), "invalid_code"],
    ["already linked", error(409, "already_linked"), "already_linked"],
    ["too many attempts", error(429, "rate_limited"), "too_many"],
    ["no answer", answer(null), "no_answer"],
    ["server error", error(500, "server_error"), "no_answer"],
    ["wrong key", error(403, "forbidden"), "failed"],
    ["validation", error(422, "validation_failed"), "failed"],
  ])("%s", (_, a, expected) => {
    expect(connectOutcome(a)).toEqual(expected);
  });
});

describe("createOutcome", () => {
  it.each([
    ["created", answer(201, { id: 42 }), { eventId: "42" }],
    ["created without an id", answer(201, {}), "failed"],
    ["account not linked", error(403, "account_not_linked"), "not_linked"],
    ["wrong key", error(403, "forbidden"), "failed"],
    ["no answer", answer(null), "no_answer"],
    ["server error", answer(500), "no_answer"],
    ["refused data", error(422, "validation_failed"), "failed"],
    ["rate limited", answer(429), "too_many"],
  ])("%s", (_, a, expected) => {
    expect(createOutcome(a)).toEqual(expected);
  });
});

describe("sameEventOutcome", () => {
  const q = { versionId: "v1", date: "2026-12-20", time: "18:00" };
  const event = { id: 42, date: "2026-12-20", start_time: "18:00", record: { source: "spindle", ref: "v1" } };
  const list = (...data: unknown[]) => answer(200, { data });
  it.each([
    ["same version, date and time", list(event), [], { eventId: "42" }],
    ["already saved in Spindle", list(event), ["42"], { eventId: null }],
    ["another time", list({ ...event, start_time: "19:00" }), [], { eventId: null }],
    ["another date", list({ ...event, date: "2026-12-21" }), [], { eventId: null }],
    ["another version", list({ ...event, record: { source: "spindle", ref: "v2" } }), [], { eventId: null }],
    ["no record", list({ ...event, record: null }), [], { eventId: null }],
    ["empty list", list(), [], { eventId: null }],
    ["no answer", answer(null), [], "no_answer"],
    ["not a list", answer(200, {}), [], "failed"],
  ])("%s", (_, a, saved, expected) => {
    expect(sameEventOutcome(a, q, new Set(saved))).toEqual(expected);
  });
});

describe("removeOutcome", () => {
  it.each([
    [answer(204), "done"],
    [error(404, "not_found"), "done"],
    [error(403, "account_not_linked"), "not_linked"],
    [error(403, "forbidden"), "failed"],
    [answer(500), "no_answer"],
    [answer(null), "no_answer"],
  ])("%j", (a, expected) => {
    expect(removeOutcome(a)).toEqual(expected);
  });
});

describe("failureMessage", () => {
  it.each([
    ["no_answer", NO_ANSWER],
    ["too_many", TOO_MANY],
    ["failed", null], // the shared ErrorScreen
  ] as const)("%s", (f, expected) => {
    expect(failureMessage(f)).toBe(expected);
  });
});

describe("lisbonDateTime", () => {
  it.each([
    ["2026-12-20T18:00:00.000Z", { date: "2026-12-20", time: "18:00" }], // winter: Lisbon = UTC
    ["2027-07-01T23:30:00+00:00", { date: "2027-07-02", time: "00:30" }], // summer: one hour ahead
  ])("%s", (iso, expected) => {
    expect(lisbonDateTime(iso)).toEqual(expected);
  });
});
