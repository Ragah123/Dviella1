import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export default function Footer({ locale }) {
  const t = getDict(locale);
  const base = `/${locale}`;
  const year = new Date().getFullYear();

  const links = [
    { href: `${base}#about`, label: t.nav.about },
    { href: `${base}#villa`, label: t.nav.villa },
    { href: `${base}#hotel`, label: t.nav.hotel },
    { href: `${base}#gallery`, label: t.nav.gallery },
    { href: `${base}#pricing`, label: t.nav.pricing },
    { href: `${base}/reservation`, label: t.nav.reservation },
  ];

  return (
    <footer className="mt-24 border-t border-sand-beige bg-warm-white">
      <div className="container-dv grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="heading text-2xl tracking-wider2">
            {siteConfig.brand}
          </div>
          <p className="mt-3 max-w-xs text-sm text-soft-gray">
            {t.hero.subtitle}
          </p>
          <p className="mt-4 text-xs italic text-champagne">
            {siteConfig.tagline[locale]}
          </p>
        </div>

        <div>
          <h3 className="eyebrow mb-4">{t.footer.quickLinks}</h3>
          <ul className="space-y-2 text-sm text-charcoal/80">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4">{t.footer.contact}</h3>
          <p className="text-sm text-charcoal/80">
            {siteConfig.address[locale]}
          </p>
          <p className="mt-3 text-xs text-soft-gray">{t.footer.note}</p>
          {(siteConfig.social.instagram || siteConfig.social.facebook) && (
            <div className="mt-4 flex gap-4 text-sm">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  className="link-underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  className="link-underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-sand-beige/60">
        <div className="container-dv py-5 text-center text-xs text-soft-gray">
          © {year} {siteConfig.brand}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
