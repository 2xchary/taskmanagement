-- 2.60: security fixes, study time checks and monthly strikes. Safe to re-run.
-- Run after 055_study_strikes.sql. (This also repairs admin_resolve_study_flag: the live copy was the 054 one, so strikes
-- were never counted.)

-- 1) cleanup must not delete banner pictures --------------------------------------------------------------------------
create or replace function public.storage_orphans()
returns setof text language sql security definer set search_path = '' as $$
  select o.name from storage.objects o
  where o.bucket_id = 'uploads'
    and o.created_at < now() - interval '1 day'
    and not exists (select 1 from public.posts p
                    where p.image_path = o.name or regexp_replace(p.image_path, '[.]jpg$', '.t.jpg') = o.name)
    and not exists (select 1 from public.profiles pr where pr.avatar_path = o.name or pr.banner_path = o.name)
  limit 300
$$;
revoke execute on function public.storage_orphans() from public, anon, authenticated;
grant execute on function public.storage_orphans() to service_role;

-- 2) study time can not be backdated around the daily limit ------------------------------------------------------------
-- saved_at = when the row really arrived. No default on purpose: old rows stay empty, and server code that rewrites rows
-- (nightly rollup) does not count against anyone.
alter table public.study_sessions add column if not exists saved_at timestamptz;

create or replace function public.guard_study_session()
returns trigger language plpgsql set search_path = '' as $$
declare used int; day_start timestamptz;
begin
  if current_user not in ('authenticated', 'anon') then return new; end if;   -- server functions are trusted
  perform pg_advisory_xact_lock(hashtext('study:' || new.user_id::text));     -- one save at a time per person
  new.saved_at := now();                                                       -- never taken from the app
  if new.created_at > now() + interval '5 minutes' or new.created_at < now() - interval '3 days' then
    raise exception 'That session time is not allowed';
  end if;
  -- at most 12 hours can be saved in any 24 real hours, whatever time the rows say they are from
  select coalesce(sum(minutes), 0) into used from public.study_sessions
    where user_id = new.user_id and coalesce(saved_at, created_at) > now() - interval '24 hours';
  if used + new.minutes > 720 then
    raise exception 'Daily focus time limit reached (12 hours)';
  end if;
  -- and at most 12 hours can land on any one day
  day_start := date_trunc('day', new.created_at at time zone 'America/New_York') at time zone 'America/New_York';
  select coalesce(sum(minutes), 0) into used from public.study_sessions
    where user_id = new.user_id and created_at >= day_start and created_at < day_start + interval '1 day';
  if used + new.minutes > 720 then
    raise exception 'Daily focus time limit reached (12 hours)';
  end if;
  return new;
end $$;

-- the app never deletes study time. Without this, someone could remove a flagged session and save it again.
drop policy if exists "members delete own sessions" on public.study_sessions;

-- 3) a post can only point at a picture in its owner's own folder -------------------------------------------------------
alter table public.posts drop constraint if exists posts_image_own_folder;
alter table public.posts add constraint posts_image_own_folder
  check (image_path is null or (split_part(image_path, '/', 1) = user_id::text and position('..' in image_path) = 0));

-- 4) one purchase at a time, so two taps can not spend the same coins ---------------------------------------------------
create or replace function public.buy_item(item text)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  cost int;
  locked boolean;
  bal int;
begin
  if me is null then raise exception 'Sign in first'; end if;
  perform pg_advisory_xact_lock(hashtext('shop:' || me::text));
  select price, exclusive into cost, locked from public.shop_items where id = item;
  if cost is null then raise exception 'That item is not in the shop'; end if;
  if locked then raise exception 'That one can only be earned with an achievement'; end if;
  if exists (select 1 from public.purchases where user_id = me and item_id = item) then
    raise exception 'You already own that';
  end if;
  bal := public.coin_balance(me);
  if bal < cost then
    raise exception 'Not enough coins: you have %, it costs %', bal, cost;
  end if;
  insert into public.purchases (user_id, item_id, price_paid) values (me, item, cost);
  return bal - cost;
end $$;

create or replace function public.buy_bundle(bundle text)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  b record;
  n int;
  missing text[];
  cost int;
  bal int;
  first_item boolean := true;
  it text;
  paid int;
