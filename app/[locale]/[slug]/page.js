import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict, LOCALES } from "@/lib/i18n";
import { accommodations, getAccommodation } from "@/lib/accommodations";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/site-config";
import DetailGallery from "@/components/DetailGallery";

// Daftar slug yang valid sebagai halaman akomodasi.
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

  // Hanya tangani slug akomodasi yang valid; sisanya 404.
  if (!VALID_SLUGS.includes(slug)) notFound();

  const acc = getAccommodation(slug);
  const t = getDict(locale);
  const base = `/${locale}`;

  // Pesan WhatsApp dengan nama akomodasi (PRD bagian 6).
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
    <article className="pt-28">
      <div className="container-dv pb-16">
        <nav className="mb-6 text-xs text-soft-gray">
          <Link href={base} className="link-underline">
            {t.common.backToHome}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{acc.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          {/* Kiri: galeri + deskripsi */}
          <div>
            <DetailGallery images={acc.images} name={acc.name} />

            <div className="mt-10">
              <p className="eyebrow mb-2">
                {acc.type === "villa" ? t.nav.villa : t.nav.hotel}
              </p>
              <h1 className="heading text-4xl md:text-5xl">{acc.name}</h1>
              {acc.pool && (
                <span className="mt-3 inline-block rounded-full bg-champagne/15 px-4 py-1 text-sm text-champagne">
                  {t.poolNote}
                </span>
              )}
              <p className="mt-5 text-base leading-relaxed text-charcoal/85">
                {acc.description[locale]}
              </p>
            </div>

            {/* Fasilitas */}
            <div className="mt-10">
              <h2 className="heading text-2xl">{t.common.facilities}</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-charcoal/80">
                {acc.facilities[locale].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Aturan */}
            <div className="mt-10">
              <h2 className="heading text-2xl">{t.common.rules}</h2>
              <ul className="mt-4 space-y-2 text-sm text-soft-gray">
                {acc.rules[locale].map((r) => (
                  <li key={r}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kanan: panel harga & reservasi (sticky) */}
          <aside className="lg:sticky lg:top-28 h-fit">
            <div className="rounded-2xl border border-sand-beige bg-warm-white p-7">
              <p className="text-xs text-soft-gray">{t.common.from}</p>
              <p className="heading text-3xl text-champagne">
                {formatPrice(acc.pricing.weekday, locale)}
                <span className="text-sm text-soft-gray">
                  {" "}
                  {t.common.perNight}
                </span>
              </p>

              <dl className="mt-5 space-y-2 border-t border-sand-beige/60 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-soft-gray">{t.pricing.weekday}</dt>
                  <dd>{formatPrice(acc.pricing.weekday, locale)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-soft-gray">{t.pricing.weekend}</dt>
                  <dd>{formatPrice(acc.pricing.weekend, locale)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-soft-gray">{t.pricing.holiday}</dt>
                  <dd>{formatPrice(acc.pricing.holiday, locale)}</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-sand-beige/60 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-soft-gray">{t.common.capacity}</span>
                  <span>
                    {acc.capacity} {t.common.guests}
                  </span>
                </div>
                <div className="mt-2 flex justify-between">
                  <span className="text-soft-gray">{t.common.bedrooms}</span>
                  <span>{acc.bedrooms}</span>
                </div>
              </div>

              <Link
                href={`${base}/reservation?accommodation=${acc.slug}`}
                className="btn-primary mt-6 w-full"
              >
                {t.common.checkAvailability}
              </Link>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noreferrer"
                className="btn-gold mt-3 w-full"
              >
                {t.common.reserveWhatsapp}
              </a>

              <p className="mt-4 text-center text-xs italic text-soft-gray">
                {t.common.toBeConfirmed}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
