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

## Catatan tentang Fase berikutnya (belum dibangun)

- **Fase 2 — Reservasi dinamis:** kalender ketersediaan saat ini adalah **pratinjau**
  (`components/AvailabilityCalendar.jsx`) dengan data demo. Integrasi Supabase
  (akomodasi, harga, reservasi, blocked_dates), validasi konflik di backend,
  status booking (Pending/Confirmed/Cancelled), dan admin dashboard menyusul.
  Tanggal dikelola **terpisah per akomodasi** sesuai PRD 4.9.
- **Fase 3:** manajemen testimonial, SEO lanjutan, optimasi performa, analytics.

## Sesuai PRD

- Palet warna & font (Cormorant Garamond + Inter) di `tailwind.config.js`.
- Pesan WhatsApp otomatis menyertakan nama akomodasi (PRD bagian 6).
- Villa ditampilkan lebih dulu, lalu Hotel dengan dua kartu (PRD 4.1).
- Bilingual: pergantian bahasa mempertahankan halaman yang sedang dibuka.
- Gambar: lazy loading + format AVIF/WebP via `next/image`.