begin
  if me is null then raise exception 'Sign in first'; end if;
  perform pg_advisory_xact_lock(hashtext('shop:' || me::text));
  select * into b from public.shop_bundles where id = bundle;
  if not found then raise exception 'That bundle does not exist'; end if;

  n := coalesce(array_length(b.items, 1), 0);
  select coalesce(array_agg(i), '{}') into missing
  from unnest(b.items) as i
  where not exists (select 1 from public.purchases where user_id = me and item_id = i);

  if coalesce(array_length(missing, 1), 0) = 0 then raise exception 'You already own everything in that bundle'; end if;
  if exists (select 1 from public.shop_items s where s.id = any (b.items) and s.exclusive) then
    raise exception 'That bundle includes something that can only be earned';
  end if;

  cost := ceil(b.price::numeric * array_length(missing, 1) / n)::int;
  bal := public.coin_balance(me);
  if bal < cost then raise exception 'Not enough coins: you have %, it costs %', bal, cost; end if;

  foreach it in array missing loop
    paid := cost / array_length(missing, 1);
    if first_item then paid := paid + (cost - paid * array_length(missing, 1)); first_item := false; end if;
    insert into public.purchases (user_id, item_id, price_paid) values (me, it, paid) on conflict do nothing;
  end loop;
  return bal - cost;
end $$;

-- 5) smaller items ------------------------------------------------------------------------------------------------------
-- streak: the time zone offset the app sends is kept to a real one (+/- 14 hours)
create or replace function public.streak_minutes(uid uuid, offset_min integer)
returns table(d date, mins integer) language sql stable security definer set search_path = '' as $$
  select ((created_at at time zone 'utc') + make_interval(mins => greatest(-840, least(840, coalesce(offset_min, 0)))))::date as d,
         sum(minutes)::int as mins
  from public.study_sessions
  where user_id = uid and created_at > now() - interval '125 days'
  group by 1
$$;

