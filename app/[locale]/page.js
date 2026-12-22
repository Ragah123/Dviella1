import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { getVilla, getHotels } from "@/lib/accommodations";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import AccommodationCard from "@/components/AccommodationCard";
import Gallery from "@/components/Gallery";
import PricingTable from "@/components/PricingTable";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import Testimonials from "@/components/Testimonials";
import LocationMap from "@/components/LocationMap";

export default async function HomePage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);
  const base = `/${locale}`;
  const villas = getVilla();
  const hotels = getHotels();

  return (
    <>
      <Hero locale={locale} />

      {/* About singkat */}
      <Section id="about" tone="ivory">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">{t.homeAbout.eyebrow}</p>
            <h2 className="heading text-4xl leading-tight md:text-5xl">
              {t.homeAbout.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-soft-gray">
              {t.homeAbout.body}
            </p>
            <Link href={`${base}/about`} className="link-underline mt-6 inline-block text-sm text-champagne">
              {t.homeAbout.link} →
            </Link>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
              alt="DVIELLA"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Villa (ditampilkan lebih dulu, sesuai PRD 4.1) */}
      <Section
        id="villa"
        tone="beige"
        eyebrow={t.sections.villaTitle}
        title={t.sections.villaTitle}
        subtitle={t.sections.villaSubtitle}
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {villas.map((acc) => (
            <AccommodationCard key={acc.slug} acc={acc} locale={locale} />
          ))}
        </div>
      </Section>

      {/* Hotel (di bawah Villa, dua kartu: Kirana & Tedja) */}
      <Section
        id="hotel"
        tone="ivory"
        eyebrow={t.sections.hotelTitle}
        title={t.sections.hotelTitle}
        subtitle={t.sections.hotelSubtitle}
      >
        <div className="grid gap-8 md:grid-cols-2">
          {hotels.map((acc) => (
            <AccommodationCard key={acc.slug} acc={acc} locale={locale} />
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <Section
        id="gallery"
        tone="white"
        eyebrow={t.sections.galleryTitle}
        title={t.sections.galleryTitle}
        subtitle={t.sections.gallerySubtitle}
      >
        <Gallery locale={locale} />
      </Section>

      {/* Pricing */}
      <Section
        id="pricing"
        tone="ivory"
        eyebrow={t.sections.pricingTitle}
        title={t.sections.pricingTitle}
        subtitle={t.sections.pricingSubtitle}
      >
        <PricingTable locale={locale} />
      </Section>

      {/* Availability */}
      <Section
        id="availability"
        tone="beige"
        eyebrow={t.sections.availabilityTitle}
        title={t.sections.availabilityTitle}
        subtitle={t.sections.availabilitySubtitle}
      >
        <AvailabilityCalendar locale={locale} />
      </Section>

      {/* Testimonials */}
      <Section
        id="testimonials"
        tone="white"
        eyebrow={t.sections.testimonialsTitle}
        title={t.sections.testimonialsTitle}
        subtitle={t.sections.testimonialsSubtitle}
      >
        <Testimonials locale={locale} />
      </Section>

      {/* Location */}
      <Section
        id="location"
        tone="ivory"
        eyebrow={t.sections.locationTitle}
        title={t.sections.locationTitle}
        subtitle={t.sections.locationSubtitle}
      >
        <LocationMap locale={locale} />
      </Section>

      {/* CTA Reservasi */}
      <section className="bg-charcoal py-20 text-center text-ivory">
        <div className="container-dv">
          <h2 className="heading text-4xl md:text-5xl">{t.hero.cta}</h2>
          <p className="mx-auto mt-4 max-w-xl text-ivory/80">
            {t.reservation.subtitle}
          </p>
          <Link href={`${base}/reservation`} className="btn-gold mt-8">
            {t.nav.reservation}
          </Link>
        </div>
      </section>
    </>
  );
}
