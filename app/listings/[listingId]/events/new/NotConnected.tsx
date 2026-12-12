import Link from "next/link";

// Story 40 · not connected to OnPlan: the explanation and the link to Account details (story 43), no form.
export function NotConnected() {
  return (
    <section aria-labelledby="connect-first" className="mt-5 rounded-2xl border border-line bg-white/60 p-5">
      <h2 id="connect-first" className="font-heading text-2xl leading-tight">Connect your OnPlan account first</h2>
      <p className="mt-2 text-navy/70">Events are published on OnPlan in your name.</p>
      <Link href="/account/details" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-navy px-6 font-semibold text-cream">
        Go to Account details
      </Link>
    </section>
  );
}
