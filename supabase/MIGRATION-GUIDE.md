# Panduan Migrasi & Verifikasi — d'Viella (branch `fix/audit-16-bugs`)

Dokumen ini memandu Anda (pemilik, akses penuh Supabase) menjalankan migrasi
keamanan audit secara bertahap dan aman. **Agent tidak menjalankan SQL produksi.**

Prinsip: tidak ada `DROP TABLE`, tidak ada `DELETE`, tidak menebak unit.
Semua perintah tulis memakai `WHERE` spesifik.

---

## 0. Sebelum mulai — backup

Supabase menyimpan backup otomatis (harian pada paket berbayar). Untuk aman:

1. Dashboard Supabase → **Database → Backups** → pastikan ada backup terbaru,
   atau buat backup manual bila tersedia di paket Anda.
2. Alternatif ringan: ekspor tabel penting via **Table Editor → Export CSV**
   untuk `bookings`, `customers`, `payments` (sebagai arsip, bukan pengganti backup).

Jangan lanjut sebelum ada titik pulih.

---

## 1. Pemeriksaan data (READ-ONLY) — jalankan dulu, jangan ubah apa pun

Buka **SQL Editor** → tempel → Run. Semua query ini hanya membaca.

### 1a. Lihat 2 booking lama tanpa unit
```sql
select code, unit_id, type_id, check_in, check_out, adults, children,
       total_price, status, source, notes
from bookings
where code in ('DVL-202612-9502','DVL-202612-5410');
```
Harapan: keduanya `villa`, `unit_id` NULL, status `pending`. Tanggal overlap
(23->25 dan 23->24 Des 2026) pada unit villa yang sama.

### 1b. Lihat 3 booking TEST audit + CEK PEMBAYARAN TERKAIT
```sql
select b.code, b.status, b.notes,
       count(p.id) as jumlah_pembayaran,
       coalesce(sum(p.amount),0) as total_pembayaran
from bookings b
left join payments p on p.booking_id = b.id
where b.code in ('DVL-202612-6228','DVL-202612-5444','DVL-202612-2013')
group by b.code, b.status, b.notes;
```
Harapan: `jumlah_pembayaran = 0`. **Jika ada pembayaran, JANGAN hapus** —
laporkan dulu. Hapus hanya bila sudah dipastikan data uji.

> Pemilik telah mengonfirmasi KELIMA booking (termasuk DVL-202612-9502 &
> DVL-202612-5410) adalah DATA TESTING. Cleanup disediakan sebagai skrip
> terpisah `cleanup-test-bookings.sql` (verifikasi-dulu, baru hapus, dalam
> transaksi yang bisa di-rollback). Karena 2 booking NULL itu dihapus
> (bukan di-backfill), `backfill-old-bookings.sql` menjadi USANG.

---

## 1.5 Cleanup 5 booking testing — `cleanup-test-bookings.sql`

Lakukan SEBELUM migrasi utama agar tidak ada lagi booking ber-unit_id NULL
saat constraint divalidasi.

1. SQL Editor → jalankan **Langkah 1 (read-only)** di file itu; pastikan hasil
   sesuai (idealnya `jumlah_payment = 0`).
2. Jalankan **Langkah 2** (hapus 5 booking; payment terkait ikut via cascade).
   Pastikan "DELETE 5"; jika bukan, `rollback;`.
3. Jalankan **Langkah 3** (hapus 5 customer uji orphan) — opsional tapi rapi.
4. Jalankan **Langkah 4** (verifikasi: sisa = 0).

---

## 2. Jalankan migrasi utama — `fix-audit-security.sql`

File idempotent (aman diulang). Jalankan **seluruh isi file sekali**:

1. SQL Editor → **New query**.
2. Salin SELURUH isi `supabase/fix-audit-security.sql`.
3. **Run**.
4. Pastikan tidak ada baris merah (error). NOTICE/berhasil = normal.

### Dampak tiap bagian (poin 3)

| Bagian | Perubahan | Dampak produksi | Risiko |
|---|---|---|---|
| `revoke select on bookings from anon` + `drop policy` | anon tak bisa lagi baca tabel `bookings` | Kebocoran data (BUG-002) tertutup. Website TIDAK lagi query tabel ini langsung — sudah pakai RPC. | Rendah. Jika ada klien lama yang masih SELECT bookings, akan gagal; website versi branch sudah tidak. |
| `create function get_availability` | Fungsi baru `security definer`, hanya kembalikan `unit_id, check_in, check_out` booking aktif | Kalender & cek ketersediaan tetap jalan, tanpa membuka data pribadi | Rendah. Fungsi baru, tidak mengubah data. |
| `create function calc_stay_total` | Fungsi baru hitung total dari `price_rules` | Dipakai server untuk menghitung ulang harga | Rendah. Hanya membaca `price_rules`. |
| `create or replace create_website_booking` | Ganti isi RPC booking dgn validasi penuh (harga server, kapasitas, tanggal lampau, unit valid) | Booking web menolak input tidak valid (BUG-001/007). Harga yang DISIMPAN = hitungan server. | Sedang. Jika `price_rules` tipe tertentu kosong, booking tipe itu ditolak dgn pesan "Tarif belum tersedia". Pastikan harga lengkap (sudah benar sesuai audit). |
| `update accommodation_types ... 'Villa d''Viella'` | Ubah 1 baris nama villa | Brand konsisten (BUG-008). Hanya menyentuh slug `villa`. | Rendah. `WHERE slug='villa'`. |
| `add constraint chk_booking_has_unit ... not valid` | Tambah constraint, TIDAK validasi baris lama | Booking BARU wajib `unit_id`. Baris lama NULL tidak diblokir/dihapus. | Rendah. `NOT VALID` sengaja agar data lama aman. |

