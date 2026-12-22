import Link from "next/link";
import { getDict } from "@/lib/i18n";
import TapisOrnament from "@/components/TapisOrnament";

export const metadata = {
  title: "Ketentuan",
  description:
    "Ketentuan booking, deposit, peraturan tamu, akses & parkir d'Viella Lampung.",
};

export default async function RulesPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);
  const r = t.rulesPage;
  const base = `/${locale}`;

  return (
    <article className="relative overflow-hidden bg-limewash pt-36 text-ink">
      <TapisOrnament corner="tr" tone="sage" className="absolute right-0 top-24 h-28 w-28 opacity-[0.18] md:h-44 md:w-44" />

      <div className="container-dv relative max-w-5xl pb-24">
        <nav className="mb-8 flex items-center gap-2 text-xs text-olivegray">
          <Link href={base} className="link-quiet">
            {t.common.backToHome}
          </Link>
          <span className="text-ink/30">/</span>
          <span className="text-ink">{r.nav}</span>
        </nav>

        <h1 className="font-display text-display-lg font-light">{r.title}</h1>
        <p className="mt-5 measure text-lg text-olivegray">{r.subtitle}</p>

        <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {/* Booking terms */}
          <Block title={r.bookingTitle}>
            <dl className="divide-y divide-ink/10">
              {r.booking.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-olivegray">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Block>

          {/* Deposit */}
          <Block title={r.depositTitle}>
            <dl className="divide-y divide-ink/10">
              {r.deposit.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-olivegray">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs italic text-olivegray">{r.depositNote}</p>
          </Block>

          {/* Booking flow */}
          <Block title={r.flowTitle}>
            <ol className="space-y-3">
              {r.flow.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="font-display text-base text-terracotta">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Block>

          {/* Guest rules */}
          <Block title={r.guestTitle}>
            <List items={r.guest} />
          </Block>

          {/* Access & parking */}
          <Block title={r.accessTitle}>
            <List items={r.access} />
          </Block>

          {/* Payment safety */}
          <Block title={r.payTitle}>
            <List items={r.pay} />
          </Block>
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Link href={`${base}/reservation`} className="btn-sage">
            {t.nav.reservation}
          </Link>
          <Link href={base} className="btn-line-ink">
            {t.common.backToHome}
          </Link>
        </div>
      </div>
    </article>
  );
}

function Block({ title, children }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-light">{title}</h2>
      <span className="mt-3 mb-5 block h-px w-full bg-ink/15" />
      {children}
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-3 text-sm">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2 h-1 w-3 shrink-0 bg-terracotta" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
