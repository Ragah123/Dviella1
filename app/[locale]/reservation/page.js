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
    <section className="bg-canopy pt-36">
      <div className="container-dv max-w-5xl pb-24">
        <h1 className="font-display text-display-lg font-light text-bone">
          {t.reservation.title}
        </h1>
        <p className="mt-5 measure text-lg text-ash">{t.reservation.subtitle}</p>

        <div className="mt-14">
          <Suspense fallback={null}>
            <ReservationForm locale={locale} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
