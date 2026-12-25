# DESIGN.md — d'Viella Lampung

Arah visual resmi website d'Viella. Dunia: **"Lampung Verandah"** —
peristirahatan tropis-modernis yang tenang dan terasa mahal, dengan
identitas warna brand d'Viella (cream/coral/terracotta/mustard) dan
aksen ornamen tapis Lampung.

> Sumber kebenaran produk ada di `PRODUCT.md`. File ini mengatur **tampilan**.

## Palette (token di tailwind.config.js)

Warna dari materi promosi resmi d'Viella. Dasar netral + satu aksen utama.

| Peran | Token | Hex | Pemakaian |
|---|---|---|---|
| Ground terang (utama) | `limewash` | `#FEEED4` | Latar cream halaman |
| Ground pendukung | `sand` | `#F7E3C4` | Bidang cream lebih pekat |
| Ground gelap | `canopy` | `#4E4A45` (+700/800/600) | Section inverse, footer, hero overlay |
| Aksen utama | `coral` / `sage` | `#F47755` | Highlight, hover |
| Tombol / aksen gelap | `terracotta` / `sage-dark` | `#9B3618` | CTA utama (booking), tombol |
| Highlight | `mustard` / `clay` / `sage-light` | `#F8C55C` | Sorotan hangat, garis tagline |
| Garis/ornamen | `brass` | `#9B3618` | Hairline, tapis |
| Teks di cream | `ink` | `#4E4A45` | Teks utama |
| Teks sekunder (cream) | `olivegray` | `#666233` | Teks pendukung (bukan abu netral) |
| Teks di gelap | `bone` | `#FEEED4` | Teks utama di canopy |
| Teks sekunder (gelap) | `ash` | `#C9BFA8` | Teks pendukung di canopy |

**Strategi warna:** Restrained — cream sebagai netral dasar, **terracotta satu aksen utama** di momen kunci (CTA, harga). Jangan sebar aksen ke semua elemen. Tidak ada gradient biru/ungu, tidak ada glow default.

## Tipografi

- **Display (judul):** **Spectral** (serif editorial, self-hosted) — weight 300/400/600/700. Alasan: karakter editorial hangat yang membedakan d'Viella dari situs hotel generik; bukan Inter/Geist default.
- **Body:** **Figtree** (grotesk bersih, self-hosted, variable).
- Kelas: `font-display` dan `font-body`. Ukuran display: `text-display-sm / display / display-lg` (clamp, maks ~6rem).
- **Aturan:** heading memimpin — **tidak ada eyebrow/pill label di atas H1**. Label caps halus (`caps-label`) hanya sebagai aksen inline, bukan kicker.

## Bentuk, kedalaman, radius

- Radius: kecil–sedang konsisten (`rounded-md`/`rounded-lg`); bukan semua pill.
- Shadow: penanda elevasi saja (mis. panel booking, kartu hover) — bukan bayangan di setiap elemen.
- Ornamen **tapis Lampung** (`TapisOrnament`): aksen sudut opacity rendah (brass/sage), bukan tekstur penuh halaman.

## Motion

- **MOTION dial: 1–2 (halus).** Satu grammar: **reveal-on-scroll sekali jalan** (fade + naik) via `Reveal`, plus hover (kartu terangkat, foto zoom).
- **Tidak ada loop abadi** (pulse/float tanpa henti).
- Hormati `prefers-reduced-motion` (sudah di globals.css + Reveal).
- Ease-out: `cubic-bezier(0.16, 1, 0.3, 1)`.

## Grounds & ritme

Section berselang: canopy (gelap) ↔ cream/sand (terang), mengikuti "turun dari naungan ke cahaya interior". Ritme spasi bervariasi, bukan seragam.

## Komponen kunci

- **CTA utama** = terracotta (`.btn-sage`), teks cream.
- **Kartu akomodasi**: crop editorial + nama di atas foto, hover lift.
- **Booking**: dua kolom (foto + form), stepper bernomor, panel berkedalaman.

## Yang HARUS dihindari (anti-slop)

- Gradient biru-ungu / glow radial di hero.
- Eyebrow pill di atas H1.
- Emoji sebagai dekorasi (ikon = SVG).
- Ikon sparkle/robot/AI-orb generik.
- Angka/testimoni palsu (pakai data asli: harga fix, ulasan tiket.com).
- Motion loop abadi.

## Aset & data

- Foto Villa: asli (`/images/villa/`). Foto Kirana & Tedja: **masih placeholder** — ganti dengan foto asli.
- QRIS & rekening: resmi d'Viella (di `lib/site-config.js`).
