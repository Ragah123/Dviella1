"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { getDict } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export default function Header({ locale }) {
  const t = getDict(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const base = `/${locale}`;
  const links = [
    { href: `${base}#about`, label: t.nav.about },
    { href: `${base}#villa`, label: t.nav.villa },
    { href: `${base}#hotel`, label: t.nav.hotel },
    { href: `${base}#gallery`, label: t.nav.gallery },
    { href: `${base}#pricing`, label: t.nav.pricing },
    { href: `${base}#availability`, label: t.nav.availability },
    { href: `${base}#location`, label: t.nav.location },
  ];

  // Ganti bahasa: pertahankan path yang sama, tukar segmen locale.
  const otherLocale = locale === "id" ? "en" : "id";
  const switchHref = pathname.replace(
    new RegExp(`^/${locale}`),
    `/${otherLocale}`
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md border-b border-sand-beige/60"
          : "bg-transparent"
      }`}
    >
      <div className="container-dv flex items-center justify-between py-4">
        <Link
          href={base}
          className="heading text-2xl tracking-wider2 font-normal"
        >
          {siteConfig.brand}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="link-underline text-sm text-charcoal/80 hover:text-charcoal"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={switchHref}
            className="rounded-full border border-charcoal/20 px-3 py-1 text-xs font-medium uppercase tracking-wider2 hover:border-champagne hover:text-champagne"
            aria-label={t.common.language}
          >
            {otherLocale}
          </Link>

          <Link
            href={`${base}/reservation`}
            className="btn-primary hidden md:inline-flex"
          >
            {t.nav.reservation}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2"
            aria-label={open ? t.common.close : t.common.menu}
            aria-expanded={open}
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-charcoal transition-all ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2 h-px w-6 bg-charcoal transition-all ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-4 h-px w-6 bg-charcoal transition-all ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="lg:hidden border-t border-sand-beige/60 bg-ivory/95 backdrop-blur-md">
          <nav className="container-dv flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-3 text-sm text-charcoal/80 border-b border-sand-beige/40 last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={`${base}/reservation`}
              className="btn-primary mt-4 w-full"
            >
              {t.nav.reservation}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
