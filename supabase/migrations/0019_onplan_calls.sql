-- Phase 5 · Story 55 · My events reach OnPlan. Described in docs/database.md.
-- The link now comes from OnPlan (POST /account-links) and events are created there (POST /events).

-- The OnPlan user id. Empty on the old illustrative links ('@onplan.demo'): those count as not connected.
alter table onplan_links add column onplan_user_id integer;

-- The username is OnPlan's: '@' then anything without spaces (owner's choice, 13 Dec 2026).
alter table onplan_links drop constraint onplan_links_onplan_username_check;
alter table onplan_links add constraint onplan_links_onplan_username_check check (onplan_username ~ '^@[^[:space:]]+$');

-- The refusals of "Publish event", on their own so the app can check them before calling OnPlan.
-- Same order as in 0017. Returns the pressing the event is about. Changes nothing.
create function check_new_listing_event(p_seller_id uuid, p_listing_id uuid, p_starts_at timestamptz) returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_listing listings%rowtype;
begin
  select * into v_listing from listings where id = p_listing_id;

  if not found or v_listing.seller_id <> p_seller_id then
    raise exception 'not_your_listing';
  end if;
  if v_listing.status <> 'on_sale' then
    raise exception 'listing_not_on_sale';
  end if;
  if not exists (select 1 from onplan_links where seller_id = p_seller_id and onplan_user_id is not null) then
    raise exception 'onplan_not_connected';
  end if;
  if p_starts_at <= now() then
    raise exception 'starts_in_past';
  end if;
  if exists (
    select 1
    from listing_events e
    join listings l on l.id = e.listing_id
    where l.seller_id = p_seller_id
      and e.version_id = v_listing.actual_version_id
      and e.starts_at = p_starts_at
      and e.status = 'published'
  ) then
    raise exception 'duplicate_event';
  end if;

  return v_listing.actual_version_id;
end;
$$;

-- Create: as in 0017, now also saving OnPlan's event id. The new argument has a default, so the version of
-- the app already deployed can still call it.
drop function create_listing_event(uuid, uuid, listing_event_kind, text, timestamptz, text, text);

create function create_listing_event(
  p_seller_id uuid,
  p_listing_id uuid,
  p_kind listing_event_kind,
  p_title text,
  p_starts_at timestamptz,
  p_place text,
  p_description text,
  p_onplan_event_id text default null
) returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_version_id uuid;
  v_id uuid;
begin
  -- The listing row is locked so two clicks on "Publish event" cannot both pass the duplicate check.
  perform 1 from listings where id = p_listing_id for update;
  v_version_id := check_new_listing_event(p_seller_id, p_listing_id, p_starts_at);

  insert into listing_events (listing_id, version_id, kind, title, starts_at, place, description, onplan_event_id)
  values (p_listing_id, v_version_id, p_kind, btrim(p_title), p_starts_at, btrim(p_place),
          nullif(btrim(coalesce(p_description, '')), ''), p_onplan_event_id)
  returning id into v_id;

  return v_id;
end;
$$;

revoke execute on function check_new_listing_event from public, anon, authenticated;
grant execute on function check_new_listing_event to service_role;
revoke execute on function create_listing_event from public, anon, authenticated;
grant execute on function create_listing_event to service_role;
