"use client";
// The Artists panel (story 51). Design: docs/design/artists-panel-approved.html (option C). Opened by "Artists" in the
// desktop menu or in the phone drawer; a strip under the header, over the page. Closes with Esc, a click or tap outside,
// another click on "Artists" (desktop), or when an artist is chosen. The focus goes back to what opened it.
// The rule (order, pills, counts) is lib/rules/artistsPanel; this file only shows what it returns.
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { loadArtistsPanel } from "@/app/actions";
import { ALL, artistsPanel } from "@/lib/rules/artistsPanel";
import { crateArrows } from "@/lib/rules/home";
import { ErrorScreen } from "./ErrorScreen";
import { LoadingMask } from "./LoadingMask";

export const ARTISTS_PANEL_ID = "artists-panel";

// Whether the panel is open, shared by the menu cell, the drawer row and the panel (they sit in different parts of the header).
let open = false;
let opener: HTMLElement | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function openArtistsPanel(from: HTMLElement | null) {
  opener = from;
  open = true;
  emit();
}

export function closeArtistsPanel({ returnFocus = true } = {}) {
  if (!open) return;
  open = false;
  emit();
  if (returnFocus) opener?.focus();
}

export function useArtistsPanelOpen(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => open,
    () => false,
  );
}

type Data = Awaited<ReturnType<typeof loadArtistsPanel>>;
type State = { kind: "loading" } | { kind: "done"; data: Data } | { kind: "error" };

export function ArtistsPanel() {
  const isOpen = useArtistsPanelOpen();
  if (!isOpen) return null;
  return <Panel />;
}

function Panel() {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [pill, setPill] = useState(ALL);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let current = true;
    setState({ kind: "loading" });
    loadArtistsPanel()
      .then((data) => current && setState({ kind: "done", data }))
      .catch(() => current && setState({ kind: "error" }));
    return () => {
      current = false;
    };
  }, [attempt]);

  // Esc closes; a click or tap outside the panel closes (not on "Artists" itself: it toggles on its own).
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeArtistsPanel();
    const away = (e: PointerEvent) => {
      const target = e.target as Element;
      if (ref.current?.contains(target) || target.closest?.("[data-artists-toggle]")) return;
      closeArtistsPanel({ returnFocus: false });
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", away);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", away);
    };
  }, []);

  const panel = state.kind === "done" ? artistsPanel(state.data.artists, state.data.albums, pill) : null;

  return (
    <section
      ref={ref}
      id={ARTISTS_PANEL_ID}
      tabIndex={-1}
      aria-labelledby="artists-panel-heading"
      className="absolute inset-x-0 top-full z-30 rounded-2xl border border-line bg-[#fffdf8] py-5 shadow-[0_10px_24px_rgba(29,36,51,0.14)] outline-none lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-[max(1rem,calc(50vw-35rem))] lg:pb-8 lg:pt-7"
    >
      <div className="px-4 lg:flex lg:items-baseline lg:gap-4 lg:px-0">
        <h2 id="artists-panel-heading" className="font-heading text-[32px] leading-none lg:text-[44px]">
          Artists
        </h2>
        {panel && <p className="mt-1 text-[13px] text-navy/70 lg:mt-0 lg:text-sm">{panel.countLine}</p>}
      </div>
      {state.kind === "loading" && (
        <div className="relative mt-4 min-h-40">
          <LoadingMask label="Loading the artists…" />
        </div>
      )}
      {state.kind === "error" && (
        <div className="mx-4 mt-4 lg:mx-0">
          <ErrorScreen message="We couldn't load the artists. Check your connection." onRetry={() => setAttempt((a) => a + 1)} />
        </div>
      )}
      {panel && (
        <>
          <div role="group" aria-label="Genre" className="mt-3.5 flex gap-2 overflow-x-auto whitespace-nowrap px-4 pb-1 lg:mt-4 lg:px-0">
            {panel.pills.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={p === pill}
                onClick={() => setPill(p)}
                className={`min-h-11 shrink-0 rounded-full border-[1.5px] border-navy px-4 text-sm font-semibold ${p === pill ? "bg-navy text-cream" : ""}`}
              >
                {p}
              </button>
            ))}
          </div>
          <ArtistRow key={pill} artists={panel.artists} />
        </>
      )}
    </section>
  );
}

function ArtistRow({ artists }: { artists: ReturnType<typeof artistsPanel>["artists"] }) {
  const row = useRef<HTMLUListElement>(null);
  // "›" shows while some artists do not fit; at the end of the row it goes back to the start (the row has no "‹").
  const [overflows, setOverflows] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const update = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const arrows = crateArrows(el.scrollLeft, el.scrollWidth - el.clientWidth);
    setOverflows(arrows.canNext || arrows.canPrev);
    setCanNext(arrows.canNext);
  }, []);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return (
    <div className="mt-4 flex items-center gap-4 lg:mt-6">
      <ul ref={row} onScroll={update} aria-label="Artist list" className="flex flex-1 gap-3.5 overflow-x-auto scroll-smooth px-4 lg:gap-5 lg:overflow-x-hidden lg:px-0">
        {artists.map((a) => (
          <li key={a.slug} className="w-[100px] shrink-0 lg:w-[116px]">
            <Link href={`/artists/${a.slug}`} onClick={() => closeArtistsPanel({ returnFocus: false })} className="block rounded-xl text-center hover:bg-sand/60">
              {a.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={a.image}
                  alt=""
                  width={92}
                  height={92}
                  className="mx-auto mb-2.5 block h-[92px] w-[92px] rounded-full border-4 border-cream bg-[#c4a26c] object-cover object-[50%_25%] shadow-[0_0_0_1px_#e2dacb]"
                />
              ) : (
                <span aria-hidden className="mx-auto mb-2.5 block h-[92px] w-[92px] rounded-full border-4 border-cream bg-[#c4a26c] shadow-[0_0_0_1px_#e2dacb]" />
              )}
              <span className="block text-[15px] font-semibold leading-tight">{a.name}</span>
              <span className="mt-0.5 block text-[13px] text-navy/70">{a.line}</span>
            </Link>
          </li>
        ))}
      </ul>
      {overflows && (
        <button
          type="button"
          aria-label={canNext ? "More artists" : "Back to the first artists"}
          onClick={() =>
            canNext ? row.current?.scrollBy({ left: row.current.clientWidth, behavior: "smooth" }) : row.current?.scrollTo({ left: 0, behavior: "smooth" })
          }
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-navy bg-[#fffdf8] text-2xl font-semibold leading-none lg:flex"
        >
          ›
        </button>
      )}
    </div>
  );
}
