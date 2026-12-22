import { Suspense } from "react";
import { getDict } from "@/lib/i18n";
import ReservationForm from "@/components/ReservationForm";
import TapisOrnament from "@/components/TapisOrnament";

export const metadata = {
  title: "Reservation",
  description:
    "Ajukan reservasi DVIELLA melalui WhatsApp — Villa, Kirana, atau Tedja Family Room.",
};

export default async function ReservationPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);

  return (
    <section className="relative overflow-hidden bg-canopy pt-36">
      <TapisOrnament corner="tr" tone="brass" className="absolute right-0 top-24 h-28 w-28 opacity-[0.15] md:h-44 md:w-44" />
      <TapisOrnament corner="bl" tone="sage" className="absolute bottom-0 left-0 h-28 w-28 opacity-[0.12] md:h-36 md:w-36" />
      <div className="container-dv relative max-w-5xl pb-24">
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
