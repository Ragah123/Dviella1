// BUG-010: sitemap.xml untuk produksi. Hanya halaman publik; TANPA admin.
import { LOCALES } from "@/lib/i18n";
import { accommodations } from "@/lib/accommodations";

const BASE = "https://ragah123.github.io/Dviella1";

export const dynamic = "force-static";

// Halaman publik per-locale (relatif terhadap /{locale}).
const PUBLIC_PATHS = ["", "about", "galeri", "faq", "rules", "booking", "lacak"];

export default function sitemap() {
  const now = new Date();
  const urls = [];

  LOCALES.forEach((locale) => {
    PUBLIC_PATHS.forEach((p) => {
      const path = p ? `/${locale}/${p}` : `/${locale}`;
      urls.push({
        url: `${BASE}${path}/`,
        lastModified: now,
        changeFrequency: p === "" ? "weekly" : "monthly",
        priority: p === "" ? 1 : 0.7,
      });
    });
    // Halaman detail akomodasi.
    accommodations.forEach((a) => {
      urls.push({
        url: `${BASE}/${locale}/${a.slug}/`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  return urls;
}
