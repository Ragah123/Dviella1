-- =============================================================
-- Izin BACA PUBLIK untuk data yang tampil di website.
-- Jalankan di Supabase → SQL Editor → Run.
-- Data sensitif (bookings, payments, customers, admins) TETAP tertutup.
-- =============================================================

-- GRANT level tabel (dibutuhkan selain policy RLS).
grant usage on schema public to anon;
grant select on accommodation_types to anon;
grant select on accommodation_units to anon;
grant select on price_rules to anon;
grant select on promotions to anon;
grant select on site_content to anon;
grant select on gallery_images to anon;
grant select on testimonials to anon;

-- Policy RLS (baris mana yang boleh dibaca anon).
drop policy if exists "public_read_types" on accommodation_types;
create policy "public_read_types" on accommodation_types
  for select to anon using (active = true);

drop policy if exists "public_read_units" on accommodation_units;
create policy "public_read_units" on accommodation_units
  for select to anon using (true);

drop policy if exists "public_read_prices" on price_rules;
create policy "public_read_prices" on price_rules
  for select to anon using (true);

drop policy if exists "public_read_promotions" on promotions;
create policy "public_read_promotions" on promotions
  for select to anon using (active = true);

drop policy if exists "public_read_site_content" on site_content;
create policy "public_read_site_content" on site_content
  for select to anon using (true);

drop policy if exists "public_read_gallery" on gallery_images;
create policy "public_read_gallery" on gallery_images
  for select to anon using (true);

drop policy if exists "public_read_testimonials" on testimonials;
create policy "public_read_testimonials" on testimonials
  for select to anon using (approved = true);
