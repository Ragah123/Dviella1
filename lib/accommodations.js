// =============================================================
// DATA AKOMODASI (PLACEHOLDER)
// Struktur mengikuti rekomendasi model data PRD (bagian 9).
// Ganti deskripsi, kapasitas, fasilitas, harga, dan foto dengan
// data asli dari pemilik (PRD bagian 14).
//
// Foto saat ini memakai URL Unsplash sebagai placeholder.
// Ganti dengan foto asli (Supabase Storage / folder public) nanti.
// =============================================================

export const accommodations = [
  {
    slug: "villa",
    type: "villa", // villa | hotel
    name: "Villa DVIELLA",
    pool: false,
    // PLACEHOLDER
    capacity: 6,
    bedrooms: 3,
    description: {
      id: "Villa pribadi DVIELLA menghadirkan ruang yang lapang dan tenang untuk keluarga maupun kelompok. Desain minimalis yang hangat, privasi penuh, dan suasana yang nyaman. (Deskripsi, kapasitas, dan detail masih menunggu konfirmasi pemilik.)",
      en: "The private DVIELLA Villa offers spacious, quiet living for families and groups. A warm minimalist design, full privacy, and a comfortable atmosphere. (Description, capacity, and details pending owner confirmation.)",
    },
    facilities: {
      id: [
        "Ruang keluarga pribadi",
        "Dapur",
        "Kamar mandi dalam",
        "Area parkir",
        "Wi-Fi",
        "AC",
      ],
      en: [
        "Private living area",
        "Kitchen",
        "En-suite bathroom",
        "Parking area",
        "Wi-Fi",
        "Air conditioning",
      ],
    },
    rules: {
      id: [
        "Jam check-in/check-out menunggu konfirmasi pemilik",
        "Dilarang merokok di dalam ruangan",
        "Mohon menjaga ketenangan lingkungan",
      ],
      en: [
        "Check-in/check-out times pending owner confirmation",
        "No smoking indoors",
        "Please respect the quiet surroundings",
      ],
    },
    pricing: {
      // PLACEHOLDER (IDR)
      weekday: 1500000,
      weekend: 1800000,
      holiday: 2100000,
    },
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    ],
  },

  {
    slug: "kirana",
    type: "hotel",
    name: "Kirana",
    pool: true, // PRD: Kirana memiliki pool kecil
    // PLACEHOLDER
    capacity: 2,
    bedrooms: 1,
    description: {
      id: "Kirana adalah pilihan akomodasi hotel DVIELLA yang memiliki pool kecil pribadi. Cocok untuk pasangan atau tamu yang menginginkan suasana tenang dengan sentuhan eksklusif. (Detail kapasitas, fasilitas, dan harga menunggu konfirmasi pemilik.)",
      en: "Kirana is a DVIELLA hotel option featuring a small private pool. Ideal for couples or guests seeking a calm, exclusive stay. (Capacity, facilities, and pricing pending owner confirmation.)",
    },
    facilities: {
      id: [
        "Pool kecil pribadi",
        "AC",
        "Kamar mandi dalam",
        "Wi-Fi",
        "TV",
      ],
      en: [
        "Small private pool",
        "Air conditioning",
        "En-suite bathroom",
        "Wi-Fi",
        "TV",
      ],
    },
    rules: {
      id: [
        "Jam check-in/check-out menunggu konfirmasi pemilik",
        "Dilarang merokok di dalam kamar",
      ],
      en: [
        "Check-in/check-out times pending owner confirmation",
        "No smoking in the room",
      ],
    },
    pricing: {
      weekday: 850000,
      weekend: 1050000,
      holiday: 1250000,
    },
    images: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    ],
  },

  {
    slug: "tedja-family-room",
    type: "hotel",
    name: "Tedja Family Room",
    pool: false,
    // PLACEHOLDER
    capacity: 4,
    bedrooms: 1,
    description: {
      id: "Tedja Family Room dirancang untuk keluarga, dengan ruang yang lebih luas dan konfigurasi tempat tidur yang nyaman. (Konfigurasi tempat tidur, kapasitas, fasilitas, dan harga menunggu konfirmasi pemilik.)",
      en: "Tedja Family Room is designed for families, with a larger space and a comfortable bed configuration. (Bed configuration, capacity, facilities, and pricing pending owner confirmation.)",
    },
    facilities: {
      id: [
        "Ruang keluarga",
        "AC",
        "Kamar mandi dalam",
        "Wi-Fi",
        "TV",
        "Area parkir",
      ],
      en: [
        "Family space",
        "Air conditioning",
        "En-suite bathroom",
        "Wi-Fi",
        "TV",
        "Parking area",
      ],
    },
    rules: {
      id: [
        "Jam check-in/check-out menunggu konfirmasi pemilik",
        "Dilarang merokok di dalam kamar",
      ],
      en: [
        "Check-in/check-out times pending owner confirmation",
        "No smoking in the room",
      ],
    },
    pricing: {
      weekday: 950000,
      weekend: 1150000,
      holiday: 1350000,
    },
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&q=80",
    ],
  },
];

export function getAccommodation(slug) {
  return accommodations.find((a) => a.slug === slug);
}

export function getVilla() {
  return accommodations.filter((a) => a.type === "villa");
}

export function getHotels() {
  return accommodations.filter((a) => a.type === "hotel");
}

// Testimoni placeholder (PRD 4.10). Hanya tampilkan yang approved.
export const testimonials = [
  {
    name: "A. Pratama",
    rating: 5,
    accommodation: "Villa DVIELLA",
    approved: true,
    review: {
      id: "Tempatnya tenang dan bersih. Pelayanan ramah, cocok untuk keluarga.",
      en: "Quiet and clean. Friendly service, great for families.",
    },
  },
  {
    name: "R. Sari",
    rating: 5,
    accommodation: "Kirana",
    approved: true,
    review: {
      id: "Pool kecilnya jadi nilai tambah. Nyaman untuk berdua.",
      en: "The small pool is a lovely touch. Very comfortable for two.",
    },
  },
  {
    name: "D. Wijaya",
    rating: 4,
    accommodation: "Tedja Family Room",
    approved: true,
    review: {
      id: "Kamar luas, pas untuk keluarga kecil. Akan kembali lagi.",
      en: "Spacious room, perfect for a small family. We'll be back.",
    },
  },
];
