import { TabLoading } from "../TabStates";

// While the Events tab loads (SPEC · Shared rules; story 40).
export default function Loading() {
  return <TabLoading label="Loading your events…" />;
}
