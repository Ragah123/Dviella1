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
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const base = `/${locale}`;
  const links = [
    { href: `${base}#villa`, label: t.nav.villa },
    { href: `${base}#hotel`, label: t.nav.hotel },
    { href: `${base}#gallery`, label: t.nav.gallery },
    { href: `${base}#pricing`, label: t.nav.pricing },
    { href: `${base}/lacak`, label: "Lacak Booking" },
    { href: `${base}/rules`, label: t.rulesPage.nav },
    { href: `${base}#location`, label: t.nav.location },
  ];

  const otherLocale = locale === "id" ? "en" : "id";
  const switchHref = pathname.replace(
    new RegExp(`^/${locale}`),
    `/${otherLocale}`
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-canopy/92 backdrop-blur-md border-b border-bone/10"
          : "bg-transparent"
      }`}
    >
      <div className="container-dv flex items-center justify-between py-5">
        <Link
          href={base}
          className="font-display text-2xl font-light tracking-wide text-bone"
        >
          {siteConfig.brand}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="link-quiet text-sm text-bone/75 hover:text-bone"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={switchHref}
            className="text-xs font-semibold uppercase tracking-caps text-bone/70 transition-colors hover:text-clay"
            title={
              otherLocale === "en"
                ? "Switch language to English"
                : "Ganti bahasa ke Indonesia"
            }
          >
            <span className={locale === "id" ? "text-clay" : "text-bone/50"}>ID</span>
            <span className="mx-1 text-bone/30">/</span>
            <span className={locale === "en" ? "text-clay" : "text-bone/50"}>EN</span>
          </Link>

          <Link
            href={`${base}/booking`}
            className="hidden text-sm text-bone/80 link-quiet md:inline-block"
          >
            {t.nav.reservation}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-1 text-bone"
            aria-label={open ? t.common.close : t.common.menu}
            aria-expanded={open}
          >
            <span className="relative block h-4 w-6">
              <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`absolute left-0 top-2 h-px w-6 bg-current transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-4 h-px w-6 bg-current transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-bone/10 bg-canopy/97 backdrop-blur-md">
          <nav className="container-dv flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="border-b border-bone/8 py-3.5 text-sm text-bone/80 last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link href={`${base}/booking`} className="btn-sage mt-4 w-full">
              {t.nav.reservation}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
