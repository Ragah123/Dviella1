-- =============================================================
-- Supabase Storage untuk BUKTI BAYAR (screenshot transfer/QRIS).
-- Tamu (anon) boleh UPLOAD; publik boleh BACA (agar admin lihat di web);
-- tak boleh hapus/ubah file orang lain.
-- Jalankan di Supabase → SQL Editor → Run.
-- =============================================================

-- 1) Buat bucket publik "bukti-bayar" (jika belum ada).
insert into storage.buckets (id, name, public)
values ('bukti-bayar', 'bukti-bayar', true)
on conflict (id) do nothing;

-- 2) Anon boleh UPLOAD ke bucket ini.
drop policy if exists "anon_upload_bukti" on storage.objects;
create policy "anon_upload_bukti" on storage.objects
  for insert to anon
  with check (bucket_id = 'bukti-bayar');

-- 3) Publik boleh BACA file di bucket ini (bucket sudah public, ini menegaskan).
drop policy if exists "public_read_bukti" on storage.objects;
create policy "public_read_bukti" on storage.objects
  for select to anon
  using (bucket_id = 'bukti-bayar');

-- 4) Admin (authenticated) akses penuh.
drop policy if exists "admin_all_bukti" on storage.objects;
create policy "admin_all_bukti" on storage.objects
  for all to authenticated
  using (bucket_id = 'bukti-bayar')
  with check (bucket_id = 'bukti-bayar');
