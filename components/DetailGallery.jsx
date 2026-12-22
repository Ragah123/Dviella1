"use client";

import Image from "next/image";
import { useState } from "react";
import { assetPath } from "@/lib/site-config";

export default function DetailGallery({ images, name }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  return (
    <div>
      <button
        onClick={() => setLightbox(true)}
        className="relative block aspect-[16/10] w-full overflow-hidden"
      >
        <Image
          src={assetPath(images[active])}
          alt={`${name} ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-canopy/40 to-transparent" />
      </button>

      <div className="mt-3 grid grid-cols-4 gap-3">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setActive(i)}
            className={`relative aspect-square overflow-hidden transition-opacity ${
              active === i ? "ring-2 ring-sage" : "opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={assetPath(src)}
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
          className="fixed inset-0 z-[60] flex items-center justify-center bg-canopy/95 p-6 animate-[reveal_0.4s_ease-out]"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-bone transition-colors hover:text-sage"
            onClick={() => setLightbox(false)}
            aria-label="Close"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <Image
            src={assetPath(images[active])}
            alt={`${name} ${active + 1}`}
            width={1600}
            height={1000}
            className="max-h-[85vh] w-auto object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
