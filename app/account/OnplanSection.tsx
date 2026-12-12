"use client";
// "OnPlan" card in Account details, after Delivery address (story 43, docs/design/onplan-connect-approved.html).
// Shows what lib/rules/onplanLink returns; never checks the code itself.
import { useActionState, useState } from "react";
import { connectOnplanAction, disconnectOnplanAction, type OnplanConnectState, type OnplanDisconnectState } from "./actions";
import { ErrorScreen } from "@/components/ErrorScreen";
import { LoadingMask } from "@/components/LoadingMask";
import { disconnectWarning, onplanCard } from "@/lib/rules/onplanLink";
import type { OnplanLink } from "@/lib/db/onplanLinks";

const connectInitial: OnplanConnectState = { status: "ready" };
const disconnectInitial: OnplanDisconnectState = { status: "ready" };
const CARD = "relative mt-6 rounded-2xl border border-line bg-white/60 p-5";

export function OnplanSection({ link }: { link: OnplanLink | null }) {
  const card = onplanCard(link);
  // A new key when the link changes starts each part fresh (no old error or message).
  return card.connected ? (
    <Connected key="connected" username={card.username} activeEvents={link?.activeEvents ?? 0} />
  ) : (
    <OnplanConnectForm key="not-connected" />
  );
}

// Also used on "Create a listening event" when the seller is not connected (story 40, DECISIONS 2026-12-12):
// connecting there reloads that page with the form.
export function OnplanConnectForm({ className = CARD }: { className?: string }) {
  const [state, action, pending] = useActionState(connectOnplanAction, connectInitial);
  const [dismissed, setDismissed] = useState<OnplanConnectState | null>(null);
  // The code lives here, so it is kept as typed after a refusal and after "Try again" (a form action empties its fields).
  const [code, setCode] = useState("");

  if (state.status === "failed" && dismissed !== state) {
    return (
      <section aria-label="OnPlan" className="mt-6">
        <ErrorScreen message="We couldn't connect your OnPlan account." onRetry={() => setDismissed(state)} />
      </section>
    );
  }

  return (
    <form action={action} noValidate aria-label="OnPlan" className={className}>
      {pending && <LoadingMask label="Connecting…" />}
      <h2 className="font-heading text-2xl leading-tight">OnPlan</h2>
      <p className="mt-2 text-navy/70">Paste the code from OnPlan (Profile → Connected apps).</p>
      {/* Phone: field, message, button (design). Wider: field and button side by side, the message under both. */}
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <label htmlFor="onplanCode" className="sr-only">OnPlan code</label>
        <input
          id="onplanCode"
          name="onplanCode"
          autoComplete="off"
          spellCheck={false}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="7KQ2M9XP"
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "onplanCode-error" : undefined}
          className={`min-h-12 w-full flex-1 rounded-2xl border bg-white/70 px-4 font-mono ${state.error ? "border-red-700" : "border-line"}`}
        />
        {state.error && (
          <p id="onplanCode-error" role="alert" className="-mt-1.5 text-sm font-medium text-red-800 sm:order-last sm:mt-[-0.375rem] sm:basis-full">
            {state.error}
          </p>
        )}
        <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-navy px-6 font-semibold text-cream">
          Connect
        </button>
      </div>
    </form>
  );
}

function Connected({ username, activeEvents }: { username: string; activeEvents: number }) {
  const [state, action, pending] = useActionState(disconnectOnplanAction, disconnectInitial);
  const [dismissed, setDismissed] = useState<OnplanDisconnectState | null>(null);
  const [confirming, setConfirming] = useState(false);
  const warning = disconnectWarning(activeEvents);

  if (state.status === "failed" && dismissed !== state) {
    return (
      <section aria-label="OnPlan" className="mt-6">
        <ErrorScreen message="We couldn't disconnect your OnPlan account." onRetry={() => setDismissed(state)} />
      </section>
    );
  }

  return (
    <section aria-label="OnPlan" className={CARD}>
      {pending && <LoadingMask label="Disconnecting…" />}
      <h2 className="font-heading text-2xl leading-tight">OnPlan</h2>
      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <p>Connected as <b>{username}</b></p>
          <span className="mt-1.5 inline-block rounded-full border border-line px-2.5 py-0.5 text-sm text-navy/70">Illustrative data</span>
        </div>
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="min-h-12 rounded-full border border-navy px-6 font-semibold"
        >
          Disconnect
        </button>
      </div>

      {confirming && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 px-4">
          <form
            action={action}
            onSubmit={() => setConfirming(false)}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="disconnect-title"
            className="w-full max-w-sm rounded-3xl bg-cream p-6"
          >
            <h2 id="disconnect-title" className="font-heading text-3xl">Disconnect OnPlan?</h2>
            {warning && <p className="mt-1 text-sm text-navy/70">{warning}</p>}
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirming(false)}
                className="min-h-12 flex-1 rounded-full border border-navy px-4 font-semibold"
              >
                Keep it
              </button>
              <button type="submit" className="min-h-12 flex-1 rounded-full bg-navy px-4 font-semibold text-cream">
                Disconnect
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
