import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ragah123.github.io/Dviella1"),
  title: {
    default: "d'Viella — Villa & Hotel di Kemiling, Bandar Lampung",
    template: "%s — d'Viella",
  },
  description:
    "d'Viella menghadirkan Villa pribadi dan pilihan Hotel (Kirana & Tedja Family Room) di Kemiling, Bandar Lampung. Reservasi mudah melalui WhatsApp.",
  keywords: [
    "d'Viella",
    "villa Bandar Lampung",
    "hotel Kemiling",
    "penginapan Lampung",
    "Kirana",
    "Tedja Family Room",
  ],
  openGraph: {
    title: "d'Viella — Villa & Hotel",
    description:
      "Villa pribadi dan pilihan Hotel di Kemiling, Bandar Lampung.",
    type: "website",
    url: "/",
    siteName: "d'Viella",
    images: [
      {
        // Foto asli Villa d'Viella (BUG-011). Path RELATIF (tanpa slash depan)
        // agar diselesaikan terhadap metadataBase yang sudah memuat /Dviella1.
        url: "images/villa/villa-1.jpg",
        width: 1600,
        height: 900,
        alt: "Villa d'Viella, Kemiling, Bandar Lampung",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "d'Viella — Villa & Hotel",
    description: "Villa pribadi dan pilihan Hotel di Kemiling, Bandar Lampung.",
    images: ["images/villa/villa-1.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
