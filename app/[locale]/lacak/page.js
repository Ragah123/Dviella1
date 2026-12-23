import { Suspense } from "react";
import TapisOrnament from "@/components/TapisOrnament";
import BookingTracker from "@/components/BookingTracker";

export const metadata = {
  title: "Lacak Booking",
  description: "Lacak status reservasi d'Viella dengan kode booking dan nomor WhatsApp.",
};

export default async function LacakPage({ params }) {
  const { locale } = await params;
  return (
    <section className="relative overflow-hidden bg-canopy pt-36">
      <TapisOrnament corner="tr" tone="brass" className="absolute right-0 top-24 h-28 w-28 opacity-[0.15] md:h-44 md:w-44" />
      <div className="container-dv relative max-w-3xl pb-24">
        <h1 className="font-display text-display-lg font-light text-bone">Lacak Booking</h1>
        <p className="mt-5 measure text-lg text-ash">
          Masukkan kode booking dan nomor WhatsApp yang Anda gunakan saat memesan.
        </p>
        <div className="mt-12">
          <Suspense fallback={null}>
            <BookingTracker locale={locale} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
