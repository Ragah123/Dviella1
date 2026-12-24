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
    capacity: 25, // maksimal 1–25 orang (menginap maupun tidak)
    bedrooms: 5,
    description: {
      id: "Villa pribadi d'Viella di perbukitan Kemiling, dengan panorama Kota Bandar Lampung dan city light. Lima kamar ber-AC, infinity pool, dan rooftop garden — lapang untuk keluarga besar maupun gathering hingga 25 orang. Seluruh fasilitas bersifat private.",
      en: "The private d'Viella Villa sits on the Kemiling hills, overlooking Bandar Lampung and its city lights. Five air-conditioned bedrooms, an infinity pool, and a rooftop garden — spacious for large families or gatherings of up to 25. All facilities are private.",
    },
    facilities: {
      id: [
        "5 kamar tidur ber-AC, kamar mandi dalam",
        "Infinity swimming pool",
        "Rooftop garden",
        "Living room",
        "Karaoke & Smart TV 65 inci",
        "PlayStation 3",
        "Kitchen set & peralatan masak",
        "Alat grill & fasilitas gas",
        "Garasi",
        "Air galon",
      ],
      en: [
        "5 air-conditioned bedrooms, en-suite",
        "Infinity swimming pool",
        "Rooftop garden",
        "Living room",
        "Karaoke & 65-inch Smart TV",
        "PlayStation 3",
        "Kitchen set & cookware",
        "Grill & gas facilities",
        "Garage",
        "Drinking water",
      ],
    },
    bedConfig: {
      id: "3 King (180×200), 2 Queen (160×200), 2 Extra Bed (90×200)",
      en: "3 King (180×200), 2 Queen (160×200), 2 Extra Bed (90×200)",
    },
    rules: {
      id: [
        "Check-in 14.00 WIB, check-out 12.00 WIB",
        "Kapasitas maksimal 25 orang; biaya tambahan di atas 25 orang",
        "Arang/gas portable tidak termasuk",
        "Pengeras suara outdoor maksimal pukul 22.30",
      ],
      en: [
        "Check-in 2 PM, check-out 12 PM (WIB)",
        "Max 25 guests; surcharge applies beyond 25",
        "Charcoal/portable gas not included",
        "Outdoor speakers until 10:30 PM at the latest",
      ],
    },
    pricing: {
      // Senin–Kamis / Jumat–Minggu / Sabtu & malam libur
      weekday: 3000000,
      weekend: 3500000,
      holiday: 4000000,
    },
    // Foto asli Villa d'Viella (villa-1 landscape = cover).
    images: [
      "/images/villa/villa-1.jpg",
      "/images/villa/villa-11.jpg",
      "/images/villa/villa-12.jpg",
      "/images/villa/villa-9.jpg",
      "/images/villa/villa-13.jpg",
      "/images/villa/villa-4.jpg",
      "/images/villa/villa-14.jpg",
      "/images/villa/villa-6.jpg",
      "/images/villa/villa-15.jpg",
      "/images/villa/villa-7.jpg",
      "/images/villa/villa-16.jpg",
      "/images/villa/villa-8.jpg",
      "/images/villa/villa-17.jpg",
      "/images/villa/villa-18.jpg",
      "/images/villa/villa-19.jpg",
      "/images/villa/villa-10.jpg",
      "/images/villa/villa-20.jpg",
      "/images/villa/villa-3.jpg",
      "/images/villa/villa-21.jpg",
      "/images/villa/villa-22.jpg",
      "/images/villa/villa-5.jpg",
      "/images/villa/villa-23.jpg",
      "/images/villa/villa-2.jpg",
    ],
  },

  {
    slug: "kirana",
    type: "hotel",
    name: "Kirana",
    pool: true, // PRD: Kirana memiliki pool kecil
    poolLabel: { id: "Private mini pool", en: "Private mini pool" },
    capacity: 2, // maksimal 2 dewasa & anak
    bedrooms: 1,
    description: {
      id: "Kirana adalah tipe cottage d'Viella — empat kamar dalam satu blok di posisi paling atas, masing-masing dengan private mini pool dan gazebo menghadap city light. Cocok untuk pasangan yang menginginkan suasana tenang dan privat.",
      en: "Kirana is a d'Viella cottage type — four rooms in one block at the highest point, each with a private mini pool and a gazebo facing the city lights. Ideal for couples seeking a calm, private stay.",
    },
    facilities: {
      id: [
        "Private mini pool",
        "Gazebo pribadi",
        "City light view",
        "AC",
        "Smart TV 40 inci",
        "Mini kulkas",
        "Water heater",
        "Wi-Fi",
        "Amenities standar hotel",
      ],
      en: [
        "Private mini pool",
        "Private gazebo",
        "City light view",
        "Air conditioning",
        "40-inch Smart TV",
        "Mini fridge",
        "Water heater",
        "Wi-Fi",
        "Hotel-standard amenities",
      ],
    },
    rules: {
      id: [
        "Check-in 14.00 WIB, check-out 12.00 WIB",
        "Kapasitas maksimal 2 orang (dewasa & anak)",
        "Harga belum termasuk sarapan",
        "Tidak diperbolehkan menggunakan fasilitas khusus Villa",
      ],
      en: [
        "Check-in 2 PM, check-out 12 PM (WIB)",
        "Max 2 guests (adults & children)",
        "Breakfast not included",
        "Villa-only facilities are not accessible",
      ],
    },
    pricing: {
      // Weekday / Weekend (Jumat–Sabtu) & malam libur. Tidak ada tarif hari libur terpisah.
      weekday: 750000,
      weekend: 850000,
      holiday: 850000,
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
    pool: true, // private pool
    poolLabel: { id: "Private pool", en: "Private pool" },
    capacity: 4, // maksimal 4 dewasa & anak
    bedrooms: 2,
    description: {
      id: "Tedja Family Room adalah tipe cottage d'Viella untuk keluarga — dua kamar Queen dengan living room, kitchen set, karaoke, dan private pool, menghadap city view. Terdapat area cafe/resto di area kamar ini.",
      en: "Tedja Family Room is a d'Viella family cottage — two Queen bedrooms with a living room, kitchen set, karaoke, and a private pool, facing the city view. A cafe/restaurant sits within this area.",
    },
    bedConfig: {
      id: "2 kamar tidur Queen Size",
      en: "2 Queen-size bedrooms",
    },
    facilities: {
      id: [
        "2 kamar tidur Queen Size",
        "Private pool",
        "Living room",
        "Kitchen set",
        "Karaoke",
        "City view",
        "AC",
        "Mini kulkas",
        "Water heater",
        "Wi-Fi",
        "Amenities standar hotel",
      ],
      en: [
        "2 Queen-size bedrooms",
        "Private pool",
        "Living room",
        "Kitchen set",
        "Karaoke",
        "City view",
        "Air conditioning",
        "Mini fridge",
        "Water heater",
        "Wi-Fi",
        "Hotel-standard amenities",
      ],
    },
    rules: {
      id: [
        "Check-in 14.00 WIB, check-out 12.00 WIB",
        "Kapasitas maksimal 4 orang (dewasa & anak)",
        "Harga belum termasuk sarapan",
        "Tidak diperbolehkan menggunakan fasilitas khusus Villa",
      ],
      en: [
        "Check-in 2 PM, check-out 12 PM (WIB)",
        "Max 4 guests (adults & children)",
        "Breakfast not included",
        "Villa-only facilities are not accessible",
      ],
    },
    pricing: {
      // Weekday / Weekend (Jumat–Sabtu) & malam libur.
      weekday: 1650000,
      weekend: 1800000,
      holiday: 1800000,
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

// Testimoni ASLI tamu d'Viella (sumber: tiket.com). Hanya tampilkan approved.
export const testimonials = [
  {
    name: "Herdian Yunita Herbert",
    rating: 5,
    accommodation: "Trip Keluarga",
    date: "30 Okt 2026",
    source: "tiket.com",
    approved: true,
    review: {
      id: "Kamar bersih nyaman banget.",
      en: "Rooms are clean and very comfortable.",
    },
  },
  {
    name: "Farida Rumonda Siregar",
    rating: 5,
    accommodation: "Trip Keluarga",
    date: "8 Okt 2026",
    source: "tiket.com",
    approved: true,
    review: {
      id: "Ok, sangat puas, privasi terjaga.",
      en: "Great, very satisfied, privacy well kept.",
    },
  },
  {
    name: "DI",
    rating: 5,
    accommodation: "Villa",
    date: "19 Des 2024",
    source: "tiket.com",
    approved: true,
    review: {
      id: "Hotelnya bagus dan lengkap. Petugasnya ramah. Saya sangat merekomendasikan villa ini di Bandar Lampung.",
      en: "Lovely, well-equipped place. Friendly staff. Highly recommend this villa in Bandar Lampung.",
    },
  },
  {
    name: "ML",
    rating: 5,
    accommodation: "Villa",
    date: "6 Okt 2024",
    source: "tiket.com",
    approved: true,
    review: {
      id: "Saya sangat menyarankan untuk menginap di sini. Selama menginap kami nyaman dan semuanya baik.",
      en: "I highly recommend staying here. Our stay was comfortable and everything was great.",
    },
  },
];