-- coin balance and posting status: your own only (admins and server code can still read anyone's)
create or replace function public.coin_balance(uid uuid)
returns integer language sql stable security definer set search_path = '' as $$
  with x as (select public.user_xp(uid) as xp),
       l as (select public.level_for_xp(xp) as lvl, xp from x)
  select case when auth.uid() is null or auth.uid() = uid or public.is_admin() then greatest(0,
    floor(l.xp / 5.0)::int
    + 25 * ((l.lvl * (l.lvl + 1)) / 2 - 1)
    + coalesce((select sum(coins_paid) from public.user_achievements where user_id = uid), 0)
    + coalesce((select sum(amount) from public.coin_grants where user_id = uid), 0)
    + coalesce((select sum(amount) from public.streak_claims where user_id = uid), 0)
    + coalesce((select sum(coins) from public.weekly_prizes where user_id = uid), 0)
    + coalesce((select sum(coins) from public.post_boosts where user_id = uid), 0)
    - coalesce((select sum(price_paid) from public.purchases where user_id = uid), 0)
  )::int end
  from l
$$;

create or replace function public.posting_block(uid uuid)
returns text language sql stable security definer set search_path = '' as $$
  select m.status from public.user_moderation m
  where m.user_id = uid and (m.until is null or m.until > now())
    and (auth.uid() is null or auth.uid() = uid or public.is_admin())
$$;

-- study buddy: lock both people before pairing them
create or replace function public.match_study_buddy(other uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null or me = other then
    raise exception 'Invalid match';
  end if;
  perform 1 from public.study_queue where user_id in (me, other) order by user_id for update;
  perform 1 from public.study_queue where user_id = me and matched_with is null;
  if not found then
    raise exception 'Join the queue first';
  end if;
  perform 1 from public.study_queue where user_id = other and matched_with is null;
  if not found then
    raise exception 'That person is no longer available';
  end if;
  update public.study_queue set matched_with = other where user_id = me;
  update public.study_queue set matched_with = me where user_id = other;
end $$;

-- profile fields have a sensible shape
alter table public.profiles drop constraint if exists profiles_display_name_len;
alter table public.profiles add constraint profiles_display_name_len check (char_length(display_name) between 1 and 40);
alter table public.profiles drop constraint if exists profiles_color_shape;
alter table public.profiles add constraint profiles_color_shape check (color ~ '^[a-z]{1,20}$');
alter table public.profiles drop constraint if exists profiles_avatar_own_folder;
alter table public.profiles add constraint profiles_avatar_own_folder
  check (avatar_path is null or (split_part(avatar_path, '/', 1) = id::text and position('..' in avatar_path) = 0));

-- sign-up trims a long name instead of failing on the new limit
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, username, college)
  values (
    new.id,
    coalesce(nullif(btrim(left(btrim(new.raw_user_meta_data->>'display_name'), 40)), ''),
             nullif(left(split_part(new.email, '@', 1), 40), ''), 'Friend'),
    nullif(btrim(new.raw_user_meta_data->>'username'), ''),
    nullif(left(btrim(new.raw_user_meta_data->>'college'), 80), '')
  )
  on conflict (id) do nothing;
  return new;
end $$;

alter function public.level_for_xp(integer) set search_path = '';
alter function public.weekly_leaderboard(timestamptz) set search_path = public;

-- 6) study checks and strikes --------------------------------------------------------------------------------------------
-- reason: 'unanswered' (the clock nobody answered), 'burst' and 'long_day' (found by the server's own check)
-- auto: voided by the strike rule, without the admin
alter table public.study_flags add column if not exists reason text not null default 'unanswered';
alter table public.study_flags add column if not exists auto boolean not null default false;
alter table public.study_flags drop constraint if exists study_flags_reason;
alter table public.study_flags add constraint study_flags_reason check (reason in ('unanswered', 'burst', 'long_day'));

-- every "Still studying?" press, stamped by the server. Time someone confirmed this way is not flagged.
create table if not exists public.study_presses (
  user_id uuid not null references public.profiles (id) on delete cascade,
  pressed_at timestamptz not null default now(),
  primary key (user_id, pressed_at)
);
alter table public.study_presses enable row level security;      -- no policies: only the functions below use it
revoke all on public.study_presses from anon, authenticated;

create or replace function public.still_studying()
returns void language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Sign in first'; end if;
  delete from public.study_presses where user_id = me and pressed_at < now() - interval '40 days';
  if exists (select 1 from public.study_presses where user_id = me and pressed_at > now() - interval '10 minutes') then return; end if;
  insert into public.study_presses (user_id) values (me);
end $$;
revoke execute on function public.still_studying() from public, anon;
grant execute on function public.still_studying() to authenticated;

-- strikes this calendar month (New York time): they reset on the 1st
create or replace function public.study_strikes(uid uuid, skip uuid default null)
returns integer language sql stable security definer set search_path = '' as $$
  select count(*)::int from public.study_flags f
  where f.user_id = uid and f.strike > 0 and f.id is distinct from skip
    and f.resolved_at >= date_trunc('month', now() at time zone 'America/New_York') at time zone 'America/New_York'
$$;
revoke execute on function public.study_strikes(uuid, uuid) from public, anon, authenticated;

-- The app calls this after it saved time nobody confirmed. Strikes 1 to 3 are the admin's call. After strike 3, for the
-- rest of the month, it is removed at once, except what the person confirmed by pressing "Still studying?" (verified is that time plus
-- the 5 hours before the question). Returns 'review', 'voided' (removed automatically) or null (nothing to do).
drop function if exists public.flag_study_check(uuid[], int, int);
create function public.flag_study_check(ids uuid[], claimed int, verified int)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); real_ids uuid[]; total int; prior int; keep int; remaining int; r record; part int;
begin
  if me is null then raise exception 'Sign in first'; end if;
  perform pg_advisory_xact_lock(hashtext('flag:' || me::text));
  select coalesce(array_agg(id), '{}'), coalesce(sum(minutes), 0) into real_ids, total
    from public.study_sessions where id = any (coalesce(ids, '{}')) and user_id = me and created_at > now() - interval '8 days';
  if total < 1 then return null; end if;
  total := least(total, 720);
  if exists (select 1 from public.study_flags where user_id = me and session_ids && real_ids) then return null; end if;
  if (select count(*) from public.study_flags where user_id = me and created_at > now() - interval '1 day') >= 5 then return null; end if;

  prior := public.study_strikes(me);
  if prior >= 3 then
    keep := greatest(0, least(coalesce(verified, 0), total) - 300);
    remaining := keep;
    for r in select ss.id, ss.minutes from public.study_sessions ss where ss.id = any (real_ids) order by ss.created_at, ss.id loop
      part := least(r.minutes, remaining);
      if part <= 0 then delete from public.study_sessions where id = r.id;
      else update public.study_sessions set minutes = part where id = r.id; end if;
      remaining := remaining - part;
    end loop;
    insert into public.study_flags (user_id, session_ids, claimed_minutes, verified_minutes, status, final_minutes, resolved_at, strike, auto)
    values (me, real_ids, total, greatest(0, least(coalesce(verified, 0), total)), case when keep = 0 then 'voided' else 'adjusted' end, keep, now(), prior + 1, true);
    -- outcome | saved | final | strike number | protected | what was asked | automatic
    insert into public.notifications (user_id, actor_id, kind, detail)
    values (me, null, 'study_check',
      case when keep = 0 then 'void' else 'adjust' end || '|' || total || '|' || keep || '|' || (prior + 1) || '|0|0|1');
    return 'voided';
  end if;

  insert into public.study_flags (user_id, session_ids, claimed_minutes, verified_minutes)
  values (me, real_ids, total, greatest(0, least(coalesce(verified, 0), total)));
  return 'review';
