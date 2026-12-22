// Story 55 · My events reach OnPlan: what each OnPlan answer means, and the messages the seller sees.
// Covered by tests/unit/onplanAnswer.test.ts. Endpoints and errors: docs/assignment-3/api-contract-v1.md.

export const REFUSED_CODE = "This code is wrong, expired or already used. Generate a new one in OnPlan.";
export const ALREADY_LINKED = "This account is already connected to another OnPlan account.";
export const TOO_MANY = "Too many attempts. Wait a minute and try again.";
export const NO_ANSWER = "OnPlan did not answer, so we cannot confirm the change. Try again.";

// status null: no answer within the timeout, or the connection failed.
export type OnplanAnswer = { status: number | null; body: unknown };

// "failed": anything the story has no message for → the shared ErrorScreen.
export type Failure = "no_answer" | "too_many" | "failed";

export function failureMessage(f: Failure): string | null {
  if (f === "no_answer") return NO_ANSWER;
  return f === "too_many" ? TOO_MANY : null;
}

const object = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const errorCode = (a: OnplanAnswer) => object(object(a.body).error).code;

function failure(a: OnplanAnswer): Failure {
  if (a.status === null || a.status >= 500) return "no_answer";
  return a.status === 429 ? "too_many" : "failed";
}

const notLinked = (a: OnplanAnswer) => a.status === 403 && errorCode(a) === "account_not_linked";

export type OnplanUser = { id: number; username: string }; // username as Spindle shows it: with "@"

// POST /account-links
export function connectOutcome(a: OnplanAnswer): { user: OnplanUser } | "invalid_code" | "already_linked" | Failure {
  if (a.status === 200) {
    const user = object(object(a.body).onplan_user);
    const name = typeof user.username === "string" ? user.username.replace(/^@/, "") : "";
    if (Number.isInteger(user.id) && /^\S+$/.test(name)) return { user: { id: user.id as number, username: `@${name}` } };
    return "failed";
  }
  if (a.status === 422 && errorCode(a) === "invalid_code") return "invalid_code";
  if (a.status === 409) return "already_linked";
  return failure(a);
}

// POST /events
export function createOutcome(a: OnplanAnswer): { eventId: string } | "not_linked" | Failure {
  if (a.status === 201) {
    const id = object(a.body).id;
    return Number.isInteger(id) ? { eventId: String(id) } : "failed";
  }
  return notLinked(a) ? "not_linked" : failure(a);
}

export type SameEventQuery = { versionId: string; date: string; time: string };

// GET /events?record= : the id of an event with the same version, date and start time that Spindle does not
// have saved yet (a create that got no answer). Events already saved belong to someone's Spindle event.
export function sameEventOutcome(a: OnplanAnswer, q: SameEventQuery, saved: ReadonlySet<string>): { eventId: string | null } | Failure {
  if (a.status !== 200) return failure(a);
  const data = object(a.body).data;
  if (!Array.isArray(data)) return "failed";
  const found = data.map(object).find((e) => {
    const record = object(e.record);
    return (
      record.source === "spindle" &&
      record.ref === q.versionId &&
      e.date === q.date &&
      e.start_time === q.time &&
      Number.isInteger(e.id) &&
      !saved.has(String(e.id))
    );
  });
  return { eventId: found ? String(found.id) : null };
}

// DELETE /events/{id} and DELETE /account-links/{id}. 404 = it is already gone, so it counts as done.
export function removeOutcome(a: OnplanAnswer): "done" | "not_linked" | Failure {
  if (a.status === 204 || a.status === 404) return "done";
  return notLinked(a) ? "not_linked" : failure(a);
}

// The date and start time of an instant, in Lisbon, as the API takes them ("YYYY-MM-DD", "HH:MM").
export function lisbonDateTime(iso: string): { date: string; time: string } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Lisbon",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date(iso))
      .map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
