// Story 55: the order of the steps, with OnPlan and the database replaced. Nothing is saved without OnPlan's yes.
import { beforeEach, describe, expect, it, vi } from "vitest";

const onplan = vi.hoisted(() => vi.fn());
const events = vi.hoisted(() => ({
  cancelListingEvent: vi.fn(),
  checkNewListingEvent: vi.fn(),
  createListingEvent: vi.fn(),
  getCancellableEvent: vi.fn(),
  getSavedOnplanEventIds: vi.fn(),
  getUpcomingOnplanEventIds: vi.fn(),
}));
const links = vi.hoisted(() => ({ disconnectOnplan: vi.fn(), removeOnplanLink: vi.fn(), saveOnplanLink: vi.fn() }));
vi.mock("@/lib/external/onplan", () => ({ callOnplan: onplan }));
vi.mock("@/lib/db/listingEvents", () => events);
vi.mock("@/lib/db/onplanLinks", () => links);

import { cancelEvent, connect, disconnect, publishEvent } from "@/lib/flows/onplan";

const event = { kind: "listening_session" as const, title: "T", startsAt: "2026-12-20T18:00:00.000Z", place: "P", description: null };
const no = { status: null, body: null };
const empty = { status: 200, body: { data: [] } };
const made = { status: 201, body: { id: 42 } };
const gone = { status: 204, body: null };
const unlinked = { status: 403, body: { error: { code: "account_not_linked" } } };
const answers = (...list: unknown[]) => list.forEach((a) => onplan.mockResolvedValueOnce(a));
const methods = () => onplan.mock.calls.map((c) => c[0]);
const publish = () => publishEvent("user", "seller", "listing", event);

beforeEach(() => {
  vi.resetAllMocks();
  events.checkNewListingEvent.mockResolvedValue({ versionId: "v1" });
  events.getSavedOnplanEventIds.mockResolvedValue(new Set());
  events.createListingEvent.mockResolvedValue({ eventId: "local" });
  events.getCancellableEvent.mockResolvedValue({ onplanEventId: "42" });
  events.cancelListingEvent.mockResolvedValue("cancelled");
  events.getUpcomingOnplanEventIds.mockResolvedValue(["41", "42"]);
});

describe("connect", () => {
  it("saves the OnPlan user only when the code is accepted", async () => {
    answers({ status: 200, body: { onplan_user: { id: 3, username: "sofia.sa" } } });
    expect(await connect("user", "Rui", "7KQ2M9XP")).toBe("done");
    expect(links.saveOnplanLink).toHaveBeenCalledWith("user", "Rui", { id: 3, username: "@sofia.sa" });
  });
  it("no answer: nothing saved", async () => {
    answers(no);
    expect(await connect("user", "Rui", "7KQ2M9XP")).toBe("no_answer");
    expect(links.saveOnplanLink).not.toHaveBeenCalled();
  });
});

