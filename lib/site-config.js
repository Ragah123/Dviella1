// =============================================================
// KONFIGURASI SITUS d'Viella
// Ganti nilai placeholder di bawah dengan data asli dari pemilik.
// (Lihat PRD bagian 14: Informasi yang masih dibutuhkan.)
// =============================================================

export const siteConfig = {
  brand: "d'Viella",
  tagline: {
    id: "Discover Dviella. Experience Comfort. Create Memories.",
    en: "Discover Dviella. Experience Comfort. Create Memories.",
  },

  // Nomor WhatsApp booking resmi d'Viella: 0878-9222-8885
  whatsappNumber: "6287892228885",

  // Alamat dari sumber publik; titik Maps final perlu dikonfirmasi pengelola.
  address: {
    id: "d'Viella Lampung, Jl. Raden Imba Kusuma Gg. Rau, Beringin Raya, Kec. Kemiling, Kota Bandar Lampung, Lampung 35156",
    en: "d'Viella Lampung, Jl. Raden Imba Kusuma Gg. Rau, Beringin Raya, Kec. Kemiling, Kota Bandar Lampung, Lampung 35156",
  },

  // Peta mengarah ke nama tempat "d'Viella Lampung" + alamat lengkap.
  maps: {
    embedSrc:
      "https://www.google.com/maps?q=d'Viella%20Lampung%2C%20Jl.%20Raden%20Imba%20Kusuma%20Gg.%20Rau%2C%20Beringin%20Raya%2C%20Kemiling%2C%20Bandar%20Lampung%2035156&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=d'Viella%20Lampung%2C%20Jl.%20Raden%20Imba%20Kusuma%20Gg.%20Rau%2C%20Beringin%20Raya%2C%20Kemiling%2C%20Bandar%20Lampung%2035156",
  },

  // PLACEHOLDER — akun media sosial (opsional).
  social: {
    instagram: "",
    facebook: "",
  },

  // Mata uang untuk tampilan harga.
  currency: "IDR",

  // Rekening transfer DP (resmi d'Viella).
  bank: {
    name: "Bank Mandiri",
    account: "1140505169998",
    holder: "a.n. HAIRIWIRA USMAN",
  },
  // QRIS statis resmi (DVIELLA LAMPUNG). Scan → bayar → konfirmasi manual.
  qrisImage: "/images/pay/qris-dviella.jpg",
  // Batas waktu bayar DP (jam) — kebijakan pemilik, placeholder.
  paymentDeadlineHours: 24,
};

// Membangun URL WhatsApp "click to chat" dengan pesan ter-encode.
export function buildWhatsAppUrl(message) {
  const num = siteConfig.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

// Prefix basePath untuk aset lokal (foto, dll) di produksi (GitHub Pages
// di sub-path /Dviella1). next/image tidak menambah basePath pada string
// src otomatis, jadi path lokal harus dibungkus helper ini.
// Harus sama dengan basePath di next.config.js.
export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/Dviella1" : "";

export function assetPath(path) {
  if (!path) return path;
  // Biarkan URL absolut (http/https) apa adanya.
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
