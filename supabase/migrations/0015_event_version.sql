-- Phase 5 · Events link to a version (story 48, DECISIONS 2026-12-11). Described in docs/database.md.
-- listing_id stays: the listing the event was created from. version_id is the pressing the event is
-- about, taken from that listing's actual version, so selling or removing the listing never hides it.

alter table listing_events add column version_id uuid references versions (id);

update listing_events e
set version_id = l.actual_version_id
from listings l
where l.id = e.listing_id;

alter table listing_events alter column version_id set not null;

create index listing_events_version_id_starts_at_idx on listing_events (version_id, starts_at);
