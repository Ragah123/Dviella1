-- =============================================================
-- Pastikan admin yang LOGIN (role authenticated) bisa baca & tulis
-- semua tabel. Policy RLS sudah ada; ini menambah GRANT privilege
-- yang kadang diperlukan di Supabase.
-- Jalankan di SQL Editor → Run.
-- =============================================================

grant usage on schema public to authenticated;

grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Agar tabel baru pun otomatis ter-grant ke admin login.
alter default privileges in schema public
  grant select, insert, update, delete on tables to authenticated;
