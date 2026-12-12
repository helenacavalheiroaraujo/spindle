// Decision table from story 50 · "OnPlan reads a pressing" (use cases 3–7) and API contract v1, section 1
// (error format and table). Illustrative keys only.
import { describe, expect, it } from "vitest";
import { apiError, checkApiKey, isSpindleId } from "@/lib/rules/partnerApi";

const KEY = "test-key-illustrative";

describe("checkApiKey", () => {
  it.each([
    ["the right key", KEY, KEY, "ok"],
    ["no header", null, KEY, 401],
    ["an empty header", "", KEY, 401],
    ["a wrong key", "wrong", KEY, 403],
    ["the right key with extra characters", `${KEY} `, KEY, 403],
    ["no key configured on the server", KEY, undefined, 500],
    ["no key configured and no header", null, "", 500],
  ] as const)("%s", (_, sent, expected, outcome) => {
    const result = checkApiKey(sent, expected);
    if (outcome === "ok") expect(result).toBe("ok");
    else expect(result).toMatchObject({ status: outcome });
  });
});

describe("apiError · the contract's common format", () => {
  it.each([
    ["unauthenticated", 401],
    ["forbidden", 403],
    ["not_found", 404],
    ["method_not_allowed", 405],
    ["server_error", 500],
  ] as const)("%s → %i, with code and message only", (code, status) => {
    const e = apiError(code);
    expect(e.status).toBe(status);
    expect(Object.keys(e.body)).toEqual(["error"]);
    expect(Object.keys(e.body.error)).toEqual(["code", "message"]);
    expect(e.body.error.code).toBe(code);
    expect(e.body.error.message.length).toBeGreaterThan(0);
  });

  it("the server error says nothing about the inside", () => {
    expect(apiError("server_error").body.error.message).not.toMatch(/supabase|database|sql|stack/i);
  });
});

describe("isSpindleId", () => {
  it.each([
    ["the demo version id", "20000000-0000-0000-0000-000000000063", true],
    ["upper case", "20000000-0000-0000-0000-00000000006A", true],
    ["an OnPlan integer id", "42", false],
    ["too short", "20000000-0000-0000-0000-00000000006", false],
    ["empty", "", false],
    ["an injection attempt", "20000000-0000-0000-0000-000000000063,status.eq.sold", false],
  ])("%s", (_, id, valid) => {
    expect(isSpindleId(id)).toBe(valid);
  });
});
