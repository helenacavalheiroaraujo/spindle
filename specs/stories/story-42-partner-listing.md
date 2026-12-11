# Story 42 · A listing others can read

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As Spindle, I want every listing to be readable in one fixed format, so a partner app (OnPlan) can show it and send buyers to it.**

## Scope
- A rule `lib/rules/partnerListing.ts` turns a listing into the format OnPlan reads (API contract v1, 11 Dec 2026):
  `id`, `url`, `artist`, `album`, `cover_url`, `pressing`, `condition`, `price`, `availability`, `seller`.
- `url` is the listing's permanent address, `https://spindle-three.vercel.app/listings/{id}`.
- `availability`: `available` (on sale) or `sold`; a removed listing gives "not found" (Q14).
- `cover_url`: the seller's cover photo; the album cover when the listing has none (Q15).
- `seller`: `{ id, name }`, where `name` is the shop name or "Private seller" (Q13).
- `pressing`: `{ name, label, year, country }`, from the listing's actual version, never the claimed one.
- `condition`: `{ code, name }` (for example `{ "code": "VG+", "name": "Very Good Plus" }`).
- `price`: `{ amount, currency }`, with `currency` always `"EUR"`.
- No traffic light (Q6, Q12).
- This phase builds the rule and its tests only; the endpoint `GET /api/v1/listings/{id}` comes in the API phase (Q7).

## Use cases
1. **A listing on sale** → every field filled, `availability: "available"`
2. **A sold listing** → same fields, `availability: "sold"`
3. **A removed listing** → "not found", no fields
4. **A private seller** → `seller.name` is "Private seller"
5. **An older listing without a cover photo** → `cover_url` is the album cover

## Acceptance criteria
- [ ] Every field is present with its type for a listing on sale and a sold listing
- [ ] A removed listing gives "not found"
- [ ] `url` is always the listing's permanent address
- [ ] `seller.name` is the shop name, or "Private seller"; a seller's personal name never appears
- [ ] `cover_url` is the seller's photo, or the album cover when there is none
- [ ] `pressing` comes from the actual version, even when the claimed version is different
- [ ] The format never contains a traffic light, check results or the claimed version

## Edge cases
- Sold and removed are not final (cancel order, story 39; Undo, story 8): the status is read when asked, never stored for OnPlan

## Non-functional
- English text only; the rule is a pure function with a Vitest decision table

## Designs
- No screen.

## Out of scope
- The endpoint, the API key, error formats, timeouts, versioning (API phase)
- `GET /sellers/{id}/listings` (story 44, Q10)

## Open points
None.
