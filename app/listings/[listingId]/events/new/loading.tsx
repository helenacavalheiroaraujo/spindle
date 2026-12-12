import { Header } from "@/components/Header";
import { LoadingMask } from "@/components/LoadingMask";

// While the event form loads (SPEC · Shared rules; story 40).
export default function Loading() {
  return (
    <main className="px-4 pb-16 page-main page-form">
      <Header />
      <div className="relative min-h-96">
        <LoadingMask label="Loading…" />
      </div>
    </main>
  );
}
