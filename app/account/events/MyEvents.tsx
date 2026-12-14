"use client";
// Story 40 · the list in the Events tab. Each card has a status band on top ("[status] · [day date] · [time]"), then the
// record's cover, the title, the place and "[album] · [version] · [type]". Published and not started: navy border and an
// outlined "Cancel event", which asks first. Cancelled: dashed border, grey cover. Past: plain. Cancelled and past have no
// button. Text is always at full strength and the status is a word, never colour alone.
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ErrorScreen } from "@/components/ErrorScreen";
import { LoadingMask } from "@/components/LoadingMask";
import type { MyEventRow } from "@/lib/rules/accountEvents";
import { cancelEventAction, type CancelEventState } from "../actions";

export function MyEvents({ rows }: { rows: MyEventRow[] }) {
  // Desktop: the list takes the height left under the tabs, then scrolls by itself.
  return (
    <ul aria-label="Your events" className="mt-3 grid gap-3 lg:max-h-[calc(100dvh-17rem)] lg:overflow-y-auto">
      {rows.map((r) => (
        <EventRow key={r.id} row={r} />
      ))}
    </ul>
  );
}

const initial: CancelEventState = { status: "ready" };

// The card's look for each status (status band, chosen 14 Dec 2026). No traffic-light colours.
const LOOK = {
  Published: { card: "border-2 border-navy bg-white", band: "bg-navy text-cream" },
  Cancelled: { card: "border-2 border-dashed border-brown bg-cream", band: "bg-sand text-brown" },
  Past: { card: "border border-line bg-white/70", band: "bg-line text-navy" },
} as const;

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
    <li aria-label={row.title} className={`relative overflow-hidden rounded-2xl ${LOOK[row.pill].card}`}>
      {pending && <LoadingMask label="Cancelling…" />}
      <p className={`px-4 py-2 font-semibold ${LOOK[row.pill].band}`}>
        {row.pill} · <time dateTime={row.startsAt}>{row.when}</time>
      </p>
      <div className="grid grid-cols-[5.5rem_1fr] items-center gap-x-4 p-4 lg:grid-cols-[5.5rem_1fr_auto]">
        {row.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={row.coverUrl}
            alt=""
            className={`h-22 w-22 rounded-lg border border-line object-cover ${row.pill === "Cancelled" ? "grayscale" : ""}`}
          />
        ) : (
          <span aria-hidden className="h-22 w-22 rounded-lg border border-line bg-line" />
        )}
        <div className="min-w-0">
          <h2 className="font-heading text-2xl leading-tight">{row.title}</h2>
          <p className="mt-1">{row.place}</p>
          <p>
            {row.record} · {row.kind}
          </p>
        </div>
        {row.canCancel && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="col-span-full mt-3 min-h-11 justify-self-start rounded-full border border-navy bg-white px-5 font-semibold lg:col-span-1 lg:mt-0"
          >
            Cancel event
          </button>
        )}
      </div>

      {state.error && (
        <p role="alert" className="px-4 pb-4 text-sm font-medium text-red-800">{state.error}</p>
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
