# Story 43 · Connect my OnPlan account

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a seller, I want to connect my OnPlan account once, so my events can be created there in my name.**

## Scope
- Account details (`/account/details`): a section "OnPlan".
- Not connected: "Connect OnPlan", a field for the code generated in OnPlan (Profile → Connected apps) and a "Connect" button.
- Connected: "Connected as @[username]" and "Disconnect" (with confirmation).
- In this phase the code is not sent anywhere (local link): a well-formed code is accepted and one fixed illustrative OnPlan username, `@onplan.demo`, is saved, labelled "Illustrative data". The call to OnPlan (`POST /account-links`) comes in the API phase.
- Code format: 8 characters, capital letters and digits only (as `7KQ2M9XP` in the API contract), to be confirmed by OnPlan.

## Use cases
1. **A well-formed code** → connected; "Connected as @onplan.demo"
2. **An empty or badly formed code** → refused with a message; nothing saved
3. **Disconnect, no active events** → confirmation → back to "Connect OnPlan"
4. **Disconnect with active events** → the confirmation says how many will be cancelled → they are cancelled → back to "Connect OnPlan"
5. **The link cannot be read or saved** → the shared `ErrorScreen` with "Try again"

## Acceptance criteria
- [ ] An empty code, or one that is not 8 capital letters and digits, is refused with a message
- [ ] A code with lowercase letters or spaces is refused (not corrected)
- [ ] After connecting: "Connected as @onplan.demo" with "Illustrative data"; the link is saved for my account only (one link per seller)
- [ ] Disconnect asks for confirmation; Cancel keeps the link
- [ ] Disconnect → back to "Connect OnPlan"
- [ ] Disconnect cancels all my published events that have not started yet (status `cancelled`); past events are left as they are; the confirmation says how many
- [ ] Shared `LoadingMask` and `ErrorScreen`; 375 px and 1280 px

## Edge cases
- Signed out → `/account/details` already asks to log in (existing behaviour)
- Connecting twice: only one link per seller; the section shows "Connected as" once connected

## Non-functional
- English text only; the code format and "connected or not" are a pure rule in `lib/rules/onplanLink.ts` with a Vitest decision table; table `onplan_links` (migration, `docs/database.md`); RLS on

## Designs
- "OnPlan" card in Account details, after Delivery address: `docs/design/onplan-connect-approved.html` (approved 12 Dec 2026)

## Out of scope
- The call to OnPlan (API phase); creating events (story 40); connecting a buyer's account

## Open points
- Code format to be confirmed by OnPlan (Sofia)
