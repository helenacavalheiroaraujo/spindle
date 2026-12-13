# Story 55 · My events reach OnPlan

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a seller, I want the events I create in Spindle to exist in my OnPlan account, so people can join them.**

## Scope
- Connect: `POST /account-links` with the typed code; save the OnPlan user `id` and `username`, show the username. Replaces `@onplan.demo`; a saved `@onplan.demo` link counts as not connected.
- Disconnect: `DELETE /account-links/{id}`; the seller's upcoming events are cancelled on OnPlan too.
- Create: `POST /events` with the listing's actual version; the returned id is stored in `onplan_event_id`. The event type stays in Spindle only.
- Cancel: `DELETE /events/{id}`. A local event without an OnPlan id is cancelled in Spindle only.
- Server to server only, `X-Api-Key` from `ONPLAN_OUTBOUND_API_KEY`, 2-second timeout.
- No new screens: the existing forms gain error messages.

## Acceptance criteria
- [ ] A code OnPlan accepts connects and shows "Connected as @[username]", without "Illustrative data"
- [ ] A refused code, an account already linked, too many attempts and no answer each show their own message; nothing is saved
- [ ] A published event exists on OnPlan, linked to the version, and Spindle keeps its id
- [ ] No answer or `500` on create: nothing is saved, the form keeps what was typed
- [ ] Before sending again, Spindle checks `GET /events?record=`; an event with the same version, date and start time is saved, not created twice
- [ ] No answer or `500` on cancel or disconnect: nothing changes in Spindle and an error is shown; `404` on cancel counts as cancelled
- [ ] `account_not_linked` takes the seller back to "Connect OnPlan"
- [ ] The key never reaches the browser or the logs
- [ ] 375 px and 1280 px

## Messages
- Refused code: "This code is wrong, expired or already used. Generate a new one in OnPlan."
- Already linked: "This account is already connected to another OnPlan account."
- Too many attempts: "Too many attempts. Wait a minute and try again."
- No answer: "OnPlan did not answer. Nothing was changed. Try again."

## Tests
- Decision table: each OnPlan answer → what Spindle saves and shows.
- End-to-end against a local fake OnPlan (no new package).

## Out of scope
- Reading OnPlan's events, `going_count` and "See more and join" (story 56).

## Open points
- Link code characters and OnPlan username characters, to be confirmed by Sofia.
