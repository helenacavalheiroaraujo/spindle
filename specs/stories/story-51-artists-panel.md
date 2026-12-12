# Story 51 · Browse the artists

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to browse the artists Spindle has records of, so I can find an album when I know the artist but not the title.**

## Scope
- "Artists" in the menu becomes a working item: no "Soon" (desktop) and no "Coming soon" (phone drawer). It keeps its place, before Events.
- Desktop: a click on "Artists" opens the Artists panel, a full-width strip under the header, over the page. It closes with Esc, a click outside, another click on "Artists", or when an artist is chosen. While open, "Artists" shows as selected.
- Phone: "Artists" in the ☰ drawer closes the drawer and opens the same panel under the header. It closes with Esc, a tap outside, or when an artist is chosen.
- The panel: the heading "Artists", "[n] artists · Illustrative data", genre pills, then one item per artist: round photo, name, "[Genre] · [n] records". Desktop: one row and a round "›" button that shows the next artists. Phone: the pills and the artists scroll sideways.
- Pills: "All" plus each genre that has at least one artist, in this order: Rock, Classical, Electronic, Jazz, Fado, Hip-hop (as in the approved design; owner's choice, 12 Dec 2026). "All" is chosen when the panel opens. A pill shows only the artists of that genre.
- Artists in alphabetical order, ignoring case and accents.
- Choosing an artist opens their page (story 52).
- No Follow button: Spindle has no following (DECISIONS 2026-12-12).
- Data: a new `artists` table (name, slug, genre, photo and its credit; see story 52). An artist's genre is the `genre` column, set by hand (owner's choice, 12 Dec 2026). "[n] records" counts that artist's albums (`albums.artist` = `artists.name`).
- This replaces the "Soon" / "Coming soon" Artists item of stories 15, 19 and 46; those story files are not changed (DECISIONS 2026-12-12).

## Use cases
1. **Desktop: click "Artists"** → the panel opens with All chosen and the first artists in a row
2. **Choose a genre pill** → only that genre's artists; the count line keeps the total
3. **Click "›"** → the next artists in the row
4. **Phone: tap "Artists" in the drawer** → the drawer closes and the panel opens
5. **Choose an artist** → their page (story 52)
6. **The artists cannot be read** → the shared `ErrorScreen` with "Try again", inside the panel

## Acceptance criteria
- [ ] "Artists" has no "Soon" or "Coming soon" and opens the panel, on desktop and in the phone drawer
- [ ] The panel shows "Artists", "11 artists · Illustrative data", the pills All, Rock, Classical, Electronic, Jazz, Fado, Hip-hop and the 11 artists of the seed
- [ ] Each artist shows a round photo, the name and "[Genre] · [n] records" ("1 record" for one)
- [ ] Artists are in alphabetical order, ignoring case and accents (Amália Rodrigues first, Radiohead last)
- [ ] A pill shows only that genre's artists; a genre with no artist has no pill
- [ ] Desktop: the "›" button shows the artists that do not fit; it is at least 44 px and has an accessible name
- [ ] The panel closes with Esc, a click or tap outside, and (desktop) another click on "Artists"
- [ ] Choosing an artist opens `/artists/[slug]`
- [ ] Loading: the shared `LoadingMask`; error: the shared `ErrorScreen` with "Try again"
- [ ] The menu items still come from one rule (`lib/rules/menuItems.ts`), and its decision table is updated
- [ ] 375 px and 1280 px

## Edge cases
- An artist with no photo → the cover of their newest album, cropped to a circle
- An artist whose name matches no album → not shown (and the data test fails, see Non-functional)

## Non-functional
- English text only
- The order, the pills and the "[n] records" count are a pure rule in `lib/rules/` with a Vitest decision table
- A data test checks that every `artists.name` matches at least one `albums.artist` exactly
- Keyboard: the panel can be opened, used and closed without a mouse; focus returns to "Artists" when it closes

## Designs
- `docs/design/artists-panel-approved.html` (approved 12 Dec 2026, option C)

## Out of scope
- Following an artist; artists without albums in Spindle; search inside the panel; real catalogue data

## Open points
None.
