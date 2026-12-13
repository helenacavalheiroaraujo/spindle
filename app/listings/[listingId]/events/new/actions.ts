"use server";
// "Publish event" (story 40): checks the form with the rule, then create_listing_event saves it, all or nothing.
// Published at once (no draft): created on OnPlan first, then saved here (story 55, lib/flows/onplan.ts).
import { revalidatePath, updateTag } from "next/cache";
import { EVENTS_TAG } from "@/lib/external/onplan";
import { currentProfileId } from "@/lib/db/profiles";
import { publishEvent } from "@/lib/flows/onplan";
import { currentUserId } from "@/lib/db/session";
import { failureMessage } from "@/lib/rules/onplanAnswer";
import { checkNewEvent, refusalFor, type EventField } from "@/lib/rules/newEvent";

// "ready" with errors: refused, a message by each field (what was typed stays, it lives in the form).
// "ready" with `message`: OnPlan did not create it, nothing was saved.
// "not_connected" also when OnPlan answers account_not_linked (the local link is removed).
// "published": saved → the form opens the listing with the confirmation.
// "back_to_listing": sold, removed or not mine meanwhile → the form opens the listing, with no message.
// "not_connected": OnPlan was disconnected meanwhile → the explanation and the link, no form.
// "failed": anything unexpected → the shared ErrorScreen with "Try again".
// The action never redirects: the form navigates, so it can also catch a lost connection and keep what was typed.
export type CreateEventState = {
  status: "ready" | "published" | "back_to_listing" | "not_connected" | "failed";
  errors: Partial<Record<EventField, string>>;
  message?: string;
};

export async function createEventAction(listingId: string, _prev: CreateEventState, form: FormData): Promise<CreateEventState> {
  const input = {
    kind: String(form.get("kind") ?? ""),
    title: String(form.get("title") ?? ""),
    date: String(form.get("date") ?? ""),
    time: String(form.get("time") ?? ""),
    place: String(form.get("place") ?? ""),
    description: String(form.get("description") ?? ""),
  };
  const checked = checkNewEvent(input, new Date());
  if (!checked.ok) return { status: "ready", errors: checked.errors };

  let result: Awaited<ReturnType<typeof publishEvent>>;
  try {
    const [userId, sellerId] = await Promise.all([currentUserId(), currentProfileId()]);
    if (!userId || !sellerId) return { status: "failed", errors: {} };
    result = await publishEvent(userId, sellerId, listingId, checked.event);
  } catch {
    return { status: "failed", errors: {} };
  }

  if (result === "not_linked") {
    revalidatePath("/", "layout");
    return { status: "not_connected", errors: {} };
  }
  if (typeof result === "object") {
    const r = refusalFor(result.refusal);
    if (!r) return { status: "failed", errors: {} };
    if ("field" in r) return { status: "ready", errors: { [r.field]: r.message } };
    if ("notConnected" in r) return { status: "not_connected", errors: {} };
    return { status: "back_to_listing", errors: {} };
  }
  if (result !== "published") {
    const message = failureMessage(result);
    return message ? { status: "ready", errors: {}, message } : { status: "failed", errors: {} };
  }

  updateTag(EVENTS_TAG);
  revalidatePath("/", "layout"); // the listing and version pages, /events, and the Events tab count
  return { status: "published", errors: {} };
}
