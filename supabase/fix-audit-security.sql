-- =============================================================
-- MIGRASI PERBAIKAN AUDIT (26 Des) — Keamanan & Integritas
-- Menutup: BUG-001 (validasi harga/kapasitas server),
--          BUG-002 (kebocoran data booking ke anon),
--          BUG-005 (booking unit_id null),
--          BUG-007 (tanggal lampau).
--
-- AMAN DIJALANKAN ULANG (idempotent). TIDAK ada DROP TABLE / DELETE data.
-- Jalankan di Supabase -> SQL Editor -> Run.
-- Urutan: jalankan SELURUH file ini sekali.
-- =============================================================

-- -------------------------------------------------------------
-- BUG-002: Cabut akses anon membaca seluruh tabel bookings.
-- Ganti dengan RPC ketersediaan yang hanya membuka kolom minimum.
-- -------------------------------------------------------------

-- Cabut hak SELECT tabel bookings dari anon (penyebab kebocoran).
revoke select on bookings from anon;

-- Hapus policy baca-langsung yang lama (tidak lagi dibutuhkan).
drop policy if exists "anon_read_bookings_availability" on bookings;

-- RPC ketersediaan: kembalikan HANYA unit_id + rentang tanggal booking aktif
-- untuk satu tipe akomodasi. Tidak ada kode, harga, nama, atau customer_id.
create or replace function get_availability(p_type_slug text)
returns table (unit_id uuid, check_in date, check_out date)
language sql
security definer
set search_path = public
as $$
  select b.unit_id, b.check_in, b.check_out
  from bookings b
  join accommodation_types t on t.id = b.type_id
  where t.slug = p_type_slug
    and b.status in ('pending','confirmed','checked_in')
    and b.unit_id is not null;
$$;

grant execute on function get_availability(text) to anon;

-- -------------------------------------------------------------
-- BUG-001 + BUG-007: Validasi penuh di sisi server pada
-- create_website_booking. Server menghitung ULANG total dari
-- price_rules (tidak mempercayai p_total dari client) dan menolak
-- tamu melebihi kapasitas, total <= 0, serta tanggal lampau.
-- -------------------------------------------------------------

-- Hitung total harga sebuah tipe untuk rentang [check_in, check_out)
-- berdasarkan price_rules. Aturan hari: Sabtu=holiday, Jumat/Minggu=weekend,
-- lainnya=weekday (konsisten dengan lib/booking.js dayType()).
create or replace function calc_stay_total(p_type_id uuid, p_check_in date, p_check_out date)
returns numeric
language plpgsql
security definer
set search_path = public
as $$
declare
  v_total numeric := 0;
  v_day date := p_check_in;
  v_dow int;
  v_daytype text;
  v_price numeric;
  v_weekday numeric;
  v_weekend numeric;
  v_holiday numeric;
begin
  select max(price) filter (where day_type = 'weekday'),
         max(price) filter (where day_type = 'weekend'),
         max(price) filter (where day_type = 'holiday')
    into v_weekday, v_weekend, v_holiday
  from price_rules where type_id = p_type_id;

  -- Fallback: holiday->weekend->weekday bila tarif tak lengkap.
  v_weekend := coalesce(v_weekend, v_weekday);
  v_holiday := coalesce(v_holiday, v_weekend, v_weekday);

  while v_day < p_check_out loop
    v_dow := extract(dow from v_day); -- 0 Min .. 6 Sab
    if v_dow = 6 then v_daytype := 'holiday';
    elsif v_dow = 5 or v_dow = 0 then v_daytype := 'weekend';
    else v_daytype := 'weekday';
    end if;

    v_price := case v_daytype
      when 'holiday' then v_holiday
      when 'weekend' then v_weekend
      else v_weekday end;

    v_total := v_total + coalesce(v_price, v_weekday, 0);
    v_day := v_day + 1;
  end loop;

  return v_total;
end;
$$;

grant execute on function calc_stay_total(uuid, date, date) to anon;

