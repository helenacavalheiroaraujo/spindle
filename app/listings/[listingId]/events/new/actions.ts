"use server";
// "Publish event" (story 40): checks the form with the rule, then create_listing_event saves it, all or nothing.
// Published at once (no draft); local only, nothing is sent to OnPlan in this phase.
import { revalidatePath } from "next/cache";
import { currentProfileId } from "@/lib/db/profiles";
import { createListingEvent } from "@/lib/db/listingEvents";
import { checkNewEvent, refusalFor, type EventField } from "@/lib/rules/newEvent";

// "ready" with errors: refused, a message by each field (what was typed stays, it lives in the form).
// "published": saved → the form opens the listing with the confirmation.
// "back_to_listing": sold, removed or not mine meanwhile → the form opens the listing, with no message.
// "not_connected": OnPlan was disconnected meanwhile → the explanation and the link, no form.
// "failed": anything unexpected → the shared ErrorScreen with "Try again".
// The action never redirects: the form navigates, so it can also catch a lost connection and keep what was typed.
export type CreateEventState = {
  status: "ready" | "published" | "back_to_listing" | "not_connected" | "failed";
  errors: Partial<Record<EventField, string>>;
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

  let result: Awaited<ReturnType<typeof createListingEvent>>;
  try {
    const sellerId = await currentProfileId();
    if (!sellerId) return { status: "failed", errors: {} };
    result = await createListingEvent(sellerId, listingId, checked.event);
  } catch {
    return { status: "failed", errors: {} };
  }

  if ("refusal" in result) {
    const r = refusalFor(result.refusal);
    if (!r) return { status: "failed", errors: {} };
    if ("field" in r) return { status: "ready", errors: { [r.field]: r.message } };
    if ("notConnected" in r) return { status: "not_connected", errors: {} };
    return { status: "back_to_listing", errors: {} };
  }

  revalidatePath("/", "layout"); // the listing and version pages, /events, and the Events tab count
  return { status: "published", errors: {} };
}