describe("publishEvent", () => {
  it("creates on OnPlan, then saves with OnPlan's id", async () => {
    answers(empty, made);
    expect(await publish()).toBe("published");
    expect(onplan.mock.calls[1][2]).toMatchObject({ date: "2026-12-20", start_time: "18:00", location: "P", record: { source: "spindle", ref: "v1" } });
    expect(events.createListingEvent).toHaveBeenCalledWith("seller", "listing", event, "42");
  });
  it("an equal event already on OnPlan is saved, not created twice", async () => {
    answers({ status: 200, body: { data: [{ id: 7, date: "2026-12-20", start_time: "18:00", record: { source: "spindle", ref: "v1" } }] } });
    expect(await publish()).toBe("published");
    expect(methods()).toEqual(["GET"]);
    expect(events.createListingEvent).toHaveBeenCalledWith("seller", "listing", event, "7");
  });
  it("Spindle refuses: OnPlan is not called", async () => {
    events.checkNewListingEvent.mockResolvedValue({ refusal: "duplicate_event" });
    expect(await publish()).toEqual({ refusal: "duplicate_event" });
    expect(onplan).not.toHaveBeenCalled();
  });
  it.each([
    ["the check gets no answer", [no]],
    ["the create gets no answer", [empty, no]],
  ])("%s: nothing saved", async (_, list) => {
    answers(...list);
    expect(await publish()).toBe("no_answer");
    expect(events.createListingEvent).not.toHaveBeenCalled();
  });
  it("account not linked: the local link is removed, nothing saved", async () => {
    answers(empty, unlinked);
    expect(await publish()).toBe("not_linked");
    expect(links.removeOnplanLink).toHaveBeenCalledWith("user");
    expect(events.createListingEvent).not.toHaveBeenCalled();
  });
  it("Spindle refuses after OnPlan created it: the OnPlan event is deleted", async () => {
    events.createListingEvent.mockResolvedValue({ refusal: "listing_not_on_sale" });
    answers(empty, made, gone);
    expect(await publish()).toEqual({ refusal: "listing_not_on_sale" });
    expect(onplan.mock.calls[2].slice(0, 2)).toEqual(["DELETE", "/events/42"]);
  });
});

describe("cancelEvent", () => {
  it.each([gone, { status: 404, body: null }])("cancelled on OnPlan (%j), then here", async (a) => {
    answers(a);
    expect(await cancelEvent("user", "seller", "e")).toBe("cancelled");
    expect(events.cancelListingEvent).toHaveBeenCalledWith("seller", "e");
  });
  it("no answer: nothing changes here", async () => {
    answers(no);
    expect(await cancelEvent("user", "seller", "e")).toBe("no_answer");
    expect(events.cancelListingEvent).not.toHaveBeenCalled();
  });
  it("an event without an OnPlan id is cancelled here only", async () => {
    events.getCancellableEvent.mockResolvedValue({ onplanEventId: null });
    expect(await cancelEvent("user", "seller", "e")).toBe("cancelled");
    expect(onplan).not.toHaveBeenCalled();
  });
  it("account not linked: link removed, event left as it is", async () => {
    answers(unlinked);
    expect(await cancelEvent("user", "seller", "e")).toBe("not_linked");
    expect(links.removeOnplanLink).toHaveBeenCalledWith("user");
    expect(events.cancelListingEvent).not.toHaveBeenCalled();
  });
});

describe("disconnect", () => {
  it("cancels each event on OnPlan, unlinks, then disconnects here", async () => {
    answers(gone, gone, gone);
    expect(await disconnect("user", "seller")).toBe("done");
    expect(onplan.mock.calls.map((c) => c[1])).toEqual(["/events/41", "/events/42", "/account-links/user"]);
    expect(links.disconnectOnplan).toHaveBeenCalledWith("user");
  });
  it.each([
    ["on an event", [gone, no]],
    ["on the link", [gone, gone, { status: 500, body: null }]],
  ])("no answer %s: nothing changes here", async (_, list) => {
    answers(...list);
    expect(await disconnect("user", "seller")).toBe("no_answer");
    expect(links.disconnectOnplan).not.toHaveBeenCalled();
  });
  it("the second event gets no answer: a retry finishes (the first is already gone on OnPlan)", async () => {
    answers(gone, no);
    expect(await disconnect("user", "seller")).toBe("no_answer");
    expect(methods()).toEqual(["DELETE", "DELETE"]); // the link is not touched
    expect(links.disconnectOnplan).not.toHaveBeenCalled();

    onplan.mockClear();
    answers({ status: 404, body: null }, gone, gone);
    expect(await disconnect("user", "seller")).toBe("done");
    expect(onplan.mock.calls.map((c) => c[1])).toEqual(["/events/41", "/events/42", "/account-links/user"]);
    expect(links.disconnectOnplan).toHaveBeenCalledWith("user");
  });
});
