# Story 50 · OnPlan reads a pressing

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As OnPlan's server, I want to ask Spindle for a pressing by its id, so the event page can show the record and its copies on sale.**

## Scope
- `GET /api/v1/versions/{id}` returns the story 47 format (`lib/rules/partnerVersion.ts`), unchanged.
- Authentication: header `X-Api-Key`, compared with the key in the server's environment (`ONPLAN_API_KEY`).
- Errors in the contract's common format (`{ "error": { "code", "message" } }`).
- Only GET; no rate limit (contract: 429 only for account links).

## Use cases
1. Right key, known version → 200, the story 47 format
2. Right key, known version with no copies on sale → 200, `copies: []`
3. No key → 401 `unauthenticated`
4. Wrong key → 403 `forbidden`
5. Unknown version, or an id that is not a UUID → 404 `not_found`
6. Any other method → 405 `method_not_allowed`
7. Database error → 500 `server_error`, no internal detail in the message

## Acceptance criteria
- [ ] The 200 body is exactly the story 47 rule's output; the endpoint never builds fields itself
- [ ] The key is checked before any database read
- [ ] Every error has the common format, with the code and HTTP status of the contract table
- [ ] The key never appears in a response, a log or the repository
- [ ] No traffic light, check results, claimed version or buyer data in any response
- [ ] Responses are JSON, UTF-8

## Non-functional
- Answers well inside OnPlan's 2-second timeout
- Vitest decision table for the key and error rule; a test per use case against the route

## Why this story
- API contract v1, section 3; checklist "APIs and integration": first Spindle endpoint.
