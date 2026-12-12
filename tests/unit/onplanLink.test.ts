// Decision tables from story 43: connect my OnPlan account.
import { describe, expect, it } from "vitest";
import { CODE_FORMAT, DEMO_ONPLAN_USERNAME, disconnectWarning, onplanCard, onplanCodeError } from "@/lib/rules/onplanLink";

describe("onplanCodeError", () => {
  it.each([
    ["7KQ2M9XP", null], // the API contract's example
    ["ABCDEFGH", null], // letters only
    ["12345678", null], // digits only
    ["", CODE_FORMAT], // empty
    ["7KQ2M9X", CODE_FORMAT], // 7 characters
    ["7KQ2M9XPA", CODE_FORMAT], // 9 characters
    ["7kq2m9xp", CODE_FORMAT], // lowercase: refused, not corrected
    ["7KQ2m9XP", CODE_FORMAT], // one lowercase letter
    ["7KQ2 9XP", CODE_FORMAT], // space inside
    [" 7KQ2M9XP", CODE_FORMAT], // space before: not trimmed
    ["7KQ2M9XP ", CODE_FORMAT], // space after: not trimmed
    ["7KQ2-9XP", CODE_FORMAT], // other character
    ["7KQ2M9XÉ", CODE_FORMAT], // accented letter
  ])("%j", (code, expected) => {
    expect(onplanCodeError(code)).toBe(expected);
  });
});

describe("onplanCard", () => {
  it.each([
    [null, { connected: false }],
    [{ username: DEMO_ONPLAN_USERNAME }, { connected: true, username: "@onplan.demo" }],
  ])("%j", (link, expected) => {
    expect(onplanCard(link)).toEqual(expected);
  });
});

describe("disconnectWarning", () => {
  it.each([
    [0, null], // no line when there are none
    [1, "Your 1 active event will be cancelled."],
    [2, "Your 2 active events will be cancelled."],
    [12, "Your 12 active events will be cancelled."],
  ])("%i", (n, expected) => {
    expect(disconnectWarning(n)).toBe(expected);
  });
});
