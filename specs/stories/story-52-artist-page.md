# Story 52 · An artist's albums in one place

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to see all of an artist's albums in one place, so I can pick the one I want without knowing its exact title.**

## Scope
- `/artists/[slug]` shows one artist, with the same layout as the genre page (story 12): a #c4a26c banner with the name, "[Genre] · [n] records" and the round photo on the right; then "Newest first · Illustrative data" and the artist's albums, in the same rows as the genre page and the search results (cover, title, artist and year, "n versions" or "No listings").
- The rows open what they open on the genre page (the album's priorities screen, or its "Nobody is selling" page).
- A "Photo credits" link under the list, on every screen size.
- A "Photo credits" link in the desktop footer (story 14). This replaces the "footer has no links" rule (DECISIONS 2026-12-12).
- `/credits` (title "Photo credits"): one line per artist, alphabetical: "[Artist]: photo by [author], [licence], via Wikimedia Commons, cropped." The author links to the photo's Commons page; the licence links to the licence. Under the list: "Photos are cropped to a circle. They do not mean the artists endorse Spindle."
- Data (owner's choice, 12 Dec 2026, option A): the `artists` table holds, for each artist, `photo_url`, `photo_author`, `photo_licence`, `photo_licence_url` and `photo_source_url`. The values come from `docs/artist-photo-credits.md`.

## Use cases
1. **Open an artist** → the banner and their albums, newest first
2. **Tap an album** → the same page the genre page opens for it
3. **Tap "Photo credits"** (artist page or footer) → the credits page
4. **An unknown slug** → the "page not found" screen, as for an unknown genre
5. **The albums cannot be read** → the shared `ErrorScreen` with "Try again"

## Acceptance criteria
- [ ] The banner shows the name, "[Genre] · [n] records" and the round photo; with no photo, the cover of the newest album
- [ ] All the artist's albums, newest first; same rows and the same taps as the genre page
- [ ] "Newest first · Illustrative data" above the list
- [ ] "Photo credits" under the list (375 px and 1280 px) and in the desktop footer
- [ ] The credits page lists the 11 artists with author, licence and "cropped", each linked (a public-domain photo has no licence link: "Public domain" is plain text), and the line about endorsement
- [ ] An unknown slug shows "page not found"
- [ ] Loading: the shared `LoadingMask`; error: the shared `ErrorScreen` with "Try again"
- [ ] 375 px (one column) and 1280 px (two columns)

## Edge cases
- An album with no cover → the plain cover block used elsewhere in Spindle
- Two albums from the same year → the same order as the genre page

## Non-functional
- English text only; the album list reuses the genre page's rule (newest first); the credit line is a pure rule in `lib/rules/` with a Vitest decision table
- No wording or image may suggest an artist endorses Spindle (Kaleo's photo has a personality-rights flag on Commons)

## Designs
- `docs/design/artist-page-approved.html` (approved 12 Dec 2026, option 1)
- Credits page: plain text page, no design of its own (same header and page width as the other pages)

## Out of scope
- Biographies, tours or events per artist; more than one photo per artist

## Open points
None.
