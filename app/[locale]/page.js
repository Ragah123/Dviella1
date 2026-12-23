import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { getVilla, getHotels } from "@/lib/accommodations";
import TapisOrnament from "@/components/TapisOrnament";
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

      {/* About — still in shade, warming */}
      <Section id="about" tone="canopy-700">
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="font-display text-display font-light text-bone">
              {t.homeAbout.title}
            </h2>
            <p className="mt-7 measure text-lg leading-relaxed text-ash">
              {t.homeAbout.body}
            </p>
            <Link
              href={`${base}/about`}
              className="link-quiet mt-8 inline-flex items-center gap-2 text-sm text-sage"
            >
              {t.homeAbout.link}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canopy-700/60 to-transparent" />
          </div>
        </div>
      </Section>

      {/* Villa — emerges into warm paper light, presented first & large */}
      <Section
        id="villa"
        index="01"
        tone="paper"
        ornament
        title={t.sections.villaTitle}
        subtitle={t.sections.villaSubtitle}
      >
        <div className="grid gap-8">
          {villas.map((acc) => (
            <div key={acc.slug} className="[&_div.bg-canopy-700]:bg-canopy">
              <AccommodationCard acc={acc} locale={locale} large />
            </div>
          ))}
        </div>
      </Section>

      {/* Hotel — two options, back in canopy shade */}
      <Section
        id="hotel"
        index="02"
        tone="canopy"
        ornament
        title={t.sections.hotelTitle}
        subtitle={t.sections.hotelSubtitle}
      >
        <div className="grid gap-8 md:grid-cols-2">
          {hotels.map((acc) => (
            <AccommodationCard key={acc.slug} acc={acc} locale={locale} />
          ))}
        </div>
      </Section>

      {/* Shared facilities — brand feature band */}
      <section className="bg-terracotta py-20 text-limewash">
        <div className="container-dv">
          <h2 className="font-display text-display font-light">
            {t.shared.title}
          </h2>
          <p className="mt-3 text-limewash/80">{t.shared.subtitle}</p>
          <ul className="mt-10 grid grid-cols-2 gap-px bg-limewash/20 md:grid-cols-5">
            {t.shared.items.map((item) => (
              <li
                key={item}
                className="bg-terracotta px-5 py-8 text-center font-display text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery — paper */}
      <Section
        id="gallery"
        index="03"
        tone="sand"
        ornament
        title={t.sections.galleryTitle}
        subtitle={t.sections.gallerySubtitle}
      >
        <Gallery locale={locale} limit={9} />
      </Section>

      {/* Pricing — canopy */}
      <Section
        id="pricing"
        index="04"
        tone="canopy-700"
        ornament
        title={t.sections.pricingTitle}
        subtitle={t.sections.pricingSubtitle}
      >
        <PricingTable locale={locale} />
      </Section>

      {/* Availability — paper */}
      <Section
        id="availability"
        index="05"
        tone="paper"
        ornament
        title={t.sections.availabilityTitle}
        subtitle={t.sections.availabilitySubtitle}
      >
        <AvailabilityCalendar locale={locale} />
      </Section>

      {/* Testimonials — canopy */}
      <Section
        id="testimonials"
        index="06"
        tone="canopy"
        ornament
        title={t.sections.testimonialsTitle}
        subtitle={t.sections.testimonialsSubtitle}
      >
        <Testimonials locale={locale} />
      </Section>

      {/* Location — paper */}
      <Section
        id="location"
        index="07"
        tone="sand"
        ornament
        title={t.sections.locationTitle}
        subtitle={t.sections.locationSubtitle}
      >
        <LocationMap locale={locale} />
      </Section>

      {/* Close — warm interior light */}
      <section className="relative overflow-hidden bg-canopy py-28 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-canopy via-canopy-800 to-canopy" />
        <TapisOrnament corner="bl" tone="brass" className="absolute bottom-0 left-0 h-28 w-28 opacity-25 md:h-40 md:w-40" />
        <TapisOrnament corner="br" tone="brass" className="absolute bottom-0 right-0 h-28 w-28 opacity-25 md:h-40 md:w-40" />
        <div className="container-dv relative">
          <p className="font-display text-base italic text-clay">
            {siteConfig.tagline[locale]}
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-display font-light text-bone">
            {t.hero.cta}
          </h2>
          <Link href={`${base}/booking`} className="btn-sage mt-10">
            {t.nav.reservation}
          </Link>
        </div>
      </section>
    </>
  );
}
