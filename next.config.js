/** @type {import('next').NextConfig} */

// Di-host di GitHub Pages pada sub-path /Dviella1.
// basePath/assetPrefix aktif hanya saat build produksi (GitHub Actions),
// agar `npm run dev` lokal tetap jalan di root "/".
const isProd = process.env.NODE_ENV === "production";
const repo = "Dviella1";

const nextConfig = {
  reactStrictMode: true,
  // Export statis hanya saat produksi; dev tetap normal agar bisa di-debug.
  output: isProd ? "export" : undefined,
  trailingSlash: true, // hasilkan /path/index.html agar rapi di Pages
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
  images: {
    // GitHub Pages tidak punya server optimasi gambar.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

module.exports = nextConfig;
