-- =============================================================
-- Bersihkan unit duplikat → sisakan tepat: Villa 1, Kirana 4, Tedja 1.
-- Lalu cegah duplikasi di masa depan dgn constraint unik (type_id, name).
-- Jalankan di Supabase → SQL Editor → Run.
-- Catatan: aman dijalankan selama belum ada booking yang mereferensikan unit.
-- =============================================================

-- 1) Lepaskan referensi booking ke unit (kalau ada) agar bisa dibersihkan.
--    (Belum ada booking live, tapi jaga-jaga.)
update bookings set unit_id = null where unit_id is not null;

-- 2) Hapus SEMUA unit, lalu buat ulang yang benar.
delete from accommodation_units;

-- 3) Buat ulang: Villa 1, Kirana 1..4, Tedja 1.
insert into accommodation_units (type_id, name)
select id, 'Villa' from accommodation_types where slug = 'villa';

insert into accommodation_units (type_id, name)
select t.id, 'Kirana ' || g
from accommodation_types t, generate_series(1, 4) g
where t.slug = 'kirana';

insert into accommodation_units (type_id, name)
select id, 'Tedja Family Room' from accommodation_types where slug = 'tedja-family-room';

-- 4) Cegah duplikat ke depan: nama unit unik per tipe.
alter table accommodation_units
  drop constraint if exists uq_unit_type_name;
alter table accommodation_units
  add constraint uq_unit_type_name unique (type_id, name);

-- 5) Verifikasi (opsional): harus 6 baris.
-- select t.name, count(*) from accommodation_units u
--   join accommodation_types t on t.id = u.type_id group by t.name;
