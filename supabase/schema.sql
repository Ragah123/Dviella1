-- =============================================================
-- d'Viella Admin Dashboard — Skema Database (PRD v1.0, bagian 8)
-- Jalankan di Supabase → SQL Editor → Run.
-- Password admin TIDAK disimpan di sini; dikelola oleh Supabase Auth.
-- =============================================================

-- ---------- Enum status ----------
do $$ begin
  create type booking_status as enum ('pending','confirmed','checked_in','checked_out','cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type booking_source as enum ('website','whatsapp','walk_in','agoda','tiket','manual');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_type as enum ('dp','pelunasan','deposit','pengembalian_deposit');
exception when duplicate_object then null; end $$;

do $$ begin
  create type payment_status as enum ('pending','verified','rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type availability_status as enum ('available','booked','pending','blocked');
exception when duplicate_object then null; end $$;

-- ---------- 1. admins (profil 1 akun; auth di Supabase Auth) ----------
create table if not exists admins (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  created_at timestamptz default now()
);

-- ---------- 2. customers ----------
create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  whatsapp text,
  email text,
  created_at timestamptz default now()
);

-- ---------- 3. accommodation_types (Villa, Kirana, Tedja) ----------
create table if not exists accommodation_types (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,              -- villa | cottage
  description text,
  capacity int,
  bedrooms int,
  facilities jsonb default '[]',
  active boolean default true,
  created_at timestamptz default now()
);

-- ---------- 4. accommodation_units (6 unit: Villa 1, Kirana 4, Tedja 1) ----------
create table if not exists accommodation_units (
  id uuid primary key default gen_random_uuid(),
  type_id uuid references accommodation_types(id) on delete cascade,
  name text not null,                  -- mis. "Kirana 1"
  status text default 'active',        -- active | maintenance | inactive
  created_at timestamptz default now()
);

-- ---------- 5. bookings ----------
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  customer_id uuid references customers(id),
  unit_id uuid references accommodation_units(id),
  type_id uuid references accommodation_types(id),
  check_in date not null,
  check_out date not null,
  adults int default 1,
  children int default 0,
  source booking_source not null default 'manual',
  total_price numeric(12,0) default 0,
  status booking_status not null default 'pending',
  notes text,
  created_at timestamptz default now(),
  constraint chk_dates check (check_out > check_in)
);
create index if not exists idx_bookings_unit_dates on bookings(unit_id, check_in, check_out);

-- ---------- 6. price_rules ----------
create table if not exists price_rules (
  id uuid primary key default gen_random_uuid(),
  type_id uuid references accommodation_types(id) on delete cascade,
  day_type text not null,              -- weekday | weekend | holiday | custom
  price numeric(12,0) not null,
  start_date date,
  end_date date,
  created_at timestamptz default now()
);

-- ---------- 7. payments ----------
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings(id) on delete cascade,
  type payment_type not null,
  amount numeric(12,0) not null,
  method text,
  paid_at timestamptz,
  proof_url text,
  status payment_status not null default 'pending',
  created_at timestamptz default now()
);

-- ---------- 8. availability_blocks ----------
create table if not exists availability_blocks (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references accommodation_units(id) on delete cascade,
  start_date date not null,
  end_date date not null,
  reason text,
  created_at timestamptz default now()
);

-- ---------- 9. site_content ----------
create table if not exists site_content (
  id uuid primary key default gen_random_uuid(),
  section text unique not null,        -- homepage | villa | kirana | tedja | ...
  content jsonb default '{}',          -- { id: {...}, en: {...} }
  updated_at timestamptz default now()
);

-- ---------- 10. gallery_images ----------
create table if not exists gallery_images (
  id uuid primary key default gen_random_uuid(),
  type_id uuid references accommodation_types(id) on delete set null,
  image_url text not null,
  caption text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ---------- 11. testimonials ----------
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  type_id uuid references accommodation_types(id) on delete set null,
  guest_name text,
  rating int check (rating between 1 and 5),
  review text,
  approved boolean default false,
  created_at timestamptz default now()
);

-- ---------- 12. promotions ----------
create table if not exists promotions (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  active boolean default true,
  start_date date,
  end_date date,
  created_at timestamptz default now()
);

-- ---------- 13. activity_logs ----------
create table if not exists activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references admins(id),
  action text,
  entity text,
  entity_id uuid,
  detail jsonb,
  created_at timestamptz default now()
);

-- =============================================================
-- Row Level Security — hanya admin terautentikasi yang full akses.
-- =============================================================
do $$
declare t text;
begin
  foreach t in array array[
    'admins','customers','accommodation_types','accommodation_units',
    'bookings','price_rules','payments','availability_blocks',
    'site_content','gallery_images','testimonials','promotions','activity_logs'
  ]
  loop
    execute format('alter table %I enable row level security;', t);
    execute format($f$
      drop policy if exists "admin_all_%1$s" on %1$I;
      create policy "admin_all_%1$s" on %1$I
        for all to authenticated using (true) with check (true);
    $f$, t);
  end loop;
end $$;

-- Data publik (dibaca website tanpa login): konten, galeri, testimoni approved.
drop policy if exists "public_read_site_content" on site_content;
create policy "public_read_site_content" on site_content
  for select to anon using (true);

drop policy if exists "public_read_gallery" on gallery_images;
create policy "public_read_gallery" on gallery_images
  for select to anon using (true);

drop policy if exists "public_read_testimonials" on testimonials;
create policy "public_read_testimonials" on testimonials
  for select to anon using (approved = true);

-- =============================================================
-- Seed data awal: 3 tipe + 6 unit + harga (sesuai PRD).
-- =============================================================
insert into accommodation_types (slug, name, category, capacity, bedrooms) values
  ('villa', 'Villa d''Viella', 'villa', 25, 5),
  ('kirana', 'Kirana', 'cottage', 2, 1),
  ('tedja-family-room', 'Tedja Family Room', 'cottage', 4, 2)
on conflict (slug) do nothing;

-- 6 unit: Villa 1, Kirana 1-4, Tedja 1
insert into accommodation_units (type_id, name)
select t.id, 'Villa' from accommodation_types t where t.slug='villa'
on conflict do nothing;

insert into accommodation_units (type_id, name)
select t.id, 'Kirana '||g from accommodation_types t, generate_series(1,4) g
where t.slug='kirana'
on conflict do nothing;

insert into accommodation_units (type_id, name)
select t.id, 'Tedja Family Room' from accommodation_types t where t.slug='tedja-family-room'
on conflict do nothing;

-- Harga awal
insert into price_rules (type_id, day_type, price)
select id, 'weekday', 3000000 from accommodation_types where slug='villa' union all
select id, 'weekend', 3500000 from accommodation_types where slug='villa' union all
select id, 'holiday', 4000000 from accommodation_types where slug='villa' union all
select id, 'weekday', 750000  from accommodation_types where slug='kirana' union all
select id, 'weekend', 850000  from accommodation_types where slug='kirana' union all
select id, 'weekday', 1650000 from accommodation_types where slug='tedja-family-room' union all
select id, 'weekend', 1800000 from accommodation_types where slug='tedja-family-room';
