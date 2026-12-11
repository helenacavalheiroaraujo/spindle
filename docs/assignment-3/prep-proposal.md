# Assignment 3 · Preparing Spindle for OnPlan — proposal (draft, not approved)

> Nothing here is saved into `SPEC.md`, `specs/` or `DECISIONS.md` until the owner says yes.
> Open questions are marked **[Q1]…[Q11]**; the story texts change with the answers.
> No call to OnPlan in this phase: every OnPlan value is local and labelled illustrative.

## 1. SPEC.md changes (current → proposed)

**Out of scope**
- Current: `  - Links to other platforms`
- Proposed: line removed.

**Build order** — new phase after 4:
- Proposed: `5. **Assignment 3 · OnPlan integration (local data first):** story 42 (a listing others can read), story 43 (connect OnPlan), story 40 (events about a record), story 41 (hear it before you buy), story 45 (vinyl events in one place). **Only if time is left:** story 44 (shops).`

**Stories table** — 4 rows added (40–43); story 44 only once the owner decides [Q10].

**Traceability** — rows added per story only when its tests exist (as today).

## 2. New stories (drafts)

### Story 40 · An event about my record
**As a seller, I want to invite people to hear a pressing I sell, so a buyer who is unsure about it can listen first.**

Scope
- On my own listing (the "Your listing" area of the listing page) a button "Create a listening event".
- The event is about the listing's actual version, not the copy: it stays when the listing is sold or removed.
- Form: type (Demonstration / Listening session), title, date, time, place, description.
- Only the listing's seller, and only while the listing is on sale. The traffic light does not matter: a red listing can get an event ([Q5], answered).
- Not connected to OnPlan: the button stays, and opening it explains "Connect your OnPlan account first" with a link to Account details (story 43).
- Saving publishes the event at once (status `published`; no draft, [Q3] answered).
- My events: a list of my events (pressing, type, title, date, place, status) with "Cancel event" [Q8 where it lives].
- Cancelling asks for confirmation; a cancelled event stays in the list, greyed, "Cancelled".

Acceptance criteria (draft)
- [ ] The button shows only on my own listing; another user, or a signed-out visitor, never sees it
- [ ] A sold or removed listing cannot get a new event, even by opening the form's address directly
- [ ] Not connected: the explanation and the link, no form
- [ ] Title, date, time and place are required; description optional; a date in the past is refused
- [ ] After saving, the event is in My events with its status
- [ ] Cancel → confirmation → "Cancelled", greyed; no longer shown to buyers (story 41)
- [ ] When the listing is sold or removed, its events stay published; buyers see them on the version page and on the version's other listings
- [ ] Shared LoadingMask and ErrorScreen; the form keeps what was typed after "Try again"; 375 px and 1280 px

### Story 41 · Hear it before you buy
**As a buyer, I want to see where I can hear a record before I buy it, so I can check the sound of the pressing myself.**

Scope
- On the listing page (`/listings/{id}`) ([Q1], answered), a "Hear it before you buy" area: for each upcoming event, title, date, place, "[n] going" and "See more and join on OnPlan".
- In this phase: local data, labelled "Illustrative data"; "See more and join on OnPlan" [Q2].
- Empty state: no upcoming events → [text in design].
- Error state: the events cannot be read → only this area shows the error with "Try again"; the rest of the page works (same pattern as the listings beside the recommendation, story 5).

Acceptance criteria (draft)
- [ ] Only published, upcoming events; cancelled and past events never show; soonest first
- [ ] Every event shows title, date, place and the number going
- [ ] Empty state and error state as designed; the error never blocks buying
- [ ] "Illustrative data" label while the data is local
- [ ] 375 px and 1280 px

### Story 42 · A listing others can read
**As Spindle, I want every listing to have a stable address and a clear status, so a partner app can show it and send buyers to it.**

