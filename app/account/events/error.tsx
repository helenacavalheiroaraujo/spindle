"use client";
import { TabError } from "../TabStates";

// If the Events tab fails to load (SPEC · Shared rules; story 40): plain-language message and "Try again".
export default function EventsError({ reset }: { reset: () => void }) {
  return <TabError message="We couldn't load your events. Check your connection." reset={reset} />;
}
