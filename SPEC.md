# Spindle MVP — Specification

Based on the user stories of Assignment 1 (Product Specification Report).
Stack and hosting: see `DECISIONS.md`. Assignment 1 stated PHP; the MVP uses Next.js (reasons in `DECISIONS.md`).

## Build order
1. **Core:** stories 1, 2, 3, 5, 6, 12
2. **Purchase:** stories 9 (sign-up, log in), 7, 2 (save to account)
3. **Seller:** story 8
4. **If time allows:** story 7 step 3 (confirm receipt), story 17 (results page), story 4, story 18 (rate the seller, replaces the reviews of story 9). **Only if time is left, in this order:** story 16 (suggestions; opens story 17), story 15 (menu), then story 19 (menu with chevrons, replaces the desktop menu of story 15), then story 20 (cart), **story 14 (desktop footer), story 22 (navy header), story 24 (more genres and crate row), story 21 (album details), story 23 (buying priorities on the account page), story 25 (recommendation page polish), story 26 (change buying priorities), story 27 (log in in a window on the page), story 28 (one album page for every album), story 31 (account in tabs), story 30 (next steps after the order), story 32 (account button and menu), story 33 (pressing check on listings), story 29 (larger log-in window, every log-in in the window), story 34 (listen to the album)**
5. **Assignment 3 · OnPlan integration (local data first):** story 46 (no "All genres and formats" in the menu; quick), story 42 (a listing others can read), story 47 (a pressing others can read), story 41 (hear it before you buy; with the `listing_events` table and illustrative events), story 49 (the version page without priorities; needs its design), story 48 (pressing events on the version and listing pages; needs the version page design), story 45 (vinyl events in one place), story 50 (OnPlan reads a pressing: the first Spindle endpoint), story 43 (connect OnPlan), story 40 (events about a record), story 55 (my events reach OnPlan), story 56 (events come from OnPlan). **Only if time is left:** story 51 (browse the artists), story 52 (an artist's page and photo credits), story 44 (shops).

Not in this MVP: stories 10, 11 (except its 30-second previews, now story 34), 13

## Out of scope
- New (sealed) records: the MVP lists used records only
- From Assignment 1, p. 12:
  - Real payments and shipping (simulated)
  - Automatic photo and matrix checks (results are mock data)
  - AI-written explanations (fixed text)
  - Google and Apple sign-in
  - Reviews from people who didn't buy
  - Real catalogue data

## Shared rules
- **Active listing:** a listing on sale (not sold, not removed) that is green or yellow.
- Every count, lowest price, "No listings" label and "has listings" check uses **active listings only**.
- A red listing counts for its **actual** version, not for the version the seller claimed.
- **While loading:** a loading mask covers the area that is loading.
- **If loading or saving fails:** an error screen says what failed, in plain language, with a **"Try again"** button.
- After "Try again", **forms keep what was typed** (e.g. the checkout address, the sell form and its photos).

---

## Stories

In build order. Each story has its own file in `specs/stories/` (bugs are in `specs/bugs/`).

| Story | File |
|---|---|
| Story 1 · Search for an album | [`specs/stories/story-1-search.md`](specs/stories/story-1-search.md) |
| Story 2 · Say what matters to me | [`specs/stories/story-2-priorities.md`](specs/stories/story-2-priorities.md) |
| Story 3 · Get one recommendation | [`specs/stories/story-3-recommendation.md`](specs/stories/story-3-recommendation.md) |
| Story 5 · See verified listings | [`specs/stories/story-5-listings.md`](specs/stories/story-5-listings.md) |
| Story 6 · Fair price | [`specs/stories/story-6-fair-price.md`](specs/stories/story-6-fair-price.md) |
| Story 9 · Sign up, log in (reviews in phase 4) | [`specs/stories/story-9-accounts.md`](specs/stories/story-9-accounts.md) |
| Story 7 · Buy with protection | [`specs/stories/story-7-checkout.md`](specs/stories/story-7-checkout.md) |
| Story 8 · Sell a record for free (phase 3) | [`specs/stories/story-8-sell.md`](specs/stories/story-8-sell.md) |
| Story 4 · Compare versions (phase 4) | [`specs/stories/story-4-compare.md`](specs/stories/story-4-compare.md) |
| Story 12 · Home page | [`specs/stories/story-12-home.md`](specs/stories/story-12-home.md) |
| Story 14 · Desktop footer | [`specs/stories/story-14-footer.md`](specs/stories/story-14-footer.md) |
| Story 17 · Search results page | [`specs/stories/story-17-results.md`](specs/stories/story-17-results.md) |
| Story 16 · Search suggestions | [`specs/stories/story-16-suggestions.md`](specs/stories/story-16-suggestions.md) |
| Story 15 · Menu | [`specs/stories/story-15-menu.md`](specs/stories/story-15-menu.md) |
| Story 18 · Rate the seller | [`specs/stories/story-18-reviews.md`](specs/stories/story-18-reviews.md) |
| Story 19 · Menu with chevrons | [`specs/stories/story-19-menu-chevrons.md`](specs/stories/story-19-menu-chevrons.md) |
| Story 20 · Cart | [`specs/stories/story-20-cart.md`](specs/stories/story-20-cart.md) |
| Story 21 · Album details without listings | [`specs/stories/story-21-album-details.md`](specs/stories/story-21-album-details.md) |
| Story 22 · Navy header (desktop) | [`specs/stories/story-22-navy-header.md`](specs/stories/story-22-navy-header.md) |
| Story 23 · Buying priorities on the account page | [`specs/stories/story-23-account-priorities.md`](specs/stories/story-23-account-priorities.md) |
| Story 24 · More genres and a crate row | [`specs/stories/story-24-genres-crate-row.md`](specs/stories/story-24-genres-crate-row.md) |
| Story 25 · Recommendation page polish | [`specs/stories/story-25-recommendation-polish.md`](specs/stories/story-25-recommendation-polish.md) |
| Story 26 · Change buying priorities | [`specs/stories/story-26-change-priorities.md`](specs/stories/story-26-change-priorities.md) |
| Story 27 · Log in without leaving the page | [`specs/stories/story-27-login-window.md`](specs/stories/story-27-login-window.md) |
| Story 28 · One album page for every album | [`specs/stories/story-28-album-page-for-all.md`](specs/stories/story-28-album-page-for-all.md) |
| Story 29 · A larger log-in window, used for every log-in | [`specs/stories/story-29-login-window-everywhere.md`](specs/stories/story-29-login-window-everywhere.md) |
| Story 30 · Next steps after "Order placed" | [`specs/stories/story-30-after-order.md`](specs/stories/story-30-after-order.md) |
| Story 31 · Your account in tabs | [`specs/stories/story-31-account-tabs.md`](specs/stories/story-31-account-tabs.md) |
| Story 32 · Account button and menu | [`specs/stories/story-32-account-menu.md`](specs/stories/story-32-account-menu.md) |
| Story 33 · "Pressing check" on every listing | [`specs/stories/story-33-pressing-check.md`](specs/stories/story-33-pressing-check.md) |
| Story 34 · Listen to the album | [`specs/stories/story-34-album-preview.md`](specs/stories/story-34-album-preview.md) |
| Story 35 · A sold record stays in the cart | [`specs/stories/story-35-sold-record-stays-in-cart.md`](specs/stories/story-35-sold-record-stays-in-cart.md) |
| Story 36 · Arrows on the genre row (desktop) | [`specs/stories/story-36-genre-row-arrows.md`](specs/stories/story-36-genre-row-arrows.md) |
| Story 37 · The header stays on screen while scrolling (desktop) | [`specs/stories/story-37-fixed-header.md`](specs/stories/story-37-fixed-header.md) |
| Story 38 · No search bar on the purchase and account pages | [`specs/stories/story-38-no-search-on-purchase-pages.md`](specs/stories/story-38-no-search-on-purchase-pages.md) |
| Story 39 · Cancel an order while it is "Paid" | [`specs/stories/story-39-cancel-order.md`](specs/stories/story-39-cancel-order.md) |
| Story 42 · A listing others can read | [`specs/stories/story-42-partner-listing.md`](specs/stories/story-42-partner-listing.md) |
| Story 41 · Hear it before you buy | [`specs/stories/story-41-hear-before-you-buy.md`](specs/stories/story-41-hear-before-you-buy.md) |
| Story 46 · No "All genres and formats" in the menu | [`specs/stories/story-46-remove-genres-menu-item.md`](specs/stories/story-46-remove-genres-menu-item.md) |
| Story 45 · Vinyl events in one place | [`specs/stories/story-45-events-page.md`](specs/stories/story-45-events-page.md) |
| Story 43 · Connect my OnPlan account | [`specs/stories/story-43-connect-onplan.md`](specs/stories/story-43-connect-onplan.md) |
| Story 40 · An event about my pressing | [`specs/stories/story-40-pressing-event.md`](specs/stories/story-40-pressing-event.md) |
| Story 47 · A pressing others can read | [`specs/stories/story-47-partner-version.md`](specs/stories/story-47-partner-version.md) |
| Story 48 · Hear a pressing, wherever you look at it | [`specs/stories/story-48-pressing-events.md`](specs/stories/story-48-pressing-events.md) |
| Story 49 · A pressing's page, even before I say what matters | [`specs/stories/story-49-version-page-without-priorities.md`](specs/stories/story-49-version-page-without-priorities.md) |
| Story 50 · OnPlan reads a pressing | [`specs/stories/story-50-onplan-reads-a-pressing.md`](specs/stories/story-50-onplan-reads-a-pressing.md) |
| Story 51 · Browse the artists | [`specs/stories/story-51-artists-panel.md`](specs/stories/story-51-artists-panel.md) |
| Story 52 · An artist's albums in one place | [`specs/stories/story-52-artist-page.md`](specs/stories/story-52-artist-page.md) |
| Story 53 · Hear the recommended pressing | [`specs/stories/story-53-recommendation-events.md`](specs/stories/story-53-recommendation-events.md) |
| Story 54 · The artists on a page of their own | [`specs/stories/story-54-artists-page.md`](specs/stories/story-54-artists-page.md) |
| Story 55 · My events reach OnPlan | [`specs/stories/story-55-onplan-calls.md`](specs/stories/story-55-onplan-calls.md) |
| Story 56 · Events come from OnPlan | [`specs/stories/story-56-events-from-onplan.md`](specs/stories/story-56-events-from-onplan.md) |

---

## Traceability

Every requirement maps to at least one feature and one automated test (Class 2, slide 26).

| Story | Requirement | Implemented in | Covered by test |
|---|---|---|---|
| 1 | Search by title or artist from the 3rd character, ignoring case and accents, newest first | `lib/rules/albumSearch.ts`, `app/AlbumSearch.tsx` | `tests/unit/albumSearch.test.ts`, `tests/e2e/search.spec.ts` |
| 1 | Up to 3 suggestions, or "No albums found" | `lib/rules/searchSuggestions.ts` | `tests/unit/searchSuggestions.test.ts`, `tests/e2e/search.spec.ts` |
| 1 | "No listings" from active listings only | `lib/rules/activeListings.ts`, `lib/rules/trafficLight.ts`, `lib/db/albums.ts` | `tests/unit/activeListings.test.ts`, `tests/unit/trafficLight.test.ts`, `tests/e2e/search.spec.ts` |
| 1 | Tap: priorities screen, or "Nobody is selling this album right now"; albums without recommendation data show "Not in the demo" and do not open (finding #50) | `lib/rules/albumAccess.ts`, `lib/db/albums.ts`, `app/AlbumSearch.tsx` | `tests/unit/albumAccess.test.ts`, `tests/e2e/search.spec.ts` |
| 1 | Error screen with "Try again" keeps the typed text (Shared rules) | `components/ErrorScreen.tsx`, `app/AlbumSearch.tsx` | `tests/e2e/search.spec.ts` |
| 2 | Pick by tap order, ranks shown as numbers; unpick closes the gap; all four can be picked | `lib/rules/priorities.ts`, `app/albums/[albumId]/priorities/PriorityPicker.tsx` | `tests/unit/priorities.test.ts`, `tests/e2e/priorities.spec.ts` |
| 2 | "See recommendation" disabled until one option is picked, and again when all are unpicked | `lib/rules/priorities.ts`, `app/albums/[albumId]/priorities/PriorityPicker.tsx` | `tests/unit/priorities.test.ts`, `tests/e2e/priorities.spec.ts` |
| 2 | Tap an album → this screen, with the album and the four options and their lines | `app/albums/[albumId]/priorities/page.tsx`, `lib/db/albums.ts` | `tests/e2e/priorities.spec.ts` |
| 2 | The recommendation receives the ranking in order, in the page address; "Change" refills it | `lib/rules/priorities.ts`, `app/albums/[albumId]/priorities/page.tsx` | `tests/unit/priorities.test.ts`, `tests/e2e/priorities.spec.ts` |
| 2 | *(Phase 2)* Signed in: "See recommendation" saves the ranking to the account, replacing any saved one (finding #11); signed out: nothing is saved | `lib/db/preferences.ts`, `app/actions.ts`, `app/albums/[albumId]/priorities/PriorityPicker.tsx`, `supabase/migrations/0004_preferences.sql` | `tests/e2e/savedPriorities.spec.ts` |
| 2 | *(Phase 2)* Signed in with a saved ranking: the screen is skipped on the next album and the recommendation shows "Based on: … · Change"; "Change" still opens the screen | `app/albums/[albumId]/priorities/page.tsx`, `lib/db/preferences.ts` | `tests/e2e/savedPriorities.spec.ts` |
| 2 | Loading mask and error screen with "Try again" (Shared rules) | `app/albums/[albumId]/priorities/loading.tsx`, `app/albums/[albumId]/priorities/error.tsx` | Not tested automatically: manual test M1 (`docs/manual-tests.md`) |
| 3 | One version among those with active listings; weighted total; tie → cheaper; 1. Price, 2. Sound → 2012 Remaster; 1. Price → 1990 Reissue | `lib/rules/recommendation.ts`, `lib/db/recommendation.ts` | `tests/unit/recommendation.test.ts`, `tests/e2e/recommendation.spec.ts` |
| 3 | "Matches" tags for chosen priorities scoring 4 or 5 | `lib/rules/recommendation.ts`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/unit/recommendation.test.ts`, `tests/e2e/recommendation.spec.ts` |
| 3 | Reasons in rank order (max 3), prices from the listings or the typical range | `lib/rules/recommendation.ts`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/unit/recommendation.test.ts`, `tests/e2e/recommendation.spec.ts` |
| 3 | Alternative with a label per 1st priority, only when different | `lib/rules/recommendation.ts`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/unit/recommendation.test.ts`, `tests/e2e/recommendation.spec.ts` |
| 3 | "Ideal but unavailable" note (no listings → price and condition 0) | `lib/rules/recommendation.ts`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/unit/recommendation.test.ts`, `tests/e2e/recommendation.spec.ts` |
| 3 | Glossary terms show their plain explanation | `lib/rules/glossary.ts`, `app/albums/[albumId]/recommendation/GlossaryText.tsx` | `tests/unit/glossary.test.ts`, `tests/e2e/recommendation.spec.ts` |
| 3 | Version details, source line, track list collapsed with "Bonus" | `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendation.spec.ts` |
| 3 | "Change" → priorities with the ranking filled in; "See verified listings" on phone only | `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendation.spec.ts` |
| 3 | Loading mask and error screen with "Try again" (Shared rules) | `app/albums/[albumId]/recommendation/loading.tsx`, `app/albums/[albumId]/recommendation/error.tsx` | Not tested automatically: manual test M2 (`docs/manual-tests.md`) |
| 5 | Traffic light from the three checklist items: all ✓ → green "Match"; no ✗ and a ? → yellow "Check"; any ✗ → red "No match" | `lib/rules/trafficLight.ts`, `components/TrafficLight.tsx` | `tests/unit/trafficLight.test.ts`, `tests/e2e/listings.spec.ts` |
| 5 | Missing matrix photo → yellow, never green | `lib/rules/trafficLight.ts`, `lib/rules/listingCheck.ts` | `tests/unit/trafficLight.test.ts`, `tests/unit/listingCheck.test.ts`, `tests/e2e/listings.spec.ts` |
| 5 | Green and yellow cheapest first, red last; every light shows its word | `lib/rules/listingOrder.ts`, `components/ListingList.tsx` | `tests/unit/listingOrder.test.ts`, `tests/e2e/listings.spec.ts` |
| 5 | Red: "moved to [version]", "Not for sale here", no Buy; all red → "No listing matches this version yet" | `lib/rules/listingOrder.ts`, `components/ListingList.tsx` | `tests/unit/listingOrder.test.ts`, `tests/e2e/listings.spec.ts` |
| 5 | A red listing also appears under its correct version, yellow, "Moved here · check pending" | `lib/rules/listingOrder.ts`, `lib/rules/listingCheck.ts`, `lib/db/listings.ts` | `tests/unit/listingOrder.test.ts`, `tests/unit/listingCheck.test.ts`, `tests/e2e/listings.spec.ts`, `tests/e2e/listingCheck.spec.ts` |
| 5 | Yellow: Buy first shows what is uncertain, with "Continue to checkout" and "Back", from the list and the check screen | `lib/rules/yellowWarning.ts`, `components/BuyButton.tsx` | `tests/unit/yellowWarning.test.ts`, `tests/e2e/listings.spec.ts`, `tests/e2e/listingCheck.spec.ts` |
| 5 | Listing check screen: summary, checklist, photos (or "No … photo"), condition in plain words; "Buy with protection" for green and yellow only | `lib/rules/listingCheck.ts`, `app/listings/[listingId]/page.tsx` | `tests/unit/listingCheck.test.ts`, `tests/e2e/listingCheck.spec.ts` |
| 5 | Listings on their own screen on phone, beside the recommendation on desktop | `app/versions/[versionId]/listings/page.tsx`, `components/ListingsBeside.tsx`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/listings.spec.ts` |
| 5 | Desktop: if the listings beside fail, only that area shows the error; "Try again" recovers | `components/ListingsBeside.tsx`, `components/ErrorScreen.tsx` | `tests/e2e/listings.spec.ts` (desktop only) |
| 5 | Loading mask and error screen with "Try again" on the listings and listing check screens (Shared rules) | `app/versions/[versionId]/listings/loading.tsx`, `app/versions/[versionId]/listings/error.tsx`, `app/listings/[listingId]/loading.tsx`, `app/listings/[listingId]/error.tsx` | Not tested automatically: manual tests M3, M4 (`docs/manual-tests.md`) |
| 6 | Label rule: below / typical (limits included) / above; €24, €28, €36, €40 with €28–€36 | `lib/rules/fairPrice.ts` | `tests/unit/fairPrice.test.ts` |
| 6 | Every listing (green, yellow and red) shows its label; red uses its actual version's range | `components/ListingList.tsx`, `lib/db/listings.ts` | `tests/unit/fairPrice.test.ts`, `tests/e2e/fairPrice.spec.ts` |
| 6 | "Typical price for this pressing: €min–€max" below the list, on phone and beside the recommendation | `components/ListingList.tsx`, `components/ListingsBeside.tsx` | `tests/e2e/fairPrice.spec.ts` |
| 6 | Version without a range: no label and no range line | `lib/rules/fairPrice.ts`, `components/ListingList.tsx`, `supabase/seed.sql` | `tests/unit/fairPrice.test.ts`, `tests/e2e/fairPrice.spec.ts` |
| 9 | Sign up; log in; wrong password message; log out from Your account; return to where the user was | `lib/rules/signUp.ts`, `lib/rules/login.ts`, `lib/db/session.ts`, `lib/db/profiles.ts` | `tests/unit/signUp.test.ts`, `tests/unit/login.test.ts`, `tests/e2e/signup.spec.ts`, `tests/e2e/login.spec.ts` |
| 9 | Sellers: shop name, or "Private seller"; no personal names (finding #64). No "Shop" tag (story 25) | `lib/rules/seller.ts`, `lib/db/listings.ts`, `components/SellerLine.tsx` | `tests/unit/seller.test.ts`, `tests/e2e/listings.spec.ts` |
| 9 | Tap Buy while signed out → log in or sign up → checkout for that listing | `app/checkout/[listingId]/page.tsx`, `lib/rules/checkoutAccess.ts`, `lib/rules/login.ts` | `tests/e2e/checkout.spec.ts` |
| 9 | Tap Sell while signed out → log in or sign up → back to the sell flow | `components/AccountBadge.tsx`, `app/sell/page.tsx`, `lib/rules/login.ts` | `tests/e2e/sell.spec.ts` |
| 7 | Checkout shows the record, address, MB WAY label, price breakdown, steps and "Pay €[total]"; total €34.90 for a €28 record | `lib/rules/checkoutTotal.ts`, `app/checkout/[listingId]/page.tsx`, `app/checkout/[listingId]/CheckoutForm.tsx` | `tests/unit/checkoutTotal.test.ts`, `tests/e2e/checkout.spec.ts` |
| 7 | Pay disabled until the address is complete; postcode "0000-000" | `lib/rules/shippingAddress.ts`, `app/checkout/[listingId]/CheckoutForm.tsx` | `tests/unit/shippingAddress.test.ts`, `tests/e2e/checkout.spec.ts` |
| 7 | Pay creates the order "Paid · waiting for the seller" and marks the listing sold; a sold listing cannot be bought again | `app/checkout/[listingId]/actions.ts`, `lib/db/orders.ts`, `supabase/migrations/0002_orders.sql` | `tests/e2e/checkout.spec.ts` |
| 7 | Red or sold listings never reach the checkout; signed out → login first | `lib/rules/checkoutAccess.ts`, `app/checkout/[listingId]/page.tsx` | `tests/unit/checkoutAccess.test.ts`, `tests/e2e/checkout.spec.ts` |
| 7 | Sold while on the checkout → "Sorry, this record was just sold", no order | `app/checkout/[listingId]/actions.ts`, `app/checkout/[listingId]/CheckoutForm.tsx` | `tests/e2e/checkout.spec.ts` |
| 7 | No card or bank details | `app/checkout/[listingId]/CheckoutForm.tsx` | `tests/e2e/checkout.spec.ts` |
| 7 | Confirmation: "Order placed", total, status, record, steps with 1 done, "Back to search"; only the buyer opens it | `app/orders/[id]/page.tsx`, `lib/db/orders.ts` | `tests/e2e/checkout.spec.ts` |
| 7 | Loading mask and error screen on the checkout and the confirmation (Shared rules) | `app/checkout/[listingId]/loading.tsx`, `app/checkout/[listingId]/error.tsx`, `app/orders/[id]/loading.tsx`, `app/orders/[id]/error.tsx` | Not tested automatically: manual tests M5, M6 (`docs/manual-tests.md`) |
| 7 | Step 3 (phase 4): orders show on Your account, "On its way" with four steps (only Paid done), then "Delivered" once confirmed; no "Report a problem" | `lib/rules/orderProgress.ts`, `app/account/page.tsx`, `app/account/OrderCard.tsx`, `lib/db/orders.ts` | `tests/unit/orderProgress.test.ts`, `tests/e2e/confirmReceipt.spec.ts` |
| 7 | Step 3: "It arrived, all good" → "Are you sure? The money is released to the seller." → order becomes "Seller paid"; only the buyer, only once | `app/account/actions.ts`, `app/account/OrderCard.tsx`, `lib/db/orders.ts` (`confirmReceipt`) | `tests/unit/orderProgress.test.ts`, `tests/e2e/confirmReceipt.spec.ts` |
| 7 | Step 3: "Confirming…" mask and an error screen with "Try again" on the card | `app/account/OrderCard.tsx` | `tests/e2e/confirmReceipt.spec.ts` |
| 7 | Your account: loading mask and error screen | `app/account/loading.tsx`, `app/account/error.tsx` | Not tested automatically: manual test M13 (`docs/manual-tests.md`) |
| 5, 7 | Finding #61: a sold or removed listing opened from a link says "This record is no longer available" with "Back to search" | `lib/rules/checkoutAccess.ts`, `components/ListingUnavailable.tsx`, `app/listings/[listingId]/page.tsx`, `app/checkout/[listingId]/page.tsx` | `tests/unit/checkoutAccess.test.ts`, `tests/e2e/confirmReceipt.spec.ts`, `tests/e2e/checkout.spec.ts` |
| 8 | Sell requires login; after login back to the sell flow; "+ Sell" / "Sell for free" in the header | `components/AccountBadge.tsx`, `app/sell/page.tsx`, `lib/rules/login.ts` | `tests/e2e/sell.spec.ts` |
| 8 | Own search screen, same matching; every album opens its list of versions, with its version count | `app/AlbumSearch.tsx`, `app/sell/page.tsx`, `lib/rules/albumSearch.ts` | `tests/e2e/sell.spec.ts` |
| 8 | Pick one version, then "Continue"; "My version isn't here" and unknown versions → "This version isn't in our catalogue yet" | `app/sell/albums/[albumId]/VersionPicker.tsx`, `app/sell/versions/[versionId]/page.tsx`, `lib/db/albums.ts` | `tests/e2e/sell.spec.ts` |
| 8 | "List for sale" disabled until condition, price, cover and record photo and, the first time, the city | `lib/rules/sellForm.ts`, `app/sell/versions/[versionId]/SellForm.tsx` | `tests/unit/sellForm.test.ts`, `tests/e2e/sell.spec.ts` |
| 8 | Price rule: above €0, up to 2 decimals, at most €1000, each with its message | `lib/rules/sellForm.ts`, `supabase/migrations/0003_sell.sql` | `tests/unit/sellForm.test.ts`, `tests/e2e/sell.spec.ts` |
| 8 | Typical range and future label while typing; no range → neither; "No commission: you receive €[price]" | `app/sell/versions/[versionId]/SellForm.tsx`, `lib/rules/fairPrice.ts` | `tests/e2e/sell.spec.ts` |
| 8 | Photos: 5 MB each, reduced in the browser, stored in Supabase Storage | `lib/rules/sellForm.ts`, `app/sell/versions/[versionId]/reducePhoto.ts`, `lib/db/photos.ts` | `tests/unit/sellForm.test.ts`, `tests/e2e/sell.spec.ts` |
| 8 | Publish: listing, three "uncertain" checks and, the first time, city and shop name, all or nothing; appears under the version, yellow | `supabase/migrations/0003_sell.sql`, `lib/db/listings.ts`, `app/sell/versions/[versionId]/actions.ts` | `tests/e2e/sell.spec.ts` |
| 8 | My listings from Your account: "On sale" and "Sold" tabs with status; removed listings not shown; sold ones cannot be edited or removed | `lib/rules/myListings.ts`, `app/my-listings/`, `app/account/page.tsx` | `tests/unit/myListings.test.ts`, `tests/e2e/myListings.spec.ts` |
| 8 | Edit only the price; its label updates; the price rule applies | `app/my-listings/MyListings.tsx`, `app/my-listings/actions.ts`, `lib/db/listings.ts` | `tests/e2e/myListings.spec.ts` |
| 8 | Remove asks first; "Listing removed" with "Undo" for 5 seconds; Undo puts it back as before; a removed listing no longer appears to buyers | `lib/rules/myListings.ts`, `app/my-listings/MyListings.tsx`, `lib/db/listings.ts` | `tests/unit/myListings.test.ts`, `tests/e2e/myListings.spec.ts` |
| 8 | Bought while editing or removing → "This record was just sold" | `lib/db/listings.ts`, `app/my-listings/MyListings.tsx` | `tests/e2e/myListings.spec.ts` |
| 8 | A signed-in seller sees "Your listing" instead of Buy and never reaches the checkout of their own listing (finding #12) | `lib/rules/checkoutAccess.ts`, `components/ListingList.tsx`, `components/YourListing.tsx`, `app/listings/[listingId]/page.tsx`, `app/checkout/[listingId]/page.tsx` | `tests/unit/checkoutAccess.test.ts`, `tests/e2e/sell.spec.ts` |
| 8 | Loading mask and error screen with "Try again"; the sell form keeps what was typed (Shared rules) | `app/sell/albums/[albumId]/loading.tsx`, `app/sell/albums/[albumId]/error.tsx`, `app/sell/versions/[versionId]/loading.tsx`, `app/sell/versions/[versionId]/error.tsx`, `app/my-listings/loading.tsx`, `app/my-listings/error.tsx`, `app/sell/versions/[versionId]/SellForm.tsx` | Not tested automatically: manual tests M7, M8, M9, M12 (`docs/manual-tests.md`); a failed photo upload is tested on desktop only, phone: M11 |
| 4 | 2 versions on a phone, up to 3 on desktop (2 when fewer are on sale) | `lib/rules/compare.ts`, `app/albums/[albumId]/compare/page.tsx` | `tests/unit/compare.test.ts`, `tests/e2e/compare.spec.ts` |
| 4 | First column is the recommended version, the others follow by total score | `lib/rules/compare.ts` | `tests/unit/compare.test.ts`, `tests/e2e/compare.spec.ts` |
| 4 | Versions without active listings are not shown | `lib/rules/compare.ts` | `tests/unit/compare.test.ts` |
| 4 | The buyer's priorities are highlighted (rank labels, not colour alone) and come first in rank order | `lib/rules/compare.ts`, `app/albums/[albumId]/compare/page.tsx` | `tests/unit/compare.test.ts`, `tests/e2e/compare.spec.ts` |
| 4 | One version on sale: "Compare pressings" is not shown | `lib/rules/compare.ts`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/unit/compare.test.ts`, `tests/e2e/compare.spec.ts` |
| 4 | Tapping a version opens its page (fit with the priorities, tracks, listings); "Back to compare" returns | `lib/rules/compare.ts`, `lib/db/recommendation.ts`, `app/versions/[versionId]/page.tsx` | `tests/unit/compare.test.ts`, `tests/e2e/compare.spec.ts` |
| 4 | Loading mask and error screen with "Try again" (Shared rules) | `app/albums/[albumId]/compare/loading.tsx`, `app/albums/[albumId]/compare/error.tsx`, `app/versions/[versionId]/loading.tsx`, `app/versions/[versionId]/error.tsx` | Not tested automatically: manual tests M15 and M16 (`docs/manual-tests.md`) |
| 12 | Home page: title, search, one crate per genre with the real number of albums; genres with no albums are not shown | `lib/rules/home.ts`, `app/page.tsx`, `app/HomeSections.tsx`, `components/Crate.tsx`, `supabase/migrations/0006_genres.sql` | `tests/unit/home.test.ts`, `tests/e2e/home.spec.ts` |
| 12 | Genre screen: only that genre's albums, newest first, rows and taps as in search; an unknown or empty genre is not found | `app/genres/[genre]/page.tsx`, `app/genres/[genre]/GenreAlbums.tsx`, `lib/rules/home.ts` | `tests/unit/home.test.ts`, `tests/e2e/home.spec.ts` |
| 17 | `/search?q=…` shows only the results (no crates, no "This week"); the home page lists no results | `app/search/page.tsx`, `app/search/SearchResults.tsx`, `app/page.tsx`, `components/SearchBox.tsx`, `components/HeaderSearch.tsx` | `tests/e2e/search.spec.ts`, `tests/e2e/home.spec.ts` |
| 17 | Fewer than 3 characters: no search, "Type at least 3 characters to search.", typed text kept | `lib/rules/albumSearch.ts`, `app/search/page.tsx` | `tests/unit/albumSearch.test.ts`, `tests/e2e/search.spec.ts` |
| 17 | Opening the address or reloading gives the same results; "← Back to home"; editing the text and searching again | `app/search/page.tsx`, `components/SearchBox.tsx` | `tests/e2e/search.spec.ts` |
| 17 | Loading mask and error screen with "Try again" (Shared rules) | `app/search/loading.tsx`, `app/search/error.tsx` | Not tested automatically: manual test M14 (`docs/manual-tests.md`) |
| 16 | From the 3rd character a box under the search box shows up to 4 albums, newest first, each with cover, title, artist, year and "n versions" or "No listings", and "See all results for “…”"; same matching as story 1 (case and accents ignored) | `lib/rules/suggestionBox.ts`, `components/SuggestionBox.tsx`, `app/actions.ts`, `components/SearchBox.tsx`, `components/HeaderSearch.tsx` | `tests/unit/suggestionBox.test.ts`, `tests/e2e/suggestions.spec.ts` |
| 16 | A typo shows "Did you mean…?" with up to 3 albums; no match shows "No albums found" | `lib/rules/suggestionBox.ts`, `components/SuggestionBox.tsx` | `tests/unit/suggestionBox.test.ts`, `tests/e2e/suggestions.spec.ts` |
| 16 | Tapping a suggestion works as in story 1 (priorities, or "Nobody is selling this album right now"); Search or Enter opens the results page | `components/SuggestionBox.tsx`, `components/SearchBox.tsx` | `tests/e2e/suggestions.spec.ts` |
| 16 | Keys: ↑ ↓ move, Enter opens the highlighted row (else the results page), Esc closes; tapping outside closes; the box shows the result of the last text typed | `lib/rules/suggestionBox.ts`, `components/SuggestionBox.tsx` | `tests/unit/suggestionBox.test.ts`, `tests/e2e/suggestions.spec.ts` |
| 16 | Loading mask "Searching…" and an error screen with "Try again" that keeps the typed text (Shared rules) | `components/SuggestionBox.tsx`, `components/LoadingMask.tsx`, `components/ErrorScreen.tsx` | `tests/e2e/suggestions.spec.ts` (error screen; the loading mask is not tested automatically) |
| 15 | Menu with Home, Sell and Your account ("Log in" when signed out), the same on every page; the current page is marked; "Log in" brings the user back to the page they were on | `lib/rules/menuItems.ts`, `components/MainMenu.tsx`, `components/Header.tsx`, `components/SignedIn.tsx`, `app/layout.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts` |
| 15 | Desktop: a row of links under the search box. Phone: a ☰ button that opens a side drawer; a link, Esc, the close button or tapping outside closes it; buttons at least 44 px tall; keyboard: focus stays inside the drawer | `components/MainMenu.tsx`, `components/AccountBadge.tsx` | `tests/e2e/menu.spec.ts` |
| 15 | Artists and All genres and formats are illustrative: "Coming soon", not tappable | `lib/rules/menuItems.ts`, `components/MainMenu.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts` |
| 12 | "This weekend" features the album that opens with the most active listings (the newest on a tie; hidden if none opens); "For sellers" opens selling | `lib/rules/home.ts`, `app/HomeSections.tsx` | `tests/unit/home.test.ts`, `tests/e2e/home.spec.ts` |
| 12 | On desktop the search is in the header of every page (not the sell pages), with the same results as story 1 | `components/HeaderSearch.tsx`, `components/Header.tsx`, `app/page.tsx` | `tests/e2e/home.spec.ts`, `tests/e2e/search.spec.ts` |
| 12 | Loading mask and error screen with "Try again" (home sections, genre screen) | `app/HomeSections.tsx`, `app/genres/[genre]/loading.tsx`, `app/genres/[genre]/error.tsx` | Home sections: `tests/e2e/home.spec.ts`, `tests/e2e/loadingScreens.spec.ts`; genre screen: not tested automatically: manual test M10 (`docs/manual-tests.md`) |
| 1 | Loading mask "Searching…" while the albums load | `app/AlbumSearch.tsx`, `components/LoadingMask.tsx` | `tests/e2e/loadingScreens.spec.ts` |
| 5 | Listings beside the recommendation (desktop): loading mask, and an error screen with "Try again" that recovers while the recommendation stays | `components/ListingsBeside.tsx`, `components/ErrorScreen.tsx` | `tests/e2e/loadingScreens.spec.ts` |
| 14 | Desktop (1280 px and wider): the footer shows at the bottom of every page, after the content; it has the Spindle name, one line and "All catalogue data is illustrative"; no links; on a short page it sits at the bottom of the window | `components/Footer.tsx`, `app/layout.tsx` | `tests/e2e/footer.spec.ts` |
| 14 | Phone: no footer | `components/Footer.tsx` (hidden below 1280 px) | `tests/e2e/footer.spec.ts` |
| 15 | | | |
| 18 | After "Yes, release the money" the order card asks "How was the seller?" (1 to 5 stars); "Send review" stays disabled until a star is chosen; one review per order, only by its buyer once it is "Seller paid" | `supabase/migrations/0007_reviews.sql`, `lib/db/reviews.ts`, `app/account/actions.ts`, `app/account/OrderCard.tsx` | `tests/unit/sellerRating.test.ts`, `tests/e2e/reviews.spec.ts` |
| 18 | "Not now" closes the question and "Rate this seller" stays on the delivered order; after "Send review" it does not come back | `lib/rules/sellerRating.ts`, `app/account/OrderCard.tsx`, `lib/db/orders.ts` | `tests/unit/sellerRating.test.ts`, `tests/e2e/reviews.spec.ts` |
| 18 | The seller line on listings shows "★ 4.8 · 12 reviews" (1 decimal), "★ 5.0 · 1 review" or "No reviews yet", from one rule | `lib/rules/sellerRating.ts`, `components/SellerRating.tsx`, `components/ListingList.tsx`, `app/listings/[listingId]/page.tsx`, `lib/db/listings.ts` | `tests/unit/sellerRating.test.ts`, `tests/e2e/reviews.spec.ts` |
| 18 | Loading mask "Sending…" and an error screen with "Try again" that keeps the chosen stars (Shared rules) | `app/account/OrderCard.tsx`, `components/LoadingMask.tsx`, `components/ErrorScreen.tsx` | `tests/e2e/reviews.spec.ts` |
| 19 | Desktop: logo and menu on the top row, the search full width below; same header height on every page; no link appears twice; "Log in" not shown on the log-in and sign-up pages | `lib/rules/menuItems.ts`, `components/Header.tsx`, `components/MainMenu.tsx`, `components/HeaderSearch.tsx`, `components/AccountBadge.tsx`, `app/layout.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts` |
| 19 | Artists and All genres and formats are grey with "Soon", not tappable; every cell has a chevron whose box says "Nothing here yet" or "Coming soon" | `lib/rules/menuItems.ts`, `components/MainMenu.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts` |
| 19 | The box opens by hover, click, Enter or Space; Esc and a click outside close it; the chevron is at least 40 px (desktop) and 48 px (phone); the focus ring is visible | `components/MainMenu.tsx` | `tests/e2e/menu.spec.ts` (desktop); phone drawer chevrons: checked by hand in Chromium at 375 px, not by an automated test in this run |
| 19 | Phone: the drawer keeps story 15's behaviour, each row has a chevron that opens the same message; the current page is marked | `components/MainMenu.tsx` | `tests/e2e/menu.spec.ts` (phone tests; see Doubts in the change report) |
| 20 | "Add to cart" on green and yellow listings, next to "Buy" (text link with a cart icon); "Added to your cart" + "View cart", "In your cart · View cart"; a red or sold listing, and the seller's own listing, cannot be added; the same listing cannot be in the cart twice | `lib/rules/cartAccess.ts`, `lib/db/cart.ts`, `components/AddToCart.tsx`, `components/ListingList.tsx`, `app/listings/[listingId]/page.tsx`, `app/cart/actions.ts`, `supabase/migrations/0009_cart.sql` | `tests/unit/cartAccess.test.ts`, `tests/e2e/cart.spec.ts` |
| 20 | Signed out, "Add to cart" asks to log in and then adds the record | `components/AddToCart.tsx`, `app/cart/add/[listingId]/page.tsx` | `tests/e2e/cart.spec.ts` |
| 20 | The cart total is calculated in one function: €34.90 for one €28 record; €71.80 for €28 and €30; "Remove" updates it | `lib/rules/cartTotal.ts`, `app/cart/page.tsx`, `app/cart/CartSummary.tsx`, `app/cart/RemoveButton.tsx` | `tests/unit/cartTotal.test.ts`, `tests/e2e/cart.spec.ts` |
| 20 | The menu shows the number of records in the cart: icon in the header (phone and desktop) and a "Cart" cell in the drawer; an empty cart shows no number | `lib/rules/menuItems.ts`, `components/CartLink.tsx`, `components/MainMenu.tsx`, `components/AccountBadge.tsx`, `components/SignedIn.tsx`, `app/layout.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/cart.spec.ts` |
| 20 | A record sold while in the cart (or between opening the checkout and paying) leaves the cart with a message and the total is recalculated; nothing is paid | `lib/rules/cartAccess.ts`, `lib/db/cart.ts`, `app/cart/page.tsx`, `app/cart/checkout/actions.ts`, `supabase/migrations/0009_cart.sql` (`place_orders`) | `tests/unit/cartAccess.test.ts`, `tests/e2e/cart.spec.ts` |
| 20 | One checkout for the cart: the address is typed once; Pay creates one order for each record ("Paid · waiting for the seller"), the listings are sold, "Your account" shows the orders; no card or bank details | `app/cart/checkout/page.tsx`, `app/cart/checkout/actions.ts`, `app/checkout/[listingId]/CheckoutForm.tsx`, `lib/db/cart.ts` | `tests/e2e/cart.spec.ts` |
| 20 | Empty cart: "Your cart is empty" and a link to search; loading mask and error screen with "Try again" (Shared rules) | `app/cart/page.tsx`, `app/cart/loading.tsx`, `app/cart/error.tsx`, `app/cart/checkout/loading.tsx`, `app/cart/checkout/error.tsx` | `tests/e2e/cart.spec.ts` (error screens: not run automatically in this run) |
| 21 | Musician's description (first 3 sentences, Wikipedia) with a link to the article | `lib/external/albumDetails.ts`, `lib/rules/albumDetails.ts`, `app/albums/[albumId]/page.tsx` | `tests/unit/albumDetails.test.ts`, `tests/e2e/albumDetails.spec.ts` |
| 21 | Release date (full date), label and track list from MusicBrainz; the usual track count rule | `lib/rules/albumDetails.ts`, `lib/external/albumDetails.ts`, `app/albums/[albumId]/page.tsx` | `tests/unit/albumDetails.test.ts`, `tests/e2e/albumDetails.spec.ts` |
| 22 | Desktop: the top row of the header is navy with cream text and icons; the search is in a cream strip under it, on every page except the sell pages | `components/Header.tsx`, `components/HeaderSearch.tsx`, `components/MainMenu.tsx`, `components/CartLink.tsx` | `tests/e2e/navyHeader.spec.ts`, `tests/e2e/menu.spec.ts` |
| 22 | Phone: the header is unchanged (not navy) | `components/Header.tsx` | `tests/e2e/navyHeader.spec.ts` |
| 23 | Signed in with a saved ranking: the account page lists "Buying priorities" in saved order, numbered from 1 | `lib/rules/priorities.ts`, `lib/db/preferences.ts`, `app/account/page.tsx` | `tests/unit/accountPriorities.test.ts`, `tests/e2e/accountPriorities.spec.ts` |
| 23 | Signed in with no saved ranking: the section is not shown | `lib/rules/priorities.ts`, `app/account/page.tsx` | `tests/unit/accountPriorities.test.ts`, `tests/e2e/accountPriorities.spec.ts` |
| 23 | Signed out: the account page redirects to log in (as today) | `app/account/page.tsx` | `tests/e2e/loginEverywhere.spec.ts` (pages that need an account, opened signed out) |
| 23 | The section only shows; there is no way to change the ranking from the account page | `app/account/page.tsx` | `tests/e2e/accountPriorities.spec.ts` |
| 21 | "Source: MusicBrainz · Wikipedia" instead of "Illustrative data"; the message "Nobody is selling this album right now" stays | `app/albums/[albumId]/page.tsx` | `tests/e2e/albumDetails.spec.ts` |
| 21 | "The details of this album are not available right now." when no source answers | `app/albums/[albumId]/page.tsx` | Not tested automatically (needs the services down) |
| 24 | Classical is a genre in the database and has its own crate | `supabase/migrations/0012_classical_genre.sql`, `supabase/seed.sql`, `lib/rules/home.ts` | `tests/unit/home.test.ts`, `tests/e2e/home.spec.ts` |
| 24 | Crates in alphabetical order; a genre with no albums has no crate | `lib/rules/home.ts` | `tests/unit/home.test.ts` |
| 24 | 7+ crates: progress line and "Showing 1 to N of N genres", no arrows | `lib/rules/home.ts`, `components/CrateRow.tsx` | `tests/unit/home.test.ts` (isCrateRow, showingLabel); `tests/e2e/home.spec.ts` |
| 24 | 7+ crates: the row moves by mouse drag, trackpad and swipe | `components/CrateRow.tsx` | `tests/e2e/home.spec.ts` (mouse drag); trackpad: manual test needed |
| 24 | 6 or fewer crates: grid, no line and no label | `lib/rules/home.ts`, `components/CrateRow.tsx` | `tests/unit/home.test.ts` (isCrateRow) |
| 24 | On phone the row swipes sideways | `components/CrateRow.tsx` | manual test needed (not automated) |
| 25 | Desktop: the track list sits under the cover; phone keeps it in the right column | `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendationPolish.spec.ts` |
| 25 | Desktop: the three reasons are cards side by side; "Get this one" starts level with the cover | `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendationPolish.spec.ts` |
| 25 | No price slider; "Typical price for this pressing" is labelled "Illustrative data" | `components/ListingList.tsx`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendationPolish.spec.ts` |
| 25 | "Reissue", "first pressing" and "reissue" are plain text; the ratings line has no second label | `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendationPolish.spec.ts` |
| 25 | No "Shop" tag next to the seller name | `components/SellerLine.tsx` | `tests/e2e/listings.spec.ts` |
| 25 | Visible space between "Buy" and "Add to cart" | `components/ListingList.tsx` | `tests/e2e/recommendationPolish.spec.ts` (space measured on the listings screen, phone and desktop) |
| 26 | Signed in with a saved order: the account page shows "Change" in Buying priorities | `app/account/PrioritiesSection.tsx`, `app/account/page.tsx` | `tests/e2e/changePriorities.spec.ts`, `tests/e2e/accountPriorities.spec.ts` |
| 26 | The arrows move a row one place; no up arrow on the top row, no down arrow on the bottom row | `lib/rules/priorities.ts`, `app/account/PrioritiesSection.tsx` | `tests/unit/changePriorities.test.ts`, `tests/e2e/changePriorities.spec.ts` |
| 26 | One "Add …" line per missing option adds it at the end of the order (DECISIONS 2026-11-13) | `lib/rules/priorities.ts`, `app/account/PrioritiesSection.tsx` | `tests/unit/changePriorities.test.ts`, `tests/e2e/changePriorities.spec.ts` |
| 26 | "Save my order" replaces the saved order; the next recommendation uses it | `app/account/actions.ts`, `lib/db/preferences.ts` | `tests/e2e/changePriorities.spec.ts` |
| 26 | "Cancel" keeps the saved order as it was | `app/account/PrioritiesSection.tsx` | `tests/e2e/changePriorities.spec.ts` |
| 26 | Checked at 375 px and 1280 px; loading mask "Saving…" and error screen with "Try again" | `app/account/PrioritiesSection.tsx` | `tests/e2e/changePriorities.spec.ts` (both sizes; mask and error screen not tested automatically) |
| 27 | Buy, Continue to checkout, Add to cart, Sell and the menu "Log in", signed out, open the window without changing the page | `components/LoginWindow.tsx`, `components/LoginWindowLink.tsx`, `components/BuyButton.tsx`, `components/AddToCart.tsx` | `tests/e2e/loginWindow.spec.ts` |
| 27 | Right title for the action; record summary only with a record | `lib/rules/loginWindow.ts` | `tests/unit/loginWindow.test.ts`, `tests/e2e/loginWindow.spec.ts` |
| 27 | Log in and sign-up use the same rules; then the original action goes on | `app/login/actions.ts`, `app/signup/actions.ts`, `lib/rules/loginWindow.ts` | `tests/e2e/loginWindow.spec.ts`, `tests/e2e/cart.spec.ts`, `tests/e2e/checkout.spec.ts`, `tests/e2e/sell.spec.ts` |
| 27 | ×, Esc and the dimmed area close it; focus stays inside and returns to the button | `components/LoginWindow.tsx` | `tests/e2e/loginWindow.spec.ts` |
| 27 | Loading mask and error screen with "Try again"; typing kept | `components/LoginWindow.tsx` | `tests/e2e/loginWindow.spec.ts` (typing kept; mask and error screen not tested automatically) |
| 27 | 375 px sheet from the bottom, 1280 px centred window | `components/LoginWindow.tsx`, `app/globals.css` | `tests/e2e/loginWindow.spec.ts` (both sizes) |
| 28 | Every album tap (suggestions, results, genre screen, "This weekend") opens `/albums/[id]`; "Not in the demo" does not open | `lib/rules/suggestionBox.ts`, `app/HomeSections.tsx`, `app/albums/[albumId]/page.tsx` | `tests/unit/suggestionBox.test.ts`, `tests/e2e/search.spec.ts`, `tests/e2e/suggestions.spec.ts`, `tests/e2e/home.spec.ts`, `tests/e2e/albumPage.spec.ts` |
| 28 | Action card: "Help me choose a version" (no saved ranking) → priorities; "See your recommendation · Based on: … · Change" (saved ranking); "Nobody is selling…" (no listings) | `lib/rules/albumAction.ts`, `lib/db/preferences.ts`, `app/albums/[albumId]/page.tsx` | `tests/unit/albumAction.test.ts`, `tests/e2e/albumPage.spec.ts`, `tests/e2e/priorities.spec.ts`, `tests/e2e/savedPriorities.spec.ts` |
| 28 | MusicBrainz without tracks: track list from the earliest version, without "Bonus" | `lib/rules/albumAction.ts`, `lib/db/albums.ts`, `app/albums/[albumId]/page.tsx` | `tests/unit/albumAction.test.ts`, `tests/e2e/albumPage.spec.ts` |
| 28 | 375 × 812: the action button is visible without scrolling (cover 60% wide); 1280 px as in the design | `app/albums/[albumId]/page.tsx` | `tests/e2e/albumPage.spec.ts` (both sizes) |
| 28 | Loading mask and error screen with "Try again" (Shared rules) | `app/albums/[albumId]/loading.tsx`, `app/albums/[albumId]/error.tsx` | Not tested automatically (same files as story 21) |
| 29 | Desktop 1280 px: two panels side by side; phone 375 px: full screen, record panel above the form | `components/LoginWindow.tsx`, `app/globals.css` | `tests/e2e/loginEverywhere.spec.ts` (both sizes) |
| 29 | With a record: cover, title, version · condition, seller, price and the protection line; without one: the heading and three lines; same window size in both cases | `components/LoginWindow.tsx`, `lib/rules/loginWindow.ts`, `lib/db/listings.ts` | `tests/unit/loginWindow.test.ts`, `tests/e2e/loginEverywhere.spec.ts` |
| 29 | `/login` and `/signup` open the home page with the window in the right state; `/login?next=…` still lands on the right page | `app/login/page.tsx`, `app/signup/page.tsx`, `components/LoginGate.tsx` | `tests/e2e/loginEverywhere.spec.ts`, `tests/e2e/login.spec.ts`, `tests/e2e/signup.spec.ts` |
| 29 | Checkout, cart checkout, cart, sell, Your account (and orders, add-to-cart link), signed out: header and window only; after logging in the page shows; closing goes back or home | `components/SignInRequired.tsx`, `components/PageTrail.tsx`, `lib/rules/loginWindow.ts` | `tests/unit/loginWindow.test.ts`, `tests/e2e/loginEverywhere.spec.ts`, `tests/e2e/login.spec.ts`, `tests/e2e/cart.spec.ts`, `tests/e2e/checkout.spec.ts` |
| 29 | Session ended during a checkout: the window opens on top and the address typed is kept | `app/checkout/[listingId]/CheckoutForm.tsx`, `app/checkout/[listingId]/actions.ts`, `app/cart/checkout/actions.ts` | `tests/e2e/loginEverywhere.spec.ts` (one-record checkout and cart checkout) |
| 29 | Bug 32: the cart icon, signed out, opens "Log in to see your cart", then the cart | `components/CartLink.tsx`, `lib/rules/loginWindow.ts` | `tests/unit/loginWindow.test.ts`, `tests/e2e/loginEverywhere.spec.ts` |
| 30 | One record: "Order placed" gains See my orders and Back to the home page, same size and weight | `app/orders/[id]/page.tsx`, `components/OrderPlacedActions.tsx` | `tests/e2e/afterOrder.spec.ts` |
| 30 | Cart of several records: "Order placed" with the total, the number of records, the two buttons and one card per record with its price and progress | `app/orders/placed/page.tsx`, `lib/rules/orderPlaced.ts`, `components/OrderProgress.tsx`, `lib/db/orders.ts` | `tests/unit/orderPlaced.test.ts`, `tests/e2e/afterOrder.spec.ts`, `tests/e2e/cart.spec.ts` |
| 30 | See my orders opens the Orders tab; Back to the home page opens `/` | `lib/rules/orderPlaced.ts` | `tests/unit/orderPlaced.test.ts`, `tests/e2e/afterOrder.spec.ts` |
| 30 | Only the buyer opens the page | `lib/db/orders.ts` | `tests/e2e/afterOrder.spec.ts` |
| 30 | Loading mask and error screen with "Try again"; 375 px and 1280 px | `app/orders/placed/loading.tsx`, `app/orders/placed/error.tsx` | `tests/e2e/afterOrder.spec.ts` (both sizes; mask and error screen not tested automatically) |
| 31 | Profile header (initials, name, email); tabs Orders (n), For sale (n), Account details; Orders opens first | `app/account/layout.tsx`, `app/account/AccountTabs.tsx`, `lib/rules/accountTabs.ts`, `lib/db/account.ts` | `tests/unit/accountTabs.test.ts`, `tests/e2e/accountTabs.spec.ts` |
| 31 | Each tab shows its content; nothing from the old account page is lost | `app/account/page.tsx`, `app/account/for-sale/page.tsx`, `app/account/details/page.tsx` | `tests/e2e/accountTabs.spec.ts`, `tests/e2e/account.spec.ts`, `tests/e2e/myListings.spec.ts`, `tests/e2e/accountPriorities.spec.ts` |
| 31 | Each tab has its own address; reloading keeps it; `/my-listings` opens For sale | `lib/rules/accountTabs.ts`, `app/account/orders/page.tsx`, `app/my-listings/page.tsx` | `tests/unit/accountTabs.test.ts`, `tests/e2e/accountTabs.spec.ts` |
| 31 | Tabs work with the keyboard; the selected tab is underlined and marked for screen readers | `app/account/AccountTabs.tsx` | `tests/e2e/accountTabs.spec.ts` (keyboard in Chromium) |
| 31 | Loading mask and error screen with "Try again" per tab | `app/account/TabStates.tsx`, `loading.tsx` and `error.tsx` in each tab folder | Not tested automatically |
| 32 | Pill: initials, first name (desktop), ▾; long first name cut with … | `components/AccountMenu.tsx`, `components/AccountBadge.tsx`, `components/MainMenu.tsx`, `lib/rules/accountTabs.ts` | `tests/unit/accountTabs.test.ts`, `tests/e2e/accountMenu.spec.ts` |
| 32 | Card: name, email, Orders, For sale, Account details, Log out; each link opens its tab | `components/AccountMenu.tsx` | `tests/e2e/accountMenu.spec.ts` |
| 32 | Esc, a tap outside or a choice close the card | `components/AccountMenu.tsx` | `tests/e2e/accountMenu.spec.ts` |
| 32 | Log out stays on the page, or goes home from a page that needs an account | `lib/rules/accountTabs.ts`, `app/account/actions.ts` | `tests/unit/accountTabs.test.ts`, `tests/e2e/accountMenu.spec.ts` |
| 33 | Each listing shows "Pressing check", the word, its meaning, then "See the checks" | `components/PressingCheck.tsx`, `components/ListingList.tsx`, `lib/rules/trafficLight.ts` | `tests/unit/pressingCheck.test.ts`, `tests/e2e/pressingCheck.spec.ts` |
| 33 | Card tinted with its colour, thin border of that colour; the word is always written | `components/PressingCheck.tsx`, `components/ListingList.tsx`, `app/globals.css` | `tests/e2e/pressingCheck.spec.ts` |
| 33 | No legend and no "What do these mean?" | `components/ListingList.tsx` | `tests/e2e/pressingCheck.spec.ts` |
| 33 | Text on every tint meets 4.5:1 contrast | `app/globals.css` | `tests/unit/pressingCheck.test.ts` |
| 34 | Title matching ignores case, accents, quotes and bracketed text; a track with no match has no button | `lib/rules/trackPreview.ts` | `tests/unit/trackPreview.test.ts`, `tests/e2e/albumPreview.spec.ts` |
| 34 | ▶ Preview plays 30 seconds; navy with ❚❚ and the time while playing; one at a time | `app/albums/[albumId]/TrackList.tsx`, `lib/external/itunes.ts` | `tests/e2e/albumPreview.spec.ts` |
| 34 | The iTunes line shows with the buttons; iTunes down → no buttons, no line, the page stays | `lib/rules/trackPreview.ts`, `app/albums/[albumId]/page.tsx` | `tests/unit/trackPreview.test.ts`, `tests/e2e/albumPreview.spec.ts` (both sizes) |
| 35 | An unavailable record stays in the cart, greyed, with its tag and "Remove"; the message names it and stays | `app/cart/page.tsx`, `lib/rules/cartAccess.ts`, `lib/db/cart.ts` | `tests/unit/cartAccess.test.ts`, `tests/e2e/cart.spec.ts` |
| 35 | Total and header count skip unavailable records; the count is right without reloading (bug 33) | `app/cart/page.tsx`, `components/CartCountSync.tsx`, `lib/db/cart.ts` | `tests/e2e/cart.spec.ts` |
| 35 | "Go to checkout" greyed with any unavailable record; `/cart/checkout` sends the buyer back; only-sold cart shows €0.00; a sale during payment pays nothing | `lib/rules/cartAccess.ts`, `app/cart/checkout/page.tsx`, `app/cart/checkout/actions.ts` | `tests/unit/cartAccess.test.ts`, `tests/e2e/cart.spec.ts` |
| 35 | 375 px and 1280 px | `app/cart/page.tsx` | `tests/e2e/cart.spec.ts` (both sizes) |
| 37 | From 1024 px the navy row and the search strip stay at the top while scrolling; the phone header scrolls away | `components/Header.tsx` | `tests/e2e/fixedHeader.spec.ts` |
| 37 | Content and page anchors are not hidden behind the header | `app/globals.css` | `tests/e2e/fixedHeader.spec.ts` |
| 37 | The log-in window covers the header; the suggestion box opens over the page | `components/Header.tsx` (z-index), `components/LoginWindow.tsx` (unchanged) | `tests/e2e/fixedHeader.spec.ts` |
| 38 | No search and no strip on the cart, both checkouts and the account tabs; other pages keep them | `lib/rules/headerSearch.ts`, `components/HeaderSearch.tsx` | `tests/unit/headerSearch.test.ts`, `tests/e2e/fixedHeader.spec.ts`, `tests/e2e/checkout.spec.ts`, `tests/e2e/cart.spec.ts` |
| 38 | 375 px and 1280 px | `components/HeaderSearch.tsx` | `tests/e2e/fixedHeader.spec.ts` (desktop-only checks skip on the phone; the search button check runs on both) |
| Bug 38 | The Search button is disabled under 3 characters in the header, home and results boxes; Enter does nothing; the hint stays in the box | `components/HeaderSearch.tsx`, `components/SearchBox.tsx`, `lib/rules/albumSearch.ts` | `tests/e2e/fixedHeader.spec.ts`, `tests/e2e/suggestions.spec.ts` |
| 36 | 7+ crates, 1024 px and wider: heading "Crates by genre" and two arrows; left arrow disabled at the start, right arrow disabled at the end | `components/CrateRow.tsx`, `lib/rules/home.ts` | `tests/unit/home.test.ts`, `tests/e2e/home.spec.ts` |
| 36 | One click moves the row one crate; the label follows; keyboard; arrows named "Previous genres" / "Next genres" | `components/CrateRow.tsx`, `lib/rules/home.ts` | `tests/unit/home.test.ts`, `tests/e2e/home.spec.ts` |
| 36 | No arrows and no heading on the phone or with 6 or fewer crates | `components/CrateRow.tsx` | `tests/e2e/home.spec.ts` (both sizes) |
| Bug 34 | The two order buttons ("It arrived, all good", "Message the seller") are 12 px apart | `app/account/OrderCard.tsx` | `tests/e2e/confirmReceipt.spec.ts` |
| Bug 36 | A line under "Ship to" says where the address comes from: saved address, last order, or the account name; none when empty | `lib/rules/shippingAddress.ts`, `app/checkout/[listingId]/CheckoutForm.tsx`, `app/checkout/[listingId]/page.tsx`, `app/cart/checkout/page.tsx` | `tests/unit/shippingAddress.test.ts`, `tests/e2e/checkout.spec.ts`, `tests/e2e/cart.spec.ts` |
| 39 | A "Paid" order shows "Cancel order"; "Seller paid" and cancelled orders do not; "Keep order" and Esc change nothing | `lib/rules/orderProgress.ts`, `app/account/OrderCard.tsx` | `tests/unit/orderProgress.test.ts`, `tests/e2e/cancelOrder.spec.ts` |
| 39 | Cancelling sets the order to "cancelled" and the listing back on sale in one step; the record can be bought again; the card moves to "Cancelled", greyed, no steps, no buttons, "You wrote" stays | `supabase/migrations/0013_cancel_order.sql`, `lib/db/orders.ts`, `app/account/page.tsx`, `app/account/OrderCard.tsx` | `tests/unit/orderProgress.test.ts`, `tests/e2e/cancelOrder.spec.ts` |
| 39 | An order no longer "Paid" cannot be cancelled: nothing changes, "This order can no longer be cancelled." | `supabase/migrations/0013_cancel_order.sql`, `app/account/actions.ts` | `tests/e2e/cancelOrder.spec.ts` |
| 39 | "Cancelling…" mask; on failure the shared error with "Try again", order unchanged | `app/account/OrderCard.tsx` | `tests/e2e/cancelOrder.spec.ts` |
| 39 | 375 px and 1280 px | `app/account/OrderCard.tsx` | `tests/e2e/cancelOrder.spec.ts` (both sizes) |
| 42 | Every field with its type for a listing on sale and a sold listing; `availability` "available" or "sold"; a removed listing gives "not found" | `lib/rules/partnerListing.ts` | `tests/unit/partnerListing.test.ts` |
| 42 | `url` is always the permanent listing address | `lib/rules/partnerListing.ts` | `tests/unit/partnerListing.test.ts` |
| 42 | `seller.name` is the shop name or "Private seller", never a personal name | `lib/rules/partnerListing.ts`, `lib/rules/seller.ts` | `tests/unit/partnerListing.test.ts` |
| 42 | `cover_url` is the seller's photo, or the album cover when there is none | `lib/rules/partnerListing.ts` | `tests/unit/partnerListing.test.ts` |
| 42 | `pressing` from the actual version; no traffic light, check results or claimed version | `lib/rules/partnerListing.ts` | `tests/unit/partnerListing.test.ts` |
| 41 | Published events not started yet, no limit, soonest first; cancelled and past never show | `lib/rules/listingEvents.ts` | `tests/unit/listingEvents.test.ts`, `tests/e2e/listingEvents.spec.ts` |
| 41 | Card: type, title, date and time (Lisbon), place, "[n] going"; join off with its line | `lib/rules/listingEvents.ts`, `components/ListingEvents.tsx` | `tests/unit/listingEvents.test.ts`, `tests/e2e/listingEvents.spec.ts` |
| 41 | Empty state "Nothing coming up yet"; error only in this area, Buy keeps working | `components/ListingEvents.tsx`, `app/actions.ts` | `tests/e2e/listingEvents.spec.ts` |
| 45 | Every upcoming event, no limit, soonest first; cancelled and past never show; "Next" is the soonest and not repeated | `lib/rules/eventsPage.ts` | `tests/unit/eventsPage.test.ts`, `tests/e2e/events.spec.ts` |
| 45 | Filters All / Listening sessions / Demonstrations, All chosen first; no filter for a type with no upcoming events | `lib/rules/eventsPage.ts` | `tests/unit/eventsPage.test.ts`, `tests/e2e/events.spec.ts` |
| 45 | Each cell complete; "See the record" opens the version page; OnPlan link off, its line once under the list | `app/events/EventsList.tsx`, `lib/rules/eventsPage.ts` | `tests/e2e/events.spec.ts` |
| 45 | "Events" in the menu after Artists opens `/events` | `lib/rules/menuItems.ts` | `tests/unit/menuItems.test.ts`, `tests/e2e/events.spec.ts`, `tests/e2e/menu.spec.ts` |
| 45 | Empty state; error with the shared `ErrorScreen` and "Try again"; "Illustrative data" | `app/events/EventsList.tsx` | `tests/unit/eventsPage.test.ts` (empty), `tests/e2e/events.spec.ts` (error) |
| 45 | 375 px and 1280 px, one column at both sizes (DECISIONS 2026-12-12, a date-led list) | `app/events/EventsList.tsx` | `tests/e2e/events.spec.ts` (phone and desktop projects) |
| 43 | An empty code, or one that is not 8 capital letters and digits, is refused with a message; lowercase and spaces refused, not corrected | `lib/rules/onplanLink.ts`, `app/account/OnplanSection.tsx` | `tests/unit/onplanLink.test.ts`, `tests/e2e/onplanConnect.spec.ts` |
| 43 | After connecting: "Connected as @onplan.demo" with "Illustrative data"; one link per seller, for my account only | `lib/db/onplanLinks.ts`, `supabase/migrations/0016_onplan_links.sql`, `app/account/OnplanSection.tsx` | `tests/unit/onplanLink.test.ts`, `tests/e2e/onplanConnect.spec.ts` |
| 43 | Disconnect asks first ("Keep it" keeps the link); Disconnect goes back to "Connect OnPlan" | `app/account/OnplanSection.tsx`, `app/account/actions.ts` | `tests/e2e/onplanConnect.spec.ts` |
| 43 | Disconnect cancels my published events that have not started (past ones stay); the window says how many | `supabase/migrations/0016_onplan_links.sql`, `lib/rules/onplanLink.ts` | `tests/unit/onplanLink.test.ts`, `tests/e2e/onplanConnect.spec.ts` |
| 43 | Shared `LoadingMask` and `ErrorScreen` with "Try again"; 375 px and 1280 px | `app/account/OnplanSection.tsx` | `tests/e2e/onplanConnect.spec.ts` (phone and desktop projects) |
| 46 | Desktop menu cells: Artists, Log in (or the initials), Sell for free; no "All genres and formats" | `lib/rules/menuItems.ts` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts` |
| 46 | Phone drawer has no "All genres and formats" row; Artists keeps "Coming soon" | `lib/rules/menuItems.ts`, `components/MainMenu.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts` |
| 47 | Every field with its type, with copies and with `copies: []`; an unknown version gives "not found" | `lib/rules/partnerVersion.ts` | `tests/unit/partnerVersion.test.ts` |
| 47 | `url` is always the permanent version address | `lib/rules/partnerVersion.ts` | `tests/unit/partnerVersion.test.ts` |
| 47 | `copies` are only the active listings of this version, as on the version page; sold, removed, red and claimed-only never appear | `lib/rules/partnerVersion.ts`, `lib/rules/activeListings.ts` | `tests/unit/partnerVersion.test.ts` |
| 47 | `copies` cheapest first, the version page's order | `lib/rules/partnerVersion.ts`, `lib/rules/listingOrder.ts` | `tests/unit/partnerVersion.test.ts` |
| 47 | Each copy uses the story 42 rule; no traffic light, check results or claimed version anywhere | `lib/rules/partnerVersion.ts`, `lib/rules/partnerListing.ts` | `tests/unit/partnerVersion.test.ts` |
| 48 | The same events, in the same order, on the version page and on each listing of that version | `lib/db/listingEvents.ts`, `components/ListingEvents.tsx` | `tests/e2e/versionEvents.spec.ts` |
| 48 | Selling or removing a listing never hides its version's events | `supabase/migrations/0015_event_version.sql`, `lib/db/listingEvents.ts` | `tests/e2e/versionEvents.spec.ts` (sold) |
| 48 | Story 41's rules still hold, 375 px and 1280 px | `lib/rules/listingEvents.ts` | `tests/unit/listingEvents.test.ts`, `tests/e2e/versionEvents.spec.ts`, `tests/e2e/listingEvents.spec.ts` |
| 48 | Empty state and error on both pages | `components/ListingEvents.tsx`, `app/actions.ts` | `tests/e2e/versionEvents.spec.ts`, `tests/e2e/listingEvents.spec.ts` |
| 49 | No redirect without priorities; the page shows the same version, price, listings and track list as with priorities | `app/versions/[versionId]/page.tsx` | `tests/e2e/versionNoPriorities.spec.ts` |
| 49 | Without priorities: no "Matches" tag and no fit block; "Tell us what matters" opens that album's priorities screen | `app/versions/[versionId]/page.tsx` | `tests/e2e/versionNoPriorities.spec.ts` |
| 49 | With priorities: nothing changes (story 4 tests still pass) | `app/versions/[versionId]/page.tsx` | `tests/e2e/compare.spec.ts` |
| 49 | 375 px and 1280 px | `app/versions/[versionId]/page.tsx` | `tests/e2e/versionNoPriorities.spec.ts` (phone and desktop projects) |
| 50 | The 200 body is exactly the story 47 rule's output, with copies and with `copies: []` | `app/api/v1/versions/[id]/route.ts`, `lib/db/partner.ts`, `lib/rules/partnerVersion.ts` | `tests/unit/versionsRoute.test.ts` |
| 50 | The key is checked before any database read: no key 401, wrong key 403, no key on the server 500 | `app/api/v1/versions/[id]/route.ts`, `lib/rules/partnerApi.ts` | `tests/unit/partnerApi.test.ts`, `tests/unit/versionsRoute.test.ts` |
| 50 | Every error in the common format with the contract's code and status (401, 403, 404, 405, 500); a non-UUID id is 404 | `app/api/v1/versions/[id]/route.ts`, `lib/rules/partnerApi.ts` | `tests/unit/partnerApi.test.ts`, `tests/unit/versionsRoute.test.ts` |
| 50 | The key never in a response or a log; no traffic light, check results, claimed version or buyer data; JSON | `app/api/v1/versions/[id]/route.ts` | `tests/unit/versionsRoute.test.ts` |
| 53 | The same events, in the same order, as on the version page of the recommended version | `components/ListingEvents.tsx`, `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendationEvents.spec.ts` |
| 53 | Changing priorities changes the events with the recommended version | `app/albums/[albumId]/recommendation/page.tsx` | `tests/e2e/recommendationEvents.spec.ts` |
| 53 | No upcoming events: the area is not shown | `components/ListingEvents.tsx` | `tests/e2e/recommendationEvents.spec.ts` |
| 53 | Error only in this area; 375 px and 1280 px | `components/ListingEvents.tsx` | `tests/e2e/recommendationEvents.spec.ts` (phone and desktop projects) |
| 40 | The button shows only on my own listing while it is on sale (a red one too); another user or a signed-out visitor never sees it | `lib/rules/newEvent.ts`, `components/CreateEventLink.tsx`, `app/listings/[listingId]/page.tsx` | `tests/unit/newEvent.test.ts`, `tests/e2e/createEvent.spec.ts` |
| 40 | A sold, removed or someone else's listing cannot get an event; the form's address goes back to the listing and saves nothing | `lib/rules/newEvent.ts`, `supabase/migrations/0017_create_cancel_event.sql`, `app/listings/[listingId]/events/new/page.tsx` | `tests/unit/newEvent.test.ts`, `tests/e2e/createEvent.spec.ts` |
| 40 | Not connected: a card that sells events and OnPlan, with the OnPlan connect card on the page (DECISIONS 2026-12-12), no form | `lib/rules/newEvent.ts`, `app/listings/[listingId]/events/new/NotConnected.tsx` | `tests/unit/newEvent.test.ts`, `tests/e2e/createEvent.spec.ts` |
| 40 | Required fields, limits 80 / 120 / 500, a start in the past refused, the same pressing at the same start refused; message by the field, what was typed stays | `lib/rules/newEvent.ts`, `supabase/migrations/0017_create_cancel_event.sql`, `app/listings/[listingId]/events/new/EventForm.tsx` | `tests/unit/newEvent.test.ts`, `tests/e2e/createEvent.spec.ts` |
| 40 | After saving: published, linked to the actual version, on the listing page, the version page and `/events`; "Event published" with "See all your events" | `lib/db/listingEvents.ts`, `app/listings/[listingId]/events/new/actions.ts`, `components/CreateEventLink.tsx` | `tests/e2e/createEvent.spec.ts` |
| 40 | Events tab: not started soonest first, past at the end most recent first; status as a word; count only published not started | `lib/rules/accountEvents.ts`, `lib/rules/accountTabs.ts`, `lib/db/account.ts`, `app/account/events/` | `tests/unit/accountEvents.test.ts`, `tests/unit/accountTabs.test.ts`, `tests/e2e/createEvent.spec.ts` |
| 40 | Cancel asks first; "Keep it" keeps it; "Cancel event" makes it "Cancelled", greyed, hidden from buyers | `app/account/events/MyEvents.tsx`, `app/account/actions.ts`, `supabase/migrations/0017_create_cancel_event.sql` | `tests/unit/accountEvents.test.ts`, `tests/e2e/createEvent.spec.ts` |
| 40 | Selling or removing the listing leaves its events published | `supabase/migrations/0017_create_cancel_event.sql` | `tests/e2e/createEvent.spec.ts` |
| 40 | Shared `LoadingMask` and `ErrorScreen`; the form keeps what was typed after "Try again"; 375 px and 1280 px | `app/listings/[listingId]/events/new/`, `app/account/events/` | `tests/e2e/createEvent.spec.ts` (phone and desktop projects) |
| 52 | Artist page: banner with the name, "[Genre] · [n] records" and the round photo (with none, the newest album's cover); the albums newest first, in the genre page's rows and taps; an unknown slug is not found | `app/artists/[slug]/page.tsx`, `lib/rules/artists.ts`, `lib/rules/home.ts`, `lib/db/artists.ts`, `supabase/migrations/0018_artists.sql` | `tests/unit/artists.test.ts`, `tests/e2e/artistPage.spec.ts` |
| 52 | "Photo credits" under the list (both sizes) and in the desktop footer; the credits page lists the 11 artists alphabetically with author, licence and "cropped", linked, and the endorsement line | `app/credits/page.tsx`, `components/Footer.tsx`, `lib/rules/artists.ts` | `tests/unit/artists.test.ts`, `tests/e2e/artistPage.spec.ts`, `tests/e2e/footer.spec.ts` |
| 52 | Loading mask and error screen with "Try again"; 375 px and 1280 px | `app/artists/[slug]/loading.tsx`, `app/artists/[slug]/error.tsx`, `app/credits/loading.tsx`, `app/credits/error.tsx` | 375 / 1280: `tests/e2e/artistPage.spec.ts` (phone and desktop projects); loading and error: not tested automatically |
| 51 | "Artists" has no "Soon" or "Coming soon" and opens the Artists panel, on desktop and in the phone drawer; the menu items still come from one rule | `lib/rules/menuItems.ts`, `components/MainMenu.tsx`, `components/ArtistsPanel.tsx`, `components/Header.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts`, `tests/e2e/artistsPanel.spec.ts` |
| 51 | "11 artists · Illustrative data", the pills All, Rock, Classical, Electronic, Jazz, Fado, Hip-hop (none for a genre with no artist); artists alphabetical ignoring case and accents, each with a round photo (or the newest cover), the name and "[Genre] · [n] records"; a pill shows only that genre | `lib/rules/artistsPanel.ts`, `lib/rules/artists.ts`, `lib/db/artists.ts`, `app/actions.ts`, `components/ArtistsPanel.tsx` | `tests/unit/artistsPanel.test.ts`, `tests/e2e/artistsPanel.spec.ts` |
| 51 | Data test: every `artists.name` matches at least one `albums.artist` exactly | `supabase/migrations/0018_artists.sql`, `supabase/seed.sql` | `tests/unit/artistsPanel.test.ts` |
| 51 | Desktop "›" (44 px or more, accessible name) shows the artists that do not fit; closes with Esc, a click or tap outside and (desktop) another click on "Artists", focus back; choosing an artist opens `/artists/[slug]`; keyboard only | `components/ArtistsPanel.tsx`, `components/MainMenu.tsx` | `tests/e2e/artistsPanel.spec.ts` |
| 51 | Loading: the shared `LoadingMask`; error: the shared `ErrorScreen` with "Try again", inside the panel; 375 px and 1280 px | `components/ArtistsPanel.tsx` | 375 / 1280: `tests/e2e/artistsPanel.spec.ts` (phone and desktop projects); loading and error: not tested automatically |
| 54 | "Artists" in the desktop menu and the phone drawer is a link to `/artists`, selected there and on an artist's page; no panel; the menu items still come from one rule (replaces the panel of story 51, DECISIONS 2026-12-12) | `lib/rules/menuItems.ts`, `components/MainMenu.tsx`, `components/Header.tsx` | `tests/unit/menuItems.test.ts`, `tests/e2e/menu.spec.ts`, `tests/e2e/artistsPage.spec.ts` |
| 54 | The page: "11 artists · Illustrative data", the pills in order, the 11 artists alphabetically in a grid (3 per row on phone); a pill shows only that genre and the count keeps the total; choosing an artist opens `/artists/[slug]` | `app/artists/page.tsx`, `components/ArtistsGrid.tsx`, `lib/rules/artistsPanel.ts` | `tests/unit/artistsPanel.test.ts`, `tests/e2e/artistsPage.spec.ts` |
| 54 | Loading mask and error screen with "Try again"; 375 px and 1280 px | `app/artists/loading.tsx`, `app/artists/error.tsx` | 375 / 1280: `tests/e2e/artistsPage.spec.ts` (phone and desktop projects); loading and error: not tested automatically |
| 55 | Connect, create, cancel and disconnect call OnPlan first; each answer saves and shows what the story says; nothing is saved without OnPlan's yes; the key stays on the server | `lib/rules/onplanAnswer.ts`, `lib/flows/onplan.ts`, `lib/external/onplan.ts`, `supabase/migrations/0019_onplan_calls.sql` | `tests/unit/onplanAnswer.test.ts`, `tests/unit/onplanFlows.test.ts`; e2e against the fake OnPlan written, not run |
| 56 | Version, listing, recommendation and Events pages show OnPlan's upcoming events about known versions; type when known; the link opens OnPlan in a new tab; a failure shows the error, never an empty list | `lib/rules/onplanEvents.ts`, `lib/flows/onplanEvents.ts`, `lib/external/onplan.ts`, `components/ListingEvents.tsx`, `app/events/EventsList.tsx` | `tests/unit/onplanEvents.test.ts`; e2e (`events`, `listingEvents`, `versionEvents`, `recommendationEvents`) updated, not run; 60 s cache not tested |
