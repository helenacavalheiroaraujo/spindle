import { Header } from "@/components/Header";
import { EventsList } from "./EventsList";

// Story 45 · Vinyl events in one place. Design: docs/design/events-page-agenda.html (DECISIONS 2026-12-12, a date-led list);
// empty state: docs/design/events-approved.html. The filter comes from the address: "?type=demonstration".
// Shown to everyone, signed in or not.
export default async function EventsPage({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const { type } = await searchParams;
  return (
    <main className="px-4 pb-16 page-main">
      <Header />
      <EventsList type={Array.isArray(type) ? type[0] : type} />
    </main>
  );
}
