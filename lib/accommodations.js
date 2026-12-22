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
    pool: true, // infinity pool
    poolLabel: { id: "Infinity pool", en: "Infinity pool" },
    // Kapasitas masih menunggu konfirmasi pengelola.
    capacity: 5,
    bedrooms: 5,
    description: {
      id: "Villa pribadi d'Viella di kawasan perbukitan Kemiling, dengan panorama Kota Bandar Lampung dan city light. Ruang yang lapang untuk keluarga maupun gathering, dilengkapi infinity pool dan area rooftop. (Jumlah tamu dan detail akhir masih menunggu konfirmasi pengelola.)",
      en: "The private d'Viella Villa sits on the Kemiling hills, overlooking Bandar Lampung and its city lights. Spacious living for families and gatherings, with an infinity pool and rooftop area. (Guest capacity and final details pending owner confirmation.)",
    },
    facilities: {
      id: [
        "Lima kamar tidur",
        "Infinity swimming pool",
        "Ruang keluarga",
        "Kitchen set",
        "Karaoke & Smart TV",
        "Area rooftop",
        "Area BBQ",
        "PlayStation 3",
      ],
      en: [
        "Five bedrooms",
        "Infinity swimming pool",
        "Living room",
        "Kitchen set",
        "Karaoke & Smart TV",
        "Rooftop area",
        "BBQ area",
        "PlayStation 3",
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
    // Foto asli Villa d'Viella (villa-1 landscape = cover).
    images: [
      "/images/villa/villa-1.jpg",
      "/images/villa/villa-9.jpg",
      "/images/villa/villa-4.jpg",
      "/images/villa/villa-6.jpg",
      "/images/villa/villa-7.jpg",
      "/images/villa/villa-8.jpg",
      "/images/villa/villa-10.jpg",
      "/images/villa/villa-3.jpg",
      "/images/villa/villa-5.jpg",
      "/images/villa/villa-2.jpg",
    ],
  },

  {
    slug: "kirana",
    type: "hotel",
    name: "Kirana",
    pool: true, // PRD: Kirana memiliki pool kecil
    poolLabel: { id: "Private mini pool", en: "Private mini pool" },
    // PLACEHOLDER
    capacity: 2,
    bedrooms: 1,
    description: {
      id: "Kirana adalah pilihan akomodasi hotel d'Viella dengan private mini pool dan gazebo pribadi. Cocok untuk pasangan atau tamu yang menginginkan suasana tenang dengan sentuhan eksklusif. (Kapasitas dan harga menunggu konfirmasi pengelola.)",
      en: "Kirana is a d'Viella hotel option with a private mini pool and a private gazebo. Ideal for couples or guests seeking a calm, exclusive stay. (Capacity and pricing pending owner confirmation.)",
    },
    facilities: {
      id: [
        "Private mini pool",
        "Gazebo pribadi",
        "Tempat tidur ukuran king",
        "AC",
        "Kamar mandi dalam",
        "Wi-Fi",
        "TV",
      ],
      en: [
        "Private mini pool",
        "Private gazebo",
        "King-size bed",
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
      id: "Tedja Family Room dirancang untuk keluarga, dengan area teras yang menghadap panorama Kota Bandar Lampung. (Nama resmi, kapasitas, dan harga menunggu konfirmasi pengelola.)",
      en: "Tedja Family Room is designed for families, with a terrace overlooking the Bandar Lampung city view. (Official name, capacity, and pricing pending owner confirmation.)",
    },
    facilities: {
      id: [
        "Teras dengan pemandangan kota",
        "Tempat tidur ukuran queen",
        "AC",
        "Kamar mandi dalam",
        "Wi-Fi",
        "TV",
        "Area parkir",
      ],
      en: [
        "Terrace with city view",
        "Queen-size bed",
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
