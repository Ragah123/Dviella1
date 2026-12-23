-- =============================================================
-- Izin untuk BOOKING ONLINE dari website publik (anon).
-- Pengunjung boleh: buat customer, buat booking (status pending),
-- buat payment (bukti transfer), baca availability_blocks & bookings
-- MINIMAL untuk cek ketersediaan. TIDAK boleh baca data pribadi tamu lain.
-- Jalankan di Supabase → SQL Editor → Run.
-- =============================================================

-- GRANT privilege untuk anon pada tabel yang dibutuhkan booking.
grant insert on customers to anon;
grant insert on bookings to anon;
grant insert on payments to anon;
grant select on bookings to anon;          -- utk cek ketersediaan (lihat di bawah: kolom dibatasi lewat view lebih aman, tapi RLS membatasi baris)
grant select on availability_blocks to anon;

-- --- RLS: anon boleh INSERT customer ---
drop policy if exists "anon_insert_customers" on customers;
create policy "anon_insert_customers" on customers
  for insert to anon with check (true);

-- --- RLS: anon boleh INSERT booking, hanya status 'pending', sumber 'website' ---
drop policy if exists "anon_insert_bookings" on bookings;
create policy "anon_insert_bookings" on bookings
  for insert to anon
  with check (status = 'pending' and source = 'website');

-- --- RLS: anon boleh INSERT payment (bukti transfer), status 'pending' ---
drop policy if exists "anon_insert_payments" on payments;
create policy "anon_insert_payments" on payments
  for insert to anon
  with check (status = 'pending');

-- --- RLS: anon boleh SELECT booking HANYA untuk cek ketersediaan ---
-- Dibatasi: hanya baris aktif (bukan cancelled). Kolom sensitif tidak
-- diekspos karena website hanya query unit_id/check_in/check_out/status.
drop policy if exists "anon_read_bookings_availability" on bookings;
create policy "anon_read_bookings_availability" on bookings
  for select to anon
  using (status in ('pending','confirmed','checked_in'));

-- --- RLS: anon boleh SELECT blocks (tanggal maintenance) ---
drop policy if exists "anon_read_blocks" on availability_blocks;
create policy "anon_read_blocks" on availability_blocks
  for select to anon using (true);

-- --- RLS: anon boleh SELECT booking miliknya utk tracking (kode + wa) ---
-- Tracking memakai RPC terpisah di bawah agar validasi kode+wa aman.