> Catatan: `create_website_booking` baru TETAP menerima argumen `p_total`
> demi kompatibilitas tanda tangan fungsi (client lama tak error), tetapi
> nilai yang disimpan selalu hasil `calc_stay_total` (server-authoritative).

---

## 3. ~~Backfill 2 booking lama~~ — TIDAK DIPERLUKAN

Pemilik mengonfirmasi 2 booking NULL (9502, 5410) adalah data testing, jadi
dihapus di Langkah 1.5 (bukan di-backfill). `backfill-old-bookings.sql` usang.
Lewati bagian ini dan lanjut ke validasi constraint.

---

## 4. Validasi constraint (poin 7) — langkah TERAKHIR

Setelah **tidak ada lagi** booking berstatus aktif dengan `unit_id` NULL:

### 4a. Pastikan bersih (read-only)
```sql
select code, status, unit_id from bookings
where unit_id is null
  and status in ('pending','confirmed','checked_in','checked_out');
```
Harus mengembalikan **0 baris**. (Booking `cancelled` dengan unit NULL boleh
dibiarkan; mereka tidak memengaruhi ketersediaan.)

> Jika masih ada baris aktif NULL, constraint `VALIDATE` akan GAGAL. Perbaiki
> dulu via backfill/pembatalan.

### 4b. Aktifkan validasi penuh
```sql
alter table bookings validate constraint chk_booking_has_unit;
```
Setelah ini, PostgreSQL menjamin tidak ada booking (lama maupun baru) dengan
`unit_id` NULL yang lolos. Catatan: `check` constraint PostgreSQL mengizinkan
NULL hanya jika ekspresi tidak FALSE; karena `unit_id is not null` bernilai
FALSE saat NULL, VALIDATE akan menolak baris NULL apa pun — maka 4a wajib
bersih lebih dulu, termasuk pertimbangkan baris `cancelled` NULL (ubah
statusnya atau beri unit bila VALIDATE menolaknya).

---

## 5. Checklist verifikasi pasca-migrasi (poin 8)

Jalankan di SQL Editor (DB) dan lapor ke agent untuk regression sisi web.

### DB — fungsi & keamanan
- [ ] `select * from get_availability('villa');` → jalan, hanya 3 kolom.
- [ ] `select * from get_availability('kirana');` → jalan.
- [ ] `select calc_stay_total((select id from accommodation_types where slug='villa'), current_date+7, current_date+9);` → angka > 0 wajar.
- [ ] anon TIDAK bisa baca bookings langsung (uji dari web/agent, bukan SQL Editor).
- [ ] `select name from accommodation_types where slug='villa';` → `Villa d'Viella`.
- [ ] `select conname, convalidated from pg_constraint where conname='chk_booking_has_unit';` → ada; `convalidated` = `f` sebelum langkah 4b, `t` sesudah.

### DB — integritas
- [ ] 0 baris dari query 4a (tidak ada booking aktif unit NULL).
- [ ] Booking TEST sudah ditangani sesuai keputusan (cek 1b dulu).

### Web (agent bantu setelah Anda konfirmasi migrasi sukses)
- [ ] Cek ketersediaan villa/kirana/tedja di `/booking` → memakai data nyata.
- [ ] Buat booking valid (TEST) → sukses, harga = hitungan server.
- [ ] Harga negatif / tamu > kapasitas / tanggal lampau → DITOLAK server.
- [ ] Double-book unit+tanggal sama → DITOLAK.
- [ ] anon `select total_price from bookings` → DITOLAK (401).
- [ ] Lacak booking (kode + WA) → tetap jalan.
- [ ] Upload bukti bayar → tetap jalan; status TIDAK auto-lunas.
- [ ] Kalender homepage → tampil data nyata (bukan error/DEMO).

---

## 6. Setelah semua lolos & Anda setuju

1. Konfirmasi ke agent: "migrasi sukses, lanjut regression".
2. Agent jalankan regression end-to-end terhadap DB yang sudah termigrasi.
3. Setelah semua PASS dan Anda menyetujui eksplisit: merge
   `fix/audit-16-bugs` → `main`, GitHub Actions build & deploy.
4. Verifikasi akhir di `https://ragah123.github.io/Dviella1/id/`.

**Agent tidak akan merge/deploy tanpa persetujuan eksplisit Anda.**
