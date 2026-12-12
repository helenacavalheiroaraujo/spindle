# Story 40 · An event about my pressing

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a seller, I want to invite people to hear a pressing I sell, so a buyer who is unsure about it can listen first.**

## Scope
- On my own listing page, in the "Your listing" area: a button "Create a listening event".
- The event is about the listing's actual version (DECISIONS 2026-12-11): saved with its `listing_id` and `version_id`.
- Form: type (Listening session / Demonstration), title, date, start time (Lisbon), place, description (optional). No end time and no participation mode (owner's choice, 12 Dec 2026). Limits as in `listing_events`: title 80, place 120, description 500 characters.
- Only the listing's seller, and only while the listing is on sale. A red listing can get an event ([Q5]).
- Not connected to OnPlan: the button stays; opening it shows "Connect your OnPlan account first" with a link to Account details (story 43), and no form.
- Saving publishes the event at once (status `published`, no draft, [Q3]). The seller stays on the listing page, the event shows in "Hear it before you buy", and a confirmation offers "See all your events" ([Q8]).
- Your events: a new "Events" tab in Your account (`/account/events`), beside For sale, Orders and Details ([Q8]). Every event of mine: pressing, type, title, date and time, place, status, "Cancel event". The tab count shows only published events that have not started.
- Cancel asks for confirmation; a cancelled event stays in the list, greyed, "Cancelled"; buyers no longer see it.
- Selling or removing the listing does not cancel its events (DECISIONS 2026-12-11; replaces [Q4]).
- Local only: nothing is sent to OnPlan in this story (`onplan_event_id` stays empty). `POST /events` comes in the API phase.

## Use cases
1. **Connected seller, listing on sale** → fills the form → event published, visible on the listing page, the version page and `/events`
2. **Seller not connected** → the explanation and the link, no form
3. **Missing field, too long, or a date and time already past** → refused with a message by the field; what was typed stays
4. **Listing sold or removed, or not mine** → no button; opening the form's address directly takes me back to the listing page, with no message
5. **Cancel an event** → confirmation → "Cancelled", greyed; gone from the buyer's pages
6. **The event cannot be saved** → shared `ErrorScreen` with "Try again"; the form keeps what was typed

## Acceptance criteria
- [ ] The button shows only on my own listing while it is on sale; another user or a signed-out visitor never sees it
- [ ] A sold, removed or someone else's listing cannot get an event; opening the form's address directly goes back to the listing page and saves nothing
- [ ] Not connected: the explanation and the link to Account details, no form
- [ ] Type, title, date, start time and place are required; description optional; limits 80 / 120 / 500; a start in the past is refused; a second published event of mine for the same pressing at the same date and start time is refused ("You already have an event for this pressing at this time.")
- [ ] After saving: the event is published, linked to the listing's actual version, and shows on the listing page, the version page and `/events` (stories 41, 48, 45)
- [ ] The Events tab lists all my events: those not started (published or cancelled) soonest first, then past events at the end, most recent first; its count shows only published events not started
- [ ] Cancel asks first ("Cancel this event?"); "Keep it" keeps the event; "Cancel event" makes it "Cancelled", greyed, and hides it from buyers
- [ ] Selling or removing the listing leaves its events published
- [ ] Shared `LoadingMask` and `ErrorScreen`; the form keeps what was typed after "Try again"; 375 px and 1280 px

## Edge cases
- Signed out → the form's address asks to log in (existing behaviour)
- Past events stay in the Events tab, marked "Past", without "Cancel event"; a cancelled event whose date has passed stays "Cancelled" and sits with the past events at the end
- Disconnecting OnPlan cancels my published events not started (story 43, already built)

## Non-functional
- English text only; validation is a pure rule in `lib/rules/newEvent.ts` with a Vitest decision table
- Migration 0017: `create_listing_event` and `cancel_listing_event`, all or nothing; refusals `not_your_listing`, `listing_not_on_sale`, `onplan_not_connected`, `starts_in_past`, `not_your_event`, `duplicate_event`; described in `docs/database.md`; RLS on

## Designs
- Form, not-connected state and confirmation: its own page `/listings/{id}/events/new`, `docs/design/event-form-approved.html` (option A, approved 12 Dec 2026)
- Events tab (`/account/events`): `docs/design/account-events-approved.html` (option A, one list, approved 12 Dec 2026)

## Out of scope
- Sending the event to OnPlan (`POST /events`), editing an event, end time, participation mode, events not about a record

## Open points
- `POST /events` has no field for the type (Listening session / Demonstration): to agree with OnPlan (Sofia) before the API phase. Local only in this story, so it does not block it.
