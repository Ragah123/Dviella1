import { Suspense } from "react";
import TapisOrnament from "@/components/TapisOrnament";
import BookingFlow from "@/components/BookingFlow";

export const metadata = {
  title: "Booking Online",
  description:
    "Pesan Villa atau kamar Hotel d'Viella secara online — cek ketersediaan, checkout, dan bayar DP.",
};

export default async function BookingPage({ params }) {
  const { locale } = await params;
  return (
    <section className="relative overflow-hidden bg-canopy pt-36">
      <TapisOrnament corner="tr" tone="brass" className="absolute right-0 top-24 h-28 w-28 opacity-[0.15] md:h-44 md:w-44" />
      <div className="container-dv relative max-w-3xl pb-24">
        <h1 className="font-display text-display-lg font-light text-bone">
          Booking Online
        </h1>
        <p className="mt-5 measure text-lg text-ash">
          Cek ketersediaan, isi data, dan bayar DP 30%. Booking dikonfirmasi setelah pembayaran diverifikasi.
        </p>
        <div className="mt-12">
          <Suspense fallback={null}>
            <BookingFlow locale={locale} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
