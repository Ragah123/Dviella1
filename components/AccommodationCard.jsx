import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";

export default function AccommodationCard({ acc, locale }) {
  const t = getDict(locale);
  const base = `/${locale}`;

  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={acc.images[0]}
          alt={acc.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {acc.pool && (
          <span className="absolute left-4 top-4 rounded-full bg-champagne/90 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {t.poolNote}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="heading text-2xl">{acc.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-soft-gray line-clamp-3">
          {acc.description[locale]}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-charcoal/70">
          <span>
            {t.common.capacity}: {acc.capacity} {t.common.guests}
          </span>
          <span className="h-3 w-px bg-sand-beige" />
          <span>
            {acc.bedrooms} {t.common.bedrooms}
          </span>
        </div>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs text-soft-gray">{t.common.from}</p>
            <p className="heading text-xl text-champagne">
              {formatPrice(acc.pricing.weekday, locale)}
              <span className="text-xs text-soft-gray"> {t.common.perNight}</span>
            </p>
          </div>
          <Link
            href={`${base}/${acc.slug}`}
            className="btn-outline px-5 py-2 text-xs"
          >
            {t.common.viewDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
