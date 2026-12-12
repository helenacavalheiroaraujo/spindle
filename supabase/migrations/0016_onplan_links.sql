-- Phase 5 · Story 43 · Connect my OnPlan account. Described in docs/database.md.
-- One link per seller. In this phase the code is checked by lib/rules/onplanLink.ts and never stored or sent:
-- the username is the fixed illustrative '@onplan.demo'. The call to OnPlan comes in the API phase.
create table onplan_links (
  seller_id uuid primary key references profiles (id) on delete cascade, -- one link per seller
  onplan_username text not null check (onplan_username ~ '^@[a-z0-9._]+$'),
  created_at timestamptz not null default now()
);

-- The browser never reads the database: RLS on, no public policies.
alter table onplan_links enable row level security;

-- Disconnect (story 43): cancels the seller's published events that have not started yet (same rule as
-- upcomingEvents in lib/rules/listingEvents.ts: an event that starts exactly now has started), then removes
-- the link, all or nothing. Returns how many events were cancelled. Past events are left as they are.
-- Called only from lib/db/ with the server key.
create function disconnect_onplan(p_seller_id uuid) returns integer
language plpgsql
set search_path = public
as $$
declare
  v_cancelled integer;
begin
  update listing_events e
  set status = 'cancelled', cancelled_at = now()
  from listings l
  where l.id = e.listing_id
    and l.seller_id = p_seller_id
    and e.status = 'published'
    and e.starts_at > now();
  get diagnostics v_cancelled = row_count;

  delete from onplan_links where seller_id = p_seller_id;

  return v_cancelled;
end;
$$;

revoke execute on function disconnect_onplan from public, anon, authenticated;
grant execute on function disconnect_onplan to service_role;
