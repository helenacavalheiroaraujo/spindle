"use client";
// Story 40 · the list in the Events tab. Each row: the record's cover, "[type] · [status]", the title, "[album] · [version]",
// "[day date] · [time] · [place]". Published and not started: an outlined "Cancel event", which asks first.
// Cancelled and past rows are greyed, with their word and no button: the status is never colour alone.
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorScreen } from "@/components/ErrorScreen";
import { LoadingMask } from "@/components/LoadingMask";
import type { MyEventRow } from "@/lib/rules/accountEvents";
import { cancelEventAction, type CancelEventState } from "../actions";

export function MyEvents({ rows }: { rows: MyEventRow[] }) {
  return (
    <ul aria-label="Your events" className="mt-2 grid gap-2.5 lg:max-w-2xl">
      {rows.map((r) => (
        <EventRow key={r.id} row={r} />
      ))}
    </ul>
  );
}

const initial: CancelEventState = { status: "ready" };

function EventRow({ row }: { row: MyEventRow }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(cancelEventAction.bind(null, row.id), initial);
  const [dismissed, setDismissed] = useState<CancelEventState | null>(null);
  const [confirming, setConfirming] = useState(false);

  // Already cancelled or started meanwhile: the list refreshes to the real status.
  useEffect(() => {
    if (state.status === "refused") router.refresh();
    if (state.status === "not_linked") router.push("/account/details"); // "Connect OnPlan" (story 55)
  }, [state, router]);

  if (state.status === "failed" && dismissed !== state) {
    return (
      <li>
        <ErrorScreen message="We couldn't cancel the event. Check your connection." onRetry={() => setDismissed(state)} />
      </li>
    );
  }

  return (
    <li
      aria-label={row.title}
      className={`relative grid grid-cols-[3.5rem_1fr] gap-x-3 rounded-2xl border border-line bg-white/70 p-3.5 lg:grid-cols-[3.5rem_1fr_auto] lg:items-center ${row.greyed ? "opacity-60" : ""}`}
    >
      {pending && <LoadingMask label="Cancelling…" />}
      {row.coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={row.coverUrl} alt="" className="h-14 w-14 rounded-lg border border-line object-cover" />
      ) : (
        <span aria-hidden className="h-14 w-14 rounded-lg border border-line bg-line" />
      )}
      <div className="min-w-0">
        <p className="text-sm text-navy/70">
          {row.kind} ·{" "}
          <span className="inline-block rounded-full border border-line px-2 text-xs font-semibold text-navy">{row.pill}</span>
        </p>
        <h2 className="font-heading text-xl leading-tight">{row.title}</h2>
        <p className="text-sm text-navy/70">
          {row.record}
          <span className="hidden lg:inline"> · </span>
          <span className="block lg:inline">
            <time dateTime={row.startsAt}>{row.when}</time> · {row.place}
          </span>
        </p>
      </div>
      {row.canCancel && (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="col-start-2 mt-2 min-h-11 justify-self-start rounded-full border border-navy px-5 font-semibold lg:col-start-3 lg:mt-0"
        >
          Cancel event
        </button>
      )}

      {state.error && (
        <p role="alert" className="col-span-full mt-2 text-sm font-medium text-red-800">{state.error}</p>
      )}

      {confirming && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 px-4">
          <form
            action={action}
            onSubmit={() => setConfirming(false)}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`cancel-title-${row.id}`}
            className="w-full max-w-sm rounded-3xl bg-cream p-6"
          >
            <h2 id={`cancel-title-${row.id}`} className="font-heading text-3xl">Cancel this event?</h2>
            <p className="mt-1 text-sm text-navy/70">People who planned to go will no longer see it.</p>
            <div className="mt-5 flex gap-3">
              <button type="button" autoFocus onClick={() => setConfirming(false)} className="min-h-12 flex-1 rounded-full border border-navy px-4 font-semibold">
                Keep it
              </button>
              <button type="submit" className="min-h-12 flex-1 rounded-full bg-navy px-4 font-semibold text-cream">
                Cancel event
              </button>
            </div>
          </form>
        </div>
      )}
    </li>
  );
}
