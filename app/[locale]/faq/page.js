import Link from "next/link";
import { getDict } from "@/lib/i18n";
import TapisOrnament from "@/components/TapisOrnament";

export const metadata = {
  title: "FAQ",
  description: "Pertanyaan umum seputar reservasi, pembayaran, dan menginap di d'Viella.",
};

export default async function FaqPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);
  const f = t.faq;
  const base = `/${locale}`;

  return (
    <article className="relative overflow-hidden bg-limewash pt-36 text-ink">
      <TapisOrnament corner="tr" tone="sage" className="absolute right-0 top-24 h-28 w-28 opacity-[0.18] md:h-44 md:w-44" />
      <div className="container-dv relative max-w-3xl pb-24">
        <nav className="mb-6 flex items-center gap-2 text-xs text-olivegray">
          <Link href={base} className="link-quiet">{t.common.backToHome}</Link>
          <span className="text-ink/30">/</span>
          <span className="text-ink">{f.nav}</span>
        </nav>

        <h1 className="font-display text-display-lg font-light">{f.title}</h1>
        <p className="mt-5 measure text-lg text-olivegray">{f.subtitle}</p>

        <div className="mt-12 divide-y divide-ink/10 border-t border-ink/10">
          {f.items.map(([q, a], i) => (
            <details key={i} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-xl text-ink marker:content-['']">
                {q}
                <span className="shrink-0 text-terracotta transition-transform duration-300 group-open:rotate-45">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 measure text-sm leading-relaxed text-olivegray">{a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link href={`${base}/booking`} className="btn-sage">{t.nav.reservation}</Link>
          <Link href={`${base}/rules`} className="btn-line-ink">{t.rulesPage.nav}</Link>
        </div>
      </div>
    </article>
  );
}
