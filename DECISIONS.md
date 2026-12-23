# Technical decisions — Spindle MVP

> Decided **before the first prompt**, as required by the assignment brief (section 5) and Class 2, slide 11.
> Most recent first.

## 2026-12-22 — A shared API key changes on both sides together
- **What happened:** `ONPLAN_API_KEY` (the key OnPlan uses to read Spindle) was changed in Vercel and Spindle was redeployed before OnPlan had the new key. "The record" stopped showing on OnPlan's event page. Promoting the previous deployment (`dbcf95a`) brought it back (checked 22 Dec 2026).
- **Decision:** a shared key changes only when both sides update it together: the new key is sent in private, then Spindle is redeployed.
- **Why:** each deployment keeps the key it was built with, so the next deploy picks up whatever is in Vercel's settings.
- **Resolved (23 Dec 2026):** the previous key was set again in Vercel's settings and Spindle was redeployed; Spindle accepts it.

## 2026-12-22 — The "no answer" message no longer says nothing changed
- **Decision:** the message is "OnPlan did not answer, so we cannot confirm the change. Try again." It replaces the "No answer" text of story 55; the story file is not changed.
- **Why:** joint cases T14 and T15. After a timeout OnPlan may have made the change (an event created), and a disconnect that fails on the second event has already cancelled the first one there.
- **Trade-off accepted:** the message does not say what did change. Until the seller tries again, Spindle can show as published an event that OnPlan no longer has.

## 2026-12-20 — The 15 failing end-to-end tests are fixed
- **Decision:** the 6 listings added by the 13 Dec demo script (Kind of Blue, Blackstar, Illmatic, Com que voz, Hunky Dory, Megalithic Symphony) are set to `removed` in the database. The two home tests no longer name the featured album; they check that its card links to an album page.
- **Why:** owner's choice, 20 Dec 2026, after the demo. The 29 failures were 15 tests × 2 sizes (one runs on desktop only). The 12 real demo listings stay: removing them would also remove 9 events.
- **Consequence:** replaces the decision "keeps 29 known failures" of 19 Dec's run. The featured-album rule stays covered by `tests/unit/home.test.ts`. The `removed` listings are not reset by `globalSetup`.

## 2026-12-20 — The 19 December end-to-end run keeps 29 known failures
- **Decision:** the 29 failures in `docs/test-run-2026-12.txt` are not fixed before the Assignment 3 report. They are explained in the report instead.
- **Why:** 14 tests were written against the November seed data. On 13 December a demo script added 6 listings (including Kind of Blue and Blackstar) and Dark Side of the Moon became the most-listed album, so the tests expecting "No listings" and Ziggy Stardust as featured fail. The application code is not the cause.
- **Trade-off accepted:** the suite stays red for a known reason. Options considered: change the 14 tests to create their own data, or remove the 2 listings from the demo database (this changes the demo).

## 2026-12-15 — Events page: the "going" count stands out
- **Decision:** on the Events page, the number of people going is a navy pill with cream bold text, bigger than the rest of the card text. Same words ("N going").
- **Why:** owner's choice: the count should have more prominence.
- **Consequence:** replaces the small semibold text line of story 45.

## 2026-12-15 — Create-event form aligned with the header
- **Decision:** on desktop, "Create a listening event" (title and form) spans the 72 rem page, on the same edges as the header. The "Back to your listing" link is removed. Phone is unchanged.
- **Why:** owner's choice: same as the other screens aligned with the header; no back link.
- **Consequence:** replaces the centred 28 rem column of this screen, and the back link of story 40.

## 2026-12-15 — Sell search aligned with the header
- **Decision:** on desktop, "Which record are you selling?" (title, text and search box) starts on the same left edge as the header, like the account screens; phone is unchanged.
- **Why:** owner's choice: it should be aligned with the header like the other screens.
- **Consequence:** replaces the centred 42 rem column on this screen only.

## 2026-12-14 — Account aligned with the header
- **Decision:** on desktop, Your account (profile, tabs and content) spans the 72 rem page, on the same edges as the header; phone is unchanged. On desktop, the events list takes the height left under the tabs and scrolls by itself.
- **Why:** owner's choice: it makes more sense aligned with the header.
- **Consequence:** replaces the centred 820 px account column of 2026-12-13.

## 2026-12-14 — My events: status band cards
- **Decision:** each card in the Events tab has a status band on top with the status, date and time; bigger cover and text; published has a navy border, cancelled a dashed border and a grey cover; no faded text and no traffic-light colours. The type moves to the record line.
- **Why:** the owner found the cards hard to read and the statuses alike (option 2 of 3).
- **Links:** story 40; replaces the look in `docs/design/account-events-approved.html`.

## 2026-12-13 — Narrow screens centred
- **Decision:** on desktop, every narrow column (42, 48 and 28 rem) is centred under the header; wide pages and phone are unchanged.
- **Why:** owner's choice, 13 Dec 2026: the narrow screens sat off centre.
- **Consequence:** replaces the left-aligned narrow columns of UX #5, #6 and #22.

