// =============================================================
// KONFIGURASI SITUS DVIELLA
// Ganti nilai placeholder di bawah dengan data asli dari pemilik.
// (Lihat PRD bagian 14: Informasi yang masih dibutuhkan.)
// =============================================================

export const siteConfig = {
  brand: "DVIELLA",
  tagline: {
    id: "Discover Dviella. Experience Comfort. Create Memories.",
    en: "Discover Dviella. Experience Comfort. Create Memories.",
  },

  // PLACEHOLDER — ganti dengan nomor WhatsApp reservasi asli.
  // Format internasional tanpa tanda "+" atau spasi, contoh: 628123456789
  whatsappNumber: "628000000000",

  // Alamat dari sumber publik; titik Maps final perlu dikonfirmasi pengelola.
  address: {
    id: "Jl. Raden Imba Kusuma, Gg. Rau, Beringin Raya, Kemiling, Bandar Lampung, Lampung",
    en: "Jl. Raden Imba Kusuma, Gg. Rau, Beringin Raya, Kemiling, Bandar Lampung, Lampung",
  },

  // Titik dari alamat publik; verifikasi koordinat pasti sebelum rilis.
  maps: {
    embedSrc:
      "https://www.google.com/maps?q=Beringin%20Raya,Kemiling,Bandar%20Lampung&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Beringin+Raya,Kemiling,Bandar+Lampung",
  },

  // PLACEHOLDER — akun media sosial (opsional).
  social: {
    instagram: "",
    facebook: "",
  },

  // Mata uang untuk tampilan harga.
  currency: "IDR",
};

// Membangun URL WhatsApp "click to chat" dengan pesan ter-encode.
export function buildWhatsAppUrl(message) {
  const num = siteConfig.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
