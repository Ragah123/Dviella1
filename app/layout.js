import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ragah123.github.io/Dviella1"),
  title: {
    default: "DVIELLA — Villa & Hotel di Kemiling, Bandar Lampung",
    template: "%s — DVIELLA",
  },
  description:
    "DVIELLA menghadirkan Villa pribadi dan pilihan Hotel (Kirana & Tedja Family Room) di Kemiling, Bandar Lampung. Reservasi mudah melalui WhatsApp.",
  keywords: [
    "DVIELLA",
    "villa Bandar Lampung",
    "hotel Kemiling",
    "penginapan Lampung",
    "Kirana",
    "Tedja Family Room",
  ],
  openGraph: {
    title: "DVIELLA — Villa & Hotel",
    description:
      "Villa pribadi dan pilihan Hotel di Kemiling, Bandar Lampung.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
