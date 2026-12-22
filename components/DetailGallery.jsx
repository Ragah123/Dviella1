"use client";

import Image from "next/image";
import { useState } from "react";

export default function DetailGallery({ images, name }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  return (
    <div>
      <button
        onClick={() => setLightbox(true)}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl"
      >
        <Image
          src={images[active]}
          alt={`${name} ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
      </button>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setActive(i)}
            className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
              active === i ? "border-champagne" : "border-transparent"
            }`}
          >
            <Image
              src={src}
              alt={`${name} thumbnail ${i + 1}`}
              fill
              loading="lazy"
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-6 animate-fade-in"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-3xl font-light text-ivory"
            onClick={() => setLightbox(false)}
            aria-label="Close"
          >
            ×
          </button>
          <Image
            src={images[active]}
            alt={`${name} ${active + 1}`}
            width={1600}
            height={1000}
            className="max-h-[85vh] w-auto rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