-- Buat ulang create_website_booking dengan validasi penuh.
-- Catatan: total yang DISIMPAN selalu hasil hitung server (p_total diabaikan
-- untuk nilai tersimpan, tetap diterima sebagai argumen demi kompatibilitas).
create or replace function create_website_booking(
  p_type_slug text,
  p_unit_id uuid,
  p_name text,
  p_whatsapp text,
  p_email text,
  p_check_in date,
  p_check_out date,
  p_adults int,
  p_children int,
  p_total numeric,
  p_notes text
)
returns table (code text, ok boolean, message text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_type_id uuid;
  v_cust_id uuid;
  v_code text;
  v_conflict int;
  v_capacity int;
  v_guests int;
  v_adults int;
  v_children int;
  v_total numeric;
  v_unit_ok int;
begin
  -- Normalisasi jumlah tamu; tolak nilai tidak valid / negatif.
  v_adults := coalesce(p_adults, 0);
  v_children := coalesce(p_children, 0);
  if v_adults < 1 then
    return query select null::text, false, 'Jumlah tamu dewasa minimal 1.';
    return;
  end if;
  if v_children < 0 then
    return query select null::text, false, 'Jumlah anak tidak boleh negatif.';
    return;
  end if;

  -- Validasi tanggal: check-out > check-in, check-in tidak di masa lampau.
  if p_check_out <= p_check_in then
    return query select null::text, false, 'Tanggal check-out harus setelah check-in.';
    return;
  end if;
  -- Zona waktu operasional: Asia/Jakarta (WIB).
  if p_check_in < (now() at time zone 'Asia/Jakarta')::date then
    return query select null::text, false, 'Tanggal check-in tidak boleh di masa lampau.';
    return;
  end if;

  -- Tipe akomodasi harus ada.
  select id, capacity into v_type_id, v_capacity
  from accommodation_types where slug = p_type_slug;
  if v_type_id is null then
    return query select null::text, false, 'Akomodasi tidak ditemukan.';
    return;
  end if;

  -- Unit harus ada, aktif, dan milik tipe tersebut.
  select count(*) into v_unit_ok
  from accommodation_units
  where id = p_unit_id and type_id = v_type_id and status = 'active';
  if v_unit_ok = 0 then
    return query select null::text, false, 'Unit tidak valid untuk akomodasi ini.';
    return;
  end if;

  -- Kapasitas: total tamu tidak boleh melebihi kapasitas tipe.
  v_guests := v_adults + v_children;
  if v_capacity is not null and v_guests > v_capacity then
    return query select null::text, false,
      format('Jumlah tamu (%s) melebihi kapasitas (maks %s).', v_guests, v_capacity);
    return;
  end if;

  -- Cek bentrok booking aktif pada unit yang sama (cegah double booking).
  select count(*) into v_conflict
  from bookings b
  where b.unit_id = p_unit_id
    and b.status in ('pending','confirmed','checked_in')
    and b.check_in < p_check_out
    and p_check_in < b.check_out;
  if v_conflict > 0 then
    return query select null::text, false, 'Unit sudah terpesan pada tanggal tersebut.';
    return;
  end if;

  -- Cek blokir maintenance.
  select count(*) into v_conflict
  from availability_blocks bl
  where bl.unit_id = p_unit_id
    and bl.start_date <= p_check_out
    and p_check_in <= bl.end_date;
  if v_conflict > 0 then
    return query select null::text, false, 'Unit sedang tidak tersedia (maintenance).';
    return;
  end if;

  -- Hitung ULANG total di server (jangan percaya p_total dari client).
  v_total := calc_stay_total(v_type_id, p_check_in, p_check_out);
  if v_total is null or v_total <= 0 then
    return query select null::text, false, 'Tarif akomodasi belum tersedia. Hubungi pengelola.';
    return;
  end if;

  -- Buat customer.
  insert into customers (name, whatsapp, email)
  values (p_name, p_whatsapp, nullif(p_email, ''))
  returning id into v_cust_id;

  -- Kode unik DVL-YYYYMM-XXXX.
  v_code := 'DVL-' || to_char(now(), 'YYYYMM') || '-' ||
            lpad((floor(random()*9000)+1000)::int::text, 4, '0');

  insert into bookings (code, customer_id, unit_id, type_id, check_in, check_out,
                        adults, children, source, total_price, status, notes)
  values (v_code, v_cust_id, p_unit_id, v_type_id, p_check_in, p_check_out,
          v_adults, v_children, 'website', v_total, 'pending', nullif(p_notes,''));

  return query select v_code, true, 'OK';
end;
$$;

grant execute on function create_website_booking(text, uuid, text, text, text, date, date, int, int, numeric, text) to anon;

-- -------------------------------------------------------------
-- BUG-008: Samakan nama brand di DB. "Villa DVIELLA" -> "Villa d'Viella".
-- (Website membaca name dari DB via accommodations-db.js.)
-- -------------------------------------------------------------
update accommodation_types set name = 'Villa d''Viella'
  where slug = 'villa' and name <> 'Villa d''Viella';

-- -------------------------------------------------------------
-- BUG-005: Cegah booking BARU tanpa unit_id.
-- CONSTRAINT dibuat NOT VALID agar baris lama (unit_id null) TIDAK
-- diblokir / dihapus; hanya INSERT & UPDATE baru yang divalidasi.
-- Pemilik dapat memperbaiki baris lama lalu VALIDATE belakangan.
-- -------------------------------------------------------------
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'chk_booking_has_unit'
  ) then
    alter table bookings
      add constraint chk_booking_has_unit check (unit_id is not null) not valid;
  end if;
end $$;

-- Setelah tidak ada lagi booking AKTIF ber-unit_id NULL, aktifkan validasi:
--   alter table bookings validate constraint chk_booking_has_unit;
-- Catatan: 2 baris NULL lama (DVL-202612-9502, DVL-202612-5410) adalah data
-- TESTING dan dihapus lewat cleanup-test-bookings.sql, BUKAN di-backfill.
-- Jalankan cleanup dulu, baru VALIDATE.

-- -------------------------------------------------------------
-- Verifikasi cepat (opsional, jalankan terpisah untuk cek):
--   select * from get_availability('villa');
--   select calc_stay_total((select id from accommodation_types where slug='villa'),
--                           current_date+7, current_date+9);
-- =============================================================
