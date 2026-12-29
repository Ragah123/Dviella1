"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { accommodations } from "@/lib/accommodations";
import { getDict } from "@/lib/i18n";
import { assetPath } from "@/lib/site-config";

// `limit`: batasi jumlah foto (beranda). Tanpa limit = galeri penuh.
export default function Gallery({ locale, limit }) {
  const t = getDict(locale);
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const categories = [
    { key: "all", label: locale === "en" ? "All" : "Semua" },
    ...accommodations.map((a) => ({ key: a.slug, label: a.name })),
  ];

  const allImages = useMemo(() => {
    const list = [];
    accommodations.forEach((a) => {
      if (filter === "all" || filter === a.slug) {
        a.images.forEach((src, i) =>
          list.push({ src, alt: `${a.name} ${i + 1}`, slug: a.slug })
        );
      }
    });
    return list;
  }, [filter]);

  // Pada beranda (limit): sebaran lintas akomodasi agar variatif.
  // Tanpa limit (halaman galeri penuh): ikuti hasil filter (allImages).
  const images = useMemo(() => {
    if (!limit) return allImages;
    const byAcc = accommodations.map((a) =>
      a.images.map((src, i) => ({ src, alt: `${a.name} ${i + 1}`, slug: a.slug }))
    );
    const spread = [];
    let i = 0;
    while (spread.length < limit) {
      let added = false;
      for (const arr of byAcc) {
        if (arr[i]) {
          spread.push(arr[i]);
          added = true;
          if (spread.length >= limit) break;
        }
      }
      if (!added) break;
      i++;
    }
    return spread;
  }, [limit, allImages]);

  return (
    <div>
      {/* Filter kategori hanya di galeri penuh (bukan beranda) */}
      {!limit && (
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-caps transition-colors ${
                filter === c.key
                  ? "bg-ink text-limewash"
                  : "border border-ink/20 text-olivegray hover:border-sage-dark hover:text-sage-dark"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      {images.length === 0 && (
        <div className="flex min-h-[40vh] items-center justify-center bg-sand/60 text-center">
          <div>
            <p className="font-display text-xl text-ink">
              {locale === "en" ? "Photos coming soon" : "Foto menyusul"}
            </p>
            <p className="mt-2 text-sm text-olivegray">
              {locale === "en"
                ? "Real photos of this accommodation will appear here."
                : "Foto asli akomodasi ini akan tampil di sini."}
            </p>
          </div>
        </div>
      )}

      <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            onClick={() => setLightbox(img)}
            className="group relative block w-full overflow-hidden"
          >
            <Image
              src={assetPath(img.src)}
              alt={img.alt}
              width={600}
              height={450}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-canopy/0 transition-colors duration-500 group-hover:bg-canopy/20" />
          </button>
        ))}
      </div>

      {limit && (
        <div className="mt-10 text-center">
          <Link href={`/${locale}/galeri`} className="btn-line-ink">
            {locale === "en" ? "View full gallery" : "Lihat semua galeri"}
          </Link>
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-canopy/95 p-6 animate-[reveal_0.4s_ease-out]"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-bone transition-colors hover:text-sage"
            aria-label={t.common.close}
            onClick={() => setLightbox(null)}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <Image
            src={assetPath(lightbox.src)}
            alt={lightbox.alt}
            width={1400}
            height={1000}
            className="max-h-[85vh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
