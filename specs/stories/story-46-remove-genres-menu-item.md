# Story 46 · No "All genres and formats" in the menu

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want the menu to show only what I can use or what is really coming, so I do not wait for a feature that will not exist.**

## Scope
- "All genres and formats" leaves the menu on desktop (story 19) and in the phone drawer (story 15). Filters (story 10) are not in this MVP and will not be built (owner's decision, 11 Dec 2026).
- Desktop menu, left to right: Artists (grey, "Soon"), a divider, Log in (the initials when signed in), Sell for free.
- This replaces the "All genres and formats" item of stories 15 and 19; those story files are not changed.

## Use cases
1. **Open any page on desktop** → the menu has no "All genres and formats" cell
2. **Open the ☰ drawer on the phone** → no "All genres and formats" row

## Acceptance criteria
- [ ] At 1280 px the menu cells are Artists, Log in (or the initials), Sell for free
- [ ] At 375 px the drawer has no "All genres and formats" row; the other rows keep story 15's behaviour
- [ ] The menu items still come from one rule (`lib/rules/menuItems.ts`), and its decision table is updated
- [ ] 375 px and 1280 px

## Non-functional
- English text only

## Designs
- No new screen: one item is only removed

## Out of scope
- Filters by genre or format (story 10); the genre crates on the home page (story 24) stay

## Open points
None.
