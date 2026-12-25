-- =============================================================
-- RPC: lampirkan bukti bayar (DP) ke booking berdasarkan kode.
-- Anon memanggil ini setelah upload screenshot ke Storage.
-- Membuat baris payments (type=dp, status=pending) + proof_url.
-- Jalankan di Supabase → SQL Editor → Run.
-- =============================================================

create or replace function attach_payment_proof(
  p_code text,
  p_amount numeric,
  p_proof_url text,
  p_method text
)
returns table (ok boolean, message text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_booking_id uuid;
begin
  select id into v_booking_id from bookings where code = p_code;
  if v_booking_id is null then
    return query select false, 'Kode booking tidak ditemukan.';
    return;
  end if;

  insert into payments (booking_id, type, amount, method, proof_url, status, paid_at)
  values (v_booking_id, 'dp', p_amount, coalesce(p_method, 'transfer'), p_proof_url, 'pending', now());

  return query select true, 'OK';
end;
$$;

grant execute on function attach_payment_proof(text, numeric, text, text) to anon;
