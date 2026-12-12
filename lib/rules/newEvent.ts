// Story 40 · An event about my pressing: who can open the form, the form's checks, Lisbon time, and the
// message for each refusal of create_listing_event (0017_create_cancel_event.sql).
// Covered by tests/unit/newEvent.test.ts. Texts from docs/design/event-form-approved.html and the story.
import type { ListingEventKind } from "./listingEvents";

export const TITLE_MAX = 80;
export const PLACE_MAX = 120;
export const DESCRIPTION_MAX = 500;

export const KIND_OPTIONS: { value: ListingEventKind; label: string }[] = [
  { value: "listening_session", label: "Listening session" },
  { value: "demonstration", label: "Demonstration" },
];

// From the design.
export const PAST_MESSAGE = "Choose a date and time that has not passed.";
// From the story (finding #90).
export const DUPLICATE_MESSAGE = "You already have an event for this pressing at this time.";

export const MESSAGES = {
  kind: "Choose a type.",
  title: "Enter a title.",
  titleLong: `Use at most ${TITLE_MAX} characters.`,
  date: "Enter a date.",
  time: "Enter a start time.",
  place: "Enter a place.",
  placeLong: `Use at most ${PLACE_MAX} characters.`,
  descriptionLong: `Use at most ${DESCRIPTION_MAX} characters.`,
} as const;

// ---------------------------------------------------------------------------------------------------------
// Who sees the button and who gets the form.

export type ListingForEvent = { sellerId: string; status: "on_sale" | "sold" | "removed" };

// The "Create a listening event" button: only on my own listing while it is on sale.
export function showCreateEvent(listing: ListingForEvent, myProfileId: string | null): boolean {
  return myProfileId !== null && listing.sellerId === myProfileId && listing.status === "on_sale";
}

export type EventFormAccess = "login" | "back_to_listing" | "not_connected" | "form";

// The form's own page (/listings/{id}/events/new). Signed out → log in (existing behaviour). A listing that
// is missing, sold, removed or someone else's → back to the listing page, with no message (finding #88).
// Not connected to OnPlan → the explanation and the link, no form.
export function eventFormAccess(
  listing: ListingForEvent | null,
  myProfileId: string | null,
  signedIn: boolean,
  onplanConnected: boolean,
): EventFormAccess {
  if (!signedIn) return "login";
  if (!listing || !showCreateEvent(listing, myProfileId)) return "back_to_listing";
  return onplanConnected ? "form" : "not_connected";
}

// ---------------------------------------------------------------------------------------------------------
// Lisbon time.

const LISBON_PARTS = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// How far Lisbon is ahead of UTC at this instant, in ms (0 in winter, 1 h in summer).
function lisbonOffset(ms: number): number {
  const p = Object.fromEntries(LISBON_PARTS.formatToParts(new Date(ms)).map((x) => [x.type, Number(x.value)]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(ms / 60000) * 60000;
}

// "2026-12-20" + "18:00" typed as Lisbon time → the instant, as ISO in UTC. Null if either is not a real
// date or time, or the time does not exist in Lisbon (the hour skipped when the clocks go forward).
export function lisbonToIso(date: string, time: string): string | null {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^(\d{2}):(\d{2})$/.exec(time);
  if (!d || !t) return null;
  const [y, mo, da, h, mi] = [+d[1], +d[2], +d[3], +t[1], +t[2]];
  if (h > 23 || mi > 59) return null;
  const wall = Date.UTC(y, mo - 1, da, h, mi);
  const check = new Date(wall);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== da) return null;
  let ms = wall - lisbonOffset(wall);
  ms = wall - lisbonOffset(ms);
  if (ms + lisbonOffset(ms) !== wall) return null;
  return new Date(ms).toISOString();
}

// ---------------------------------------------------------------------------------------------------------
// The form's checks.

export type EventInput = {
  kind: string;
  title: string;
  date: string; // "YYYY-MM-DD", as <input type="date"> gives it
  time: string; // "HH:MM", as <input type="time"> gives it
  place: string;
  description: string;
};

export type EventField = "kind" | "title" | "date" | "time" | "place" | "description";

export type NewEvent = {
  kind: ListingEventKind;
  title: string;
  startsAt: string; // ISO, UTC
  place: string;
  description: string | null;
};

export type EventCheck = { ok: true; event: NewEvent } | { ok: false; errors: Partial<Record<EventField, string>> };

// Characters as the database counts them (an emoji is one).
const chars = (s: string) => [...s].length;

// Type, title, date, start time and place are required; description optional. Limits 80 / 120 / 500, counted
// after the spaces around the text are taken off. A start that is now or earlier is refused, with the message
// under the start time. Every field with a problem gets its own message.
export function checkNewEvent(input: EventInput, now: Date): EventCheck {
  const errors: Partial<Record<EventField, string>> = {};
  const title = input.title.trim();
  const place = input.place.trim();
  const description = input.description.trim();

  const kind = KIND_OPTIONS.find((k) => k.value === input.kind)?.value;
  if (!kind) errors.kind = MESSAGES.kind;

  if (!title) errors.title = MESSAGES.title;
  else if (chars(title) > TITLE_MAX) errors.title = MESSAGES.titleLong;

  if (!place) errors.place = MESSAGES.place;
  else if (chars(place) > PLACE_MAX) errors.place = MESSAGES.placeLong;

  if (chars(description) > DESCRIPTION_MAX) errors.description = MESSAGES.descriptionLong;

  let startsAt: string | null = null;
  if (!input.date) errors.date = MESSAGES.date;
  if (!input.time) errors.time = MESSAGES.time;
  if (input.date && input.time) {
    startsAt = lisbonToIso(input.date, input.time);
    if (!startsAt) errors.time = PAST_MESSAGE;
    else if (new Date(startsAt).getTime() <= now.getTime()) errors.time = PAST_MESSAGE;
  }

  if (Object.keys(errors).length > 0 || !kind || !startsAt) return { ok: false, errors };
  return { ok: true, event: { kind, title, startsAt, place, description: description || null } };
}

// ---------------------------------------------------------------------------------------------------------
// What the seller sees when the database refuses (a refusal the form could not foresee, or a race).

export type SaveRefusal = { field: "time"; message: string } | { backToListing: true } | { notConnected: true };

export function refusalFor(code: string): SaveRefusal | null {
  switch (code) {
    case "starts_in_past":
      return { field: "time", message: PAST_MESSAGE };
    case "duplicate_event":
      return { field: "time", message: DUPLICATE_MESSAGE };
    case "not_your_listing":
    case "listing_not_on_sale":
      return { backToListing: true };
    case "onplan_not_connected":
      return { notConnected: true };
    default:
      return null; // anything else: the shared ErrorScreen with "Try again"
  }
}
