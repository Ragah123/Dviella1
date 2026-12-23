import Link from "next/link";
import { getDict } from "@/lib/i18n";
import TapisOrnament from "@/components/TapisOrnament";
import Gallery from "@/components/Gallery";

export const metadata = {
  title: "Galeri",
  description: "Galeri foto Villa, Kirana, dan Tedja Family Room d'Viella Lampung.",
};

export default async function GaleriPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);
  const base = `/${locale}`;

  return (
    <article className="relative overflow-hidden bg-sand pt-36 text-ink">
      <TapisOrnament corner="tr" tone="sage" className="absolute right-0 top-24 h-28 w-28 opacity-[0.18] md:h-44 md:w-44" />
      <div className="container-dv relative pb-24">
        <nav className="mb-6 flex items-center gap-2 text-xs text-olivegray">
          <Link href={base} className="link-quiet">{t.common.backToHome}</Link>
          <span className="text-ink/30">/</span>
          <span className="text-ink">{t.sections.galleryTitle}</span>
        </nav>
        <h1 className="font-display text-display-lg font-light">
          {t.sections.galleryTitle}
        </h1>
        <p className="mt-5 measure text-lg text-olivegray">
          {t.sections.gallerySubtitle}
        </p>
        <div className="mt-12">
          <Gallery locale={locale} />
        </div>
      </div>
    </article>
  );
}
