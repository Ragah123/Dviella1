import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";
import { assetPath } from "@/lib/site-config";

// Editorial crop against a flat field; label in tight caps.
// Not a generic icon-heading-text card.
export default function AccommodationCard({ acc, locale, large = false }) {
  const t = getDict(locale);
  const base = `/${locale}`;

  return (
    <Link
      href={`${base}/${acc.slug}`}
      className="group block overflow-hidden bg-canopy-700 transition-all duration-500 hover:-translate-y-1 hover:bg-canopy-600 hover:shadow-2xl hover:shadow-canopy/40"
    >
      <div
        className={`relative overflow-hidden ${
          large ? "aspect-[16/11]" : "aspect-[4/3]"
        }`}
      >
        {acc.images && acc.images.length > 0 ? (
          <Image
            src={assetPath(acc.images[0])}
            alt={acc.name}
            fill
            sizes={large ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-canopy-600 text-center">
            <span className="caps-label text-ash">
              {locale === "en" ? "Photos coming soon" : "Foto menyusul"}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-canopy/80 via-transparent to-transparent" />

        {acc.pool && (
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 bg-sage px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-caps text-canopy">
            <PoolMark />
            {acc.poolLabel ? acc.poolLabel[locale] : t.poolNote}
          </span>
        )}

        {/* Name sits over the crop, editorial */}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="caps-label-dark">
            {acc.type === "villa" ? t.nav.villa : t.nav.hotel}
          </span>
          <h3 className="mt-1 font-display text-3xl font-light text-bone">
            {acc.name}
          </h3>
        </div>
      </div>

      <div className="flex items-start justify-between gap-6 p-6">
        <div className="min-w-0">
          <p className="measure text-sm leading-relaxed text-ash line-clamp-2">
            {acc.description[locale]}
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs text-ash">
            <span>
              {acc.capacity} {t.common.guests}
            </span>
            <span className="h-3 w-px bg-bone/20" />
            <span>
              {acc.bedrooms} {t.common.bedrooms}
            </span>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-[0.65rem] uppercase tracking-caps text-ash">
            {t.common.from}
          </p>
          <p className="font-display text-xl text-clay">
            {formatPrice(acc.pricing.weekday, locale)}
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-sage transition-transform duration-500 group-hover:translate-x-1">
            {t.common.viewDetails}
            <Arrow />
          </span>
        </div>
      </div>
    </Link>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PoolMark() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 18c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M3 13c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M7 10V5a2 2 0 014 0M13 10V5a2 2 0 014 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
