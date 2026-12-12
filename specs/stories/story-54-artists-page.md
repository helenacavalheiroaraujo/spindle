# Story 54 · The artists on a page of their own

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want the artists on a page of their own, so I can browse them like any other part of Spindle.**

## Scope
- "Artists" in the desktop menu and the ☰ drawer is a link to `/artists`. It shows as selected on `/artists` and on an artist's page (`/artists/[slug]`).
- The page: heading "Artists", "[n] artists · Illustrative data", genre pills, then a grid of every artist (round photo, name, "[Genre] · [n] records"). Desktop: as many per row as fit. Phone: 3 per row; the pills scroll sideways.
- Pills, order, counts, photo fallback: the same rule as story 51 (`lib/rules/artistsPanel.ts`).
- "All" is chosen when the page opens. The chosen pill is not kept in the address.
- Choosing an artist opens their page (story 52).
- The Artists panel of story 51 is removed (DECISIONS 2026-12-12).

## Use cases
1. **Click or tap "Artists" in the menu** → the Artists page, with All chosen
2. **Choose a genre pill** → only that genre's artists; the count line keeps the total
3. **Choose an artist** → their page (story 52); "Artists" stays selected
4. **The artists cannot be read** → the shared `ErrorScreen` with "Try again"

## Acceptance criteria
- [ ] "Artists" in the desktop menu and the phone drawer opens `/artists`; it is selected there and on an artist's page
- [ ] No Artists panel opens anywhere
- [ ] "11 artists · Illustrative data", the pills All, Rock, Classical, Electronic, Jazz, Fado, Hip-hop and the 11 artists, alphabetical
- [ ] A pill shows only that genre's artists; the count line keeps the total
- [ ] Choosing an artist opens `/artists/[slug]`
- [ ] Loading: the shared `LoadingMask`; error: the shared `ErrorScreen` with "Try again"
- [ ] The menu items still come from one rule, and its decision table is updated
- [ ] 375 px and 1280 px

## Designs
- `docs/design/artists-page-approved.html` (option A, grid; approved 12 Dec 2026)

## Out of scope
- Keeping the chosen pill in the address; search inside the page; following an artist

## Why this story
- Owner's request, 12 Dec 2026, after seeing the live panel. Story 51 is built and has tests, so its file is not changed.
