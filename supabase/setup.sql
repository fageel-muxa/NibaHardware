-- NIBA Hardware store: database setup for Supabase.
-- Run this once in Supabase → SQL Editor. It is safe to run again.

-- ---------- tables ----------
-- Each table keeps one JSON document per row, the same shape the store uses.
create table if not exists public.categories (id text primary key, data jsonb not null default '{}', updated_at timestamptz not null default now());
create table if not exists public.products   (id text primary key, data jsonb not null default '{}', updated_at timestamptz not null default now());
create table if not exists public.ads        (id text primary key, data jsonb not null default '{}', updated_at timestamptz not null default now());
create table if not exists public.settings   (id text primary key, data jsonb not null default '{}', updated_at timestamptz not null default now());
create table if not exists public.orders     (id text primary key, data jsonb not null default '{}', updated_at timestamptz not null default now());

-- Who may use the Admin area. Add the admin's sign-in email here (see the end of this file).
create table if not exists public.admins (email text primary key);

create sequence if not exists public.order_no_seq start 100001;

-- ---------- helpers ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null
     and exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

do $$
declare t text;
begin
  foreach t in array array['categories','products','ads','settings','orders'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- ---------- row level security ----------
alter table public.categories enable row level security;
alter table public.products   enable row level security;
alter table public.ads        enable row level security;
alter table public.settings   enable row level security;
alter table public.orders     enable row level security;
alter table public.admins     enable row level security;   -- no policies: nobody reads it from the page

do $$
declare t text;
begin
  -- catalog: everyone can read, only admins can change
  foreach t in array array['categories','products','ads','settings'] loop
    execute format('drop policy if exists "read all" on public.%I', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "read all" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin write" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- orders: only admins can read, change or delete. Customers add orders through place_order() below.
drop policy if exists "admin all" on public.orders;
create policy "admin all" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Newer Supabase projects don't expose new tables to the website until they're granted.
-- The policies above still decide which rows each visitor may read or change.
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.ads, public.settings to anon, authenticated;
grant insert, update, delete on public.categories, public.products, public.ads, public.settings to authenticated;
grant select, update, delete on public.orders to authenticated;
revoke all on public.admins from anon, authenticated;

-- ---------- place an order (customers) ----------
-- Prices, names, the delivery fee and the total are worked out here from the database,
-- so they can't be changed in the browser. Stock goes down and popularity goes up.
create or replace function public.place_order(o jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  it jsonb; p jsonb; q int;
  lines jsonb := '[]'::jsonb;
  sub numeric := 0; fee numeric := 0;
  s jsonb;
  oid text := replace(gen_random_uuid()::text, '-', '');
  pay text := coalesce(o ->> 'pay', '');
  typ text := coalesce(o ->> 'type', '');
  doc jsonb;
  t text;
begin
  if length(trim(coalesce(o ->> 'name', ''))) < 2 or length(trim(o ->> 'name')) > 100 then raise exception 'Please add your name'; end if;
  if coalesce(o ->> 'phone', '') !~ '^[0-9+ ]{7,20}$' then raise exception 'Please add a valid mobile number'; end if;
  if typ not in ('deliver', 'pickup') then raise exception 'Choose delivery or pick up'; end if;
  if pay not in ('transfer', 'cod') then raise exception 'That payment method is not available'; end if;
  if jsonb_typeof(o -> 'items') <> 'array' or jsonb_array_length(o -> 'items') not between 1 and 50 then raise exception 'Your cart is empty'; end if;
  if pay = 'transfer' and (coalesce(o ->> 'slip', '') !~ '^data:image/(jpeg|png|webp);base64,' or length(o ->> 'slip') > 800000) then
    raise exception 'Please upload your transfer slip';
  end if;
  if pay = 'cod' and typ = 'deliver' and coalesce(o ->> 'atoll', '') <> 'Malé region' then
    raise exception 'Cash on delivery is only for Malé region';
  end if;
  foreach t in array array['atoll','island','place','boat','date','slot','note','slipName','cust'] loop
    if length(coalesce(o ->> t, '')) > 500 then raise exception 'Some details are too long'; end if;
  end loop;

  for it in select * from jsonb_array_elements(o -> 'items') loop
    q := greatest(1, least(999, coalesce((it ->> 'q')::int, 1)));
    select data into p from public.products where id = it ->> 'id' for update;
    if p is null then raise exception 'An item in your cart is no longer sold'; end if;
    lines := lines || jsonb_build_object('id', it ->> 'id', 'name', p ->> 'name', 'price', (p ->> 'price')::numeric, 'q', q, 'cat', p ->> 'cat');
    sub := sub + (p ->> 'price')::numeric * q;
    update public.products
       set data = data || jsonb_build_object(
             'stock', greatest(0, coalesce((data ->> 'stock')::numeric, 0) - q),
             'pop',   coalesce((data ->> 'pop')::numeric, 0) + q)
     where id = it ->> 'id';
  end loop;

  select data into s from public.settings where id = 'shop';
  s := coalesce(s, '{}'::jsonb);
  if typ = 'pickup' then fee := 0;
  elsif o ->> 'atoll' = 'Malé region' then
    fee := case when sub >= coalesce((s ->> 'freeOver')::numeric, 0) then 0 else coalesce((s ->> 'maleFee')::numeric, 0) end;
  else fee := coalesce((s ->> 'islandFee')::numeric, 0);
  end if;

  doc := jsonb_build_object(
    'cust', coalesce(o ->> 'cust', ''),
    'created', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
    'day', to_char(now() at time zone 'Indian/Maldives', 'YYYY-MM-DD'),
    'status', 'new',
    'name', trim(o ->> 'name'), 'phone', trim(o ->> 'phone'), 'type', typ,
    'atoll', coalesce(o ->> 'atoll', ''), 'island', coalesce(o ->> 'island', ''), 'place', coalesce(o ->> 'place', ''),
    'boat', coalesce(o ->> 'boat', ''), 'date', coalesce(o ->> 'date', ''), 'slot', coalesce(o ->> 'slot', ''), 'note', coalesce(o ->> 'note', ''),
    'pay', pay,
    'slip', case when pay = 'transfer' then o ->> 'slip' else '' end,
    'slipName', case when pay = 'transfer' then coalesce(o ->> 'slipName', '') else '' end,
    'items', lines, 'subtotal', sub, 'fee', fee, 'total', sub + fee);
  doc := doc || jsonb_build_object('no', 'NH-' || nextval('public.order_no_seq'));
  insert into public.orders (id, data) values (oid, doc);
  return doc - 'slip';
end $$;

-- ---------- "My orders" (customers) ----------
-- Shows only the order number, date, status, item count and total for a mobile number.
create or replace function public.my_orders(p_phone text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x ->> 'created' desc), '[]'::jsonb) from (
    select jsonb_build_object('no', data ->> 'no', 'created', data ->> 'created', 'status', data ->> 'status',
             'items', (select coalesce(sum((i ->> 'q')::int), 0) from jsonb_array_elements(data -> 'items') i),
             'total', data -> 'total') x
      from public.orders
     where length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) >= 7
       and regexp_replace(coalesce(data ->> 'phone', ''), '\D', '', 'g') = regexp_replace(p_phone, '\D', '', 'g')
     order by data ->> 'created' desc
     limit 50) t;
$$;

revoke all on function public.place_order(jsonb) from public;
revoke all on function public.my_orders(text) from public;
grant execute on function public.place_order(jsonb) to anon, authenticated;
grant execute on function public.my_orders(text) to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- photo storage ----------
-- If this project doesn't allow these steps from the SQL Editor, they are skipped with a
-- notice and the rest of the setup still goes in. Photo upload then needs the bucket and
-- policies made in Supabase → Storage instead.
do $$
begin
  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('images', 'images', true, 5242880, array['image/jpeg','image/png','image/webp'])
  on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
exception when others then raise notice 'Photo bucket skipped: %', sqlerrm;
end $$;

do $$
begin
  drop policy if exists "niba admin upload" on storage.objects;
  drop policy if exists "niba admin change" on storage.objects;
  drop policy if exists "niba admin delete" on storage.objects;
  create policy "niba admin upload" on storage.objects for insert to authenticated with check (bucket_id = 'images' and public.is_admin());
  create policy "niba admin change" on storage.objects for update to authenticated using (bucket_id = 'images' and public.is_admin());
  create policy "niba admin delete" on storage.objects for delete to authenticated using (bucket_id = 'images' and public.is_admin());
exception when others then raise notice 'Photo upload rules skipped: %', sqlerrm;
end $$;

-- ---------- live updates ----------
do $$
declare t text;
begin
  foreach t in array array['categories','products','ads','settings','orders'] loop
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
exception when others then raise notice 'Live updates skipped: %', sqlerrm;
end $$;

-- ---------- admin ----------
-- 1) In Supabase → Authentication → Users, click "Add user", enter the admin email and a strong
--    password, and tick "Auto confirm user".
-- 2) Put that same email here:
-- insert into public.admins (email) values ('admin@example.com') on conflict do nothing;
