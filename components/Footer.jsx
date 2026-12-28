import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export default function Footer({ locale }) {
  const t = getDict(locale);
  const base = `/${locale}`;
  const year = new Date().getFullYear();

  const links = [
    { href: `${base}#villa`, label: t.nav.villa },
    { href: `${base}#hotel`, label: t.nav.hotel },
    { href: `${base}#gallery`, label: t.nav.gallery },
    { href: `${base}#pricing`, label: t.nav.pricing },
    { href: `${base}/rules`, label: t.rulesPage.nav },
    { href: `${base}/faq`, label: t.faq.nav },
    { href: `${base}/booking`, label: t.nav.reservation },
    { href: `${base}/lacak`, label: "Lacak Booking" },
  ];

  return (
    <footer className="border-t border-bone/10 bg-canopy text-bone">
      <div className="container-dv grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="font-display text-3xl font-light">
            {siteConfig.brand}
          </div>
          <p className="mt-4 font-display text-base italic text-clay">
            {siteConfig.tagline[locale]}
          </p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ash">
            {t.footer.note}
          </p>
        </div>

        <div>
          <h3 className="caps-label-dark">{t.footer.quickLinks}</h3>
          <ul className="mt-5 space-y-3 text-sm text-bone/80">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-quiet">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="caps-label-dark">{t.footer.contact}</h3>
          <p className="mt-5 text-sm leading-relaxed text-bone/80">
            {siteConfig.address[locale]}
          </p>
          {(siteConfig.social.instagram || siteConfig.social.facebook) && (
            <div className="mt-5 flex gap-5 text-sm">
              {siteConfig.social.instagram && (
                <a href={siteConfig.social.instagram} className="link-quiet" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}
              {siteConfig.social.facebook && (
                <a href={siteConfig.social.facebook} className="link-quiet" target="_blank" rel="noreferrer">
                  Facebook
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="container-dv py-6 text-center text-xs text-ash">
          © {year} {siteConfig.brand}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
