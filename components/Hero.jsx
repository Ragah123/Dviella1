import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { siteConfig, assetPath } from "@/lib/site-config";
import TapisOrnament from "@/components/TapisOrnament";

export default function Hero({ locale }) {
  const t = getDict(locale);
  const base = `/${locale}`;

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-canopy">
      {/* Foto asli Villa d'Viella: infinity pool + city view */}
      <Image
        src={assetPath("/images/villa/villa-11.jpg")}
        alt=""
        aria-hidden="true"
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-70"
      />
      {/* Canopy-to-interior gradient: dark at top, warm glow low */}
      <div className="absolute inset-0 bg-gradient-to-b from-canopy via-canopy/55 to-canopy" />
      <div className="absolute inset-0 bg-gradient-to-tr from-canopy via-transparent to-clay/15" />

      {/* Tapis Lampung corner accent */}
      <TapisOrnament corner="tr" tone="brass" className="absolute right-0 top-0 h-40 w-40 opacity-25 md:h-56 md:w-56" />
      <TapisOrnament corner="bl" tone="sage" className="absolute bottom-0 left-0 h-32 w-32 opacity-20 md:h-44 md:w-44" />

      <div className="container-dv relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-32">
        {/* Top line: name + location, small */}
        <div className="absolute left-6 right-6 top-28 flex items-center justify-between md:left-10 md:right-10">
          <span className="caps-label-dark">{t.hero.subtitle}</span>
        </div>

        <div className="max-w-4xl animate-rise">
          <h1 className="font-display text-display-lg font-light text-bone">
            {siteConfig.brand}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ash md:text-xl">
            {t.hero.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link href={`${base}/booking`} className="btn-sage">
              {t.hero.cta}
            </Link>
            <Link href={`${base}#villa`} className="link-quiet text-sm text-bone/80">
              {t.hero.explore}
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-4">
            <span className="hairline h-px w-12" />
            <p className="font-display text-base italic text-clay">
              {siteConfig.tagline[locale]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
