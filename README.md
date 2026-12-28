# DVIELLA — Website Villa & Hotel

Website resmi DVIELLA (Villa & Hotel) di Kemiling, Bandar Lampung. Dibangun sesuai
PRD v1.1 — konsep **Luxury Minimalist**, bilingual (Indonesia/English), reservasi via WhatsApp.

Dibangun dengan **Next.js 14 (App Router)** + **Tailwind CSS**.

## Menjalankan

```bash
npm install
npm run dev      # mode pengembangan → http://localhost:3000
npm run build    # build produksi
npm start        # jalankan hasil build
```

Situs otomatis mengarahkan `/` ke `/id` (bahasa default). Bahasa Inggris di `/en`.

## Struktur Halaman (Fase 1 — Website Publik)

| Rute | Isi |
|------|-----|
| `/[locale]` | Homepage: Hero, About, **Villa (di atas)**, **Hotel (Kirana & Tedja)**, Gallery, Pricing, Availability, Testimonials, Location, CTA |
| `/[locale]/about` | Profil & cerita DVIELLA |
| `/[locale]/villa` | Detail Villa DVIELLA |
| `/[locale]/kirana` | Detail Kirana (menonjolkan **pool kecil**) |
| `/[locale]/tedja-family-room` | Detail Tedja Family Room |
| `/[locale]/reservation` | Form reservasi → ringkasan → WhatsApp |

## Yang harus diganti sebelum rilis (PRD bagian 14)

Semua data placeholder ditandai dengan komentar `PLACEHOLDER`.

1. **Nomor WhatsApp** → `lib/site-config.js` (`whatsappNumber`, format `628xxxxxxxxxx`).
2. **Alamat & Google Maps** → `lib/site-config.js` (`address`, `maps.embedSrc`, `maps.directionsUrl`).
3. **Foto asli** Villa, Kirana, Tedja → `lib/accommodations.js` (`images`). Saat ini memakai Unsplash.
4. **Deskripsi, kapasitas, kamar, fasilitas, aturan, harga** → `lib/accommodations.js`.
5. **Testimoni** → `lib/accommodations.js` (`testimonials`, hanya yang `approved: true` tampil).
6. **Logo & media sosial** → `lib/site-config.js` (`social`).

## Status implementasi

- **Reservasi dinamis (selesai):** kalender ketersediaan
  (`components/AvailabilityCalendar.jsx`) memakai data nyata dari Supabase
  via RPC `get_availability`. Booking online (cek ketersediaan, checkout DP,
  transfer/QRIS, upload bukti, lacak), validasi konflik di server, status
  booking, dan admin dashboard sudah ada. Tanggal dikelola terpisah per
  akomodasi (PRD 4.9).
- **Migrasi keamanan:** jalankan `supabase/fix-audit-security.sql` lalu ikuti
  `supabase/MIGRATION-GUIDE.md` untuk mengaktifkan validasi server penuh dan
  menutup akses baca `bookings` oleh anon.
- **Berikutnya (opsional):** payment gateway (Midtrans/Xendit), SEO lanjutan,
  analytics.

## Sesuai PRD

- Palet warna & font (Cormorant Garamond + Inter) di `tailwind.config.js`.
- Pesan WhatsApp otomatis menyertakan nama akomodasi (PRD bagian 6).
- Villa ditampilkan lebih dulu, lalu Hotel dengan dua kartu (PRD 4.1).
- Bilingual: pergantian bahasa mempertahankan halaman yang sedang dibuka.
- Gambar: lazy loading + format AVIF/WebP via `next/image`.
