import { Suspense } from "react";
import { getDict } from "@/lib/i18n";
import ReservationForm from "@/components/ReservationForm";

export const metadata = {
  title: "Reservation",
  description:
    "Ajukan reservasi DVIELLA melalui WhatsApp — Villa, Kirana, atau Tedja Family Room.",
};

export default async function ReservationPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);

  return (
    <section className="pt-32">
      <div className="container-dv max-w-5xl pb-16">
        <p className="eyebrow mb-3">{t.nav.reservation}</p>
        <h1 className="heading text-5xl leading-tight md:text-6xl">
          {t.reservation.title}
        </h1>
        <p className="mt-4 max-w-xl text-base text-soft-gray">
          {t.reservation.subtitle}
        </p>

        <div className="mt-12">
          <Suspense fallback={null}>
            <ReservationForm locale={locale} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
