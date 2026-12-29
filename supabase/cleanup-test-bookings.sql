-- =============================================================
-- CLEANUP 5 BOOKING TESTING (data uji dari audit, bukan reservasi nyata).
-- Pemilik mengonfirmasi kelimanya adalah data testing.
--
-- JANGAN JALANKAN membabi buta. Ikuti urutan: VERIFIKASI (read-only) dulu,
-- baru DELETE. Semua perintah tulis ber-WHERE ketat pada 5 kode/id ini saja.
-- TIDAK menyentuh booking/pelanggan lain.
--
-- Kode & id (hasil pemeriksaan read-only, 28 Des):
--   DVL-202612-9502  id d96970bd-c064-4bfc-b30e-2e7a9d53fb30  cust b780b1b3-...
--   DVL-202612-5410  id 4dc08eb5-39de-4f3e-89e7-124ed3bc6ecc  cust 97764d35-...
--   DVL-202612-6228  id d02add4d-bed1-4f79-9199-b998b8237331  cust 9bc80690-...
--   DVL-202612-5444  id b5c2e942-b2a5-4cdc-a609-4c621b482dd5  cust 6610b1c4-...
--   DVL-202612-2013  id 2e508be9-b984-49bd-9179-6146c7ea2cd4  cust 6c47a0da-...
--
-- Relasi FK terdampak:
--   payments.booking_id -> bookings(id) ON DELETE CASCADE
--     => menghapus booking AKAN ikut menghapus payment terkait (cascade).
--   bookings.customer_id -> customers(id) (tanpa cascade)
--     => customer uji menjadi orphan; dihapus terpisah di Langkah 3.
-- =============================================================

-- -------------------------------------------------------------
-- LANGKAH 1 (WAJIB, READ-ONLY): verifikasi kelima booking + cek payment.
-- Jalankan ini LEBIH DAHULU. Pastikan hasilnya sesuai harapan.
-- -------------------------------------------------------------
-- 1a. Booking + jumlah payment terkait + total nominal:
select b.code, b.status, b.source, b.notes,
       count(p.id)            as jumlah_payment,
       coalesce(sum(p.amount),0) as total_nominal_payment
from bookings b
left join payments p on p.booking_id = b.id
where b.code in (
  'DVL-202612-9502','DVL-202612-5410','DVL-202612-6228',
  'DVL-202612-5444','DVL-202612-2013'
)
group by b.code, b.status, b.source, b.notes
order by b.code;

-- 1b. Rincian payment (jika ada) untuk inspeksi manual sebelum hapus:
select p.id, p.booking_id, b.code, p.type, p.amount, p.method,
       p.status, p.proof_url, p.paid_at
from payments p
join bookings b on b.id = p.booking_id
where b.code in (
  'DVL-202612-9502','DVL-202612-5410','DVL-202612-6228',
  'DVL-202612-5444','DVL-202612-2013'
);

-- KEPUTUSAN:
--  * Jika SEMUA baris 1a menunjukkan jumlah_payment = 0 → aman lanjut DELETE
--    (tidak ada data pembayaran yang hilang).
--  * Jika ADA payment: itu juga buatan uji (bukti upload saat tes). Tetapi
--    JANGAN hapus sampai pemilik mengonfirmasi payment itu memang uji.
--    Baru setelah dikonfirmasi, cascade akan menghapusnya bersama booking.

-- -------------------------------------------------------------
-- LANGKAH 2 (SETELAH verifikasi): hapus kelima booking.
-- Payment terkait (jika ada) ikut terhapus via ON DELETE CASCADE.
-- Dibungkus transaksi agar bisa di-ROLLBACK bila jumlah tak sesuai.
-- -------------------------------------------------------------
-- begin;
--
--   -- (opsional, tegas) hapus payment uji lebih dulu secara eksplisit:
--   -- delete from payments
--   --  where booking_id in (
--   --    select id from bookings where code in (
--   --      'DVL-202612-9502','DVL-202612-5410','DVL-202612-6228',
--   --      'DVL-202612-5444','DVL-202612-2013'));
--
--   delete from bookings
--    where code in (
--      'DVL-202612-9502','DVL-202612-5410','DVL-202612-6228',
--      'DVL-202612-5444','DVL-202612-2013');
--   -- Harap "DELETE 5". Jika bukan 5, jalankan: rollback;
--
-- commit;   -- jalankan HANYA bila jumlah terhapus = 5

-- -------------------------------------------------------------
-- LANGKAH 3 (opsional, rapikan): hapus 5 customer uji yang kini orphan.
-- Hanya customer milik 5 booking uji; dibatasi id spesifik.
-- -------------------------------------------------------------
-- begin;
--   delete from customers
--    where id in (
--      'b780b1b3-e58c-4857-8d61-f3667c00b4b5',
--      '97764d35-8b76-41dd-a0e9-e09eb5e402d5',
--      '9bc80690-6f64-44ae-8656-712c83be56de',
--      '6610b1c4-835c-4d05-a13b-16bebf24c4c1',
--      '6c47a0da-c853-430e-9a2c-a8b4873d1719'
--    )
--    -- jaga-jaga: pastikan tak ada booking lain yang masih memakainya
--    and id not in (select customer_id from bookings where customer_id is not null);
--   -- Harap "DELETE 5".
-- commit;

-- -------------------------------------------------------------
-- LANGKAH 4 (VERIFIKASI pasca-hapus, read-only):
-- -------------------------------------------------------------
-- select count(*) as sisa_booking_uji from bookings
--  where code in ('DVL-202612-9502','DVL-202612-5410','DVL-202612-6228',
--                 'DVL-202612-5444','DVL-202612-2013');            -- harap 0
-- select count(*) as sisa_customer_uji from customers
--  where id in ('b780b1b3-e58c-4857-8d61-f3667c00b4b5',
--               '97764d35-8b76-41dd-a0e9-e09eb5e402d5',
--               '9bc80690-6f64-44ae-8656-712c83be56de',
--               '6610b1c4-835c-4d05-a13b-16bebf24c4c1',
--               '6c47a0da-c853-430e-9a2c-a8b4873d1719');           -- harap 0
-- =============================================================
