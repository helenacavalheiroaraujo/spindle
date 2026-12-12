-- Phase 5 · Story 40 · An event about my pressing. Described in docs/database.md.
-- A seller creates an event from their own listing and cancels it from the Events tab. No new table:
-- the event goes into listing_events (0014), linked to the listing's actual version (0015).
-- Local only: onplan_event_id stays empty; POST /events comes in the API phase.
-- Field checks (required, 80 / 120 / 500) are the rule in lib/rules/newEvent.ts and the table's own checks.

-- Create (story 40): all or nothing. Refusals, checked in this order:
--   not_your_listing      the listing does not exist or is not the seller's
--   listing_not_on_sale   the listing is sold or removed
--   onplan_not_connected  the seller has no OnPlan link (story 43)
--   starts_in_past        the start is now or earlier (an event that starts exactly now has started)
--   duplicate_event       the seller already has a published event of the same version at the same start
--                         (a cancelled one does not count; finding #90)
-- The listing row is locked so two clicks on "Publish event" cannot both pass the duplicate check.
-- Returns the new event's id. Called only from lib/db/ with the server key.
create function create_listing_event(
  p_seller_id uuid,
  p_listing_id uuid,
  p_kind listing_event_kind,
  p_title text,
  p_starts_at timestamptz,
  p_place text,
  p_description text
) returns uuid
language plpgsql
set search_path = public
as $$
declare
  v_listing listings%rowtype;
  v_id uuid;
begin
  select * into v_listing from listings where id = p_listing_id for update;

  if not found or v_listing.seller_id <> p_seller_id then
    raise exception 'not_your_listing';
  end if;
  if v_listing.status <> 'on_sale' then
    raise exception 'listing_not_on_sale';
  end if;
  if not exists (select 1 from onplan_links where seller_id = p_seller_id) then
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

  insert into listing_events (listing_id, version_id, kind, title, starts_at, place, description)
  values (p_listing_id, v_listing.actual_version_id, p_kind, btrim(p_title), p_starts_at, btrim(p_place),
          nullif(btrim(coalesce(p_description, '')), ''))
  returning id into v_id;

  return v_id;
end;
$$;

-- Cancel (story 40): only the seller's own event, only while it is published and has not started.
-- Otherwise nothing changes and not_your_event is raised. Called only from lib/db/ with the server key.
create function cancel_listing_event(p_seller_id uuid, p_event_id uuid) returns void
language plpgsql
set search_path = public
as $$
begin
  update listing_events e
  set status = 'cancelled', cancelled_at = now()
  from listings l
  where e.id = p_event_id
    and l.id = e.listing_id
    and l.seller_id = p_seller_id
    and e.status = 'published'
    and e.starts_at > now();

  if not found then
    raise exception 'not_your_event';
  end if;
end;
$$;

revoke execute on function create_listing_event from public, anon, authenticated;
grant execute on function create_listing_event to service_role;
revoke execute on function cancel_listing_event from public, anon, authenticated;
grant execute on function cancel_listing_event to service_role;