Already true (checked in the code, no change):
- Stable id: `listings.id` (uuid), never reused.
- Permanent public address: `/listings/{id}`; sold or removed → "no longer available" page (finding #61).
- Status `on_sale` / `sold` / `removed`; paying sets `sold` (0002, 0009).
- Cover (`albums.cover_url` and the seller's `cover_photo_url`), artist, album, version name, condition, price.
- Verification: calculated by `lib/rules/trafficLight.ts`, never stored, and not sent to OnPlan ([Q6]).

Not true, needs a decision:
- `sold` and `removed` are not final: cancelling an order (story 39) and "Undo" after removing put the listing back on sale [Q4].
- The traffic light depends on the version it is read under (a listing is red under its claimed version and yellow under its actual one) [Q6]. A listing's actual version is fixed when it is created (story 8), so it never changes while an event exists ([Q11]).
- This phase builds the rule `lib/rules/partnerListing.ts` (the listing as OnPlan will read it) with Vitest tests; no endpoint yet ([Q7]).

### Story 43 · Connect my OnPlan account
**As a seller, I want to connect my OnPlan account once, so my events can be created there in my name.**

Scope
- Account details: a section "OnPlan" with "Connect OnPlan": a field for the code generated in OnPlan and a "Connect" button.
- Connected: "Connected as @[username]" and "Disconnect" (with confirmation).
- In this phase the code is not sent anywhere ([Q2], answered: option A, local link): a well-formed code is accepted and one fixed illustrative OnPlan username is saved, labelled "Illustrative data".

Acceptance criteria (draft)
- [ ] An empty or badly formed code is refused with a message
- [ ] After connecting: "Connected as @[username]"; the OnPlan id and username are saved for my account only
- [ ] Disconnect → back to "Connect OnPlan"; creating events explains again that I must connect
- [ ] Disconnect cancels all my active events ([Q9], answered); the confirmation says how many events will be cancelled
- [ ] Shared LoadingMask and ErrorScreen; 375 px and 1280 px

### Story 44 · Shops (optional) — not written until [Q10].

### Story 45 · Vinyl events in one place
**As a buyer, I want to see upcoming vinyl events in one place, so I can hear a pressing, or meet sellers, before I buy.**

Designs: `docs/design/events-page-approved.html` (page layout, approved 11 Dec 2026; replaces the two-section layout of `events-approved.html`).

Scope
- "Events" in the main menu → one list as designed: a headline, the next event, filters by type (All, Listening sessions, Swap nights, Fairs), then event cells with the cover on the left and type, title, date and time, place, "[n] going" and the OnPlan link on the right.
- An event about a pressing keeps "See the record", which opens that pressing's version page.
- Before the OnPlan API: local data labelled "Illustrative data"; the button is off, with the line "Joining opens once Spindle and OnPlan are connected." ([Q2], answered: option 2).

Acceptance criteria (draft)
- [ ] Only upcoming, published events; cancelled and past never show; soonest first
- [ ] An event about a pressing shows "See the record", which opens `/versions/{id}`
- [ ] A filter with no events shows the empty state; no events at all → empty state "Nothing coming up yet"
- [ ] Events cannot be read → shared `ErrorScreen` with "Try again"
- [ ] Visible without signing in
- [ ] "Illustrative data" label while the data is local
- [ ] 375 px and 1280 px
- [ ] All events, or a limit: open

## 3. DECISIONS.md entry (draft)

```
## 2026-12-07 — Assignment 3: Spindle and OnPlan stay separate products (integration)

- **Decision:** for Assignment 3, Spindle integrates with OnPlan (Sofia's social plans app) through REST APIs; the two products stay separate. This first phase prepares Spindle only, with local data: events about a record (story 40), "Hear it before you buy" (story 41), a listing others can read (story 42) and connecting an OnPlan account (story 43). Nothing calls OnPlan yet. "Links to other platforms" leaves the out-of-scope list. The feature freeze of 14 Nov 2026 was for the Assignment 2 delivery and does not apply to Assignment 3.
- **Why:** path agreed with Sofia on 7 Dec 2026 (Integration, flows A and B). Hearing a pressing before buying serves Spindle's buyer, who is not a specialist and is unsure which pressing to buy.
- **Links:** stories 40–43; Assignment 3 brief; `docs/assignment-3/prep-proposal.md`.
```
(+ one entry per answered question, with the owner's choice.)

## 4. Database changes

| Migration | Change |
|---|---|
| `0014_onplan_links.sql` | Table `onplan_links`: `profile_id` (unique, → profiles), `onplan_user_id` text, `onplan_username` text, `connected_at`. One link per seller. RLS on, no policies (as every table). |
| `0015_listing_events.sql` | Types `listing_event_kind` (`demonstration`, `listening_session`) and `listing_event_status` (`published`, `cancelled`; no draft, [Q3]). Table `listing_events`: `id`, `listing_id` (→ listings), `kind`, `title`, `starts_at` timestamptz, `place`, `description`, `onplan_event_id` text null, `going_count` int ≥ 0 (local placeholder until OnPlan), `status`, `created_at`, `cancelled_at`. Function `create_listing_event` refuses, all or nothing: not the seller (`not_your_listing`), not on sale (`listing_not_on_sale`), not connected (`onplan_not_connected`). RLS on. |
| `supabase/seed.sql` | One seller connected to OnPlan, one listing with an upcoming event, one with a cancelled event, one with none (for the empty state). |

Described in `docs/database.md`.

## 5. Files

New
- `lib/rules/listingEvent.ts` — who can create an event; form checks; which events a buyer sees
- `lib/rules/onplanLink.ts` — code format; connected or not
- `lib/rules/partnerListing.ts` ([Q7]): the listing as OnPlan will read it (status names; no traffic light, [Q6])
- `lib/db/listingEvents.ts`, `lib/db/onplanLinks.ts`
- `components/HearItBeforeYouBuy.tsx`
- screens for the form, My events and the OnPlan section (routes after [Q1] and [Q8])
- `specs/stories/story-40…43-*.md`

Changed
- `app/listings/[listingId]/page.tsx` ([Q1]: the listing page); `components/YourListing.tsx`
- `app/account/details/page.tsx`; `app/account/AccountTabs.tsx` if My events is a tab
- `SPEC.md`, `DECISIONS.md`, `ARCHITECTURE.md`, `docs/database.md`, `CLAUDE.md` (first line says "MVP for Assignment 2")

## 6. Tests

Unit (Vitest decision tables)
- `listingEvent.test.ts`: seller / not seller × on_sale / sold / removed × connected / not → allowed, or which message; required fields; past date refused; buyer list: cancelled and past hidden, soonest first
- `onplanLink.test.ts`: empty, spaces, bad format, good code
- `partnerListing.test.ts` ([Q7]): status names; no traffic light in the data ([Q6])

End to end (Playwright, 375 and 1280 px)
- `connectOnPlan.spec.ts`: connect → "Connected as" → disconnect
- `listingEvents.spec.ts`: not connected → explanation; connect → create → in My events → on the buyer's page → cancel → gone for the buyer; another user sees no button; sold listing refuses the form
- `hearItBeforeYouBuy.spec.ts`: events, empty state, error state with "Try again"

Regression: all 43 unit files and every existing e2e spec green before each commit.

## 7. Questions for the owner

- **[Q1]** Which page is "the record's page" for "Hear it before you buy"? — **answered 11 Dec 2026:** the listing page (`/listings/{id}`). The event is about one copy; finding events is story 45's job. No marker on the listing cards of the version page.
- **[Q2]** Without OnPlan, what do "Connect" and "See more and join on OnPlan" do in this phase?
  - "See more and join on OnPlan" (stories 41, 45) — **answered 11 Dec 2026:** shown off, with the line "Joining opens once Spindle and OnPlan are connected." "Connect" (story 43) — **answered 11 Dec 2026:** local link. A well-formed code is accepted and one fixed illustrative username is saved, labelled "Illustrative data"; nothing leaves Spindle. Still open: the code format (OnPlan already generates the code: ask Sofia for its format). Username (answered 11 Dec 2026): one fixed illustrative username for every seller, shown with "Illustrative data"; replaced by the username the OnPlan API returns.
- **[Q3]** What does "draft" mean? — **answered 11 Dec 2026:** no draft. Saving publishes the event; the only statuses are `published` and `cancelled`. Whether OnPlan already has the event is shown later by `onplan_event_id` (empty or filled), not by the status.
- **[Q4]** Sold and removed are not final. What happens to events? — **answered 11 Dec 2026:** Spindle cancels the listing's active events when it is sold or removed; they stay cancelled if it goes back on sale. Why: least impact on OnPlan, matches the agreed `DELETE /api/v1/events/{id}` "when the record is sold" (checklist). On removing, events are cancelled only once "Undo" is no longer offered. (First answered "hidden while not on sale", changed the same day.) — **superseded 11 Dec 2026** by DECISIONS (events link to a version): events stay when the listing is sold or removed.
- **[Q5]** Can a red listing get an event? — **answered 11 Dec 2026:** yes. Any listing on sale can; listening is how a buyer settles the doubt. The traffic light stays on the listing page, not on the event card.
- **[Q6]** Which traffic light does OnPlan get? (No longer depends on [Q11]: a listing's actual version never changes.) — **answered 11 Dec 2026:** none. The API sends no traffic light; OnPlan shows the link to `/listings/{id}`, and the light (always with its word) stays in Spindle. Why: a moved listing has two colours, and only Spindle's page can explain them.
- **[Q7]** What does point 3 build now? — **answered 11 Dec 2026:** only the rule `partnerListing.ts` and its tests, no endpoint. The endpoint `GET /api/v1/listings/{id}` comes in the API phase (12–16 Dec). Why: the format is fixed and tested before OnPlan calls it.
- **[Q8]** Where do "My events" live, and are there designs? — **answered 11 Dec 2026:** a new "Events" tab in Your account (`/account/events`), beside For sale, Orders and Details, listing all my events; cancelled ones stay greyed. The tab count shows only published, upcoming events (cancelled and past events are not counted). After saving an event, the seller stays on the listing page with the event visible, and a confirmation with the link "See all your events" opens the Events tab. Why: events Spindle cancels on its own (Q4) stay visible; on a sold listing's page the seller would never see them. Design: still to be drawn and approved (story 40 does not start without it).
- **[Q9]** Disconnecting OnPlan with events still published? — **answered 11 Dec 2026:** disconnecting cancels all my active events (status `cancelled`, as in [Q4]); the confirmation says how many will be cancelled. Why: once disconnected, Spindle can no longer cancel them on OnPlan, so a record sold later would keep a live event there (breaks [Q4] and "a sold record cancels its events" agreed with OnPlan). (First answered "events stay published", changed the same day.)
- **[Q10]** Shops: keep as optional, or cut now?
- **[Q11]** (story 40) A listing with an active event is moved to another version: the event stays as it is / the seller is warned / Spindle cancels it? — **closed 11 Dec 2026: does not apply.** A listing's version cannot be changed after it is created (story 8), and new listings have claimed = actual version; "moved" listings exist only in the seed. Reopen only if a future story lets a listing's version change.
- **[Q12]** (story 42) Does the listing OnPlan reads include the traffic light? — **answered 11 Dec 2026:** no (confirms [Q6]). Why: the purchase always happens in Spindle, and the listing page shows the light, with its word, before "Buy". Sofia's contract draft (11 Dec) has `verification`: to be dropped.
- **[Q13]** (story 42) Which seller data does OnPlan get? — **answered 11 Dec 2026:** `seller: { id, name }`, where `name` is the text Spindle already shows: the shop name, or "Private seller". Why: a seller's personal name is never shown (story 9, finding #64); OnPlan applies the same rule to its own event creators. (First answered "name for every seller", changed the same day.)
- **[Q14]** (story 42) Which status does OnPlan get? — **answered 11 Dec 2026:** Sofia's proposal: `availability` is `available` (on sale) or `sold`; a removed listing answers `404 not_found`. Why: "Sold" tells a buyer what happened; why a seller removed a listing stays private. The status is read when asked, never stored for OnPlan.
- **[Q15]** (story 42) Which cover? — **answered 11 Dec 2026:** the seller's cover photo; the album cover when the listing has none (older seed listings). Why: the event is about this copy.
