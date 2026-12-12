// Story 43 · Connect my OnPlan account: the code format, "connected or not" and the disconnect window's line.
// Covered by tests/unit/onplanLink.test.ts. Texts from docs/design/onplan-connect-approved.html.

// In this phase the code is not sent anywhere: a well-formed code links this fixed illustrative username.
export const DEMO_ONPLAN_USERNAME = "@onplan.demo";

export const CODE_FORMAT = "The code has 8 characters: capital letters and digits only.";

// Exactly 8 capital letters and digits (as 7KQ2M9XP in the API contract). Nothing is corrected:
// lowercase letters, spaces (even around the code) and other characters are refused.
const CODE = /^[A-Z0-9]{8}$/;

// Null = the code can be used; otherwise the message under the field. An empty code gets the same message.
export function onplanCodeError(code: string): string | null {
  return CODE.test(code) ? null : CODE_FORMAT;
}

export type OnplanCard = { connected: false } | { connected: true; username: string };

// What the "OnPlan" card in Account details shows: the saved link, or "Connect OnPlan" when there is none.
export function onplanCard(link: { username: string } | null): OnplanCard {
  return link ? { connected: true, username: link.username } : { connected: false };
}

// The line in the "Disconnect OnPlan?" window: how many published events that have not started will be
// cancelled. No line when there are none.
export function disconnectWarning(activeEvents: number): string | null {
  if (activeEvents <= 0) return null;
  return activeEvents === 1
    ? "Your 1 active event will be cancelled."
    : `Your ${activeEvents} active events will be cancelled.`;
}
