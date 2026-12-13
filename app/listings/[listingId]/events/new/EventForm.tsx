"use client";
// Story 40 · the event form (docs/design/event-form-approved.html): Type (two pills, Listening session chosen first),
// Title, Date and Start time side by side, Place, Description (optional), "Publish event". Every check is the rule in
// lib/rules/newEvent.ts, run by the server action; the form only shows its messages, each by its field.
// The values live here, so they stay as typed after a refusal and after "Try again" (a form action empties its fields).
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorScreen } from "@/components/ErrorScreen";
import { LoadingMask } from "@/components/LoadingMask";
import { KIND_OPTIONS, type EventField } from "@/lib/rules/newEvent";
import { createEventAction, type CreateEventState } from "./actions";
import { NotConnected, type EventPreview } from "./NotConnected";

const initial: CreateEventState = { status: "ready", errors: {} };
const FIELD = "mt-1 min-h-12 w-full rounded-2xl border bg-white/70 px-4";

export function EventForm({ listingId, preview }: { listingId: string; preview: EventPreview }) {
  const router = useRouter();
  // A lost connection rejects the call: it becomes "failed" here, so the form (and what was typed) stays.
  const [state, action, pending] = useActionState(
    (prev: CreateEventState, form: FormData) => createEventAction(listingId, prev, form).catch((): CreateEventState => ({ status: "failed", errors: {} })), // a new object each time: "Try again" works twice
    initial,
  );
  const [dismissed, setDismissed] = useState<CreateEventState | null>(null);
  const [values, setValues] = useState({ kind: "listening_session", title: "", date: "", time: "", place: "", description: "" });
  const set = (field: EventField) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [field]: e.target.value }));
  const errors = state.errors;
  // A start in the past (or taken) is about the date and the time together: both fields are marked.
  const whenError = errors.date ?? errors.time;
  const border = (bad: boolean) => (bad ? "border-red-700" : "border-line");
  const described = (field: EventField, id = `${field}-error`) => (errors[field] ? { "aria-invalid": true, "aria-describedby": id } : {});

  // Published: the listing with "Event published". Sold, removed or not mine meanwhile: the listing, no message.
  useEffect(() => {
    if (state.status === "published") router.replace(`/listings/${listingId}?event=published`);
    if (state.status === "back_to_listing") router.replace(`/listings/${listingId}`);
  }, [state, router, listingId]);

  if (state.status === "not_connected") return <NotConnected {...preview} />;
  if (state.status === "failed" && dismissed !== state) {
    return (
      <div className="mt-5">
        <ErrorScreen message="We couldn't publish the event. Check your connection." onRetry={() => setDismissed(state)} />
      </div>
    );
  }

  return (
    <form action={action} noValidate aria-label="New event" className="relative mt-2">
      {(pending || state.status === "published" || state.status === "back_to_listing") && <LoadingMask label="Publishing…" />}

      <fieldset className="mt-4" {...(errors.kind ? { "aria-describedby": "kind-error" } : {})}>
        <legend className="font-medium">Type</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {KIND_OPTIONS.map((k) => (
            <label key={k.value} className="cursor-pointer">
              <input type="radio" name="kind" value={k.value} checked={values.kind === k.value} onChange={set("kind")} className="peer sr-only" />
              <span className="flex min-h-12 items-center rounded-full border border-navy px-4 font-semibold peer-checked:bg-navy peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                {k.label}
              </span>
            </label>
          ))}
        </div>
        {errors.kind && <p id="kind-error" className="mt-1 text-sm font-medium text-red-800">{errors.kind}</p>}
      </fieldset>

      <div className="mt-4">
        <label htmlFor="title" className="block font-medium">Title</label>
        <input id="title" name="title" value={values.title} onChange={set("title")} autoComplete="off" {...described("title")} className={`${FIELD} ${border(!!errors.title)}`} />
        {errors.title && <p id="title-error" className="mt-1 text-sm font-medium text-red-800">{errors.title}</p>}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="date" className="block font-medium">Date</label>
          <input id="date" name="date" type="date" value={values.date} onChange={set("date")} {...(whenError ? { "aria-invalid": true, "aria-describedby": "when-error" } : {})} className={`${FIELD} ${border(!!whenError)}`} />
        </div>
        <div>
          <label htmlFor="time" className="block font-medium">Start time</label>
          <input id="time" name="time" type="time" value={values.time} onChange={set("time")} {...(whenError ? { "aria-invalid": true, "aria-describedby": "when-error" } : {})} className={`${FIELD} ${border(!!whenError)}`} />
        </div>
      </div>
      {whenError && (
        <p id="when-error" className="mt-1 text-sm font-medium text-red-800">
          {[errors.date, errors.time].filter(Boolean).join(" ")}
        </p>
      )}

      <div className="mt-4">
        <label htmlFor="place" className="block font-medium">Place</label>
        <input id="place" name="place" value={values.place} onChange={set("place")} autoComplete="off" {...described("place")} className={`${FIELD} ${border(!!errors.place)}`} />
        {errors.place && <p id="place-error" className="mt-1 text-sm font-medium text-red-800">{errors.place}</p>}
      </div>

      <div className="mt-4">
        <label htmlFor="description" className="block font-medium">Description (optional)</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={values.description}
          onChange={set("description")}
          {...described("description")}
          className={`${FIELD} py-3 ${border(!!errors.description)}`}
        />
        {errors.description && <p id="description-error" className="mt-1 text-sm font-medium text-red-800">{errors.description}</p>}
      </div>

      {state.message && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-800">{state.message}</p>
      )}

      <button type="submit" disabled={pending} className="mt-5 min-h-12 w-full rounded-full bg-navy px-6 font-semibold text-cream lg:w-auto">
        Publish event
      </button>
    </form>
  );
}
