-- =============================================================
-- Izin BACA PUBLIK untuk data yang memang tampil di website.
-- Jalankan di Supabase → SQL Editor → Run.
-- Data sensitif (bookings, payments, customers, admins) TETAP tertutup.
-- =============================================================

-- Tipe akomodasi (nama, deskripsi, kapasitas, fasilitas) — publik.
drop policy if exists "public_read_types" on accommodation_types;
create policy "public_read_types" on accommodation_types
  for select to anon using (active = true);

-- Unit akomodasi — publik (untuk kalender ketersediaan).
drop policy if exists "public_read_units" on accommodation_units;
create policy "public_read_units" on accommodation_units
  for select to anon using (true);

-- Harga — publik.
drop policy if exists "public_read_prices" on price_rules;
create policy "public_read_prices" on price_rules
  for select to anon using (true);

-- Promosi aktif — publik.
drop policy if exists "public_read_promotions" on promotions;
create policy "public_read_promotions" on promotions
  for select to anon using (active = true);

-- (site_content, gallery_images, testimonials sudah dibuka di schema.sql)
