import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://dviella.example.com"),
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
      "Villa pribadi dan pilihan Hotel di Kemiling, Bandar Lampung. Luxury minimalist.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