end $$;
revoke execute on function public.flag_study_check(uuid[], int, int) from public, anon;
grant execute on function public.flag_study_check(uuid[], int, int) to authenticated;

-- The server's own check, so it does not depend on the app being honest or up to date. It only raises flags for the admin;
-- it never removes time by itself.
--   burst:    6 hours or more of study saved within one real hour
--   long_day: 10 hours or more on one day (checked once the day is over)
-- Anyone who pressed "Still studying?" around that time is left alone.
-- Only rows saved after this file ran are looked at (older ones have no saved_at).
create or replace function public.check_study_time()
returns integer language plpgsql security definer set search_path = '' as $$
declare r record; w record; made int := 0;
begin
  perform pg_advisory_xact_lock(hashtext('study-check'));

  for r in
    select s.id, s.user_id, s.saved_at from public.study_sessions s
    where s.saved_at > now() - interval '8 days' and s.saved_at < now() - interval '15 minutes'
    order by s.user_id, s.saved_at, s.id
  loop
    select array_agg(s.id) as ids, sum(s.minutes)::int as total, max(s.saved_at) as last_saved into w
      from public.study_sessions s
      where s.user_id = r.user_id and s.saved_at >= r.saved_at and s.saved_at <= r.saved_at + interval '1 hour'
        and not exists (select 1 from public.study_flags f where f.user_id = s.user_id and s.id = any (f.session_ids));
    -- the newest row waits 15 minutes, so the app gets to report an unanswered clock first
    if w.total >= 360 and w.last_saved < now() - interval '15 minutes' and r.id = any (w.ids)
       and not exists (select 1 from public.study_presses p where p.user_id = r.user_id
                       and p.pressed_at between r.saved_at - interval '12 hours' and w.last_saved) then
      insert into public.study_flags (user_id, session_ids, claimed_minutes, verified_minutes, reason)
      values (r.user_id, w.ids, least(w.total, 720), 300, 'burst');
      made := made + 1;
    end if;
  end loop;

  for r in
    select s.user_id, (s.created_at at time zone 'America/New_York')::date as day, array_agg(s.id) as ids, sum(s.minutes)::int as total
    from public.study_sessions s
    where s.saved_at > now() - interval '8 days'
      and (s.created_at at time zone 'America/New_York')::date < (now() at time zone 'America/New_York')::date
    group by s.user_id, (s.created_at at time zone 'America/New_York')::date
    having sum(s.minutes) >= 600
  loop
    if not exists (select 1 from public.study_flags f where f.user_id = r.user_id and f.session_ids && r.ids)
       and not exists (select 1 from public.study_presses p where p.user_id = r.user_id
                       and (p.pressed_at at time zone 'America/New_York')::date = r.day) then
      insert into public.study_flags (user_id, session_ids, claimed_minutes, verified_minutes, reason)
      values (r.user_id, r.ids, least(r.total, 720), 600, 'long_day');
      made := made + 1;
    end if;
  end loop;
  return made;
end $$;
revoke execute on function public.check_study_time() from public, anon, authenticated;

-- the admin list: runs the server check first, then open flags and what was settled in the last 30 days
create or replace function public.admin_study_flags()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  perform public.check_study_time();
  return coalesce((
    select jsonb_agg(t.j order by t.o, t.c desc) from (
      select jsonb_build_object(
        'id', f.id, 'user_id', f.user_id, 'person', p.display_name, 'username', p.username,
        'claimed_minutes', f.claimed_minutes, 'verified_minutes', f.verified_minutes, 'status', f.status,
        'final_minutes', f.final_minutes, 'created_at', f.created_at, 'resolved_at', f.resolved_at,
        'strike', f.strike, 'protected', f.protected, 'reason', f.reason, 'auto', f.auto,
        'strikes', public.study_strikes(f.user_id, f.id)
      ) as j, case when f.status = 'open' then 0 else 1 end as o, f.created_at as c
      from public.study_flags f left join public.profiles p on p.id = f.user_id
      where f.status = 'open' or f.resolved_at > now() - interval '30 days'
      order by case when f.status = 'open' then 0 else 1 end, f.created_at desc
      limit 60
    ) t
  ), '[]'::jsonb);
