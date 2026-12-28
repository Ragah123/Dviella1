import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, LOCALES } from "@/lib/i18n";
import { accommodations, getAccommodation } from "@/lib/accommodations";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/site-config";
import DetailGallery from "@/components/DetailGallery";
import TapisOrnament from "@/components/TapisOrnament";

const VALID_SLUGS = accommodations.map((a) => a.slug);

export function generateStaticParams() {
  const params = [];
  LOCALES.forEach((locale) => {
    VALID_SLUGS.forEach((slug) => params.push({ locale, slug }));
  });
  return params;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const acc = getAccommodation(slug);
  if (!acc) return {};
  return {
    title: acc.name,
    description: acc.description[locale] || acc.description.id,
  };
}

export default async function AccommodationDetail({ params }) {
  const { locale, slug } = await params;
  if (!VALID_SLUGS.includes(slug)) notFound();

  const acc = getAccommodation(slug);
  const t = getDict(locale);
  const base = `/${locale}`;

  // WhatsApp message carries the accommodation name (PRD section 6).
  const waMessage = [
    t.reservation.msgGreeting,
    `${t.reservation.msgNameLabel}: `,
    `${t.reservation.msgAccLabel}: ${acc.name}`,
    `${t.reservation.msgCheckIn}: `,
    `${t.reservation.msgCheckOut}: `,
    `${t.reservation.msgGuests}: `,
    "",
    t.reservation.msgClosing,
  ].join("\n");

  return (
    <article className="relative overflow-hidden bg-canopy pt-28">
      <TapisOrnament corner="tr" tone="brass" className="absolute right-0 top-20 h-28 w-28 opacity-[0.15] md:h-40 md:w-40" />
      <TapisOrnament corner="bl" tone="sage" className="absolute bottom-0 left-0 h-28 w-28 opacity-[0.12] md:h-36 md:w-36" />
      <div className="container-dv relative pb-24">
        <nav className="mb-8 flex items-center gap-2 text-xs text-ash">
          <Link href={base} className="link-quiet">
            {t.common.backToHome}
          </Link>
          <span className="text-bone/30">/</span>
          <span className="text-bone">{acc.name}</span>
        </nav>

        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          {/* Left: gallery + description */}
          <div>
            <DetailGallery images={acc.images} name={acc.name} locale={locale} />

            <div className="mt-12">
              <div className="flex items-baseline gap-4">
                <span className="caps-label-dark">
                  {acc.type === "villa" ? t.nav.villa : t.nav.hotel}
                </span>
                {acc.pool && (
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-caps text-clay">
                    {acc.poolLabel ? acc.poolLabel[locale] : t.poolNote}
                  </span>
                )}
              </div>
              <h1 className="mt-2 font-display text-display font-light text-bone">
                {acc.name}
              </h1>
              <p className="mt-6 measure text-lg leading-relaxed text-ash">
                {acc.description[locale]}
              </p>
            </div>

            {/* Facilities */}
            <div className="mt-12 border-t border-bone/15 pt-10">
              <h2 className="font-display text-2xl font-light text-bone">
                {t.common.facilities}
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {acc.facilities[locale].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-ash">
                    <span className="h-1 w-5 bg-sage" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Rules */}
            <div className="mt-10 border-t border-bone/15 pt-10">
              <h2 className="font-display text-2xl font-light text-bone">
                {t.common.rules}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-ash">
                {acc.rules[locale].map((r) => (
                  <li key={r} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: price & reservation panel (sticky) */}
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="bg-limewash p-8 text-ink">
              <p className="text-[0.65rem] uppercase tracking-caps text-olivegray">
                {t.common.from}
              </p>
              <p className="font-display text-4xl font-light text-sage-dark">
                {formatPrice(acc.pricing.weekday, locale)}
                <span className="text-sm text-olivegray"> {t.common.perNight}</span>
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-ink/15 pt-6 text-sm">
                {[
                  ["weekday", t.pricing.weekday],
                  ["weekend", t.pricing.weekend],
                  ["holiday", t.pricing.holiday],
                ].map(([k, label]) => (
                  <div key={k} className="flex justify-between">
                    <dt className="text-olivegray">{label}</dt>
                    <dd className="font-medium">{formatPrice(acc.pricing[k], locale)}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-ink/15 pt-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-olivegray">{t.common.capacity}</span>
                  <span>{acc.capacity} {t.common.guests}</span>
                </div>
                <div className="mt-2.5 flex justify-between">
                  <span className="text-olivegray">{t.common.bedrooms}</span>
                  <span>{acc.bedrooms}</span>
                </div>
              </div>

              <Link
                href={`${base}/booking?accommodation=${acc.slug}`}
                className="btn-sage mt-7 w-full"
              >
                {t.common.checkAvailability}
              </Link>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noreferrer"
                className="btn-line-ink mt-3 w-full"
              >
                {t.common.reserveWhatsapp}
              </a>

              <p className="mt-5 text-center text-xs italic text-olivegray">
                {t.common.toBeConfirmed}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
