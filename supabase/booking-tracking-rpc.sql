-- =============================================================
-- RPC aman untuk Booking Tracking (PRD 6.11).
-- Pelanggan input kode booking + no WhatsApp; fungsi memvalidasi
-- keduanya dan hanya mengembalikan booking yang cocok.
-- SECURITY DEFINER = berjalan dgn hak pemilik, menembus RLS secara terkontrol.
-- Jalankan di Supabase → SQL Editor → Run.
-- =============================================================

create or replace function track_booking(p_code text, p_whatsapp text)
returns table (
  code text,
  guest_name text,
  accommodation text,
  check_in date,
  check_out date,
  adults int,
  children int,
  total_price numeric,
  status text,
  paid numeric,
  remaining numeric
)
language sql
security definer
set search_path = public
as $$
  select
    b.code,
    c.name as guest_name,
    t.name as accommodation,
    b.check_in,
    b.check_out,
    b.adults,
    b.children,
    b.total_price,
    b.status::text,
    coalesce((select sum(p.amount) from payments p where p.booking_id = b.id and p.status = 'verified'), 0) as paid,
    b.total_price - coalesce((select sum(p.amount) from payments p where p.booking_id = b.id and p.status = 'verified'), 0) as remaining
  from bookings b
  join customers c on c.id = b.customer_id
  left join accommodation_types t on t.id = b.type_id
  where b.code = p_code
    and c.whatsapp = p_whatsapp;
$$;

-- Izinkan anon memanggil fungsi ini.
grant execute on function track_booking(text, text) to anon;