end $$;
revoke execute on function public.admin_study_flags() from public, anon;
grant execute on function public.admin_study_flags() to authenticated;

create or replace function public.admin_resolve_study_flag(fid uuid, how text, true_minutes int default null)
returns void language plpgsql security definer set search_path = '' as $$
declare f public.study_flags; remaining int; r record; part int; final int; req int; s int := 0; prot boolean := false; shown text; outcome text;
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  select * into f from public.study_flags where id = fid for update;
  if not found or f.status <> 'open' then raise exception 'That one was already handled'; end if;

  -- what the admin asked for
  if how = 'keep' then req := f.claimed_minutes;
  elsif how = 'void' or (how = 'adjust' and coalesce(true_minutes, 0) <= 0) then req := 0;
  elsif how = 'adjust' then
    if true_minutes > f.claimed_minutes then raise exception 'The true time can not be more than what was saved'; end if;
    req := true_minutes;
  else raise exception 'Unknown choice';
  end if;

  final := req;
  if req < f.claimed_minutes then
    -- cutting time is a strike. The first two of the month are warnings: the confirmed time stays.
    s := public.study_strikes(f.user_id, f.id) + 1;
    if s <= 2 then
      final := least(f.claimed_minutes, greatest(req, f.verified_minutes));
      prot := final > req;
    end if;
    -- time confirmed by pressing "Still studying?" counts at every strike (verified is that time plus 5 hours)
    if f.reason = 'unanswered' then final := greatest(final, least(f.claimed_minutes, f.verified_minutes - 300)); end if;
  end if;

  -- apply it to the saved sessions
  if final = 0 then
    delete from public.study_sessions where id = any (f.session_ids);
  elsif final < f.claimed_minutes then
    remaining := final;
    for r in select ss.id, ss.minutes from public.study_sessions ss where ss.id = any (f.session_ids) order by ss.created_at, ss.id loop
      part := least(r.minutes, remaining);
      if part <= 0 then delete from public.study_sessions where id = r.id;
      else update public.study_sessions set minutes = part where id = r.id; end if;
      remaining := remaining - part;
    end loop;
  end if;

  outcome := case when final >= f.claimed_minutes then 'keep' when final = 0 then 'void' else 'adjust' end;
  update public.study_flags
    set status = case outcome when 'keep' then 'kept' when 'void' then 'voided' else 'adjusted' end,
        final_minutes = final, resolved_at = now(), resolved_by = auth.uid(), strike = s, protected = prot
    where id = fid;

  shown := case outcome when 'keep' then 'kept ' || f.claimed_minutes || ' min' when 'void' then 'voided ' || f.claimed_minutes || ' min'
           else f.claimed_minutes || ' min changed to ' || final end
           || case when s > 0 then ', strike ' || s || case when prot then ' (protected ' || final || ' min)' else '' end else '' end;
  perform public.admin_note('study check', f.user_id, shown);

  -- tell the person: outcome | saved | final | strike number | protected (1/0) | what the admin asked for
  insert into public.notifications (user_id, actor_id, kind, detail)
  values (f.user_id, auth.uid(), 'study_check', outcome || '|' || f.claimed_minutes || '|' || final || '|' || s || '|' || (case when prot then 1 else 0 end) || '|' || req);
end $$;
revoke execute on function public.admin_resolve_study_flag(uuid, text, int) from public, anon;
grant execute on function public.admin_resolve_study_flag(uuid, text, int) to authenticated;

-- 7) signed-out visitors can not call member or trigger functions --------------------------------------------------------
revoke execute on function public.boost_news() from public, anon;
grant execute on function public.boost_news() to authenticated;
revoke execute on function public.boost_status() from public, anon;
grant execute on function public.boost_status() to authenticated;
revoke execute on function public.apply_post_boost() from public, anon, authenticated;
revoke execute on function public.check_banner_picture() from public, anon, authenticated;
revoke execute on function public.limit_repeats() from public, anon, authenticated;
