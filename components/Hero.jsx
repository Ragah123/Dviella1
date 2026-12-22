import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export default function Hero({ locale }) {
  const t = getDict(locale);
  const base = `/${locale}`;

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000&q=80"
        alt="DVIELLA"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-charcoal/40" />

      <div className="container-dv relative z-10 text-ivory">
        <div className="max-w-2xl animate-fade-up">
          <p className="eyebrow text-champagne/90">{t.hero.subtitle}</p>
          <h1 className="heading mt-4 text-5xl leading-[1.05] md:text-7xl">
            {siteConfig.brand}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 md:text-lg">
            {t.hero.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href={`${base}/reservation`} className="btn-gold">
              {t.hero.cta}
            </Link>
            <Link
              href={`${base}#villa`}
              className="btn border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10"
            >
              {t.hero.explore}
            </Link>
          </div>
          <p className="mt-10 text-sm italic text-ivory/70">
            {siteConfig.tagline[locale]}
          </p>
        </div>
      </div>
    </section>
  );
}
