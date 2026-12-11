-- Phase 5 · Events about a listing (story 41). Described in docs/database.md.
-- Story 41 only reads these rows; creating and cancelling events is story 40.

create type listing_event_kind as enum ('demonstration', 'listening_session');
create type listing_event_status as enum ('published', 'cancelled'); -- no draft (Q3)

create table listing_events (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references listings (id),
  kind listing_event_kind not null,
  title text not null check (btrim(title) <> '' and length(title) <= 80),
  starts_at timestamptz not null,
  place text not null check (btrim(place) <> '' and length(place) <= 120),
  description text check (length(description) <= 500),
  onplan_event_id text,                                    -- empty until OnPlan has the event
  going_count integer not null default 0 check (going_count >= 0), -- local placeholder until OnPlan
  status listing_event_status not null default 'published',
  created_at timestamptz not null default now(),
  cancelled_at timestamptz,
  check ((status = 'cancelled') = (cancelled_at is not null))
);
create index listing_events_listing_id_starts_at_idx on listing_events (listing_id, starts_at);

-- The browser never reads the database: RLS on, no public policies.
alter table listing_events enable row level security;