## 2026-12-13 — Centred event form
- **Decision:** on desktop, the "Create a listening event" form is a centred column of 28 rem.
- **Why:** owner's choice, 13 Dec 2026: the form sat off centre.
- **Consequence:** replaces the left-aligned column for this page (UX #6); phone is unchanged.

## 2026-12-13 — Listing page: the light and the price come first
- **Decision:** the traffic light, price and buttons share one card at the top. On desktop, photos, condition and checklist are on the left; the card and the events on the right. On phone: card, photos, condition, checklist, events.
- **Why:** owner's choice, 13 Dec 2026: the light and the price matter most.
- **Consequence:** replaces the events' place on the listing page (story 41, option B) and, on phone, the order of checklist and photos; the story file is not changed.

## 2026-12-13 — Bigger artist circles and a centred account
- **Decision:** on desktop, the artist circles are 160 px (phone stays 92 px) and Your account (header, tabs and content) is one centred column of 820 px.
- **Why:** owner's choice, 13 Dec 2026: the circles looked too small and the account sat off centre.
- **Consequence:** replaces 92 px in the approved Artists design on desktop, and the left-aligned account column.

## 2026-12-13 — Version page: record and events on top, listings in a row
- **Decision:** on desktop, the record sits beside "Hear it before you buy"; the track list and the listings (three per row) span the page. The record card names the artist. Phone order is unchanged.
- **Why:** owner's layout, 13 Dec 2026. Events beside the record were chosen over events above or below the listings.
- **Consequence:** replaces "listings beside the version" (story 4) and the events' place on desktop (DECISIONS 2026-12-11); those story files are not changed.

## 2026-12-13 — Image domains OnPlan must allow
- **Decision:** the contract lists every domain a cover can come from, including Supabase Storage (`xgjqjgmlbjaxrojviasj.supabase.co`) and the `*.archive.org` subdomains; to be confirmed by Sofia.
- **Why:** the first real response showed a seller's uploaded photo on Supabase, a domain the contract did not list, so OnPlan would have blocked it.
- **Links:** API contract v1, section 3; story 50.

## 2026-12-13 — Every album has a real cover
- **Decision:** the 22 albums with the placeholder image get their cover from coverartarchive.org; an album cover stored as a path is also sent to partners with Spindle's address in front.
- **Why:** OnPlan received `/photos/cover.svg` for the pressing of the first real event; extends "Partner covers are always full addresses" (12 Dec).
- **Links:** stories 47, 50, 56; migration 0020.

## 2026-12-13 — Story 56: events come from OnPlan
- **Decision:** (1) a card shows the type only for events Spindle created; (2) the OnPlan link opens in a new tab; (3) answers are cached for 60 s and dropped on create or cancel; (4) at most 50 events; started events are hidden; (5) the recommendation page is included.
- **Why:** OnPlan has no type field and limits each request to 50; the contract allows the cache.
- **Consequences:** an event created on OnPlan appears only under "All"; a new going count can take a minute.

## 2026-12-13 — Story 55: choices made while building
- **Decision:** (1) any OnPlan username without spaces is accepted; (2) on `account_not_linked` only the local link is removed, the events stay published; (3) before every create, Spindle looks for an equal event on OnPlan and ignores ids it already has; (4) answers without their own message show the shared `ErrorScreen`; (5) a `404` when unlinking counts as unlinked; (6) if Spindle refuses after OnPlan created the event, it is deleted on OnPlan.
- **Why:** 1–4 are owner's choices; 5 and 6 keep both sides saying the same.
- **Consequences:** after linking a different OnPlan account, events from the old link may not be cancellable.

## 2026-12-13 — Calls to OnPlan: failures, event type and example events
- **Decision:** (1) if OnPlan does not answer on create, Spindle saves nothing and the seller tries again; (2) if it does not answer on cancel or disconnect, nothing changes in Spindle; (3) the event type stays in Spindle only; (4) buyers see only events that exist on OnPlan: the local example events are hidden, not deleted (story 56).
- **Why:** owner's choices, 13 Dec 2026: both sides always say the same, with no resend queue and no contract change five days before the demo.
- **Consequences:** with OnPlan down, no event can be created or cancelled; an event created directly in OnPlan has no type; real demo events must be created before 18 Dec. A `kind` field in the API is a next step for the report.

## 2026-12-12 — Recommendation: compact events and one colour for the reasons on desktop
- **Decision:** on desktop, the recommendation page shows its events as short rows in one bordered list: type, title, date and time, place, "[n] going" and "See more and join on OnPlan" as a small off link; the line "Joining opens once Spindle and OnPlan are connected." shows once under the list. The reason cards are all sand. Phone and the other pages keep the approved event card.
- **Why:** owner's choice, 12 Dec 2026 (layout option C): the full cards were taller than the recommendation and left a gap under it; three card colours read as a patchwork. Story 53's "same card" stays true for content; only the form is compact. Replaces the sand/line/cream reasons of story 25 (option A4) on this page.
- **Links:** stories 25, 41, 48, 53.

## 2026-12-12 — Create a listening event, not connected: a preview of the event
- **Decision:** in the sand card, the three reasons are replaced by a preview of the event card as it will look on OnPlan (album cover, title, version, seller's name; Date, Place and Spots as placeholders), labelled "Preview · illustrative". The OnPlan connect card is unchanged.
- **Why:** owner's choice (option B of three), 12 Dec 2026: the page talked about the event but never showed it. The demo starts disconnected and connects live, so the preview is seen.
- **Consequence:** story 40's file is not changed (it has tests). Design: `docs/design/event-not-connected-preview-approved.html`.

## 2026-12-12 — Artists page: no search bar
- **Decision:** the desktop header has no search bar on `/artists` (story 54). An artist's page (`/artists/[slug]`) keeps it.
- **Why:** owner's choice, 12 Dec 2026, after seeing the built page: it is a page to browse artists, and the search competed with the genre pills, as on the Events page. An artist's page is a list of albums, like a genre page, so it keeps the search.
- **Consequence:** story 54's file is not changed (it has tests). The rule is in `lib/rules/headerSearch.ts`, with the pages of story 38 and the Events page.

## 2026-12-12 — Recommendation: the events sit beside the recommendation on desktop
- **Decision:** on desktop, "Hear it before you buy" sits to the right of the recommendation (from "Get this one" to "Based on · Change"), tops level; the listings start below both and span the full right column, so the right edges line up. Beside the events, the reason cards stack; with no upcoming events the recommendation takes the whole row and the reasons sit side by side again. Phone unchanged.
- **Why:** owner's choice, 12 Dec 2026, after seeing the live page: below the listings the events were too far down to be seen. Replaces the desktop "Place: below the listings" of story 53 (built, so the story file stays as it is).
- **Links:** stories 25, 53.

## 2026-12-12 — Artists: a page of its own, no panel
- **Decision:** "Artists" in the menu links to a page, `/artists`, with the genre pills and a grid of every artist (story 54). The Artists panel of story 51 is removed.
- **Why:** owner's choice, 12 Dec 2026, after seeing the live panel: a strip over the page did not read as a place of its own. Grid (option A) rather than rows by genre (B): it reuses the story 51 rule, and with 11 artists most genre rows would hold one artist. Removing the panel rather than keeping it with "See all": one way to reach the artists, less to test before the demo.
- **Replaces:** the panel part of "Artists: a working panel and an artist page, no following" (same day). Story 51's file is not changed (it has tests).
- **Links:** stories 51, 52, 54; `docs/design/artists-page-approved.html`.

## 2026-12-12 — Create a listening event, not connected: connect OnPlan on the page
- **Decision:** when the seller is not connected to OnPlan, the page has no "Back to your listing" and no header search. Under the title, a wide sand card sells listening events and OnPlan (heading, one line, three reasons) and holds the OnPlan connect card from Account details. Connecting there reloads the page with the form. The header search is also gone when the form shows; the form keeps its back link.
- **Why:** owner's choice, 12 Dec 2026, after seeing the live page: the back link and search led away from the one thing to do, and sending the seller to Account details lost them. Replaces the "link to Account details" in story 40 (built, so the story file stays as it is).

## 2026-12-12 — For sale: a clearer weight in the listing panel
- **Decision:** in Your account › For sale, the album title in each row uses the heading font (semibold condensed), 22 px on desktop and 20 px on phone. The open panel no longer repeats the album and version: its heading is "Edit listing". On phone the sheet covers the list, so a small line under "Edit listing" keeps the album and version. "Save changes" is outlined while nothing has changed and turns solid navy once something changes (no grey disabled button). The price stays bold.
- **Why:** owner's choice (option A of three), 12 Dec 2026, after checking the live site: the album title was hard to see and the grey "Save changes" was the heaviest element. The headings rule in CLAUDE.md (semibold condensed) was not applied to the row title. Options B (row and panel as one card) and C (a record block with "Create a listening event" as the main button) changed behaviour and needed more work before the demo.

## 2026-12-12 — For sale on desktop: one column, the panel opens under the listing
- **Decision:** on desktop, Your account › For sale is one column. Tapping a listing on sale opens its panel (condition, photos, price, "Save changes", "Create a listening event", "Remove listing") right under that listing, full width, with its content in two columns; the listings after it move down. "Close" or tapping the listing again closes it. Only one panel is open at a time. "Sell a record" stays at the end of the list. The phone keeps the sheet from the bottom.
- **Why:** owner's choice (option C, panel under the tapped listing), 12 Dec 2026, after seeing the live page: the short listing column beside the tall panel left two columns of very different heights. Under the tapped listing, rather than at the end of the list, so a seller with many listings sees what opened.
- **Consequence:** replaces the "On desktop the sheet becomes a panel beside the list" part of finding #74; `docs/design/my-listings-desktop.html` no longer shows the desktop layout. Story 8's file is not changed (it has tests). The list breaks in two while a panel is open.

## 2026-12-12 — Create a listening event from the For sale panel
- **Decision:** the listing panel in Your account › For sale also has "Create a listening event" (outlined, between "Save changes" and "Remove listing"). It opens the same form as the button on the listing page (`/listings/{id}/events/new`). Only listings on sale open the panel, so the rule of story 40 is unchanged.
- **Why:** owner's choice (option A), 12 Dec 2026, after a manual test: the Events tab sends the seller to For sale ("Open one of your listings…"), but the panel there had no way to create an event, a dead end. Option B (a link to the listing page) kept an extra step; option C (a listing picker in the Events tab) needed a new design.
- **Consequence:** story 40's file is not changed (it has tests). The panel now has three full-width buttons; Remove still asks first. No approved design for the button: it reuses the style of the one on the listing page.

## 2026-12-12 — The API contract in this repository is the agreed v1
- **Decision:** `docs/assignment-3/api-contract-v1.md` is the agreed contract v1 between Spindle and OnPlan: Sofia's draft of 11 Dec with the decisions of 11 Dec applied. No newer version is expected from OnPlan.
- **Why:** confirmed by Sofia on 12 Dec 2026. Waiting for "Sofia's updated version" kept the contract open with no reason.
- **Consequence:** any change to the API is agreed by both and recorded in this file first. Still open: the Inbox notice on cancel, the demo data, the keys exchanged outside the repository.

## 2026-12-12 — Events page: a date-led list
- **Decision:** all events, the soonest included, show in one list, soonest first. Each row: the day and month on the left, then the cover, type, title, time, place, "[n] going", "See the record" and the OnPlan link off. The soonest row has the sand background and "Next" under its date. One column on phone and desktop. Filters and "Illustrative data" stay above the list.
- **Why:** owner's choice, 12 Dec 2026: the wide Next card looked like a different thing, so it was not clear why it stood out. In a list ordered by date, the first row is plainly the next one. Chosen over A (section titles) and B (a "Next" pill).
- **Replaces:** the wide Next card of option B (same day).

## 2026-12-12 — Artists: a working panel and an artist page, no following
- **Decision:** "Artists" in the menu opens a panel with the 11 artists in the seed (story 51), and each artist has a page with their albums (story 52). The panel opens and closes with a click (desktop) or a tap in the drawer (phone). Data: a new `artists` table, linked to the albums by name; each artist's genre is set by hand in the table. Spindle has no following: no Follow button.
- **Why:** owner's choices, 12 Dec 2026: panel option C, artist page option 1, data option A (one place per artist, not repeated on 33 albums), genre option A (simple and explicit; David Bowie is Rock), opening option A (the same for mouse, keyboard and touch). A Follow button was dropped because there is nothing to follow.
- **Replaces:** the "Soon" / "Coming soon" Artists item of stories 15, 19 and 46, and the SPEC's out-of-scope line "Search by artist with an artist page". Those story files are not changed (they have tests).
- **Consequence:** two extra stories close to the deadline, not on the demo's critical path; the owner accepted the risk. "Let's Dance" (Soul and funk) shows on David Bowie's page but Bowie is under Rock; "Soul and funk" has no pill.
- **Links:** stories 15, 19, 46, 51, 52; `docs/design/artists-panel-approved.html`, `docs/design/artist-page-approved.html`.

## 2026-12-12 — Artist photos from Wikimedia Commons, with a credits page
- **Decision:** each artist has one freely licensed (or public domain) photo from Wikimedia Commons, shown cropped to a circle. A "Photo credits" page lists the author, licence and source of each, and says "cropped". It is linked from the desktop footer and from under the list on every artist page. With no photo, the cover of the artist's newest album is used. The photos stay as chosen even where the face is small at 92 px (Arctic Monkeys, Pink Floyd, David Bowie, Kaleo).
- **Why:** owner's choice, 12 Dec 2026. CC BY and CC BY-SA require a visible credit; the footer only shows on desktop, so the artist page carries the link too. Changing photos or adding a focus point per photo was polishing, not delivering.
- **Replaces:** the 2026-11-10 rule that the footer has no links, for this one link.
- **Consequence:** never use a photo to suggest an artist endorses Spindle (Kaleo's photo has a personality-rights flag on Commons).
- **Links:** stories 14, 51, 52; `docs/artist-photo-credits.md`.

## 2026-12-12 — No chevron boxes in the menu; menu text at 16 px
- **Decision:** no menu cell has a chevron or a box, on desktop or in the phone drawer. The hover highlight stays. Desktop menu text goes from 15 px to 16 px (option B).
- **Why:** every box said "Nothing here yet" or "Coming soon": it promised options that do not exist. 16 px matches the running text of the app.
- **Replaces:** story 19's chevrons and boxes on every cell (and today's entry for Events).
- **Open:** Artists keeps "Soon" and no link; its page and link are handled in another session.
- **Links:** stories 15, 19, 45; bug 24; `lib/rules/menuItems.ts`, `components/MainMenu.tsx`.

## 2026-12-12 — "Events" in the menu has no chevron box
- **Decision:** "Events" is a working link, so its menu cell has no chevron and no box, as "Log in" and the account cell. When there are no events, the Events page shows its own empty state (story 45).
- **Why:** on hover the box said "Nothing here yet" on a link that works (found by the Product Owner, 12 Dec 2026).
- **Replaces:** story 19's rule of a chevron on every cell, for Events.
- **Links:** stories 19, 45; bug 24; `lib/rules/menuItems.ts`.

## 2026-12-12 — Partner covers are always full addresses
- **Decision:** in the partner format (stories 42, 47), a seller's photo stored as a path on Spindle (`/photos/…`) is sent with Spindle's address in front (`https://spindle-three.vercel.app/photos/…`). Full addresses are sent unchanged; no photo still gives the album cover (Q15).
- **Why:** owner's choice, 12 Dec 2026 (option A), found in the first real request to `GET /api/v1/versions/{id}` (story 50): the seed photos are paths, which OnPlan would read against its own site. Falling back to the album cover (option B) was rejected because OnPlan would lose the photo of that copy.
- **Consequence:** OnPlan must allow images from `spindle-three.vercel.app`, besides coverartarchive.org and archive.org; the photo shows only while the public deploy is up. Story 42's file is not changed (it has tests).
- **Links:** stories 42, 47, 50; API contract v1, section 3.

## 2026-12-12 — Events page: option B, filters above the Next card, no search bar
- **Decision:** the Events page (story 45) shows, top to bottom: the headline on the page grid, the filters and "Illustrative data", the next event as a wide sand card ("Next · [type]", title, date and time, place, "[n] going", "See the record", the OnPlan link off), then the other events. The desktop header has no search bar on `/events`. Design: `docs/design/events-page-option-b.html`.
- **Why:** owner's choice, 12 Dec 2026, after seeing the built page: the headline sat off the grid beside a tall cover. Option B was chosen over A (small Next beside the headline) and C (no Next block) because the next event stands out and the page reads top to bottom. The filters sit above the card so choosing one visibly changes it too. With no search bar, the page follows story 38.
- **Consequence:** the soonest event can now be opened ("See the record"). The layout part of `events-page-approved.html` is replaced; its cell and the empty state still apply. Story 45's file is not changed (it has tests).
- **Links:** stories 38, 45.

## 2026-12-11 — The demo runs signed out until "Buy"
- **Decision:** the live demo starts signed out and logs in only at "Continue to checkout" (`docs/demo-script.md`, step 7), then goes straight to checkout.
- **Why:** owner's choice, 11 Dec 2026. The version page is never shown signed in, so the missing fit block for a signed-in buyer (story 49) never appears and the script needs no extra line.
- **Links:** story 49; `docs/demo-script.md`.

## 2026-12-11 — Events sit just before the listings on the version page
- **Decision:** on the version page, "Hear it before you buy" sits just before the listings: right column above the listings on desktop; after the track list and before the listings on phone. The same with and without priorities (story 49).
- **Why:** owner's choice, 11 Dec 2026. The same logic as the listing page (story 41): the buyer meets the events just before choosing a copy, and both pages behave alike.
- **Consequence:** on phone, a buyer coming from OnPlan sees the summary, the priorities link and the closed track list before the event. Accepted: the demo runs on desktop, where the area is visible without scrolling.
- **Links:** stories 41, 48, 49.

## 2026-12-11 — The version page opens without priorities
- **Decision:** `/versions/{id}` without priorities opens the version page, without the fit block, instead of sending the buyer to the priorities screen (story 49).
- **Why:** owner's choice, 11 Dec 2026. The OnPlan link (`url`, story 47) must reach the pressing the event is about; the priorities screen leads to a recommendation that may be another version. Fixed priorities in the link were rejected: the page would claim a match the buyer never asked for.
- **Consequence:** story 48 waits for story 49; the version page needs a design for the state without priorities.
- **Links:** stories 4, 47, 48, 49.

## 2026-12-11 — OnPlan sees the same copies as the version page

- **Decision:** `copies` in a pressing for OnPlan (story 47) are the active listings of that version (Shared rules): on sale, and green or yellow there. A red listing not yet moved never appears.
- **Why:** owner's choice, 11 Dec 2026 (finding #84). A buyer coming from OnPlan must not reach a copy Spindle itself hides as probably not this pressing; one rule decides which copies belong to a version.
- **Consequence:** OnPlan and the version page always show the same number of copies.
- **Links:** story 47; `lib/rules/activeListings.ts`; spec-review #84.

## 2026-12-11 — "All genres and formats" leaves the menu

- **Decision:** the "All genres and formats" item is removed from the desktop menu and the phone drawer (story 46). Artists stays as a "Soon" item.
- **Why:** owner's decision, 11 Dec 2026. Filters by genre and format (story 10) will not be built, so the item promised a feature that will not exist.
- **Consequence:** replaces that item in stories 15 and 19; their files are not changed. The genre crates on the home page (story 24) stay.
- **Links:** stories 10, 15, 19, 24, 46.

## 2026-12-11 — Pressing events: where they show and where they are created

- **Decision:** the "Hear it before you buy" area shows on the version page and on each listing page of that version. A seller creates an event from their own listing; it links to the listing's actual version. Stories 47 and 48 replace the listing-based parts of stories 42 and 41, which are built; stories 40 and 45 were changed before being written (`docs/assignment-3/prep-proposal.md`).
- **Why:** owner's choice, 11 Dec 2026. The buyer meets the event wherever they look at the pressing; creating from the listing picks the version for the seller, the step where a non-specialist goes wrong.
- **Consequence:** the version page needs an approved design for the area before story 48 starts; migration 0015; a seller with no listing of that version cannot create an event.
- **Links:** stories 40, 41, 42, 45, 47, 48.

## 2026-12-11 — Events page: one list with filters, cover beside the description

- **Decision:** the Events page (story 45) follows `docs/design/events-page-approved.html`: a headline, the next event, text filters by type (All, Listening sessions, Swap nights, Fairs), then event cells with the cover on the left and the description on the right (type, title, date and time, place, "[n] going", OnPlan link). One column on phone, two on desktop. An event about a record keeps "See the record", which opens that record's version page. The OnPlan link is underlined grey text; "Joining opens once Spindle and OnPlan are connected." appears once, under the list.
- **Why:** owner's choice, 11 Dec 2026, after five design rounds in the chat. The two-section layout read as a list of cards; the owner wanted a more minimal, editorial page. "See the record" stays so an event still leads to the pressing on sale.
- **Consequence:** replaces the Events page layout in `events-approved.html` (option 3, two sections). The event card, empty state and error state there still apply to story 41.
- **Links:** story 45; `docs/design/events-page-approved.html`; `docs/design/events-approved.html`.

## 2026-12-11 — OnPlan contract: events link to a version, not a listing

- **Decision:** a seller's event ("I will show this pressing here") is created in Spindle and sent to OnPlan (`POST /events`); OnPlan stores it and manages who joins. The event links to a **version**, not a listing: `record.ref` is the version id (UUID). OnPlan reads `GET /api/v1/versions/{id}` on `https://spindle-three.vercel.app`: album, artist, cover, pressing as separate fields (name, label, year, country, format), the version's `url`, and the copies on sale. A sold copy does not cancel the event (no `DELETE` on sale). The Event object adds `participation_mode` and `places_left`. If a `POST /events` times out, Spindle does not resend blindly: it reads `GET /events?record=...` and treats an event with the same `record`, `date` and `start_time` as already created. Demo ids: OK Computer 2012 Reissue `20000000-0000-0000-0000-000000000063`. Covers come from coverartarchive.org (redirects to archive.org).
- **Why:** owner's choice, agreed with Sofia on 11 Dec 2026. The event exists whether or not one copy sells; buyers choose a pressing, not a single copy. Spindle is where the buyer discovers the event; OnPlan is where they arrange to go with someone.
- **Consequence:** contract v1 changes (ids, endpoint, open questions 1–7 answered); Sofia updates the document. A version with no copies on sale still has its event, with an empty list of copies. Matching by `record` + `date` + `start_time` can mistake two events of the same version at the same time.
- **Links:** API contract v1 (11 Dec 2026); stories 40, 41, 42.

## 2026-12-11 — Phase 5 order: what the buyer sees first

- **Decision:** stories 41 and 45 come before 43 and 40. The `listing_events` table and illustrative events (labelled "Illustrative data") are built with story 41, so 41 and 45 do not wait for story 40. Q9 answered: disconnecting OnPlan cancels all the seller's active events (`docs/assignment-3/prep-proposal.md`).
- **Why:** owner's choice, 11 Dec 2026. 41 and 45 are what the buyer sees in the 18 Dec demo; 45 already has an approved design and 41 uses its event card. Story 40 needs story 43 (a connected account).
- **Consequence:** until story 40 is built, events in the demo are illustrative; a seller cannot create one live.
- **Links:** SPEC.md build phase 5; stories 40, 41, 43, 45; `docs/design/events-approved.html`.

## 2026-12-11 — End-to-end tests start from the seed's listings

- **Decision:** before every end-to-end run, a setup step puts every seed listing (ids `40000000-…`) back to its status in `supabase/seed.sql`, and sets any order on those listings that is not cancelled to `cancelled`. It only updates rows: nothing is deleted, and listings created by tests or by hand are left as they are.
- **Why:** owner's choice, 11 Dec 2026. Purchases made by hand on 30 Nov and 7 Dec sold listings 001, 005 and 018, and 17 of the 24 tests in `listings.spec.ts` failed because they count the seed's listings. Rewriting the specs to create their own data would take 1–2 days before the 18 Dec demo.
- **Consequence:** an order placed on a seed listing (by hand or in a demo rehearsal) shows as "Cancelled" after the next end-to-end run. The run writes to the shared Supabase database.
- **Links:** `tests/e2e/globalSetup.ts`; `playwright.config.ts`; DECISIONS 2026-12-11 (tests by level).

## 2026-12-11 — Tests by level: which tests run when

- **Decision:** a story with no screen runs only its unit tests. A story with a screen runs its unit tests and only the end-to-end tests of the area it changes (at 375 and 1280 px). The full end-to-end suite runs once before each push, in the background, without blocking work. `/mvp-progress` reports the result of the last full run and does not run the suite again.
- **Why:** owner's choice, 11 Dec 2026. The full suite is slow and blocks work, and a story with no screen cannot break a screen.
- **Consequence:** a failure outside the changed area shows up at the push, not during the story.
- **Links:** CLAUDE.md, "How we build a story", step 4; the mvp-progress skill.

## 2026-12-11 — Assignment 3: Spindle and OnPlan stay separate products; a listing OnPlan can read (story 42)

- **Decision:** for Assignment 3, Spindle integrates with OnPlan (Sofia's social plans app) through REST APIs; the two products stay separate. "Links to other platforms" leaves the out-of-scope list; a new build phase 5 holds stories 42, 43, 40, 41, 45 (story 44, shops, only if time is left). The feature freeze of 14 Nov 2026 was for the Assignment 2 delivery and does not apply. First story: 42, the rule `lib/rules/partnerListing.ts` that turns a listing into the format OnPlan reads (API contract v1, 11 Dec 2026). No endpoint yet: it comes in the API phase.
- **Why:** path agreed with Sofia on 7 Dec 2026 (Integration). Hearing a pressing before buying serves Spindle's buyer, who is not a specialist. The format is fixed and tested before OnPlan calls it.
- **Format choices (owner, 11 Dec 2026):** no traffic light: the purchase always happens in Spindle, where the listing page shows the light with its word before "Buy"; `availability` is `available` or `sold`, and a removed listing is "not found", so why a seller removed it stays private; `seller.name` is the shop name or "Private seller", as on every Spindle page (story 9, finding #64); `cover_url` is the seller's photo, or the album cover when there is none; `pressing` comes from the actual version.
- **Choices by the AI:** `pressing` as `{ name, label, year, country }` (Spindle has no catalogue number); `condition` as `{ code, name }`; `price` as `{ amount, currency }`. Approved by the owner.
- **Links:** story 42; Assignment 3 brief; `docs/assignment-3/prep-proposal.md` (Q6, Q7, Q11–Q15); OnPlan × Spindle API contract v1.

## 2026-11-21 — Cancel an order while it is "Paid" (story 39)

- **Decision:** a "Paid" order can be cancelled from "Your account → Orders" (design part 3, option A). Cancelling sets the order to `cancelled` and puts the record back on sale in one database step (`cancel_order`, migration 0013). A listing now has at most one order that is not cancelled, instead of one order in all. Cancelled orders sit in their own group, "Cancelled", under "Delivered"; the cancelled card keeps the buyer's message ("You wrote").
- **Why:** the owner's choices of 21 Nov 2026 (group 4 of the user-test feedback; 1a and 2a). A cancelled record has to be buyable again, which the old one-order-per-listing rule did not allow.
- **Consequence:** the seller's "Sold" tab reads the buyer's message only from orders that are not cancelled, so a new buyer never sees an old message. The "Order placed" and single-order pages are unchanged and do not show a cancelled status.
- **Choices by the AI:** "This order can no longer be cancelled."; the mask "Cancelling…"; the error "We couldn't cancel your order. Check your connection."; Esc closes the box as "Keep order", which gets the focus; the box buttons side by side on the phone; no "Simulated payment" inside the cancelled card, since the page already has that line.
- **Links:** story 39; stories 7, 18, 31; bug 8; `docs/design/user-test-options.html`; `supabase/migrations/0013_cancel_order.sql`.

## 2026-11-21 — Arrows on the genre row (desktop); where the checkout address comes from; two items closed

- **Decision:** from 1024 px, with 7 or more genres, the home page shows a heading "Crates by genre" and two arrows at its right end; one click moves the row one crate (story 36, design option A). This replaces the "No arrows" line of story 24; the story 24 file is not changed. On the checkout and the cart checkout, a line under "Ship to" says where the filled-in address comes from (bug 36). Bug 34: the order buttons are 12 px apart. UX finding #37 is closed: at 375 px "Soul and funk" fits on one line since the fine-line crates of 14 Nov.
- **Why:** the owner's choices after the user test of 21 Nov 2026. The user saw an empty address in "Your account" and a filled one at checkout, because the checkout also uses the address of the last order and the name given at sign-up.
- **Choices by the AI:** arrows 44 px; one click moves one crate; the arrows are disabled, not hidden, at the ends; the heading shows only with the arrows (desktop, 7+ genres). Texts under "Ship to":
  - saved address: "Filled in from the delivery address saved in your account. You can change it for this order."
  - last order: "Filled in from your last order. You can change it for this order."
  - name only: "Your name comes from your account. Fill in the rest."
  - nothing filled in: no line.
- **Links:** story 36; stories 24, 7, 20; bugs 34, 36; `docs/design/user-test-options.html`; `docs/ux-review/findings.json` #37.

## 2026-11-21 — Fixed header on desktop; no search on the purchase and account pages

- **Decision:** from 1024 px the header (navy row and search strip) stays on screen while scrolling (story 37). The cart, both checkouts and every account tab show only the navy row, with no search strip (story 38). The Search button is disabled until 3 characters in every search box (bug 38).
- **Why:** the owner's choices after the user test of 21 Nov 2026. 1024 px is where the desktop header already begins, so there is one desktop behaviour, not two.
- **Consequence:** story 19's "same header height on every page" no longer holds for the pages in story 38 (56 px instead of 120 px). The empty strip of bug 31 is gone.
- **Links:** stories 37, 38; bug 38; stories 19, 22.

## 2026-11-21 — Feature freeze lifted for the user-test feedback

- **Decision:** the freeze of 14 Nov 2026 is lifted for the feedback of one real user (test of 21 Nov 2026), and only for it. Of 17 points: 11 are built now, 5 wait for the next delivery (cart without log-in, wishlist and alerts, several messages to the seller, pausing a listing, search history and trends), 1 is not done (a way to skip "Help me choose a version": the help is the product, and the user is not the target buyer).
- **Built now:**
  - Bugs: cart count after a record leaves the cart; the two order buttons stuck together; cart items link to the listing; a text on the checkout address explaining where it comes from; a notice that "Buy now" buys only that record; the Search button.
  - New stories: a sold record stays in the cart, greyed, and blocks the checkout until removed (replaces the story 20 rule "it leaves the cart with a message"); arrows on the genre row on desktop (reverses option C of story 24); a fixed header on desktop; no search bar on the purchase and account pages; "Cancel order" while an order is "Paid".
- **Why:** the owner chose each destination on 21 Nov 2026. The designs (cart, arrows, cancel order) are in `docs/design/user-test-options.html`: option A of each.
- **Choices by the AI:** the 12 px gap between the order buttons; the texts "Sold to someone else", "Cancel this order?" and "Cancelled · €38.90 returned to you"; the cart count shows only the available records.
- **Cut rule:** if "Cancel order" has no passing tests by Sunday 22 Nov at 14:00, it moves to the next delivery.
- **Links:** `docs/design/user-test-options.html`; stories 20, 24, 7; bugs 33–38.

## 2026-11-14 — Desktop is the reference for this delivery; phone polish moves to the next one

- **Decision:** for the MVP delivery, desktop (1280 px) is the reference layout: the live demo and the main screenshots use it. The phone layout (375 px) stays built and tested at both sizes; its visual bugs are logged in `specs/bugs/` and fixed in the next delivery. Spindle's design principle stays phone first.
- **Why:** at the end of the MVP the desktop layout is the more polished one; the owner's manual checks found visual bugs on the phone. Polishing the phone now would take time from the submission PDF, the manual checks and the demo.
- **Links:** CLAUDE.md (visual direction); `docs/demo-script.md`; ARCHITECTURE.md ("Next delivery").

## 2026-11-14 — Feature freeze: nothing new after story 29

- **Decision:** no new stories, features or polish are added to the MVP. Story 29 and bugs 27 and 32 are the last product items. Bugs found in the manual tests are still fixed. The remaining time goes to the brief's deliverables, in this order: the manual tests in `docs/manual-tests.md`, the demo script (updated to the current flow and rehearsed), the Vercel address checked online, the submission PDF (12 migrations, final screenshots), and the 2 open Medium UX findings.
- **Why:** an assessment against the brief's criteria (section 6) found the product complete but the deliverables around it behind: 0 of 25 manual tests run (criterion 3), the demo script a draft that was never rehearsed and is out of date (criterion 7), the Vercel site not checked (criterion 6), and an outdated submission PDF. The brief values a small product that works over a large one half finished.
- **Links:** `.claude/skills/mvp-progress/references/brief-checklist.md`; story 29; bugs 27, 32.

## 2026-11-14 — Bug 27: the checkout starts with the account's name

- **Decision:** when the buyer has no saved delivery address and no earlier order, the checkout's Name field starts with the name given at sign-up; street, postcode and city stay empty. A saved address and the last order still come first. The name can still be edited (for a gift, for example).
- **Why:** bug 27: the name was asked at sign-up and again at checkout. The owner chose filling it in over removing the field from the checkout or from sign-up.
- **Choices by the AI:** a name with only spaces counts as no name.
- **Links:** bug 27; story 7; bugs 6 and 9; `lib/rules/shippingAddress.ts`.

## 2026-11-14 — Story 29: choices made while building

- **Decision:** orders, "Order placed" and the add-to-cart link behave like the pages in the story's list (header only, window on top). The cart window reads "Log in to see your cart" / "Create an account to see your cart", from the icon and from `/cart`. Closing goes back to the previous Spindle page in the tab, else home.
- **Why:** the owner chose these on 14 Nov 2026; "previous page" excludes the browser's start page and other sites.
- **Choices by the AI:** cart checkout uses the cart window; window up to 600 px tall; two panels from 768 px.
- **Links:** story 29; bug 32.

## 2026-11-14 — Story 33: a red listing says "different pressing" once

- **Decision:** on the listing card, a red listing's top line reads "Moved to [version]" (the link), without "It's a different pressing ·". The phrase stays in the card's "Pressing check · No match" line. The listing check screen keeps "It's a different pressing · moved to [version]". This replaces, for the listing card only, the story 5 text "Red listing: \"It's a different pressing · moved to [version]\""; the story 5 file is not changed.
- **Why:** with story 33 the phrase appeared twice on the same card. The owner chose removing it from the top line over keeping both or changing the meaning in the Pressing check line.
- **Links:** story 5; story 33; bug 4.

## 2026-11-14 — Stories 30–34: choices made while building

- **Decision:**
  - Account tabs (story 31) are links with their own addresses: `/account/orders`, `/account/for-sale`, `/account/details`; `/account` shows Orders; `/my-listings` redirects to For sale.
  - The account menu card (story 32) shows no counts, unlike the flyout design: the story does not ask for them, and they would be loaded on every page.
  - Log out from the menu (story 32): on a page that needs an account, the server sends the user home; elsewhere the page reloads signed out. After Esc or a choice the focus returns to the pill; after a tap outside it stays where the user tapped.
  - Paying a cart (story 30) with several records ends on `/orders/placed?ids=…`, shown only if every order belongs to the signed-in buyer. A cart with one record ends on the story 7 one-record page, to avoid "paid for 1 record · each seller ships their own".
  - Track previews (story 34) come from the iTunes Search API (free, no key); the album must match by name and artist after the same title rule; answers are kept for one day, as MusicBrainz (bug 29). With no match, no previews.
  - The 30-second previews of story 11 are now in scope as story 34; the rest of story 11 (Spindle Pro) stays out. This updates the 2026-11-11 decision "Stories 10, 11 and 13 move to the next delivery".
- **Why:** each story needed these to be built and tested; the owner chose the menu without counts and the one-record page on 14 Nov 2026.
- **Choices by the AI:** red tint #f5e2df (the design shows only green and amber); the Pressing check line in semi-transparent white; cards 12 px apart; preview pill 44 px high, a second tap pauses; texts "Loading your orders…", "We couldn't load your orders. Check your connection." and the same for listings and details; "Search for a record" when there are no orders.
- **Links:** stories 30, 31, 32, 33, 34; `docs/design/` options approved 14 Nov 2026.

## 2026-11-14 — Every log-in opens the log-in window

- **Decision:** the separate log-in and sign-up pages stop appearing. Every log-in opens the window of story 27 (in the two-panel size of story 29): Buy, Continue to checkout, Add to cart, Sell, the menu, the cart icon, and a session that ends during a checkout. A page that needs an account (checkout, cart checkout, cart, sell, Your account), opened by its address while signed out, shows only its header with the window on top; after logging in it shows its content. `/login` and `/signup` open the home page with the window. This replaces the story 27 line "The separate log-in and sign-up pages stay".
- **Why:** in manual tests the cart icon opened the old page (bug 32) while every other button opened the window; two ways to log in felt incoherent. The owner chose opening the requested page under the window over sending the user to the home page, so they keep the context of what they opened; under the window only the header shows (design option C), since the window covers almost all of the page on desktop and all of it on phone.
- **Links:** story 27; story 29; bug 32.

## 2026-11-14 — Bug 29: album details found more often, kept for one day

- **Decision:** when the album page looks up MusicBrainz, curly and straight quotes count as the same ("Let’s Dance" = "Let's Dance"). If several record groups have the album's exact title and artist, a plain album wins over a compilation or live album, and those win over a single or EP; within the same kind, the earliest wins. If MusicBrainz answers "busy" (503), the page asks once more after 1.2 seconds. Successful answers from MusicBrainz and Wikipedia are kept for one day, so a page opened again does not ask again. This replaces "the data is fetched when the page opens" in the 2026-11-10 decision (album page: details from MusicBrainz and Wikipedia).
- **Why:** bug 29. The straight apostrophe found no match; the 2006 single "Divenire" (1 track) won over the album because its date "2006" sorts before "2006-11-07"; MusicBrainz refuses requests that arrive in quick succession. The owner chose patching the search (option A) with the one-day cache over storing the MusicBrainz ID or the details in the database.
- **Not fixed:** dates that are wrong in MusicBrainz itself stay wrong ("AM" shows 1 January 2013, "Whatever People Say I Am…" shows 2005). "Seven Days Walking" keeps its 80 tracks: in MusicBrainz the only group with that exact title is the 7-volume compilation. Two 503s in a row still leave the page without the date and label until the next visit.
- **Choices by the AI:** the 1.2-second pause and a single retry; one day as the time an answer is kept.
- **Links:** bug 29; story 21; story 28; `lib/rules/albumDetails.ts`; `lib/external/albumDetails.ts`.

## 2026-11-14 — Story 28: tapping an album always opens its album page

- **Decision:** every album tap opens `/albums/[id]`. Only the action card changes: "Help me choose a version" (no saved ranking), "See your recommendation · Based on: … · Change" (saved ranking; "Change" opens the priorities screen with the ranking filled in, as story 3), "Nobody is selling this album right now" (no listings). On phone the album cover is 60% of the width on every album page, including the story 21 page, so the action button shows without scrolling. If MusicBrainz fails, the track list comes from the album's earliest version in the database, without "Bonus" tracks. This supersedes the tap rules of stories 1, 2, 12, 16 and 17 ("tap an album → priorities screen"); their files are not changed.
- **Why:** in manual tests, signed in and out, the same tap led to three different places, so navigation felt incoherent. The buyer wants to be sure what they are buying before choosing. Option A of the brainstorm (one album page) was chosen over keeping three destinations. The smaller cover (A′) was chosen because with option A the button fell below the first screen on phone.
- **Links:** story 28; story 21; `docs/design/album-page-with-listings-options.html` (option A′).

## 2026-11-14 — Bug 28: an album with no listings opens its own page from search too

- **Decision:** in the search suggestion box (home, results page and desktop header) and on the search results page (`/search`), clicking an album with no listings opens its own page (`/albums/[id]`), the same page used on the genre screen since bug 17. The dark "Nobody is selling" card above the results is removed everywhere. On hover, and when the row is highlighted with the arrow keys, the "No listings" tag on that row reads "Nobody is selling this album right now". On a touch screen there is no hover: a tap opens the album's page, which already shows the message.
- **Replaces:** decision #44, and the 2026-11-10 line "The search results and the home box keep the card (#44)."
- **Why:** bug 28. Clicking the album led nowhere, and the message sat below the list, apart from the album it refers to. The owner chose one behaviour in every search place over keeping the card on `/search`, no message on touch screens over a two-tap row, and changing the tag text over a tooltip or a second line.
- **Links:** bug 28; bug 17; story 17; `docs/design/album-no-listings.html`.

## 2026-11-14 — Story 27: details of the log-in window

- **Decision:** signed out, Add to cart opens the log-in window; the story 20 line "Log in to add this record to your cart" is removed. The home card "Sell a record" also opens the window. After logging in or creating an account in the window, the next page opens with a full page load. In the "Create one" state the titles are "Create an account to buy / to add to your cart / to sell" and "Create an account" from the menu; "Selling is free. You need an account." stays for Sell, "Welcome back." shows only in the log-in state, and "You are buying:" only for Buy in the log-in state.
- **Why:** one way to log in for every signed-out action. The full page load makes the header and the cart show the record just added; without it they showed the state from before logging in.
- **Links:** story 27; story 20; `components/LoginWindow.tsx`; `lib/rules/loginWindow.ts`; `tests/e2e/loginWindow.spec.ts`.

## 2026-11-14 — Genre crates show a pattern from the genre's world (fine line)

- **Decision:** each genre crate keeps its colour, name and record count, and the decorative disc is replaced by a fine-line drawing from the genre's world, in one thin line weight in the crate's text colour: a staff with notes (Classical), sound waves (Electronic), azulejo tiles (Fado), a brick wall with a spray stroke (Hip-hop), mid-century shapes (Jazz), a lightning bolt in outline (Rock), 70s rings (Soul and funk). Full-crate patterns fade towards the name. The same crate heads the genre screen. This replaces the 2026-11-11 decision "Crate name on phone: smaller disc".
- **Why:** the owner wanted each crate to show the style of its genre. Option B was chosen over instruments and own colours and fonts per genre. The fine-line variation was chosen because the first drawing of B looked childish, and buyers are eclectic, so the crates should look like one shop.
- **Links:** `docs/design/genre-tiles-options.html` (B · variation 1); `components/Crate.tsx`.

## 2026-11-13 — Deadline moved to 23 Nov 2026

- **Decision:** the MVP delivery and the 5-minute demo are on 23 Nov 2026, not 15 Nov. CLAUDE.md and the progress script use the new date. Earlier entries that mention 15 Nov are kept as they were: they record the reasoning at the time.
- **Why:** the course moved the delivery date.
- **Links:** `CLAUDE.md`; `.claude/skills/mvp-progress/scripts/progress.py`; `docs/PROGRESS.md`.

## 2026-11-13 — Bug 26: the suggestion box says why nothing is found under 3 characters

- **Decision:** when a buyer has typed 1 or 2 characters in a search box (spaces and accents do not count), the suggestion box opens under the field with only "Type at least 3 characters to search." (the story 17 text). With nothing typed, no box is shown. No search runs and nothing can be highlighted with the arrow keys. This applies to every search box with suggestions: home, results page and the desktop header. It supersedes the story 16 criterion "With fewer than 3 characters, no box is shown"; the story 16 file is not changed.
- **Why:** in manual testing the buyer could not tell why no albums appeared while typing (bug 26). The owner chose the hint inside the suggestion box over a fixed line under the field or a hint only on Enter.
- **Links:** bug 26; story 16; story 17; `lib/rules/suggestionBox.ts`; `tests/unit/suggestionBox.test.ts`; `tests/e2e/suggestions.spec.ts`.

## 2026-11-13 — Story 26: one "Add …" line per missing option

- **Decision:** in "Change", each option not yet in the saved order has its own line, "Add Sound", "Add Condition", and so on. Each one adds that option at the end. With 3 options saved there is one line, which names the option instead of "Add a fourth option" as in the design. The top row has no up arrow and the bottom row has no down arrow: the space stays empty, with no greyed arrow. The button is "Change", as in the story; the design said "Edit".
- **Why:** a saved order can have 1 to 4 options, so "a fourth option" did not fit every case. Chosen by the owner.
- **Links:** story 26; `docs/design/account-change-priorities-options.html` (option B); `lib/rules/priorities.ts`; `tests/unit/changePriorities.test.ts`; `tests/e2e/changePriorities.spec.ts`.

## 2026-11-13 — Story 27: log in in a window on the page, not on a separate page

- **Decision:** when a signed-out user taps Buy, Continue to checkout, Add to cart, Sell or the menu "Log in" link, a window opens on the current page (design option A). The separate log-in and sign-up pages stay for a direct address and for Your account when signed out. This replaces the "separate log-in screen" step of story 9 for these actions.
- **Why:** the owner found the extra navigation step confusing: the user leaves the record to see a generic screen. The window keeps the record visible.
- **Links:** story 27; story 9; `docs/design/login-sheet-options.html` (option A).

## 2026-11-11 — Story 26: the buyer changes the buying order from the account page

- **Decision:** a signed-in buyer with a saved order can change it on the account page (design option B: up and down arrows per row, and "Add a fourth option"). "Save my order" replaces the saved order; "Cancel" keeps it. This supersedes the story 23 line "there is no way to change the ranking from the account page".
- **Why:** the owner asked for it. The order is used for the recommendation, so the buyer must be able to update it.
- **Links:** story 26; story 23; `docs/design/account-change-priorities-options.html` (option B).

## 2026-11-11 — Bug 22: the home sentence is one line from 1024 px; two lines on phone

- **Decision:** the sentence "No jargon, no homework. We tell you which version to buy and check every listing." is on one line from 1024 px. On a phone (375 px) it wraps onto two lines at normal size.
- **Why:** on a phone it cannot fit on one line at a readable size. The owner chose two lines over smaller text.
- **Links:** `specs/bugs/bug-22-homepage-sentence-line-break.md`.

## 2026-11-11 — UX finding 41: the Illustrative data label stays at the top

- **Decision:** the "Illustrative data" label stays at the top of the recommendation page. It is not moved next to the offer. Story 25 is unchanged.
- **Why:** story 25 says the top label covers the whole page and no extra label is added (finding 41). The owner chose to keep it there.
- **Links:** `docs/ux-review/findings.json`, finding 41; story 25.

## 2026-11-11 — Crate name on phone: smaller disc

- **Decision:** the decorative disc on a genre crate is 55% of the crate, placed at the top right, so it no longer runs into the genre name at 375 px.
- **Why:** UX finding 37 (the owner chose "fix it now").
- **Links:** `components/Crate.tsx`; checked at 375 px.

## 2026-11-11 — Spec review findings 46 to 71: kept as built

- **Decision:** the behaviour and wording flagged in findings 46, 47, 51, 52, 53, 56, 60, 62, 63, 70 and 71 stay as built. No new story changes them.
- **Why:** the owner reviewed each finding on 11 Nov 2026 and chose "keep as built".
- **Links:** `docs/spec-review/findings.json`.

## 2026-11-11 — Story 25: no "Shop" tag, plain glossary words and one label

- **Decision:** on listings the "Shop" tag is removed; the shop name stays. On the recommendation page "Reissue", "first pressing", "reissue" and "pressing" are plain text, with no underline and no tap explanation. The second "Illustrative data" next to the ratings line is removed; the label at the top stays.
- **Why:** story 25, findings 40 to 42.
- **Links:** story 25; story 9 (the row for sellers in SPEC.md no longer names the tag).

## 2026-11-11 — Stories 10, 11 and 13 move to the next delivery

- **Decision:** stories 10 (filters, messaging the seller), 11 (30-second previews, Spindle Pro) and 13 (wishlist, "Because you like…") are not built in this MVP. They have no story file and stay under "Not in this MVP" in SPEC.md.
- **Why:** the deadline is 15 Nov 2026. The remaining MVP work (story 24, the test gaps, the submission PDF, the manual checks and the demo rehearsal) needs the time. Specifying them now would mean inventing behaviour and designs.
- **Links:** SPEC.md, "Not in this MVP"; DECISIONS.md, 2026-11-07, "Left out of the MVP".

## 2026-11-11 — Album test: MusicBrainz is replaced by a local stub
- **Decision:** the e2e album test answers the MusicBrainz requests from a local stub (tests/e2e/musicbrainzStub.mjs, port 4010). The dev server reads its address from MUSICBRAINZ_URL, which only the test setup sets. Without the variable the app calls MusicBrainz as before.
- **Why:** the album test failed in full runs when MusicBrainz did not answer. The test no longer depends on MusicBrainz; it still depends on Wikipedia, which is called live.
- **Choices by the AI:** a fixed answer for Kind of Blue only; Wikipedia is still called live; the stub starts only with Playwright's own server, because a server already running on port 3000 does not get the variable.

## 2026-11-11 — Story 24: the crate row moves by mouse drag

### A mouse drag moves the crate row
- **Decision:** with 7 or more crates, a mouse drag moves the row. A drag of 5 px or more does not open a crate under the pointer. Trackpad and touch swipe stay native. Snapping is off during the drag and returns on release.
- **Why:** story 24 and option C say the row moves by drag; a mouse did not move the row.
- **Choices made while building (not in the story):** the 5 px threshold; mouse only.

### The phone label shows the real visible range
- **Decision:** with 7 or more crates, the label reads the crates actually on screen, e.g. "Showing 1 to 2 of 7 genres" on a phone. The story's "1 to 4" applies where four crates are visible.
- **Why:** a fixed "1 to 4" would be wrong on a phone, where about two crates fit.
- **Links:** Story 24, option C in `docs/design/crate-carousel-options.html`.


## 2026-11-11 — Recommendation page (desktop): track list under the cover, reasons as cards

### Layout A4
- **Decision:** on desktop, the left column holds the cover (340 px), the title, the artist and the track list. The right column holds "Get this one", the three reasons as cards (Price, Original, Sound) in the palette tones sand, line and cream, the "Based on … Change" line, the buying card and Compare pressings. "Get this one" starts level with the top of the cover.
- **Why:** the owner chose option A4 from the variants of the track-list layout (finding 38, option a). The cards balance the right column with the left.
- **Not decided here:** the cover size of 340 px and the card padding are design values, not rules. Phone is unchanged.
- **Links:** Story 25, `docs/design/recommendation-track-list-options.html` (A4).

## 2026-11-11 — No back button on any screen

### Rule
- **Decision:** no screen has a back button or a "Back to …" link. This covers the round back arrow and text links such as "Back to search", "Back to versions", "Back to the recommendation", "Back to the listing", "Back to your cart", "Back to compare" and "Back to sign up". Navigation is the header (logo, menu, search) and the browser's back arrow.
- **Why:** the owner's decision for bug 16 (expected: no back button and no "Back home" label on any screen). Back and forward are in the browser.
- **Trade-off accepted:** a screen with no other link (for example "This record is no longer available" or the order confirmation) keeps only the header's links.
- **Not changed:** approved designs in `docs/design/` that still show a back button are not edited. The code follows this rule.
- **Supersedes:** the back-link criteria in the stories (for example story 7 "Back to search", story 17 "← Back to home", story 4 "Back to compare") and the back-button parts of the 2026-11-10 decisions for bug 16 and the recommendation screen.
- **Not covered:** the "Back" button inside the yellow warning dialog (story 5). It is a choice in a dialog, not a screen.

## 2026-11-11 — Recommendation page: no slider, no "Shop" tag, no dotted underlines

### Slider, seller tag and underlines removed
- **Decision:** on the recommendation page, the price slider is removed and the typical-price sentence stays, labelled "Illustrative data". The "Shop" tag next to the seller name is removed. The dotted underlines on "Reissue", "first pressing" and "reissue" are removed. The "Illustrative data" label at the top of the page covers the whole page.
- **Why:** the owner's UX review, iteration 8 (findings 39 to 42). The slider does not show it can be moved, the word "Shop" is unclear, and the dotted underlines do not say what they do.
- **Not decided here:** the track list under the cover in the left column (finding 38). It is a layout change and needs an approved design first. See Story 25.

## 2026-11-11 — Spacing: inner padding and edge margins for cards, buttons and covers

### Padding follows the mockups in docs/design
- **Decision:** the padding of the screens follows the values used in the mockups in `docs/design/`:
  - Cards: 12–16 px inside, with a thin border and rounded corners.
  - Pill buttons: 9–14 px vertically and 14–26 px horizontally; the main button has a minimum height of 48 px.
  - Covers and images inside a card: the same inside padding as the card, so they do not touch its edge.
  - Page margins: 16 px on each side on phone.
- **Why:** bug 21 (components without padding). The repository had no written rule for padding, so the mockup values are the reference.
- **Not decided here:** the exact value for each element. Each element picks a value in the range above when it is built.
- **Links:** bug 21 (`specs/bugs/bug-21-components-without-padding.md`).

## 2026-11-11 — Bug 20: track list on the left of the album page

### The track list sits under the cover on desktop
- **Decision:** on desktop, the album page shows the track list on the left, under the cover and the release facts. The musician's text stays on the right. On phone, the track list comes after the musician's text and the source line.
- **Replaces:** the placement of the track list in `docs/design/album-details-no-listings.html` (story 21), which had it on the right under the musician's text. Approved 2026-11-10.
- **Why:** the owner asked for it (bug 20), against the approved design.
- **Story:** story 21, album page (bug 20).

## 2026-11-11 — Bug 24: the account cell has no chevron box

### The signed-in account cell is a working link, like "Log in"
- **Decision:** when signed in, the account cell of the desktop menu (the initials) is a working link with no chevron box. It no longer says "Nothing here yet" on hover.
- **Replaces:** the rule of story 19 that every menu cell has a chevron box, for the account cell only. "Log in" was already the exception (2026-11-10).
- **Open:** "Home", "Sell for free" and "Cart" also say "Nothing here yet" on hover. Not changed, because the bug names only the account.
- **Why:** the owner's bug 24: the box should not appear.
- **Links:** bug 24 (`specs/bugs/bug-24-account-hover-empty-box.md`), story 19.

## 2026-11-10 — Story 24: more genres and a crate row for 7+ genres

### Seven or more genres: progress line, no arrows; Classical and more albums
- **Decision:** a Classical genre is added (8 albums by Ludovico Einaudi). Rock gets 4 Kaleo, 3 Pink Floyd, 4 Arctic Monkeys and 4 Radiohead albums. Crates are sorted alphabetically. From 7 crates, the row shows a progress line and "Showing 1 to 4 of N genres", with no arrows. The row moves by drag, trackpad or swipe; on phone it swipes sideways.
- **Replaces, on the home page:** the six-genre rule of the Assignment 1 design (the "six crates" decision), and the arrows of the first proposal.
- **Why:** the owner asked for more categories and does not like arrows. Option C was chosen from the three in `docs/design/crate-carousel-options.html`.
- **Numbering:** this story is 24, not 23: story 23 is already the account priorities story (`specs/stories/story-23-account-priorities.md`).
- **Chosen by the owner:** full demo data for all 23 albums; option C; Classical as the new genre.
- **Chosen by the assistant (not confirmed by the owner):** which four albums of each band are "the most popular" (Pink Floyd: Wish You Were Here, Animals, The Wall besides Dark Side; Arctic Monkeys: Whatever People Say I Am, Favourite Worst Nightmare, AM, Tranquility Base Hotel & Casino; Radiohead: The Bends, OK Computer, Kid A, In Rainbows).
- **Years not yet confirmed in a discography:** Wish You Were Here (1975) and Animals (1977); Divenire (2006 or 2007); Una Mattina (2004).

## 2026-11-10 — Story 23: account shows the saved buying priorities

### The account page lists the saved buying priorities, display only
- **Decision:** the account page lists the signed-in buyer's saved ranking, numbered from 1. It is display only: the ranking is changed on the album's priorities screen (story 2), because that screen belongs to an album and the account has none. The section is hidden when no ranking is saved. Design: `docs/design/account-priorities.html`, approved by the owner.
- **Why:** the owner chose display only over an editor on the account page.
- **Chosen by the owner:** display only, no "Change" button.

## 2026-11-10 — Story 22: navy top row and search strip on desktop (option B)

### The desktop header is navy in its top row, and the search moves under it
- **Decision:** on desktop (1280 px and wider) the top row of the header is navy with cream text and icons, the same navy as the footer (story 14). The search is a cream strip under the navy row, on every page except the sell pages. Its dark letters stay dark. Option B of `docs/design/header-navy-options.html`, chosen by the owner.
- **Why:** the owner liked the footer's navy and asked for the same in the header. Option B keeps the search as the clearest control on the page.
- **Replaces:** story 19's rule that the search sits in the top row between the logo and the menu on every page but the home page. The home page's own search row is now the same strip on every page.
- **Exception:** CLAUDE.md's visual direction gives cream backgrounds and navy only for primary buttons and selected states. A navy top row on every desktop page is an exception, as the footer already is.
- **Trade-off accepted:** the search takes a second band (64 px), so the header is taller than in story 19. Option A (inverting the search too) was not chosen.
- **Phone:** unchanged (cream). Story 22 is desktop only.

## 2026-11-10 — Bug 16: no "Back to home" label on any screen
- **Decision:** the "← Back to home" link is removed from the search results, the sell search and the genre screen. The browser's back arrow is used instead. This supersedes the criterion in story 17 ("← Back to home" returns to the home page) and decision #28 (sell search). The approved design `docs/design/search-results-desktop.html` still shows the label and is not changed.
- **Why:** the owner's decision for bug 16. The label is not needed, because back and forward are in the browser.
- **Trade-off accepted:** the results page no longer has a link back to home except the logo in the header.
- **Links:** bug 16 (`specs/bugs/bug-16-back-home-button-still-shown.md`).

## 2026-11-10 — Story 14 back in the MVP (process)
- **Decision:** the desktop footer (story 14) is part of the MVP again. Supersedes "Story 14 outside the MVP" (2026-11-08).
- **Why:** the owner's decision, 10 Nov 2026.
- **Trade-off accepted:** the footer takes time from the week before 15 Nov, which was meant for the demo script and the PDF.
- **Links:** none. The footer has no links, so there are no new pages.

## 2026-11-10 — Album page: details from MusicBrainz and Wikipedia

### The page for an album with no listings shows its details
- **Decision:** the page `/albums/[id]` for an album with no listings also shows: a short description of the musician (from Wikipedia), the release date (full date), the publisher (label), and the track list (from MusicBrainz). It keeps the message "Nobody is selling this album right now" with the same wording. It does not change the priorities or recommendation screens.
- **Why:** the buyer asked for more detail on this page.
- **Sources:** MusicBrainz for the release date, label and tracks; Wikipedia for the musician's description. The page shows "Source: MusicBrainz" and "Source: Wikipedia" instead of "Illustrative data" (this page only).
- **Replaces:** the approved design `docs/design/album-no-listings.html` for the added fields; a new design must be approved first.
- **Choices by the AI:** the description is the first 3 sentences of Wikipedia's summary, with a link to the full article; the tracks and date come from the earliest release of the album in MusicBrainz (1959 for Kind of Blue), not from our version names; the data is fetched when the page opens, so no new table or migration; requests name the app generically ("Spindle-MVP"); Wikipedia text is CC BY-SA, so the page links to the article and names the source.

## 2026-11-10 — Album page: which release gives the label and tracks

### The usual track count, earliest release (replaces "earliest release")
- **Decision:** the label and the track list come from the release that has the usual track count of the album's releases in MusicBrainz (the most common count; on a tie, the larger one). Among those releases, the earliest one is used. The release date is the album's first release date (full date), not the date of that release.
- **Why:** the first edition in MusicBrainz for Kind of Blue is a reel-to-reel with 3 tracks, and a 2009 reissue has 12 tracks with alternate takes. Neither is the album people know.
- **Replaces:** the rule "the earliest release" in the album page entry above.
- **Choices by the AI:** the tie rule (larger count); for old albums the release date comes from the album, since MusicBrainz often gives only the year for early releases.
- **Story:** story 21.

## 2026-11-10 — Bug 17: an album with no listings has its own page (genre screen)

### Tapping an album with no listings on the genre screen opens its own page
- **Decision:** on the genre screen, an album with no listings opens its own page (`/albums/[id]`), which says "Nobody is selling this album right now" and "Check back later, or browse other albums in this genre." The dark card above the results no longer appears on the genre screen. The search results and the home box keep the card (#44).
- **Replaces**, on the genre screen only: decision #44 and the story 12 wording "the message here".
- **Why:** bug 17 — tapping an album on the genre screen did nothing.
- **Choices by the AI:** the second sentence; the page shows the cover, title, artist and year; an album that opens goes to its priorities screen; an album not in the demo has no page. The design was approved on 2026-11-10 (`docs/design/album-no-listings.html`).

## 2026-11-10 — Bug 18: saved priorities keep skipping the screen (not a bug)

### Priorities: a saved ranking is used automatically
- **Decision:** a signed-in buyer's saved ranking is used for every album, and the priorities screen is skipped. "Change" replaces the ranking. Story 2 phase 2 and the 2026-11-07 decision stand.
- **Why:** the owner reviewed bug 18 and chose to keep the current behaviour.
- **Choices by the AI:** none.

## 2026-11-10 — Recommendation screen, desktop: option C

### Recommendation screen, desktop: option C (replaces option A's two columns)
- **Decision:** on desktop (from 1024 px) a large cover (25 rem) with the album title and artist sits on the left and stays in view; everything else reads down one column on the right (max 40 rem): "Get this one", the recommended version, the reasons, "Based on … · Change", then the listings with the fair price bar and "Compare pressings". The phone is unchanged. No back button on either size (bug 16).
- **Why:** the two columns of option A were out of balance (a short left column against a long list of listings on the right). Design: `docs/design/recommendation-balance-options.html`, option C.
- **Replaces:** the "listings beside the recommendation" placement on desktop (story 3 · Scope, finding #21); the listings still load on their own with their own loading mask and error screen.
- **Choices by the AI:** "Based on … · Change" moves under the reasons on desktop (it stays last on the phone); the cover is 25 rem wide; the "Illustrative data" label stays at the top of the left column.
- **Not decided:** the navigation flow between the album, the priorities and the recommendation.

## 2026-11-10 — Type weights and recommendation screen

### Type weights: headings semibold, running text regular
- **Decision:** headings in Barlow Condensed at 600 (was 700). Running text in Inter at 400 (was 500 or 600 in many places). Buttons and links keep 600. Prices and totals keep bold.
- **Why:** the owner found the bold type heavy across the app.
- **Changes CLAUDE.md:** the visual direction now says "semibold (600) condensed headings; regular (400) running text", not "bold".
- **Choices by the AI:** the exception for buttons and links (they keep 600); prices and totals stay bold.

### Recommendation screen, desktop: option A, and no back button
- **Decision:** no back button on the recommendation screen (phone and desktop); "Change" stays. On desktop only: no grey "Matches" tags and no "N for sale · from €X" line on the left (the listings beside it say this); the "Track list" is shown only when there are tracks; the reasons have a tick; the fair price bar and "Compare pressings" sit under the listings in the right column. The "Illustrative data" label stays.
- **Replaces** two story 3 lines on desktop: the "Matches" tags and the "from €X" count.
- **Choices by the AI:** the bar runs half a range beyond each end of the typical range, so a price outside it still shows; the bar's wording for screen readers.

### The "Log in" cell has no chevron box
- **Decision:** "Log in" is a working link, so its menu cell has no chevron and no box. Story 19 asks for a chevron on every cell; this is the one exception.
- **Why:** the box said "Nothing here yet" on a link that works.

## 2026-11-10 — Bug round 3: 8, 9, 13

### The buyer can message the seller from a paid order (bug 8)
- **Decision:** the message lives in a new table `order_messages` (`0011_order_messages.sql`): one per order, only while the order is Paid, 500 characters at most. The seller reads it under the sold record on the Sold tab of My listings. No replies, no unread state, no email.
- **Why:** design option A, with the seller side, the single message and the Paid-only rule chosen by the owner. A written message stays visible on the order after delivery.
- **Choices by the AI:** the 500-character limit; the texts "Write a message first.", "Use at most 500 characters.", "Your message to the seller", "Not now" and "Message from {name}"; the label says "the seller" and not the shop name.

### Saved addresses and password change on "Your account" (bug 9)
- **Decision:** saved addresses live in a new table `addresses` (`0010_addresses.sql`): one delivery row and, only when different, one billing row. No billing row means "billing is the same as delivery". The billing address is only stored and shown; orders keep the shipping address only.
- **Checkout:** it starts with the saved delivery address, then the address of the last order, then empty. This replaces bug 6's "last order only".
- **Password:** changing it asks for the current one, checked by Supabase Auth with a fresh log-in; a new password must be at least 8 characters and different from the current one.
- **Choices by the AI:** the texts of the messages ("That isn't your current password.", "Password changed.", "Addresses saved." and the others); four address fields (name, street, postcode, city) as in the checkout; refusing a new password equal to the current one.


### The photo viewer stops at the first and the last photo (bug 13)
- **Decision:** on the listing check screen, a photo opens full screen (design option A). The arrows and the swipe stop at the first and the last photo, with no wrap-around; the previous or next arrow is disabled at the ends.
- **Why:** simpler, and the dots and "Record · 2 of 3" already show where you are. Only photos that exist are in the viewer.
- **Choices by the AI:** zoom 2.5 times; a swipe needs 50 px; a double tap is two taps within 350 ms; the texts "Enlarge cover photo", "Photo viewer", "Previous photo", "Next photo".

## 2026-11-10 — Bug round: 15, 12, 7 (protection steps), 14, 10, 11

### Sign-up never says whether an email is registered; email confirmation stays off (bug 15)
- **Decision:** a registered email shows "We couldn't create an account with these details." with "Already registered? Log in" and "Back to sign up". The text "This email already has an account" is removed. The screen promises no email, because email confirmation stays off in the MVP, as already decided.
- **Known risk, accepted:** while confirmation is off, a new email is signed in at once and a registered one is not, so a person can still tell them apart (and the answer takes about 116 ms against 255 ms). The bug is only partly closed.
- **Why not fixed fully now:** it needs email confirmation on, which means reliable email delivery during the 5-minute live demo and reworking about ten end-to-end tests that create accounts through the form.
- **How to close it later:** turn on "Confirm email" in Supabase, create test users through the admin API instead of the form, redo this screen (a new email would then need the same screen) and re-run the sign-up tests.
- **Replaces** the story 9 criterion "Signing up with an email already in use shows 'This email already has an account'" (story file not changed, it is built).
- **Choices by the AI:** the wording of the heading, "Already registered? Log in" and "Back to sign up"; the sand card.

### The checkout of your own listing goes back to the listing with a notice (bug 12, finding #12)
- **Why:** the seller's own listing already shows "Your listing" instead of Buy. A typed or saved checkout address showed a "not found" page, which does not say what happened. Now it lands on the listing page with "This listing is yours, you can't buy it".
- **Trade-off accepted:** the notice travels in the address (`?notice=own`), so it also shows if that link is copied.
- **Choices by the AI:** the text of the notice; the sand card under the title "Is it really this one?".

### The checkout shows one line, "How protection works"; the four steps open on click (bug 7, protection steps)
- **Why:** four numbered steps with step 1 highlighted looked like four things the buyer has to do.
- **Detail:** the sentence "Pressing check, payment held until delivery, and a refund if the record isn't as listed." is inside the opened block, above the steps. The confirmation screen is unchanged.
- **Replaces** in story 7 (built): "The four steps are explained on the screen" and "What protection covers: …" as always-visible text.
- **Choices by the AI:** the bordered card with a chevron, hover colour and keyboard focus outline; the label "Protection steps" for screen readers.

### The grey bar on the listing sheet is removed (bug 14)
- **Why:** it looked draggable but did nothing, and we do not build dragging for the MVP.
- **Detail:** the sheet closes with Close, with Escape (new) and, on a phone, by tapping the dimmed page. Escape is ignored while "Remove this listing?" is open.
- **Choice by the AI:** Escape to close.

### A listing on sale can change its condition, photos and price (bug 10)
- **Decision:** "Save changes" in My listings saves condition, photos and price in one step, only while the listing is still on sale. The version still cannot be changed. The same rules apply as when listing (price rule, four conditions, cover and record photo required). The matrix photo can be replaced or added, never removed. Replaced photo files are deleted from Storage, with no undo.
- **Replaces** story 8 use case 4 and the criterion "Editing a listing changes only its price" (built, file not changed).
- **Choices by the AI:** "Changes saved", "Save changes", "Check the condition, price and photos, then save again.", "The version can't be changed.", the "Change" label on saved photos.

### "Selling from" is chosen for each listing (bug 11)
- **Decision:** the sell form always shows "Selling from", pre-filled with the place of the seller's last listing (or the profile's), and "Change" lets the seller pick another for this listing. The place is stored on the listing (migration 0008: `seller_city`, `seller_shop_name`). Older listings show the profile's place. The profile keeps only the first place.
- **Why:** a seller with two shops in different cities must say where each record is sold from.
- **Alternatives not chosen:** pre-fill from the profile only; pick from a list of past places; change the profile's place (would change old listings).
- **Applied:** migration 0008 was applied to the shared database on 2026-11-10 (two new nullable columns and a replaced `create_listing` with the same arguments).

### Designs approved for bugs 8, 9 and 13 (option A each)
- **Bug 8:** a "Message the seller" button on the order opens a form with one text box; one message, no thread and no reply in the MVP: the seller only reads it. The seller reads it inside the "Sold" row of My listings: a line "Message from the buyer" with the text and a "New" tag until opened (part 4, option A of the design file). No new screen and no menu item.
- **Bug 9:** "Your account" keeps one screen with three blocks: Details, Password, Addresses (delivery, and billing "same as delivery" by default). The saved delivery address is the default at checkout and wins over the address of the last order (bug 6).
- **Bug 13:** full-screen photo viewer with Close, swipe between cover, record and matrix, and double-tap zoom on a phone.
- **Trade-off accepted:** the viewer (13) is the heaviest option for a P5 bug, kept complete on purpose.
- The designs are in `docs/design/bug-fixes-options.html`.

## 2026-11-10 — Story 20: how the cart was built
- **Decision:** the cart is the table `cart_items` (buyer, listing), unique per buyer and listing. "Add to cart" uses the same rule as the checkout (`canAddToCart`): red, sold and the seller's own listing are refused by the server. Pay for the cart is one database function (`place_orders`): one order per record, all or nothing, and the paid records leave the cart in the same step.
- **Records that leave the cart:** the cart screen removes a record that was sold or removed and shows a message once. If it happens between opening the checkout and paying, nothing is paid and the buyer returns to the cart.
- **After paying** the buyer goes to "Your account", where the orders are; story 7's confirmation screen is for one order only.
- **Header:** the cart icon with the count sits at the right of the header (phone and desktop); the desktop search is slightly narrower (min. 150 px, was 180).
- **Choices made while building (not in the story):** the redirect to "Your account"; "is no longer available and left your cart" for a removed record; the title "Album, version" in the cart; "This record is no longer available" if adding is refused by the rule; the cart icon also shown when signed out.
- **Trade-off accepted:** the message for a record that left the cart shows only once, and the cart count in the header is read on every page for signed-in buyers.

## 2026-11-10 — Story 20: cart design approved (1B, 2A, 3A)
- **Decision:** "Add to cart" is a text link with a cart icon under "Buy" (option 1B), 48 px high. The cart is a classic cart icon with a count in the header, plus a "Cart" cell in the drawer (2A). The cart screen is a list plus a summary card (3A). The designs are in `docs/design/cart-options.html`.
- **Why:** the Product Owner chose these options and asked for the usual e-commerce cart icon.
- **Trade-off accepted:** the header of story 19 changes (one new icon at the right), and "Add to cart" looks less prominent than "Buy".
- **Choices made in the design (not in the Product Owner's words):** the texts "Added to your cart", "View cart", "In your cart", "Log in to add this record to your cart"; the icon also in the "Add to cart" link; no number when the cart is empty; the 48 px height of the link.

## 2026-11-10 — Bug 7: the postcode field has an input mask
- **Decision:** while typing, the Postcode field keeps digits only (at most 7) and adds the hyphen by itself once the fifth digit is typed (4050262 becomes 4050-262). Letters and spaces are dropped, also when pasted.
- **Why:** the format 0000-000 is already known, so the buyer should not type the hyphen. The hyphen only appears with the fifth digit so that deleting backwards is not blocked by a hyphen that comes back.
- **Not changed:** the check stays in `postcodeError` and `canPay` (finding #41); the mask only shapes the typing (`maskPostcode` in `lib/rules/shippingAddress.ts`, with a decision table). Story 7 is not changed.
- **Changed test:** the checkout test typed `4050031` and expected the format message; with the mask that is a valid 4050-031, so it now types `40500` (incomplete).
- **Trade-off accepted:** with the cursor in the middle of the field, the cursor can jump to the end after the mask runs. No package installed.

## 2026-11-10 — Bug 6: the checkout starts with the address of the most recent order
- **Decision:** the "Ship to" fields start filled with the shipping address of the buyer's most recent order, read from `orders` (`getLastShippingAddress` in `lib/db/orders.ts`). The buyer can still edit every field. A buyer with no earlier order sees empty fields, as before.
- **Why:** buyers had to type the same address on every purchase. The Product Owner chose "last order" over saving the address on the profile, which would need a migration and keep personal data outside the order.
- **Replaces** the 2026-11 decision "Checkout address is typed for each order" (finding #24) and the line "typed for each order, not saved" in story 7 (built, so its file does not change). Still no personal data is stored beyond the order.
- **Set aside:** saving on the profile (migration, risk close to the deadline); "most used address" (the Product Owner first chose it, then changed to "most recent", which is simpler).
- **Trade-off accepted:** it only works after a first purchase, and the address cannot be edited outside the checkout.

## 2026-11-10 — Bug 4: the Match / Check / No match words are explained
- **Decision:** under the legend on the list of copies for sale there is a "What do these mean?" disclosure (`components/LightLegendExplained.tsx`), closed by default. Match: "All three checks match this version". Check: "At least one check is uncertain". No match: "It's a different pressing".
- **Why:** buyers did not know what the words meant. Match and No match reuse the story 5 summary wording; the Check line is the general form of "One check is uncertain". The word still shows, never colour alone.
- **Choices made while building (not in the bug):** the title "What do these mean?", the Check text, and closed by default.
- **Trade-off accepted:** closed by default keeps the list short, but it may go unnoticed. The explanation is not on the listing check screen, which has its own summary.

## 2026-11-10 — Bugs 2 and 3: hover states and whole-card links
- **Decision:** every interactive button and link has a hover state, defined once in `app/globals.css`: navy pills turn a slightly lighter navy (#323d57); outlined pills, round icon buttons and selectable cards fill with sand; underlined links get a thicker underline; enabled buttons show a pointer cursor. List rows and cards that are links use `hover:bg-sand` with opacity. A card that is one big link uses `.card-link`: it lifts 2 px with a shadow, has a navy focus ring and no motion if the user prefers reduced motion.
- **Home page:** on "This week at the shop" each card ("See which to buy", "Sell a record") is one link; the pill inside is a visual span, never a nested link or button. The genre crates use the same class.
- **Why:** bug 2 (no hover) and bug 3 (only the button was clickable). One link per card keeps one tab stop, visible focus and no nested interactive elements.
- **Choices made while building (not in the bugs):** the colour #323d57, the 2 px lift with shadow, sand at 40% or 60% on list rows, the 3 px focus ring, and hover on the genre crates.
- **Trade-off accepted:** the global rules match Tailwind class names (for example `bg-navy`), so renaming a class removes its hover silently. A screen reader reads each card as one link with all its text.

## 2026-11-10 — Bugs 1 and 5: loading under the header; the list of copies uses the full width
- **Decision:** every `loading.tsx`, including the checkout, shows the header (logo, search, menu) and puts the shared LoadingMask only over the content below it. On desktop the list of copies for one version ("N for sale") uses the shared 72 rem width and shows its rows in two columns from 1024 px; on phone it stays one column. The list beside the recommendation does not change.
- **Why:** a full-screen loading state cleared the header and search on every navigation (bug 1), and the list of copies filled only a 42 rem left column (bug 5). Same width rule as 2026-11-09 (one page width).
- **Not changed (Product Owner's choice):** Your account, sell, log in, sign up and search keep their narrow body.
- **Choices made while building (not in the bugs):** two columns with a 2 rem gap from 1024 px; `pb-16` on the loading pages; a mask height of 24 rem.
- **Also changed:** `supabase/seed.sql` now ends its `truncate` with `cascade`, so running it again works once orders exist.

## 2026-11-10 — Stories and bugs in separate folders of `specs/`
- **Decision:** `specs/stories/` holds the story files (`story-<n>-<name>.md`); `specs/bugs/` holds the bug files (`bug-<n>-<title>.md`). Files were moved with `git mv`, so history is kept.
- **Why:** a bug is not a story (the log-bug skill already says so); with both in one folder, the list of stories mixed with bug reports and the progress script and the reviews had to filter by file name.
- **Changed:** paths in SPEC.md, CLAUDE.md, the skills (log-bug, mvp-progress incl. `progress.py`, spec-review, ux-review), `docs/PROGRESS.md` and both findings registers (old evidence paths updated so the links work).
- **Not changed:** the 2026-11-07 entry below, which describes the first layout.
- **Trade-off accepted:** the findings registers of closed reviews were edited (paths only, no text).

## 2026-11-10 — Story 20: one cart per account, one order per record
- **Decision:** the cart belongs to the account (new table) and adding needs login. Records from several sellers can be in it. Shipping (€4.90) and protection (€2.00) are charged for each record, as in story 7. Pay creates one order per record. A record sold to someone else leaves the cart with a message. "Buy" stays and "Add to cart" is a second button. The cart opens from a "Cart" cell in the menu, with the count.
- **Why:** it keeps the order table and "Your account" as they are, and the €34.90 total of story 7 does not change.
- **Changed from the first answers:** "fees once per order" and "add while signed out" were set aside because they clashed with "one order per record" and "cart in the account".
- **Trade-off accepted:** fees add up quickly with several records; a "Cart" cell changes the menu of stories 15 and 19, already built.
- **Choices made in the story text (not in the Product Owner's words):** the texts "Add to cart", "Remove", "Go to checkout", "Cart" and "Your cart is empty"; nothing is paid if one record was already sold; the €71.80 example. The cart screen, the "Cart" cell and the "Add to cart" button need an approved design before the story starts.

## 2026-11-10 — Story 19: the search moves to the top row on every page but the home page
- **Decision:** on desktop, from 1280 px, the search sits in the top row between the logo and the menu on every page except the home page; only the home page keeps the search in its own row under it. Under 1280 px the search keeps its own row on every page. On the sell pages there is still no header search.
- **Why:** the Product Owner asked for it after seeing the recommendation page: the second row took vertical space on every page.
- **Replaces in story 19** (built, so its file does not change): "the search full width below" and "same header height on every page". The header is now 56 px high on every page but the home page.
- **Choices made while building (not in the Product Owner's words):** in the top row the Search button is a magnifier icon and the placeholder reads "Search records", because the field is about 225 px wide; the suggestion box is 28 rem wide, wider than the field; under 1280 px the second row stays, because the top row would leave about 80 px for the field at 1024 px.

## 2026-11-10 — Story 19: menu with chevrons replaces the desktop menu of story 15
- **Decision:** a new story, because story 15 is built and tested and its file does not change (CLAUDE.md). On desktop the row under the search is replaced by cells with chevrons in the top row; the loose "+ Sell for free" and account badge leave the top-right corner. The phone drawer of story 15 stays and gains chevrons.
- **Why:** the row under the search box was confusing, and every working item in it already existed elsewhere (logo, Sell button, account badge).
- **Replaces in story 15 (desktop only):** the row under the search; "Home" as an item (the logo is Home); the pill that marks the current page; "Artists" and "All genres and formats" with a "Coming soon" tag (now grey with "Soon" and a chevron box).
- **Choices made in the design (not in the Product Owner's words):** the texts "Nothing here yet", "Coming soon", "Soon", "Esc closes"; the chevron box on the grey cells (kept, the open point of the design); "Sell for free" as an outline and the Search button as the one solid button; the same header height on every page.

## 2026-11-09 — UX review round 6: page width, checklist wording and small fixes
- **Decision:** on desktop every page shares one width (72 rem) and one left edge; "Sell for free" and Log in sit inside it. Pages with a narrow body (account, log in, sign up, search) are left-aligned columns of 42, 48 or 28 rem under the header. Priorities and the listing check use two columns from 1024 px (UX #5, #6, #22).
- **Why:** the logo and the content started at different edges on different pages, and Log in sat at the window edge, outside the content.
- **Checklist wording (changes story 5, built):** each row is worded by its result, with nothing on the right: "Matrix photo matches", "Matrix photo: can't be sure", "Matrix photo doesn't match", "Matrix photo: check pending" (same for cover and label, country and year); a missing photo says "Matrix photo: no photo to check". Story 5 keeps its original text (CLAUDE.md); this entry is the rule (UX #9).
- **Why:** "Matrix photo matches — Uncertain" read as a contradiction.
- **Choices made while building (not in the story or the design):**
  - Pay shows "Fill in your address to pay" until the address is complete (#14).
  - Log in and sign up have a back button labelled "Back to search" and the line from the design, "Just browsing? You can search and get recommendations without an account." (#11).
  - Traffic-light colours, less vivid at the Product Owner's request: green #3f7a4b, amber #c8923a, red #a8403a; the words stay (#7).
  - Soul and funk crate: navy text and a navy dot; Hip-hop crate: background #74644f, so the text passes 4.5:1 (#21).
  - The logo is larger on desktop only (about 158 px wide, was 91 px); phone unchanged (#36).
  - The menu row starts at the logo's left edge; the phone drawer uses #fffdf9; suggestion rows show a sand square until the cover loads (#32 to #34).
  - Buy sits to the right of the traffic light from 1024 px; the Shop tag follows the shop name; the version name on the sell form wraps (#13, #15, #19).
- **Kept as the story says:** after "Send review" the order shows only "Thanks, your review is in." (#35; already in DECISIONS 2026-11-09, story 18).

## 2026-11-09 — End-to-end tests: one real log-in per account
- **Decision:** specs that only need a signed-in user reuse one real log-in per account per worker (`tests/e2e/session.ts`). `login.spec.ts`, `signup.spec.ts` and `menu.spec.ts` keep using the real form.
- **Why:** about 200 log-ins per run hit Supabase Auth's rate limit (429); the app showed a generic failure and the suite failed at random (3–9 tests per run at 6 workers; 0–1 after the change).
- **Trade-off accepted:** a session bug that only shows on a fresh log-in is caught only by the log-in specs. One occasional failure per run remains, cause unknown.
- **Not done:** the app still shows a generic failure when Supabase answers 429 (a message for it would be a new rule).

## 2026-11-09 — Story 18 (phase 4): rate the seller, and the open findings of story 9
- **Decision:** the reviews that story 9 left for phase 4 become a new story, **story 18 · Rate the seller**, because story 9 already has Traceability rows with tests and a built story file is not changed (CLAUDE.md). Only the seller is rated, 1 to 5 stars, with no comment yet (a later story). The buyer is asked right after "It arrived, all good" and can answer later from "Rate this seller" on the delivered order. The summary ("★ 4.8 · 12 reviews") shows on the seller line of listings; there is no seller page and no way to read single reviews.
- **Why:** stars alone are quick to give and to show as an average, and a comment nobody can read adds a field, checks and tests for no visible benefit. Asking after confirming receipt reaches the buyer when they have just seen the record; the second chance on the delivered order adds ratings without changing the confirm step. "Only verified buyers can review" (2026-11-07) holds: only the buyer of a "Seller paid" order can rate.
- **Differs from:** story 9 · Out of scope ("Public profile page (comes with reviews)", "Reviews (phase 4)"): there is still no public profile page; DECISIONS 2026-11-07 "No public profile page in the MVP" holds. SPEC · build order: "story 9 (reviews)" is now "story 18".
- **Findings of story 9, kept as built (Product Owner, 2026-11-09):**
  - **#65:** the log-in and sign-up texts ("Welcome back. Log in to buy and sell records.", "Create your account", "One account to buy and sell records.", "No account? Create one") stay.
  - **#67:** with no profile name, the header shows "Me" and Your account hides the name row. The name is required at sign-up, so this only happens with a missing profile.
  - **#68:** after log-in only addresses inside Spindle are followed; any other goes to the home page. It stops a link from taking the user to another site after they log in.
  - **#69:** "Log in" in the header returns to the current page and is hidden on the log-in and sign-up pages.
- **Choices made in the story text (not from the Product Owner's answers):** the "Not now" button, the average with 1 decimal, the line "No reviews yet", the texts "How was the seller?", "Send review" and "Rate this seller", and the loading and error states.
- **Choices made while building (not in the story or the design):**
  - The question opens by itself only in the tab where the buyer has just confirmed; after a reload the delivered order shows "Rate this seller" instead.
  - After "Send review" the delivered order says "Thanks, your review is in."; the buyer cannot see or change the stars they gave.
  - The loading mask says "Sending…" and the error says "We couldn't send your review. Check your connection."
  - The stars are numbered radio buttons (1 to 5), so the keyboard and screen readers work.
  - Illustrative reviews in the seed: Ana Sousa 5 reviews (4.4), Rui Ferreira's shop 12 (4.8), João Pinto 1 (5.0), Marta Lopes none. They have no order behind them (`order_id` empty).
  - The rating line shows on the list of listings and on the listing check screen, not on the checkout or the order screens.
  - The tests use their own seller, so the seed reviews never change.

## 2026-11-09 — Story 15 (phase 4): menu
- **Decision:** desktop: a row of links under the search box. Phone: a ☰ button, top left, that opens a side drawer (option B of `docs/design/menu-options.html`). Items: Home, Sell for free, Your account (Log in when signed out), and two illustrative future features, Artists and All genres and formats, with a "Coming soon" tag and no link.
- **Why:** the Assignment 1 design has a hamburger on the phone; the Product Owner chose the drawer for its look and use. The future items show where the product is going and cost no screens.
- **Differs from:** story 15 · Scope (links in the header; open points on devices and items), changed in the story file before it had Traceability rows.
- **Choices made while building (not in the story or the design):**
  - "+ Sell" leaves the phone header and lives in the menu. On desktop the "Sell for free" and "Log in" buttons stay on the right, and the same links are also in the row.
  - "Log in" in the menu returns the user to the page they were on, as the corner link does (story 9).
  - The row is on every page, including the sell pages, where it sits under the logo because the header search is hidden there.
  - The drawer keeps the keyboard focus inside while open and returns it to ☰ when it closes.
  - The signed-in state reaches the menu from the root layout (`components/SignedIn.tsx`), because the header is also used inside client error screens.
  - Screenshots of the other stories were not regenerated: they show the header without the menu until the final screenshot run for the PDF.

## 2026-11-09 — Story 16 (phase 4): search suggestions
- **Decision:** the suggestion box is for buyers only: the home page, the results page and the desktop header. The sell search (story 8) has no suggestion box.
- **Why:** on the sell search the box covered the list of albums that screen already shows under its box, with the same albums.
- **Differs from:** story 16 · Scope, which gave the sell search the same box (changed in the story file, before its Traceability rows had a sell row).
- **Choices made while building (not in the story or the design):**
  - The box also opens on the results page, because it is the same search box there.
  - An album that does not open shows the tag "Not in the demo", as on the results rows of story 1. The design only has "n versions" and "No listings".
  - Tapping an album with no listings shows "Nobody is selling this album right now" inside the box.
  - ↑ ↓ stop at the first and last row; ↑ on the first row removes the highlight, so Enter opens the results page.
  - The typed text is not underlined in the rows (the design underlines it).

## 2026-11-09 — UX review iteration 5: findings #10, #24–#30 and the glossary
- **#10 A red listing links to the version it moved to:** on the listing check screen of a red listing ("It's a different pressing · moved to 1990 Reissue"), the words "moved to 1990 Reissue" are a link that opens the verified listings of that version, with the buyer's priorities kept in the address. Same on the red row in the listings (beside a version, or on the phone list). Why: the screen tells the buyer where the record belongs but gave no way to go there. Trade-off: one more path out of a warning screen; the back button still works. Story 5 is not changed (already built with tests); the rule lives here. Open point: if the new version has no active listings, the link still opens its listings page, which then shows its own "Nobody is selling" message (not decided).
- **#24 Genre screen:** about 12 px of space between the back button and the coloured banner, as on the other screens.
- **#25 Compare, phone:** the link under a version reads "See version" so it stays on one line; on desktop it stays "See this version".
- **#26 Lighter tags:** the priority pills in the top card of the comparison, the "Your #N" labels and the "Matches: …" tags on the version page use a light style (white with a thin border), so they no longer look like buttons. Navy stays for buttons, selected choices and the "★ Recommended" band. The "Matches" tags of the recommendation screen were already light.
- **#27 Sell form hint:** under the disabled "List for sale", one line lists everything still needed, in the order of the form, and shrinks as it is filled in: "Still needed: city, condition, front cover photo, record photo, price" (the city only the first time). It replaces "Add your city to continue".
- **#28 Back buttons:** "Back to home" on the sell search and "Back to versions" on the sell form, as on the version picker. (The sell search is the first sell screen, so its back button goes home.)
- **#29 Crates:** on the small crates of the home page the record sits a little higher and further out, so it never touches the genre name ("Electronic").
- **#30 Home, desktop:** the sentence "No jargon, no homework…" sits directly under the title, at the normal text size, as on a phone.
- **Glossary inside a title:** when a term in a title is tapped (e.g. "Reissue"), its explanation uses the normal text font and size, beside the word, not the large title style. Trade-off: in a title it can wrap onto two lines with a wide gap between them.
- **Code:** the unused "buy" mode was removed from the sell search (`AlbumSearch`); `AlbumRow` stays because the results page and the genre screen use it. New shared `components/BackLink.tsx` for the new back buttons.

## 2026-11-09 — Story 4 · Compare pressings
- **Sound word from a rule:** the 1–5 sound score becomes a short word: 5 "Very clean", 4 "Clean", 3 "Balanced", 2 "A bit flat", 1 "Flat". Why: the data only holds the score and the story asks for a word and no numbers. A fixed rule needs no migration. Trade-off: the words are ours, not written per version.
- **Typical price = the stored range:** the row shows the range of story 6 (e.g. "€28–€36"); a version with no range shows "Not known yet". Why: it is what the row name says. The approved design showed one number (€32) and was updated to the range.
- **First pressing = the album's oldest version:** "Yes" for the version with the oldest release year, "No" for the others, even when the oldest has no listings. Why: same meaning as story 3 (finding #52). Trade-off: in the demo data no column says "Yes", because the 1972 original has no active listing.
- **"Original" highlights "First pressing":** the buyer's priority "Original" ("I want the first pressing", story 2) marks the First pressing row; Price, Sound and Condition mark their own rows. "For sale" is never a priority.
- **Cover only in the top card:** the columns have no cover. Why: an album has one cover (`albums.cover_url`), so three columns would repeat it. If versions get their own covers later, each column can show its own (needs a new field).
- **Texts chosen by us:** "★ Recommended", "Next best", "Your #1", "Your #2", "See this version", "Back to compare", "Fit with your priorities", "Matches: …" / "Not a match: …", and the footer line. Ties between versions: the cheaper first (same rule as story 3).
- **Version page:** the page opened from a column is `/versions/<id>?priorities=…`. A listing opened from it goes back to the recommendation, not to the version page (open point, not decided).

## 2026-11-09 — Story 17 · Search decisions (findings #42–#45, #54)
- **#42 One heading:** up to 3 suggested albums sit under one heading "Did you mean…?", each with the full album title. Why: one heading is enough for up to 3 items; repeating it adds noise on a phone. The story 17 design shows the same.
- **#43 Suggestion order:** closest first; on equal distance, newest release first. Why: the spec was silent; it matches the "newest first" rule used for results.
- **#44 "Nobody is selling" card:** after tapping an album with no listings, the dark card with the album title and artist stays above the results. Why: the spec was silent; story 17 does not change this screen.
- **#45 Timing and texts:** the search waits 250 ms after typing; "Searching…" and "We couldn't load the albums. Check your connection." stay, used on /search in the shared `LoadingMask` and `ErrorScreen`. Why: the spec gives no texts or timing; chosen in story 1 and accepted.
- **#54 Old link:** the bare page "Nobody is selling this album right now." stays, and its "Back to search" link goes to /search. Why: story 1 already stops the buyer before this screen; the page only covers old links.
- **Short search text:** with fewer than 3 characters no search runs and the page shows "Type at least 3 characters to search.", keeping the typed text in the search box. Why: the user sees why nothing happened; no search was made, so "No albums found" would be wrong.

## 2026-11-08 — Build order of stories 17, 16 and 15 (process)
- **Decision:** story 17 (results page) is built first in phase 4, then story 4 and story 9 (reviews). Stories 16 (suggestions) and 15 (menu) are built only if time is left, in that order.
- **Why:** story 17 fixes the screen that confuses buyers on the demo path. The others are additions. A clear cut line keeps the week before 15 Nov for the demo script and the PDF.
- **Trade-off accepted:** without story 16, the results page opens only from Search or Enter. Story 16's "See all results" line is not there. Story 15 also has no approved design.
- **Seller search (story 8):** when story 16 is built, the sell search screen gets the suggestion box too; a suggestion opens the list of versions, not the recommendation. Until then it stays as built.

## 2026-11-08 — Story 14 outside the MVP (process)
- **Decision:** the desktop footer (story 14) is not part of the MVP. Its spec file stays.
- **Why:** it is not on the demo path, it has no approved design, and its links are undecided (there are no About, Terms or Contact pages). The week before the 15 Nov delivery goes to the demo script, the PDF and the stories that fix a real problem (17, 16).
- **Supersedes:** "Stories 14 and 15 in phase 4" for story 14. Story 15 stays in phase 4.
- **Trade-off accepted:** the desktop demo has no footer, so "All catalogue data is illustrative" shows only in the labels on each screen.

## 2026-11-08 — Real album covers (seed)
- **Decision:** the 10 seed albums use real covers, linked from Cover Art Archive (`coverartarchive.org/release-group/<id>/front-500`). This replaces "Generated covers and photos (seed)" for album covers only; listing photos stay generated.
- **Why:** real covers make the catalogue recognisable to a buyer. Links, not copies: the app stores no image files and no new package or key is needed. The ids were looked up once in MusicBrainz and saved in `seed.sql`.
- **Trade-off accepted:** (1) copyright: the covers belong to their owners; the app only links to a public archive, as an academic prototype. (2) If Cover Art Archive is slow or down, the covers do not show and there is no fallback (it returned one temporary error during checking); without internet the app would not work anyway. (3) Only the 10 seed albums; a new album still needs a link, because `cover_url` stays required. (4) The files in `public/covers/` are no longer used and were left in place.

## 2026-11-08 — Stories 16 and 17 · Search (spec)
- **Decision:** search results move from the home page to a page of their own (story 17); a suggestion box with covers (option B) appears under the search box (story 16). Story 1 stays as built.
- **Why:** after typing, the home page showed the results above the crates and the featured card, so it was unclear which page the buyer was on. The suggestion box covers "results while typing" and the page covers "all results".
- **Trade-off accepted:** story 1's "results update as the user types" on the home page is replaced. A decision made in story 1 is reversed, with the owner's approval.
- **Sell search (story 8):** decided in "Build order of stories 17, 16 and 15" above: it stays as built until story 16 is built.

## 2026-11-08 — Stories 14 and 15 in phase 4 (process)
- **Decision:** the desktop footer (story 14) and the menu (story 15) go in phase 4, "If time allows".
- **Why:** neither is needed for the 5-minute demo path, and neither has an approved design yet. They are cut first, together with the other phase 4 stories.

## 2026-11-08 — Story 4 (phase 4): compare pressings

### The version page is defined, from the "Compare pressings" columns (finding #14)
- **Why:** story 4 linked to a "version page" that no story defined. Design: `docs/design/version-page.html` (same blocks as the recommendation screen and the listings).
- **Decided:** option A, a dedicated page per version, with a "Back to compare" link.
- **Trade-off accepted:** one more screen to build and test.

### The comparison rows are plain words, not 1–5 scores (finding #26)
- **Why:** the design (`Spindle_mockups_by_section.pdf` p. 11) uses words (Cleaner / Warmer, Yes / No, Near mint / Worn). Scores stay inside the recommendation rule (story 3).
- **Differs from:** story 4 as first written ("scores 1–5").

## 2026-11-08 — Story 7 · Step 3 (phase 4): the buyer confirms receipt

### "It arrived, all good" sits on the "On its way" card in Your account; no "My orders" list page (story 7 · Phase 4)
- **Why:** the design (`Spindle_mockups_by_section.pdf` p. 8 phone, p. 10 desktop) shows the card on Your account; a list page has no design.
- **Decided:** orders still waiting show under "On its way"; confirmed ones move to "Delivered", without a button (my choice, so that a confirmed order does not stay under "On its way").
- **Differs from:** story 7 · Phase 4, which says step 3 "needs a My orders screen".

### The buyer can confirm right after paying, even though "Seller ships" does not work (story 7 · Out of scope)
- **Why:** step 2 is out of the MVP, so nothing marks an order as shipped; waiting for it would need a seller-side screen that has no design. "Shipped" stays undone on the bar.
- **Differs from:** the design, which shows "Shipped" already done.

### One more question before the money is released: "Are you sure? The money is released to the seller."
- **Why:** confirming cannot be undone. Buttons "Yes, release the money" and "Not yet" (my wording).
- **Trade-off accepted:** one extra tap on the happy path.

### "Report a problem" is not shown
- **Why:** refunds and disputes are out of scope (story 7). A button that does nothing would mislead.
- **Differs from:** the design, which shows the button.

### Confirming is one conditional update, not a database function
- **Why:** only an order of this buyer that is still "Paid · waiting for the seller" becomes "Seller paid", in one statement, so a double tap or two tabs confirm it once. No migration; `orders.status` already has `seller_paid`.

### A sold or removed listing opened from a link says "This record is no longer available", with "Back to search" (story 5 and 7 · finding #61)
- **Why:** the generic "not found" page does not say what happened. Applies to the listing check and the checkout. A listing that never existed stays "not found".

### Your account is as wide as My listings (max 2xl) instead of a narrow column
- **Why:** the order card with its four steps needs the width on desktop. My choice.

## 2026-11-08 — Light emphasis cards

### Emphasis cards are light sand, not dark brown (all screens)
- **Why:** the dark brown cards (order confirmation, "Nobody is selling this album right now", the listing check's condition, the "0% commission" card on the sell form) were too heavy and unbalanced the pages. They are now sand (#f1e6d0) with a thin border and navy text. The home page's featured card keeps the design's navy.
- **Differs from:** the Assignment 1 designs and `order-confirmation.html`, where these cards are dark brown.

## 2026-11-08 — Story 12 · Home page as in the design

### The home page follows the Assignment 1 design: six crates, navy featured card (story 12)
- **Why:** the colour balance of the design comes from six crates in different colours (tan, navy, dark brown, cream, grey) that spread the dark across the row, and from a navy featured card balanced by a light card. With three beige crates and a beige card the page looked flat. Replaces the earlier choices of showing only genres whose albums open and of a sand featured card.
- **Kind of Blue (Jazz), Com que voz (Fado) and Illmatic (Hip-hop) are showcase albums:** versions only, no listings, so those crates open as "No listings". Counts stay real. Illmatic was chosen by the AI; the design has no hip-hop album.
- **Exception to CLAUDE.md:** the strong colour of the featured card is the design's navy, not dark brown.
- **Left out:** the second right-hand card of the design ("48 first pressings just in"), "Because you like…" (story 13), "Best sellers", "Picked by the shop" and "All genres and formats".

## 2026-11-08 — Story 12 · MVP scope

### Story 12 (home page) is part of the MVP core, not phase 4 (process)
- **Why:** it was built before the brief items, the home page is the first screen of the demo, and it is tested and in the progress report. Replaces the earlier decision to keep it in "If time allows". Story 13 (wishlist) stays out of the MVP.

## 2026-11-08 — Story 12 · Demo data and featured album

### Genres and more demo albums, so every crate opens an album on sale (story 12)
- **Why:** with real counts only genres with albums show, and in the seed only Ziggy Stardust opens. Three crates (Rock, Soul and funk, Electronic) are closer to the design; completing Let's Dance and Homogenic and adding The Dark Side of the Moon and Megalithic Symphony means none of them leads only to albums that cannot be bought.
- **Kept for the tests:** Homogenic 1997 stays without listings (the sell tests publish on it); the search test's "only a sold copy" case moves from Let's Dance to Blackstar, which gets one sold listing.

### The featured album is chosen by a rule, not fixed (story 12)
- **Why:** a fixed album could sell out during the demo and leave the card pointing to "Nobody is selling". The album that opens with the most active listings is always one the buyer can buy.

## 2026-11-08 — Story 12 · Designs

### Genre screen: the tapped crate on top; This week: stacked cards, side by side on desktop (story 12)
- **Why:** the crate on top repeats the home page's look, so the buyer sees where they are. Stacked cards keep "For sellers" (the way into selling) always visible and are easier to use with a keyboard or screen reader than cards that scroll sideways; on desktop there is room for both in one row.
- **No price on the featured album:** search shows none either (finding #19).
- **Desktop header:** search, "+ Sell for free" and the account badge, as in the Assignment 1 desktop flow.

## 2026-11-08 — Story 12 · Home page (spec)

### The home page from the design becomes story 12, in phase 4; the wishlist is story 13, not in this MVP (process)
- **Why:** the design's home page makes the work more complete, but "Because you like…" needs a wishlist, which is a feature of its own. Splitting keeps story 12 to what the demo shows. Numbers 10 and 11 are already used for ideas outside the MVP.

### A crate opens a genre screen; crates show real counts; "This week" cards open existing flows (story 12)
- **Why:** a genre screen with the same rows as search shows what the crate promises without changing story 1, which is built and tested. Real counts always match the list that opens, so only genres with albums are shown (the demo has 5 albums). "This weekend" opens a featured album and "For sellers" opens selling (story 8), so no card is a dead end in the demo.

## 2026-11-08 — Story 7 · Yellow warning

### Opening the checkout address directly does not show the yellow warning (story 7 · finding #83)
- **Why:** Buy on a yellow listing always shows the warning first, so the normal path is covered. Only someone who opens the checkout address directly (e.g. a shared link) skips it, and they are still covered by the money-back promise. Changing it would mean a new story a week before the deadline.
- **Trade-off accepted:** a buyer arriving by a direct link can pay without having seen what is uncertain.

## 2026-11-08 — Story 5 · Condition sentence

### Condition explanations are written to follow "with" (story 5 · finding #59)
- **Why:** the listing check screen reads "[code] means [name], with [explanation]", as in the story's example. Only NM did not fit ("with almost like new, no marks"); its text becomes "No marks, almost like new". The sentence itself is unchanged.

## 2026-11-08 — Testing

### Loading and error screens are checked by hand, not by Playwright (process)
- **Why:** these screens belong to pages built on the server; a browser test cannot make the server's database read fail (search can, because it is a browser action). Making it fail would need test-only code inside the app. The manual test record, required by the brief anyway, covers them.
- **Trade-off accepted:** the five Traceability rows (stories 2, 3, 5, 7, 8) stay "Not tested automatically".

## 2026-11-08 — Story 2 · Save to account

### "Change" replaces the saved ranking (story 2 · finding #11)
- **Why:** one ranking per account is the simplest rule and matches "saved and reused on the next album". The recommendation always shows "Based on: … · Change", so the buyer sees which ranking is in use and can change it again.
- **Trade-off accepted:** a one-off change (e.g. a gift where only price matters) carries over to the next albums.

## 2026-11-08 — Story 8 (sell) · build

### Wording and behaviour written during the build (story 8)
- Sell flow: "Which record are you selling?", "Find the album, then pick your exact version. 0% commission.", "Listing your record…", "This photo is larger than 5 MB. Choose a smaller one.", "We couldn't read this photo. Choose a JPEG or PNG.", "We couldn't upload your photos. Nothing was listed; your details are kept.", "We couldn't list your record. Nothing was listed; your details are kept.", "No commission: you receive the full price" (while the price is not valid), "We couldn't load the versions / the sell form. Check your connection."
- My listings: "Nothing on sale right now. Sell a record", "Nothing sold yet.", "Price saved", "Saving…", "Loading your listings…", "We couldn't save the change. Check your connection.", "We couldn't put your listing back on sale. Check your connection.", "We couldn't load your listings. Check your connection."
- On a phone, "+ Sell" sits top left (the design's menu slot, not built), so it never covers the centred logo.
- The price accepts a comma as decimal point ("12,50") and a leading "€". Versions are listed oldest first; My listings newest first. "Save price" is disabled until the price changes.
- After "Save" in "Your details", the row shows the city (and shop name) with "Change"; "Close" drops what was typed. After "List for sale", the seller sees the version's listings, with no confirmation message.
- **Why:** the story and the designs give the rules, not these texts or details.
- **Trade-off accepted:** the wording and behaviour were not in the story; the sell search screen reuses the home layout and has no design of its own.

### Publishing is one database function, all or nothing (story 8)
- **Why:** a listing saved without its three check results would have no traffic light, and a first sale could save the listing but not the seller's city. One function (`create_listing`) does both or neither, the same approach as `place_order` (story 7).
- **Trade-off accepted:** the steps live in SQL, which Vitest cannot test; the Playwright sell flow covers them, and `lib/db/` turns each error into a plain message.

### Listing photos are public, sent through the app's server, and reduced in the browser first (story 8)
- **Why:** a public link works like the seed photos and needs no extra request each time a photo is shown. Sending through the server keeps the rule that the browser only talks to the app. Vercel refuses requests above 4.5 MB, so a 5 MB photo would fail online; the browser reduces each photo (longest side 1600 px, JPEG) before sending, and the story's 5 MB limit is checked on the original file.
- **Trade-off accepted:** anyone with a photo's link can see it, even after the listing is removed; stored photos have less detail than the originals; the sell form has more code. The 1600 px size, the €1000 check in the database and the bucket name were chosen by the AI.

## 2026-11-08 — Story 8 (sell) · designs and finding #12

### A seller sees "Your listing" instead of Buy on their own listings (stories 5, 7, 8 · finding #12)
- **Why:** one account buys and sells (story 9), so without a rule a seller could buy their own record and create an order that makes no sense. Showing "Your listing" in place of Buy tells the seller why they cannot buy it, before they tap. It also keeps the demo clean: after publishing, the seller sees their listing under the version without a Buy button.
- **Trade-off accepted:** the listing screens of stories 5 and 7, already built and tested, now need to know who is signed in, and get one more test. Their story files are not changed; this rule lives here. The text "Your listing" comes from the finding's proposal.

### My listings uses two tabs and a detail sheet (story 8 · finding #74)
- **Why:** of three options (buttons on each card, tabs and a detail sheet, sections with a "⋯" menu), tabs keep the list short and the sheet holds the whole price edit (range, label, "you receive") and "Remove listing" in one place. On desktop the sheet becomes a panel beside the list.
- **Trade-off accepted:** editing or removing is one tap deeper than buttons on the card, and sold listings sit in another tab. Sold rows cannot be tapped. The texts "On sale (n)", "Sold (n)", "Condition, photos and version can't be changed.", "Save price", "Remove listing", "Buyers will no longer see it.", "Keep it" and "Close", and the brick-red colour of the remove buttons, were chosen by the AI, not by the story or the visual direction.

### The seller picks a version, then taps "Continue" (story 8 · finding #72)
- **Why:** of three options (tap a row, choose then continue, table with a tip), choosing first lets the seller fix a wrong tap before going to the form. Each version shows its name with year · country · label · format.
- **Trade-off accepted:** one tap more than going straight to the form, and one more state to build and test ("Continue" disabled, with "Choose a version to continue"). The texts "Which one do you have?", "Check the year and label on the back cover or on the record.", "Continue", "Choose a version to continue" and "My version isn't here" were written by the AI, not by the story.

## 2026-11-08 — Story 8 (sell) · findings

### The city is required to list the first time; city and shop name cannot be changed later (story 8 · finding #82)
- **Why:** buyers see the seller's city on every listing, so a listing needs it. The first-time design (finding #73) already disables "List for sale" until the city is filled in. Changing city or shop name later has no screen and is a next-phase improvement.
- **Trade-off accepted:** a seller who moves or opens a shop cannot update the data in the MVP.

### Editing a listing changes only its price (story 8 · finding #80)
- **Why:** the acceptance criterion only asks for the price; a small price-only edit is the cheapest to design and test. A seller who got the condition, a photo or the version wrong removes the listing and lists it again.
- **Trade-off accepted:** fixing a condition or photo takes a remove plus a new listing. The price edit control (not designed yet) has to be part of the "My listings" design (#74).

### Price rule on the sell form: up to 2 decimals, above €0, at most €1000 (story 8 · finding #79)
- **Why:** the checkout adds amounts in cents and the database checks the same sum, so more than 2 decimals could break it at payment. The maximum catches typing mistakes such as €3000 for €30; the demo catalogue goes up to €185.
- **Trade-off accepted:** €1000 is an arbitrary limit, so a rare record above it cannot be listed in the MVP. The two messages were written by the AI, not by the story.

### The sell form shows the price label while typing (story 8 · finding #78)
- **Why:** the story asks the seller to see the label the listing will get. The Assignment 1 design only shows the range ("€24–34"); the label is added next to it, using the three labels of story 6. A version without a typical range shows neither (story 6).
- **Trade-off accepted:** the form differs from the design (p. 16 and p. 20) by one extra element, written by the AI into the approved first-time designs. The range is written "€24–€34", as in story 6, not "€24–34".

### The sell form's commission card only says what is true (story 8 · finding #77)
- **Why:** the Assignment 1 desktop card also promises that the listing is checked against the catalogue and that the seller is paid when the buyer confirms. Neither works in the MVP (automatic checks and steps 2 and 4 are out of scope). The card says "0% commission on every sale" and "No commission: you receive €[price]"; on a phone, the same line sits under the price.
- **Trade-off accepted:** the form differs from the Assignment 1 design (p. 20), which has the two extra sentences. The line under the price on the phone was added by the AI to the approved phone design.

### The sell button says "List for sale"; on a phone the header says "+ Sell" (story 8 · finding #76)
- **Why:** both follow the Assignment 1 design, so what is built matches what was approved. "List for sale" also fits the words "listing" and "My listings" used elsewhere.
- **Trade-off accepted:** the word "free" is not in the phone header; the "0% commission" message stays on the sell form.

### The matrix photo is optional on the sell form; no "More" photo slot (story 8 · finding #75)
- **Why:** a seller can publish with the cover and the record photo; without a matrix photo the listing is yellow with the warning "There's no matrix photo" (story 5), which is what the product shows. The first-time designs already say "optional". The extra "More" slot in the desktop design has no story.
- **Trade-off accepted:** differs from the Assignment 1 design (p. 16 and p. 20), which says "Matrix required" and has a "More" slot. Listings without a matrix photo exist, so buyers see the yellow warning more often.

### City and shop name are asked on the sell form, only the first time, as a row that opens the fields (story 8 · finding #73)
- **Why:** two extra fields on the form avoid a separate screen and an extra step in the first sale, which is the one the demo shows. Of three options (card at the top, section before the button, one row that opens), the row "Add your city" was chosen: it takes the least space and leaves the rest of the form as designed. The button "List for sale" stays disabled, with "Add your city to continue", until the city is filled in.
- **Trade-off accepted:** the sell form design (Assignment 1, p. 16 and p. 20) is extended with this row (`docs/design/sell-form-first-time-options.html` for the phone, `docs/design/sell-form-first-time-desktop.html` for the desktop). The form has two variants (with and without the row), and filling the city costs one extra tap. Once filled in, city and shop name cannot be changed in the MVP; changing them is a next-phase improvement (finding #82, to-do T12). The texts "Selling from", "Add your city", "Your details", "City", "Shop name (optional)", the line about the "Shop" tag and "Add your city to continue" were written by the AI, not by the story.

### The seller searches on a screen of its own, with the same search as story 1 (story 8 · finding #36)
- **Why:** in story 1, tapping an album opens the priorities screen, or the message "Nobody is selling this album right now" or "Not in the demo". A seller must reach the list of versions even when nobody sells the album. A separate screen opened from "Sell for free" shares the search box and the matching rules, and leaves the buyer's flow, which has tests, untouched.
- **Trade-off accepted:** there are two search screens to maintain; they share the component and the rules in `lib/rules/`. The seller's results do not show "No listings" or "Not in the demo", and keep the number of versions of each album.

### Removing a listing: confirm first, then a 5-second "Undo"; removed listings are not shown (story 8 · findings #35, #81)
- **Why:** removing is a safe, two-step action: the seller confirms ("Remove this listing?", buttons "Remove" and "Keep it"), and a toast "Listing removed" with "Undo" stays 5 seconds. The listing is removed at once, so no buyer can buy it meanwhile; Undo puts it back on sale as before. After 5 seconds, or if the seller leaves the page, the removal is final. "My listings" shows on-sale and sold listings only. If the listing is bought while the seller removes it, the removal is refused ("This record was just sold").
- **Trade-off accepted:** confirmation and Undo protect against the same mistake, so removing takes one more tap. The toast is a new element beyond `LoadingMask` and `ErrorScreen`; it must be in the "My listings" design (#74). The button names "Remove" and "Keep it" were suggested by the AI, not by the story.

### "My listings" is reached from the account menu; the header stays minimal (story 8 · finding #13)
- **Why:** the full header in the Assignment 1 design (search in the header, hamburger on phone) is not built, and there is no time to build it before the demo. Story 8 adds only what selling needs: "Sell for free", the user's initials when signed in, and a "My listings" link inside "Your account".
- **Trade-off accepted:** the header differs from the design (no search box, no hamburger menu). "My listings" takes two taps (initials, then My listings). The initials and menu are built with story 8, not story 9.

## 2026-11-08 — Story 7 (checkout and confirmation)

### Buyer protection fee is €2.00, not the €2.10 shown in the design
- **Why:** story 7 and its acceptance criteria say €2.00 (a €28 record totals €34.90). The Assignment 1 design shows €2.10, which would make the total €35.00.
- **Trade-off accepted:** the screen differs from the design by 10 cents; the story is the source of truth.

### The confirmation shows the record's actual version
- **Why:** the orders table does not store which version the buyer came from, so the confirmation reads the listing's actual version. Storing the chosen version would need a new column and a change to `place_order`, which the story does not ask for.
- **Trade-off accepted:** for a yellow listing, the checkout can show the claimed version and the confirmation the actual one.

### Wording and behaviour written during the build (story 7)
- "We couldn't complete the payment. Nothing was charged." when Pay fails; "Paying…" while it runs.
- The "Sorry, this record was just sold" message has a link "See other listings"; the typed address stays in the form.
- "Loading your order…" and "We couldn't load your order. Check your connection." on the confirmation.
- **Why:** the story gives the sold message but not these texts.
- **Trade-off accepted:** the wording was not in the story.

## 2026-11-08 — Audit of built stories (findings, iteration 5)

### Shops show their shop name and a "Shop" tag; private sellers show "Private seller" (story 9 · finding #64)
- **Why:** the Assignment 1 design names the shop ("Discos do Bairro"), and story 8 asks sellers for a shop name, so showing it uses data the seller gave. The "Shop" tag keeps story 9's criterion. A seller's personal name is never shown on listings.
- **Trade-off accepted:** a shop name is not verified by Spindle; trust in the record comes from the traffic light, so the tag has a neutral style and does not compete with it.

### Sign-up and login messages written during the build (story 9 · finding #66)
- **Why:** story 9 only states the rules (e.g. passwords shorter than 8 characters are refused), not the wording. The messages are short, say what to fix, and are covered by the tests.
- **Trade-off accepted:** the wording was not in the story.

### Yellow warning: one sentence per uncertain check, ending with the money-back promise (story 5 · finding #58)
- **Why:** story 5 gives one example ("The matrix photo isn't sharp. If it turns out to be another pressing, you get your money back."). The other uncertain cases (cover and label, country and year, no matrix photo, moved here) need a sentence of the same kind. The money-back sentence comes from story 5 and matches the protection explained in story 7.
- **Trade-off accepted:** the four extra sentences were written during the build, not in the story. The refund is promised but, like every protection step after step 1, does not work in the MVP.

### Only albums with recommendation data open; others show "Not in the demo" (story 3 · finding #50)
- **Why:** Hunky Dory has a listing for story 6 but no reason texts or tracks, so its recommendation would show an empty "Why this one" and "Track list (0)". Inventing that data adds work the 5-minute demo does not show. The rule lives in `lib/rules/` and the story 6 listing stays.
- **Trade-off accepted:** only Ziggy Stardust opens a recommendation in the MVP.

### Glossary terms show their explanation on tap, not always (story 3 · finding #48)
- **Why:** showing every explanation inline makes the recommendation long on a phone and repeats explanations when a term appears more than once. A tap keeps the screen short while every term still has its plain explanation one tap away.
- **Trade-off accepted:** differs from story 3 ("always come with a short plain explanation"). The only cue is a dotted underline, so a buyer may not discover the tap; the cue is not changed in the MVP.

## 2026-11-08 — Process (MVP progress)

### MVP progress report after each story (process)
- **Why:** an overview of what is left for the MVP after each story. `docs/PROGRESS.md` is the record kept in git; a private page shows the same content visually. Both are built in the same run, from the SPEC's Traceability table, the test runs, the open findings and a checklist of the Assignment 2 brief, so they cannot diverge.
- **Trade-off accepted:** each run takes about a minute because it runs the end-to-end tests. The page is outside the repo, so the evidence is the file, not the page.

## 2026-11-08 — Process (UX review)

### UX review as a repeatable skill: missing screens first, heuristics capped at Low (process)
- **Why:** to know which screens are still missing before the demo, and to check the built screens against the Assignment 1 designs and the CLAUDE.md rules, without generic usability advice burying the concrete gaps. Screens are judged from Playwright screenshots at 375 and 1280 px, the same sizes as the critical-flow tests.
- **Trade-off accepted:** building the skill took a working session one week before the deadline; loading and error states are not captured and are checked by reading the code.

## 2026-11-08 — Story 7 · Checkout (findings)

### Pay is one database function, all or nothing (story 7 · orders table)
- **Why:** marking the listing sold and creating the order must happen together, so the "just sold" case never leaves a sold listing without an order. Unlike the profile trigger rejected in story 9, the function is called explicitly from `lib/db/`.
- **Trade-off accepted:** the logic is in SQL, so Vitest cannot test it directly; the Playwright test for Pay covers it, including the "just sold" case.

### The order does not store the payment method; status "seller paid" exists from the start (story 7 · orders table)
- **Why:** MB WAY is the only method (finding #38), so a column would always hold the same value. "Seller paid" is kept so the final report shows the full order flow and phase 4 needs no new migration; nothing in the MVP sets it.

### The checkout postcode must have the Portuguese format 0000-000 (story 7 · finding #41)
- **Why:** with MB WAY as the only payment method the app is for Portugal only; the check catches typos before the order is created.

### On a yellow listing, login is asked at "Continue to checkout", after the warning (stories 5, 7, 9 · finding #40)
- **Why:** the buyer always reads the warning before any account step, and only those who go ahead log in; after login every buyer lands on the checkout, green or yellow.
- **Trade-off accepted:** story 9's criterion "Tapping Buy while signed out opens login" holds for green listings only; on yellow ones Buy opens the warning first.

### The confirmation screen leads back to search (story 7 · finding #39)
- **Why:** closes the demo loop in one tap; seeing orders in the account is phase 4 ("My orders").

### Only MB WAY on the checkout, as a label; no card or PayPal (story 7 · finding #38)
- **Why:** payment is simulated, so a choice between methods shows nothing; one label means less on screen and fewer tests. Replaces "MB WAY is selected by default" (finding #27).

### Buyer protection stays €2.00, not the design's €2.10 (story 7 · finding #37)
- **Why:** €2 is the assumption Assignment 1 tests ("about €2 per order"), decided on 2026-11-07. Differs from the Assignment 1 design (€2.10, total €35.00) on purpose.

### A seller buying their own listing waits for story 8 (stories 7 and 9 · finding #12)
- **Why:** demo sellers have no account, so no signed-in user can own a listing until story 8 (sell) exists. Decide the rule when story 8 is built.

### Checkout address is typed for each order; the payment method is a label only (story 7 · finding #24)
- **Why:** no personal data is stored beyond the order, and payment is simulated. Differs from the Assignment 1 design (saved address, MB WAY phone number) on purpose.

### The checkout explains what protection covers (story 7 · finding #25)
- **Why:** it states Spindle's value in one line during the demo; refunds themselves stay out of the MVP.

### MB WAY is selected by default on the checkout (story 7 · finding #27)
- **Why:** Pay depends only on the address, as the acceptance criterion says; one tap fewer in the demo.

## 2026-11-08 — Story 9 · Log in and log out

### Buy and Sell while signed out are built with stories 7 and 8, not in story 9 (story 9)
- **Why:** the login and return address already work; what is missing is the page to return to. Building the check on the real checkout (story 7) and the real sell form (story 8) avoids a placeholder page that would be rewritten, and the Playwright test is written once, against the real flow.
- **Trade-off accepted:** story 9 is closed with two criteria waiting ("Tapping Buy while signed out…" and Sell while signed out); they are the first step of stories 7 and 8.

### Log out lives on a "Your account" page opened from the initials (story 9)
- **Why:** one page with name, email and Log out is simple to build and test, and keeps the corner as in the designs.
- **Trade-off accepted:** a page the SPEC did not list; it is private and is not the public profile (still out of scope).

### Log in and sign-up are two linked pages, not one page with tabs (story 9)
- **Why:** sign-up was already built and tested; two links keep it as it is, and the return address (`?next=`) travels in each link.
- **Trade-off accepted:** the return address must be carried between the two pages; only addresses inside Spindle are followed, anything else goes to the home page.

## 2026-11-08 — Process (push)

### Commits are pushed to GitHub at the end of every work session, after asking me (process)
- **Why:** 31 commits had piled up only on the laptop. A lost or broken laptop would have lost most of the MVP, and the Vercel version was out of date for testing and the demo. Asking first keeps a last check on what goes to GitHub and Vercel.
- **Trade-off accepted:** the published Vercel version shows unfinished flows between sessions (for example, sign-up before log in exists); if a session ends abruptly, the push can be missed.

## 2026-11-07 — Process (screenshots)

### Screenshots for the final PDF are saved by the Playwright tests, only on request (process)
- **Why:** the PDF needs current screens at 375 and 1280 px. The tests already open every screen, so they take the pictures. They are saved in `docs/screenshots/story-<n>/` only with `npm run screenshots` (`SCREENSHOTS=1`), because saving on every run would change the images in git each time, even with no visible change.
- **Trade-off accepted:** the images can fall behind the app between runs; `npm run screenshots` is run before the PDF. Test coverage metrics wait until after stories 7 and 8 (no new package now).

## 2026-11-07 — Story 9 · Accounts (sign-up)

### Sessions are kept in cookies with @supabase/ssr (story 9)
- **Why:** the server must know who is signed in, to check the profile before Buy / Sell and, later, to protect checkout (story 7) and selling (story 8). The package renews the session in cookies on its own (`proxy.ts`), so the app has no hand-written token refresh code, where errors are hard to catch in tests.
- **Trade-off accepted:** one more package (`@supabase/ssr`) and a `proxy.ts` file that runs before every page.

### Email confirmation is off in Supabase Auth (story 9)
- **Why:** the story asks that a new user is signed in straight after sign-up, and the demo must not depend on email delivery (the free plan limits emails per hour).
- **Trade-off accepted:** nobody checks that the email belongs to the person: someone can sign up with another person's address, a typo cannot be fixed (no password reset in the MVP), and "This email already has an account" shows which emails are registered. The setting applies to the whole Supabase project, including the Vercel version.

## 2026-11-07 — Story 9 · Accounts (database)

### The app's server code creates the profile at sign-up, not a database trigger (story 9)
- **Why:** a trigger hides the logic in SQL, where Vitest cannot test it and errors reach the user as a generic Supabase message. Keeping it in `lib/db/profiles.ts` keeps it visible and testable like every other flow. Story 9 needs no new migration: `profiles` already has `user_id`, `name`, `city` and `shop_name`.
- **Trade-off accepted:** sign-up becomes two steps (account, then profile). If the second fails, the account has no profile; the server checks for the profile at login and before Buy / Sell and creates it if missing.

### Phase 2 tables are created with their own story (process)
- **Why:** `orders` waits for story 7 and `user_preferences` for story 2, so their open findings (e.g. #12) are decided before the columns exist, and no correcting migration is needed.
- **Trade-off accepted:** more, smaller migrations instead of one for phase 2.

## 2026-11-07 — Process

### Options are shown without the AI's recommendation; I choose first (process)
- **Why:** a recommendation shown first anchors the choice. In stories 3, 5, 6 and 9 every finding was decided as the AI recommended, so the log could not show my own reasoning. Choosing first and then comparing with the AI keeps the decision, and its justification, mine.
- **Trade-off accepted:** each decision takes slightly longer.

## 2026-11-07 — Story 9 · Accounts (findings)

### After login from Buy, the user goes to the checkout (story 9 · finding #9)
- **Why:** tapping Buy already says what the user wants; sending them back to the listing makes them tap Buy twice. Matches story 7's edge case.
- **Trade-off accepted:** the checkout is built in story 7, so the Playwright test for this return is finished there; story 9 tests the return to the page the user came from.

### Sign-up has no "I also want to sell" box and no terms line (story 9 · finding #23)
- **Why:** there is one account for buying and selling, and seller details (city, shop name) are asked when selling (story 8). There are no terms or privacy pages, so the line would point to documents that do not exist. Differs from the Assignment 1 design on purpose.

## 2026-11-07 — Story 6 · Fair price (findings)

### The typical price is shown as a range, not one value (story 6 · finding #20)
- **Why:** a range explains why a price is "Typical"; the recommendation reasons (story 3) and the sell screen design already use a range.

## 2026-11-07 — Specification layout

### One file per user story in `specs/`; SPEC.md becomes the index
- **Why:** a single SPEC file with every story had grown long and was hard to read and work through. Separate files per story are easier to read and let each story be opened on its own while it is built. SPEC.md keeps what spans all stories (build order, out of scope, shared rules, traceability), so the path every document points to still exists.
- Files: `specs/story-<n>-<name>.md` · the spec-review skill reads both

## 2026-11-07 — Story 5 · Listing check screen

### On desktop, the listings sit beside the recommendation from 1024 px (stories 3 and 5 · finding #21)
- **Why:** 1024 px (Tailwind's `lg`) is the narrowest width where two columns keep the listing rows readable. Below it, tablets included, the phone layout with "See verified listings" is used. The demo runs on a laptop.

### The listing check screen's Back returns to where the listing was opened (story 5)
- **Why:** opened beside the recommendation (desktop), it goes back to the recommendation; opened from the phone list, it goes back to the list. The address says which (`from=recommendation`), like the ranking (story 2), so it survives a reload.

### The listing check screen takes the version in its address (story 5 · architecture)
- **Why:** the same listing is red under the version the seller claimed and yellow under its actual version, so the screen needs to know where the buyer came from: `/listings/[listingId]?version=[versionId]`. This keeps the folder in ARCHITECTURE.md. Without `version`, the claimed version is used.

### A listing moved here shows its three checks as "check pending" (story 5)
- **Why:** its results were made against another pressing; showing ✗ on a listing that is for sale here would contradict its yellow light and confuse a non-specialist buyer.

### Red listings open the listing check screen, without "Buy with protection" (story 5)
- **Why:** the buyer sees which checks failed and where the copy was moved, which is what makes the red light trustworthy.

## 2026-11-07 — Story 5 · Verified listings (findings)

### A red listing whose correct version is not in the catalogue is out of the MVP (story 5 · finding #33)
- **Why:** the data is illustrative and ours; every red listing in the seed has its correct version. Handling the case would make `actual_version_id` optional and add a migration, a seed case and a test for something the demo never shows.

### A red listing's price label uses the typical range of its actual version (story 6 · finding #10)
- **Why:** it follows the shared rule that a red listing counts for its actual version; the claimed version's range would compare it with the wrong pressing.

## 2026-11-07 — Story 3 · Recommendation (findings)

### A version with no listings scores 0 on price and condition when finding the ideal version (story 3 · finding #28)
- **Why:** one scoring rule for every version, with no special case. A buyer who ranks price never sees an expensive, unavailable pressing as their "ideal"; with sound or original ranked first and price unranked, the note still appears (e.g. "1. Original, 2. Sound" → 1972 UK original).

### A reason quotes the typical range of a version with no listings (story 3 · finding #32)
- **Why:** the comparison with the first pressing is the strongest reason to choose a remaster, and the typical range is already stored for story 6. "Typically" makes clear it is not a current listing.

## 2026-11-07 — Story 2 · Priorities

### The ranking travels in the page address (story 2 · architecture)
- **Why:** the recommendation reads the ranking from the address (e.g. `/albums/7/recommendation?priorities=price,sound`), so it needs no database in phase 1, survives a reload during the demo, and "Change" can refill the priorities screen with the current order. Unknown or repeated values in the address are ignored.

### Story 2 is built for phase 1 only; finding #11 waits for phase 2 (process)
- **Why:** saving a ranking needs accounts (story 9), which come later in the build order. Whether "Change" replaces a saved ranking is decided when accounts exist.

## 2026-11-07 — Story 1 · Search

### Search and suggestions run on the full album list, in a pure rule (story 1 · architecture)
- **Why:** matching must ignore accents ("bjork" finds "Björk", finding #30), which plain database search cannot do without an extra extension, and the suggestions (finding #29) need every title and artist anyway. The catalogue is small, so reading every album per search is fast. The rules stay in `lib/rules/` and are unit-tested.
- **Trade-off accepted:** a catalogue of many thousands of albums would need the search moved into the database. Changes step 2 of the search example in ARCHITECTURE.md.

### The server reads the database with the Supabase secret key (architecture)
- **Why:** RLS blocks every public read, so `lib/db/` uses `SUPABASE_SECRET_KEY`. It has no `NEXT_PUBLIC_` prefix, so it never reaches the browser. It must also be added to the Vercel settings.

### Generated covers and photos (seed)
- **Why:** real album covers are copyrighted, and links to them could break during the demo. The covers and listing photos are simple generated images labelled "Illustrative".

## 2026-11-07 — Project setup

### Supabase in the cloud, tables applied with the Supabase CLI (process)
- **Why:** the app must be online for the demo, so the database lives in the cloud from the start. The CLI applies the migrations and the illustrative data with one command, so the database can be rebuilt the same way before the demo; pasting SQL by hand is easy to get wrong.
- **Trade-off accepted:** one more development package (`supabase`). No local database (it would need Docker).

## 2026-11-07 — Decisions from spec review (iteration 2)

### Search results show no price or listing count (story 1 · finding #19)
- **Why:** "from €24" is the cheapest copy of any pressing, often not the one Spindle recommends; it anchors the buyer on a price the recommendation then contradicts. Whether an album can be bought is already shown by the "No listings" label. Differs from the Assignment 1 design on purpose.

### Search suggestions compare each word, with a tolerance that grows with the typed text (story 1 · finding #29)
- **Why:** compared with the whole title, a typo was never "2 letters away", so the criterion's own example failed. Short texts need less tolerance: with 2 letters allowed, any 3-letter text is close to "the" or "and". Replaces the rule decided for finding #7.
- **Trade-off accepted:** a search with several misspelled words (e.g. "zigy stardst") may get no suggestion.

### Search ignores upper and lower case and accents (story 1 · finding #30)
- **Why:** buyers often type without capitals or accents, especially on a phone; it keeps the search tests unambiguous and costs almost nothing.

## 2026-11-07 — Phone and desktop checks (CLAUDE.md)

### Every screen is checked on phone and desktop (process)
- **Why:** the SPEC asks for phone and desktop, and some criteria depend on screen size (story 3: listings beside the recommendation on desktop, on their own screen on phone; story 4: 2 versions on phone, 3 on desktop). I verify by behaviour, so each screen change shows both sizes, and the end-to-end tests run at both sizes. Before the demo, the app is also checked on a real phone.

## 2026-11-07 — Database decisions (docs/database.md)

### Store facts, calculate judgements (architecture)
- **Why:** the traffic light, active listings, price and condition scores and the price label are calculated by the rules in `lib/rules/`, never stored; a stored judgement goes stale when the data changes (same reason as findings #1 and #2).

### Illustrative sellers have no account (architecture)
- **Why:** demo listings need sellers, but creating fake accounts with emails and passwords adds risk and work for no visible gain. Sellers in the seed have a name and city only and cannot log in.

### Only phase 1 tables are created now (process)
- **Why:** keeps the database as small as the current phase needs; orders and saved priorities are described in `docs/database.md` and created when phase 2 starts.

### Condition grade explanations (stories 3, 5, 8)
- Near mint: "Almost like new, no marks" · Very good: "Light signs of wear" · Good: "Visible wear and some audible noise" · Fair: "Heavily played, noticeable noise"
- **Why:** written for buyers who are not specialists (plain-language rule, finding #8).

## 2026-11-07 — Project rules (CLAUDE.md)

### Every change is explained in plain language, with evidence, before I accept it (process)
- **Why:** I verify by behaviour, not by reading code; the assignment asks to "verify each change before accepting it". Each change states what changed, why, the evidence (test output or screenshot) and any doubts.

### Open review findings are decided before building their story (process)
- **Why:** deciding before building changes one sentence in SPEC.md, and the decision is mine. A vague rule left open is decided by the agent while building, by criteria I may not want; correcting it later means changing the rule, the code, the tests and the screens that use it.

### No ready-made component libraries; new packages only after my yes (architecture)
- **Why:** keeps the app simple and small enough for me to verify; the look comes from the Assignment 1 designs, not from a library's default style.

## 2026-11-07 — Architecture decisions

### TypeScript, not plain JavaScript (architecture)
- **Why:** many errors show up before the app runs; it is the standard in Next.js projects, and the AI works very well with it.
- **Trade-off accepted:** the code has more annotations, so it is a little harder for me to read.

### Tailwind CSS for styling (architecture)
- **Why:** spacing and colours come from a fixed scale, so screens stay consistent (checked in the UX/UI review); it is the Next.js default and the AI generates it quickly and reliably. It is not a component library, so it keeps the "no complex UI libraries" rule.
- **Trade-off accepted:** the HTML carries many style classes; I verify by behaviour and screenshots, not by reading the markup.

### No public API in the MVP (architecture)
- **Why:** it is not assessed in this assignment and the next brief is not known yet; all rules live in `lib/rules/`, so an API can reuse them later without reorganising the code.

## 2026-11-07 — Decisions from spec review (iteration 1)

### One shared rule for loading and errors (Shared rules · finding #16)
- **Why:** without it each screen would handle waiting and failures differently. Loading mask while loading; an error screen in plain language with "Try again" on failure; forms keep what was typed, so a failed payment or listing does not cost the user their input. In the architecture this becomes one shared component.

### Listings: beside the recommendation on desktop, on their own screen on phone (stories 3, 5 · finding #21)
- **Why:** follows the Assignment 1 designs; on a phone, the recommendation and the listings do not fit one screen.

### Before the architecture, only findings that affect it are resolved (process)
- **Why:** to reduce complexity now. #21 (how many screens) and #16 (shared loading and error states) change the folder structure and the shared components, so they are decided first. The other low findings (texts, small rules, phase 4) are decided before building the story they belong to.

### Condition grades use the buyer's language: Near mint, Very good, Good, Fair (stories 3, 5, 8 · finding #8)
- **Why:** Spindle's buyers are not specialists; plain names follow Assignment 1's plain-language rule and the designs. The collector code (NM, VG+, VG, G) stays beside each name for sellers who know the Goldmine scale.
- **Trade-off accepted:** "Good" here means VG on the collector scale. New (sealed) records are left out of the MVP.

### Search suggestions: up to 3 titles at most 2 letters away (story 1 · finding #7)
- **Why:** "similar to the typed text" could not be tested; a fixed limit makes the criterion pass or fail, and still catches common typos.

### A moved listing is yellow under its correct version (story 5 · finding #6)
- **Why:** its checklist was made against the version the seller claimed, so nobody has checked it against the correct one; Assignment 1 says "uncertain check: show yellow, never green".

### An album with no listings shows the message straight away (story 1 · finding #5)
- **Why:** sending the buyer through the priorities screen only to say nobody is selling wastes two screens.

### Only active listings count (Shared rules · finding #4)
- **Why:** several stories count listings or show the lowest price; without one rule, sold, removed or wrong-version listings could inflate counts or show a price nobody can pay. Active = on sale and green or yellow; a red listing counts for its actual version.

### Reasons follow the buyer's priorities (story 3 · finding #3)
- **Why:** Assignment 1 asks for "reasons tied to my priorities"; one fixed text per version says the same to every buyer. One sentence per criterion, shown in the buyer's rank order, with prices taken from the listings so they never go stale.

### The price score is calculated from the listings, not stored (story 3 · finding #2)
- **Why:** prices change with the listings, so a stored score would go stale and contradict the prices the buyer sees.
- **Formula:** 5 × (cheapest lowest price ÷ this version's lowest price), rounded, minimum 1 — a version that is only slightly dearer keeps a good score; a much dearer one drops to 1.

### The condition score of a version is calculated from its best listing (story 3 · finding #1)
- **Why:** condition belongs to each copy, not to the version; a version with a near-mint copy and a worn copy has no single condition. The best copy on sale is what the buyer can get.

## 2026-11-07 — Process decisions

### User stories are reviewed with a project skill before they are built (spec-review)
- **Why:** the first manual review found contradictions between stories and with the designs (e.g. story 1 vs the designed flow). A skill makes the same review repeatable after every change to SPEC.md, with numbered findings, evidence and a report.
- **Rules:** read-only; every change proposed as current vs proposed text and written only after my yes; tested stories are not edited (a new story carries the decision); finding numbers never change.
- Skill: `.claude/skills/spec-review/` · register: `docs/spec-review/findings.json`

## 2026-11-07 — Product decisions (SPEC.md, story 4)

### The comparison picks versions automatically, by total score (story 4)
- **Why:** consistent with the recommendation and with Spindle's promise to do the work for the buyer; choosing versions by hand would bring back the "hundreds of versions" problem.

## 2026-11-07 — Product decisions (SPEC.md, story 8)

### Sellers pick the exact version from a list of versions (story 8)
- **Why:** unlike buyers, sellers already know which pressing they own; picking from the catalogue is what lets Spindle check the listing later.

### New listings are always yellow in the MVP (story 8)
- **Why:** automatic photo and matrix checks are out of scope, so the check is uncertain; Assignment 1 says "uncertain check: show yellow, never green".

### Cover and record photos required; matrix optional (story 8)
- **Why:** buyers need to see what they are buying; a missing matrix photo already keeps the listing yellow.

### Sellers can see, edit and remove their listings (story 8)
- **Why:** sellers need to correct prices and withdraw records sold elsewhere (they may also sell on other platforms). If time is short, editing is the first part to drop.

## 2026-11-07 — Product decisions (SPEC.md, story 7)

### Payment is simulated; only step 1 of the protection flow works in the MVP (story 7)
- **Why:** keeps phase 2 (the safe demo) small. The four steps are explained on screen; buyer confirmation (step 3) is the first item of phase 4.
- **Trade-off accepted:** "Seller is paid only after I confirm" (Assignment 1) is explained, not yet working.

### Buyer protection is a fixed €2 per order (story 7)
- **Why:** it is the assumption Assignment 1 wants to test ("about €2 per order"), easy to understand, and simple to calculate.

### The app never asks for card or bank details, not even simulated ones (story 7)
- **Why:** there is no real payment, so there is no reason to collect sensitive data.

## 2026-11-07 — Product decisions (SPEC.md, story 9)

### One account for buying and selling (story 9)
- **Why:** two account types would confuse users; paid professional accounts for shops can come after the MVP.

### No public profile page in the MVP; listings show "Shop" or "Private seller" and the city (story 9)
- **Why:** reviews come later, so a profile would be empty or need invented ratings, which would contradict "only verified buyers can review" in a product built on trust. Trust in the MVP comes from listing verification and buyer protection.

### Login only when buying or selling, returning to the same place (story 9)
- **Why:** visitors see the value (recommendation, verified listings) before being asked to sign up.

### No email confirmation or password reset in the MVP (story 9)
- **Why:** keeps the live demo independent of email delivery; not needed to show the core flow.

## 2026-11-07 — Product decisions (SPEC.md, phase 1)

### Tapping an album opens the priorities screen, not a list of versions (stories 1–2)
- **Why:** this is the flow in my Assignment 1 designs, and Spindle's value is to *reduce* hundreds of versions to one pick. Showing every version is what existing marketplaces already do.

### Priorities are chosen for each album; signed-in buyers with saved priorities skip the screen (story 2)
- **Why:** visitors without an account still see the recommendation before being asked to sign up; frequent buyers are not slowed down; priorities can change from one record to another ("Change" on the recommendation).

### Buyers rank their priorities by tap order (story 2)
- **Why:** different buyers value different things (price for some, sound for others), so a fixed order would be wrong for many of them.

### The recommendation uses weights, not strict order (story 3)
- **Why:** Assignment 1 asks for "the best balance" when priorities conflict; strict order would let a small saving beat a much better sound. Fixed weights (3 / 2 / 1 / 0.5) keep it predictable and testable with decision tables.

### The main recommendation is always a version on sale; the ideal one, if unavailable, is shown as a note (story 3)
- **Why:** the story promises "so I don't get lost", so the main pick must be something the buyer can buy; the note keeps Spindle transparent, which builds trust.

### Listings: green and yellow mixed by price, red at the end (story 5)
- **Why:** buyer protection covers green and yellow, so both are safe to buy; red cannot be bought, so it never comes first. Clarity to be checked in the UX/UI review.

### The traffic light is calculated from a three-item checklist (story 5)
- **Why:** one rule gives consistent results and follows Assignment 1 ("uncertain check: show yellow, never green"); it can be unit tested.

### The typical price is a stored range per version, not calculated from current listings (story 6)
- **Why:** an average of current listings depends on the listings it is judging: one listing is always "typical", and one overpriced listing changes everyone else's label. A stored range stands for past sales.

### Left out of the MVP
- Search by artist with an artist page; messaging the seller; 30-second previews; social proof; "Compare pressings" (phase 4 if time allows)
- **Why:** deadline and focus on the main buyer flow (search → priorities → recommendation → verified listings → buy).

## 2026-11-07 — Stack, hosting and testing

| Part | Choice | Why |
|---|---|---|
| App (frontend + backend) | **Next.js** (simplest setup) | Very popular → more documentation and better AI output; frontend and backend in one project |
| Hosting | **Vercel** (free plan) | Near-instant start (under 1–2 s), even after being idle → lower risk during the live demo; deploys from GitHub |
| Database | **PostgreSQL on Supabase** (free plan) | Built-in sign-up and login (story 9); built-in file storage for photos (story 8); visual table editor to check the data |
| End-to-end tests | **Playwright** | Simple setup; waits for elements automatically; official Next.js guide |
| Unit tests | **Vitest** | Simple setup; fast |

**React comes with Next.js:** every Next.js screen is a React component, so React is not a separate choice. React draws the screens but brings no ready-made buttons or styles, so it keeps the "no complex UI libraries" rule.

**Criteria (Class 2, slide 11):** familiarity · ecosystem maturity · hosting target · how well the AI knows the stack
**Priority:** deliver safely

**Familiarity:** reading code will always be hard for me, in any language
→ so I choose among the **most popular stacks in the community**
→ **How I verify:** by behaviour, not by reading code: automated tests for every flow, linked to the acceptance criteria, and evidence (test output or screenshot) before accepting any change (Class 2, slides 27, 28 and 31)

**Accepted risk:** the free Supabase plan pauses a project after 1 week without use
→ open the app at least once a week and always check it before the demo

### Change from Assignment 1
Assignment 1 (p. 12) stated PHP. I changed to Next.js for the reasons above → **to be noted in SPEC.md**
