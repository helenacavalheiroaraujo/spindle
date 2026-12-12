"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { eventsPageData } from "@/app/actions";
import type { EventCell, EventsPage } from "@/lib/rules/eventsPage";
import { ErrorScreen } from "@/components/ErrorScreen";
import { LoadingMask } from "@/components/LoadingMask";

// Story 45 · The Events page below the header: headline, filters by type, the next event as a wide card,
// then one cell per event (DECISIONS 2026-12-12, option B; docs/design/events-page-option-b.html).
// Loaded on its own, with the shared loading mask and error screen (SPEC · Shared rules).
// Phone: one column. Desktop: the cells in two columns.

type State = { kind: "loading" } | { kind: "error" } | { kind: "ready"; page: EventsPage };

const JOIN_NOTE = "join-note";

function Cover({ src, className }: { src: string; className: string }) {
  // The plain sand block shows when there is no cover image to load.
  return <img src={src} alt="" className={`aspect-square rounded-md bg-sand object-cover ${className}`} />;
}

function Cell({ c }: { c: EventCell }) {
  return (
    <li className="grid grid-cols-[92px_minmax(0,1fr)] gap-3.5 border-t border-line py-5 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-6 lg:py-7">
      <Cover src={c.coverUrl} className="w-full" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-navy/70">{c.kind}</p>
        <h2 className="mt-0.5 mb-1 font-heading text-[21px] leading-tight lg:text-[28px]">{c.title}</h2>
        <p className="grid text-sm text-navy/80 lg:text-[15px]">
          <time dateTime={c.startsAt}>{c.when}</time>
          <span>{c.place}</span>
        </p>
        <Link href={c.recordHref} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 lg:text-[15px]">
          See the record
        </Link>
        <div className="lg:flex lg:items-baseline lg:justify-between">
          <p className="text-sm font-semibold lg:text-[15px]">{c.going}</p>
          <button
            type="button"
            disabled
            aria-describedby={JOIN_NOTE}
            className="min-h-11 text-left text-sm font-semibold text-navy/45 underline underline-offset-4 lg:text-[15px]"
          >
            See more and join on OnPlan
          </button>
        </div>
      </div>
    </li>
  );
}

export function EventsList({ type }: { type?: string }) {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    setState({ kind: "loading" });
    eventsPageData(type)
      .then((page) => current && setState({ kind: "ready", page }))
      .catch(() => current && setState({ kind: "error" }));
    return () => {
      current = false;
    };
  }, [type, attempt]);

  const page = state.kind === "ready" ? state.page : null;
  const next = page?.next ?? null;

  return (
    <div className="relative">
      <section className="pt-6 pb-6 lg:pt-10 lg:pb-8">
        <h1 className="font-heading text-[46px] leading-[0.95] lg:text-[72px]">Hear it before you buy</h1>
        <p className="mt-3 text-navy/70 lg:text-lg">Sellers play their copy for you. Listen first, then decide.</p>
      </section>

      {state.kind === "loading" && (
        <div className="relative min-h-64">
          <LoadingMask label="Loading events…" />
        </div>
      )}
      {state.kind === "error" && (
        <ErrorScreen message="We couldn't load the events. Check your connection." onRetry={() => setAttempt((n) => n + 1)} />
      )}

      {/* DECISIONS 2026-12-12 · Option B: the filters sit above the "Next" card, so choosing one visibly changes it too. */}
      {page && page.filters.length > 0 && (
        <div className="border-b border-line lg:flex lg:items-baseline lg:justify-between">
          <nav aria-label="Event types" className="flex gap-5 overflow-x-auto whitespace-nowrap lg:gap-7">
            {page.filters.map((f) => (
              <Link
                key={f.id}
                href={f.href}
                aria-current={f.id === page.chosen ? "page" : undefined}
                className={`inline-flex min-h-11 items-center font-semibold ${
                  f.id === page.chosen ? "text-navy shadow-[inset_0_-2px_0_currentColor]" : "text-navy/70"
                }`}
              >
                {f.label}
              </Link>
            ))}
          </nav>
          <p className="pt-1 pb-2 text-[13px] italic text-navy/70 lg:text-sm">Illustrative data</p>
        </div>
      )}

      {next && (
        <section
          aria-label="Next event"
          className="mt-5 grid grid-cols-[96px_minmax(0,1fr)] gap-4 rounded-2xl border border-[#d9ccb2] bg-[#ece3d1] p-4 lg:grid-cols-[160px_minmax(0,1fr)_auto] lg:items-center lg:gap-6 lg:p-5"
        >
          <Cover src={next.coverUrl} className="w-full" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-navy/70">Next · {next.kind}</p>
            <h2 className="mt-0.5 mb-1 font-heading text-[24px] leading-tight lg:text-[34px]">{next.title}</h2>
            <p className="grid text-sm text-navy/80 lg:text-[15px]">
              <time dateTime={next.startsAt}>{next.when}</time>
              <span>{next.place}</span>
            </p>
            <p className="mt-1 text-sm font-semibold lg:text-[15px]">{next.going}</p>
          </div>
          <div className="col-span-2 flex flex-wrap items-center gap-x-6 lg:col-span-1 lg:flex-col lg:items-end">
            <Link href={next.recordHref} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 lg:text-[15px]">
              See the record
            </Link>
            <button
              type="button"
              disabled
              aria-describedby={JOIN_NOTE}
              className="min-h-11 text-left text-sm font-semibold text-navy/45 underline underline-offset-4 lg:text-[15px]"
            >
              See more and join on OnPlan
            </button>
          </div>
        </section>
      )}

      {page && page.cells.length > 0 && (
        <ul aria-label="Upcoming events" className="mt-4 lg:grid lg:grid-cols-2 lg:gap-x-14">
          {page.cells.map((c) => (
            <Cell key={c.id} c={c} />
          ))}
        </ul>
      )}

      {page && !next && (
        <div className="rounded-2xl border border-line bg-sand p-4">
          <h2 className="font-heading text-xl">Nothing coming up yet</h2>
          <p className="mt-1 text-sm">Sellers announce listening sessions and demonstrations on OnPlan. They&apos;ll show up here.</p>
          <p className="mt-2 text-[13px] italic text-navy/70">Illustrative data</p>
        </div>
      )}

      {next && (
        <p id={JOIN_NOTE} className="mt-2 border-t border-line pt-4 text-[13px] text-navy/70 lg:text-sm">
          Joining opens once Spindle and OnPlan are connected.
        </p>
      )}
    </div>
  );
}
