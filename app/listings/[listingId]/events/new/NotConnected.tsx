import { OnplanConnectForm } from "@/app/account/OnplanSection";

// Story 40 · not connected to OnPlan: no form. Instead of a link to Account details, a wide card that sells listening
// events and OnPlan, with the OnPlan connect card itself (story 43) so the seller connects here (DECISIONS 2026-12-12).
// Connecting reloads this page, which then shows the form.
const REASONS = [
  "Buyers who are unsure can hear this pressing before they pay.",
  "Your event reaches people on OnPlan, not only on Spindle.",
  "It is published on OnPlan in your name. Connect once, use it for every event.",
];

export function NotConnected() {
  return (
    <section
      aria-labelledby="connect-first"
      className="mt-6 grid gap-6 rounded-3xl border border-line bg-sand p-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:p-12"
    >
      <div>
        <h2 id="connect-first" className="font-heading text-3xl leading-tight lg:text-5xl">
          Let buyers hear it before they buy
        </h2>
        <p className="mt-3 text-navy/80 lg:text-lg">
          A listening event invites people to hear the pressing you sell. Events are published on OnPlan, so connect your
          OnPlan account first.
        </p>
        <ul className="mt-5 space-y-3">
          {REASONS.map((r) => (
            <li key={r} className="flex gap-3">
              <span aria-hidden className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-[3px] border-navy" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
      <OnplanConnectForm className="relative rounded-2xl border border-line bg-cream p-5 lg:p-6" />
    </section>
  );
}
