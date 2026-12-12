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
// compact (recommendation page, desktop only; owner's choice 12 Dec 2026): the same content in one bordered list of
// short rows, "See more and join on OnPlan" as a small off link, and its line once under the list. Phone keeps the card.

type State = { kind: "loading" } | { kind: "error" } | { kind: "ready"; cards: EventCard[] };

export function ListingEvents({
  versionId,
  className = "",
  hideWhenEmpty = false,
  compact = false,
}: {
  versionId: string;
  className?: string;
  hideWhenEmpty?: boolean;
  compact?: boolean;
}) {
  // Desktop-only classes for the compact form; empty strings leave the approved card as it is.
  const c = (classes: string) => (compact ? classes : "");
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
          <ul
            aria-label="Upcoming events"
            className={`grid gap-3 ${c("lg:gap-0 lg:divide-y lg:divide-line lg:rounded-2xl lg:border lg:border-line lg:bg-white")}`}
          >
            {state.cards.map((c2) => (
              <li
                key={c2.id}
                className={`grid gap-2.5 rounded-2xl border border-line bg-white p-4 ${c("lg:gap-1 lg:rounded-none lg:border-0 lg:bg-transparent")}`}
              >
                <span className="justify-self-start rounded-full border border-line bg-sand px-2.5 py-0.5 text-xs font-semibold">{c2.kind}</span>
                <h3 className={`font-heading text-xl leading-tight ${c("lg:text-lg")}`}>{c2.title}</h3>
                <p className="grid text-sm">
                  <time dateTime={c2.startsAt}>{c2.when}</time>
                  <span>{c2.place}</span>
                  <span className={`font-semibold ${c("lg:hidden")}`}>{c2.going}</span>
                </p>
                <div className={c("lg:flex lg:items-baseline lg:justify-between lg:gap-3")}>
                  {compact && <span className="hidden text-sm font-semibold lg:inline">{c2.going}</span>}
                  <button
                    type="button"
                    disabled
                    aria-describedby={`join-note-${c2.id}`}
                    className={`min-h-12 w-full rounded-full bg-line px-6 font-semibold text-navy/60 ${c("lg:min-h-0 lg:w-auto lg:rounded-none lg:bg-transparent lg:px-0 lg:text-sm lg:underline")}`}
                  >
                    See more and join on OnPlan
                  </button>
                </div>
                <p id={`join-note-${c2.id}`} className={`text-sm text-navy/70 ${c("lg:hidden")}`}>
                  Joining opens once Spindle and OnPlan are connected.
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
      {compact && state.kind === "ready" && state.cards.length > 0 && (
        <p className="mt-2 hidden text-sm text-navy/70 lg:block">Joining opens once Spindle and OnPlan are connected.</p>
      )}
      <p className="mt-2 text-sm text-navy/70">Illustrative data</p>
    </section>
  );
}
