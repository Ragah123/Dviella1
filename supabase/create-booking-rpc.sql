-- =============================================================
-- RPC aman untuk MEMBUAT booking dari website (anon).
-- Membuat customer + booking dalam satu transaksi, cek ketersediaan
-- unit di sisi server (cegah double booking), lalu kembalikan kode.
-- SECURITY DEFINER = jalan dgn hak pemilik, menembus RLS terkontrol.
-- Jalankan di Supabase → SQL Editor → Run.
-- =============================================================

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
begin
  -- Validasi tanggal
  if p_check_out <= p_check_in then
    return query select null::text, false, 'Tanggal check-out harus setelah check-in.';
    return;
  end if;

  select id into v_type_id from accommodation_types where slug = p_type_slug;
  if v_type_id is null then
    return query select null::text, false, 'Akomodasi tidak ditemukan.';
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
          coalesce(p_adults,1), coalesce(p_children,0), 'website', p_total, 'pending', nullif(p_notes,''));

  return query select v_code, true, 'OK';
end;
$$;

grant execute on function create_website_booking(text, uuid, text, text, text, date, date, int, int, numeric, text) to anon;
