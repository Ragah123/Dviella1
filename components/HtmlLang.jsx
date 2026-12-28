"use client";

import { useEffect } from "react";

// BUG-009: root layout merender <html lang="id"> secara statis. Untuk
// halaman /en/*, setel atribut lang ke "en" di sisi klien agar sesuai
// bahasa konten (aksesibilitas & SEO). Static export tetap aman: nilai
// awal "id" tetap valid untuk /id/*, dan ini hanya mengoreksi /en/*.
export default function HtmlLang({ locale }) {
  useEffect(() => {
    if (locale && typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);
  return null;
}
