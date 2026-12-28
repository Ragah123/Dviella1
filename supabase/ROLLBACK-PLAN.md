# Rollback Plan — Migrasi Audit d'Viella

Rencana pemulihan bila migrasi `fix-audit-security.sql` menimbulkan masalah.
Semua langkah di bawah dijalankan manual di Supabase SQL Editor oleh pemilik.

## Ringkasan risiko & pemulihan

| Perubahan migrasi | Gejala bila bermasalah | Rollback |
|---|---|---|
| `revoke select on bookings from anon` | Fitur publik yang bergantung baca `bookings` langsung gagal | Jalankan R1 (kembalikan grant + policy lama) |
| `get_availability` / `calc_stay_total` | Error pemanggilan fungsi | Fungsi baru; cukup abaikan atau R2 (drop fungsi) |
| `create_website_booking` baru | Booking web menolak input yang seharusnya valid, atau "Tarif belum tersedia" | R3 (kembalikan versi lama dari `supabase/create-booking-rpc.sql`) |
| `update ... 'Villa d''Viella'` | Nama tampil salah | R4 (set balik nama lama) |
| `chk_booking_has_unit` (NOT VALID) | Admin gagal INSERT booking valid (seharusnya tidak) | R5 (drop constraint) |

> Catatan: migrasi TIDAK menghapus/mengubah data booking, payments, atau
> customers. Rollback di bawah murni mengembalikan fungsi/policy/constraint,
> tanpa menyentuh data pelanggan.

---

## R1 — Kembalikan akses baca bookings lama (TIDAK disarankan; membuka BUG-002)
```sql
grant select on bookings to anon;
drop policy if exists "anon_read_bookings_availability" on bookings;
create policy "anon_read_bookings_availability" on bookings
  for select to anon
  using (status in ('pending','confirmed','checked_in'));
```
Gunakan hanya sebagai darurat sementara; segera perbaiki penyebab lalu
jalankan ulang migrasi (ini mengembalikan kebocoran data).

## R2 — Drop fungsi ketersediaan (bila ingin bersih)
```sql
drop function if exists get_availability(text);
drop function if exists calc_stay_total(uuid, date, date);
```

## R3 — Kembalikan create_website_booking versi lama
Salin SELURUH isi `supabase/create-booking-rpc.sql` (versi sebelum audit)
dan Run. Itu meng-`create or replace` fungsi ke perilaku lama.
> Konsekuensi: validasi harga/kapasitas/tanggal server hilang lagi (BUG-001/007).

## R4 — Kembalikan nama villa lama
```sql
update accommodation_types set name = 'Villa DVIELLA'
  where slug = 'villa';
```

## R5 — Drop constraint unit wajib
```sql
alter table bookings drop constraint if exists chk_booking_has_unit;
```

---

## Rollback kode (frontend)

Semua perubahan frontend ada di branch `fix/audit-16-bugs` dan BELUM di-merge
ke `main`. Rollback = tidak merge, atau bila sudah merge:

```bash
# Lihat commit merge, lalu:
git revert -m 1 <commit-merge>
git push origin main   # Actions akan build & deploy versi sebelum fix
```

Karena `main` tetap di commit `24bbe5f` (versi lama) sampai Anda setuju merge,
rollback frontend paling aman adalah cukup TIDAK merge.

## Urutan rollback penuh (darurat)
1. R3 (kembalikan RPC booking) — paling berdampak ke pengguna.
2. R5 (drop constraint) bila admin terblokir.
3. R1 hanya bila fitur publik benar-benar rusak (ingat: buka BUG-002).
4. R4, R2 opsional (kosmetik/bersih-bersih).
5. Frontend: jangan merge / `git revert`.
