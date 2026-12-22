"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import { accommodations } from "@/lib/accommodations";
import { getDict } from "@/lib/i18n";

export default function Gallery({ locale }) {
  const t = getDict(locale);
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const categories = [
    { key: "all", label: locale === "en" ? "All" : "Semua" },
    ...accommodations.map((a) => ({ key: a.slug, label: a.name })),
  ];

  const images = useMemo(() => {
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

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              filter === c.key
                ? "bg-charcoal text-ivory"
                : "border border-sand-beige text-charcoal/70 hover:border-champagne hover:text-champagne"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            onClick={() => setLightbox(img)}
            className="group relative block w-full overflow-hidden rounded-xl"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={600}
              height={450}
              loading="lazy"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-charcoal/0 transition-colors group-hover:bg-charcoal/10" />
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-6 animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-3xl font-light text-ivory"
            aria-label={t.common.close}
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          <Image
            src={lightbox.src}
            alt={lightbox.alt}
            width={1400}
            height={1000}
            className="max-h-[85vh] w-auto rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
