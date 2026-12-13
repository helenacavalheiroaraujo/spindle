# API contract v1 · OnPlan × Spindle

Contract between OnPlan (Sofia) and Spindle (Helena), Assignment 3 (ASI).

**Source and status**
- This file is the agreed contract v1 (12 Dec 2026, confirmed by Sofia): Sofia's draft of 11 Dec with the decisions of 11 Dec applied, marked **(changed: DECISIONS 2026-12-11, "…")**. Any change is agreed by both and recorded here.
- **[to confirm]** marks what is still open.

## 1. Common rules

| Topic | Rule |
|---|---|
| Base addresses | OnPlan: `https://onplan.alwaysdata.net/api/v1`<br>Spindle: `https://spindle-three.vercel.app/api/v1` (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version") |
| Transport | HTTPS only. Requests and responses in JSON (`Content-Type: application/json`), UTF-8 |
| Who calls | Always one product's server to the other's server, never the browser |
| Authentication | Header `X-Api-Key: <key>`. Each product generates a key for the other. Keys live in each server's environment (`.env.local` and Vercel settings for Spindle), never in Git or in a chat |
| Version | Everything under `/api/v1`. Adding fields breaks nothing; changing or removing fields requires `/api/v2` |
| Dates and times | Date `YYYY-MM-DD`, time `HH:MM`, always Lisbon time (`Europe/Lisbon`) |
| Ids | OnPlan ids are integers. Spindle ids are UUID strings (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version") |
| Timeout | The caller waits at most **2 seconds**. With no answer, it shows the error state and the page keeps working |
| Cache | The caller may keep read responses for **60 seconds** |

### Error format

Every error has the same shape:

```json
{
  "error": {
    "code": "not_found",
    "message": "Event not found."
  }
}
```

Validation errors also carry `fields`:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "The given data was invalid.",
    "fields": { "date": ["The date must be today or later."] }
  }
}
```

| HTTP | `code` | When |
|---|---|---|
| 401 | `unauthenticated` | The `X-Api-Key` header is missing |
| 403 | `forbidden` | Wrong key, or the action is not allowed (e.g. deleting someone else's event) |
| 403 | `account_not_linked` | The Spindle account is not linked to any OnPlan account |
| 404 | `not_found` | The resource does not exist or cannot be shown (a private event answers the same as one that does not exist) |
| 405 | `method_not_allowed` | The endpoint exists but does not accept that method (e.g. `PUT /events/42`) |
| 409 | `already_linked` | The Spindle account is already linked to another OnPlan account |
| 422 | `validation_failed` | Missing or invalid data |
| 422 | `invalid_code` | Link code wrong, expired or already used (always the same message) |
| 429 | `rate_limited` | Too many requests; the `Retry-After` header says how many seconds to wait |
| 500 | `server_error` | Internal error |

## 2. OnPlan API (Spindle calls)

### The Event object

Only **announced** and **not past** events exist in the API (an event today still appears). Never out: participant names, the creator's name when it is a person, the description, the links.

```json
{
  "id": 42,
  "url": "https://onplan.alwaysdata.net/events/42",
  "title": "Listening session: OK Computer",
  "date": "2026-12-20",
  "start_time": "18:00",
  "end_time": "20:00",
  "location": "Loja Discos do Porto, Rua X",
  "going_count": 7,
  "participation_mode": "open",
  "places_left": null,
  "organization": null,
  "record": { "source": "spindle", "ref": "20000000-0000-0000-0000-000000000063" }
}
```

- `url`: the event's public page. Without a session it shows the preview; "See more and join on OnPlan" points here.
- `end_time`: may be `null`.
- `participation_mode`: `"open"` or `"approval"`; `places_left`: a number, or `null` when there is no limit (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version"). **[to confirm]** `places_left` is `null` exactly when there is no limit.
- `organization`: `null` for a person's event; for an organization's event, `{ "name": "University of Porto", "verified": true }`.
- `record`: `null` when the event is not about a record. `record.ref` is a Spindle **version** id, not a listing id (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version").

### POST /account-links

Links a Spindle account to an OnPlan account. The person generates the code in OnPlan (Profile → Connected apps) and types it in Spindle.

Request:
```json
{ "code": "7KQ2M9XP", "spindle_account_id": "<Spindle user UUID>" }
```

Response `200`:
```json
{ "onplan_user": { "id": 3, "username": "sofia.sa" } }
```

Errors: `422 invalid_code`, `409 already_linked`, `429 rate_limited` (at most 10 attempts per minute per key).

### DELETE /account-links/{spindle_account_id}

Unlinks the account when the seller disconnects in Spindle. Response `204`, no body. Error: `404 not_found`.
- Spindle cancels all the seller's active events when they disconnect (story 43, [Q9]; DECISIONS 2026-12-11, "Phase 5 order").

### POST /events

Creates an announced event on behalf of the linked seller. The event is public and announced on Spindle; the creator is the linked OnPlan account.

Request:
```json
{
  "spindle_account_id": "<Spindle user UUID>",
  "title": "Listening session: OK Computer",
  "date": "2026-12-20",
  "start_time": "18:00",
  "end_time": "20:00",
  "location": "Loja Discos do Porto, Rua X",
  "description": "Bring your headphones.",
  "participation_mode": "open",
  "max_participants": null,
  "record": { "source": "spindle", "ref": "<version UUID>" }
}
```

- Required: `spindle_account_id`, `title`, `date`, `start_time`, `location`.
- `participation_mode`: `"open"` (default) or `"approval"`. `max_participants` only with `"approval"`, counts the creator (minimum 2).
- The description stays in OnPlan and never leaves through the API.

Response `201`: the Event object.
Errors: `403 account_not_linked`, `422 validation_failed`.

**Timeouts and duplicates** (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version"): if a `POST /events` times out, Spindle does not resend blindly. It reads `GET /events?record=spindle:{version id}` and treats an event with the same `record`, `date` and `start_time` as already created. No `Idempotency-Key`. Known limit: two events of the same version at the same time are mistaken for one.

### GET /events

Lists announced, not past events, by start date and time.

| Parameter | Example | Effect |
|---|---|---|
| `record` | `spindle:20000000-0000-0000-0000-000000000063` | Only events about that version (version and listing pages in Spindle) |
| `limit` | `20` | Maximum results (default 20, maximum 50) |

Without `record`, returns all (Spindle's Events page).

Response `200`:
```json
{ "data": [ { "id": 42, "...": "..." } ] }
```

### GET /events/{id}

Response `200`: the Event object. Error: `404 not_found` (an event that does not exist, is private, not announced or past: always the same answer).

### DELETE /events/{id}

Cancels an event created through Spindle, when the seller cancels it or disconnects OnPlan.

Request:
```json
{ "spindle_account_id": "<Spindle user UUID>" }
```

Response `204`. Errors: `403 forbidden` (the event is not that seller's), `404 not_found`.
- A sold copy does **not** cancel the event (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version"): the event is about the pressing, not one copy.
- **[to confirm, OnPlan side]** whoever was going gets a notice in OnPlan's Inbox (Sofia's proposal: yes, as for any deleted event).

## 3. Spindle API (OnPlan calls)

### GET /versions/{id}

Replaces the draft's `GET /listings/{id}` (changed: DECISIONS 2026-12-11, "OnPlan contract: events link to a version"). Format built and tested in story 47 (`lib/rules/partnerVersion.ts`); each copy uses the story 42 format (`lib/rules/partnerListing.ts`). Endpoint built in story 50 (`app/api/v1/versions/[id]/route.ts`).

Response `200`:
```json
{
  "id": "20000000-0000-0000-0000-000000000063",
  "url": "https://spindle-three.vercel.app/versions/20000000-0000-0000-0000-000000000063",
  "artist": "Radiohead",
  "album": "OK Computer",
  "cover_url": "https://coverartarchive.org/...",
  "pressing": { "name": "2012 Reissue", "label": "…", "year": 2012, "country": "…", "format": "…" },
  "copies": [
    {
      "id": "<listing UUID>",
      "url": "https://spindle-three.vercel.app/listings/<listing UUID>",
      "artist": "Radiohead",
      "album": "OK Computer",
      "cover_url": "…",
      "pressing": { "name": "2012 Reissue", "label": "…", "year": 2012, "country": "…" },
      "condition": { "code": "VG+", "name": "Very Good Plus" },
      "price": { "amount": 45.0, "currency": "EUR" },
      "availability": "available",
      "seller": { "id": "<seller UUID>", "name": "Discos do Porto" }
    }
  ]
}
```

- `url`: the version page; it opens without buying priorities (story 49).
- `copies`: the version's active listings, cheapest first, the same as the version page (DECISIONS 2026-12-11, "OnPlan sees the same copies"); none → `[]`. The event stays even with no copies.
- No traffic light, check results or claimed version (story 42, Q6, Q12): the purchase always happens in Spindle.
- `seller.name`: the shop name or "Private seller".
- An unknown version → `404 not_found`.
- Covers come from coverartarchive.org (redirects to archive.org and its subdomains) or, for a copy's own photo, spindle-three.vercel.app (example photos) or xgjqjgmlbjaxrojviasj.supabase.co (photos uploaded by sellers): OnPlan must allow `coverartarchive.org`, `archive.org`, `*.archive.org`, `spindle-three.vercel.app` and `xgjqjgmlbjaxrojviasj.supabase.co` (changed: DECISIONS 2026-12-13, "Image domains OnPlan must allow"; **[to confirm]** by Sofia).

### GET /sellers/{id}/listings (optional, Flow C)

Only if story 44 (shops) is built. Not planned.

## 4. Flows

- **Link accounts:** the person generates a code in OnPlan → types it in Spindle → Spindle calls `POST /account-links` → stores `onplan_user`.
- **Flow A (a seller creates an event about a pressing):** form on the seller's own listing in Spindle → `POST /events` with `record.ref` = the listing's actual version → Spindle stores the returned `id` → the version page and every listing page of that version show the event with `GET /events?record=spindle:{version id}`.
- **Spindle's Events page:** `GET /events`.
- **Flow B (OnPlan's event page):** if the event has `record`, OnPlan calls `GET /versions/{ref}` and shows "The record". `copies: []` shows no copies on sale; `404` or no answer shows the error state.
- **Copy sold:** nothing is called; the event stays.

## 5. Contract tests (both sides)

- Each endpoint returns the fields and types in this document.
- No key → `401`; wrong key → `403`.
- Private or not announced event → `404`; no participant name in any response.
- Expired or used link code → `422 invalid_code`.
- The other system slow (over 2 seconds) or answering `500` → the page opens with the error state.
- A version with no copies on sale with an active event → empty copies, no crash.
- `going_count` the same on both sides after someone joins.

## 6. Open questions

Answered on 11 Dec 2026 (DECISIONS, "OnPlan contract: events link to a version"): Spindle's base address; the pressing format; a sold copy does not cancel the event; `participation_mode` and `places_left` added; demo id (OK Computer 2012 Reissue); duplicates after a timeout; cover domains.

Answered on 12 Dec 2026: this file is the agreed contract v1 (confirmed by Sofia).

Still open:
1. **[to confirm]** Inbox notice on OnPlan when an event is cancelled.
2. **[to confirm]** The demo data: the seller, the other two records and the event to show.
3. **[to confirm]** Keys exchanged outside the repository.
