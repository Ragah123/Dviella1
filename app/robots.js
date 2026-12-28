// BUG-010: robots.txt untuk produksi. Halaman admin/login tidak diindeks.
const BASE = "https://ragah123.github.io/Dviella1";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/"],
    },
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
