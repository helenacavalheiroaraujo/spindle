"use client";
import { useEffect, useState } from "react";
import { versionEventCards } from "@/app/actions";
import type { EventCard } from "@/lib/rules/listingEvents";
import { ErrorScreen } from "./ErrorScreen";
import { LoadingMask } from "./LoadingMask";

// Stories 41 and 48 · "Hear it before you buy": the events of a pressing, on its version page and on
// each of its listing pages (the same events, in the same order). Loaded on its own, with its own loading mask
// and error screen (SPEC · Shared rules), so a failure only affects this area and Buy keeps working.
// Card and empty state: docs/design/events-approved.html (approved 11 Dec 2026).
// Story 53 · on the recommendation page, hideWhenEmpty: no upcoming events → no area at all (no empty state).

type State = { kind: "loading" } | { kind: "error" } | { kind: "ready"; cards: EventCard[] };

export function ListingEvents({
  versionId,
  className = "",
  hideWhenEmpty = false,
}: {
  versionId: string;
  className?: string;
  hideWhenEmpty?: boolean;
}) {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    setState({ kind: "loading" });
    versionEventCards(versionId)
      .then((cards) => current && setState({ kind: "ready", cards }))
      .catch(() => current && setState({ kind: "error" }));
    return () => {
      current = false;
    };
  }, [versionId, attempt]);

  if (hideWhenEmpty && state.kind === "ready" && state.cards.length === 0) return null;

  return (
    <section aria-labelledby="hear-it" className={className}>
      <h2 id="hear-it" className="font-heading text-2xl">Hear it before you buy</h2>
      <div className={`relative mt-2 ${state.kind === "loading" ? "min-h-32" : ""}`}>
        {state.kind === "loading" && <LoadingMask label="Loading events…" />}
        {state.kind === "error" && (
          <ErrorScreen message="We couldn't load the events. Check your connection." onRetry={() => setAttempt((n) => n + 1)} />
        )}
        {state.kind === "ready" && state.cards.length === 0 && (
          <div className="rounded-2xl border border-line bg-sand p-4">
            <h3 className="font-heading text-xl">Nothing coming up yet</h3>
            <p className="mt-1 text-sm">Sellers announce listening sessions and demonstrations on OnPlan. They&apos;ll show up here.</p>
          </div>
        )}
        {state.kind === "ready" && state.cards.length > 0 && (
          <ul aria-label="Upcoming events" className="grid gap-3">
            {state.cards.map((c) => (
              <li key={c.id} className="grid gap-2.5 rounded-2xl border border-line bg-white p-4">
                <span className="justify-self-start rounded-full border border-line bg-sand px-2.5 py-0.5 text-xs font-semibold">{c.kind}</span>
                <h3 className="font-heading text-xl leading-tight">{c.title}</h3>
                <p className="grid text-sm">
                  <time dateTime={c.startsAt}>{c.when}</time>
                  <span>{c.place}</span>
                  <span className="font-semibold">{c.going}</span>
                </p>
                <button
                  type="button"
                  disabled
                  aria-describedby={`join-note-${c.id}`}
                  className="min-h-12 rounded-full bg-line px-6 font-semibold text-navy/60"
                >
                  See more and join on OnPlan
                </button>
                <p id={`join-note-${c.id}`} className="text-sm text-navy/70">
                  Joining opens once Spindle and OnPlan are connected.
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-2 text-sm text-navy/70">Illustrative data</p>
    </section>
  );
}
