import { Suspense } from "react";
import Image from "next/image";
import TapisOrnament from "@/components/TapisOrnament";
import BookingFlow from "@/components/BookingFlow";
import { siteConfig, assetPath } from "@/lib/site-config";

export const metadata = {
  title: "Booking Online",
  description:
    "Pesan Villa atau kamar Hotel d'Viella secara online — cek ketersediaan, checkout, dan bayar DP.",
};

export default async function BookingPage({ params }) {
  const { locale } = await params;
  return (
    <section className="relative min-h-screen overflow-hidden bg-canopy pt-28">
      <div className="container-dv relative pb-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Kolom kiri: panel visual (foto + tagline) */}
          <aside className="relative hidden overflow-hidden rounded-lg lg:block">
            <Image
              src={assetPath("/images/villa/villa-1.jpg")}
              alt="d'Viella"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canopy via-canopy/50 to-canopy/10" />
            <TapisOrnament
              corner="bl"
              tone="brass"
              className="absolute bottom-0 left-0 h-32 w-32 opacity-30"
            />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <h1 className="font-display text-display font-light text-bone">
                Booking Online
              </h1>
              <p className="mt-4 measure text-sm leading-relaxed text-bone/85">
                Cek ketersediaan, isi data, dan bayar DP 30%. Booking
                dikonfirmasi setelah pembayaran diverifikasi.
              </p>
              <p className="mt-6 flex items-center gap-3 font-display text-sm italic text-clay">
                <span className="h-px w-8 bg-brass/60" />
                {siteConfig.tagline[locale]}
              </p>
            </div>
          </aside>

          {/* Kolom kanan: alur booking */}
          <div>
            {/* Judul hanya tampil di mobile (desktop ada di panel kiri) */}
            <div className="mb-8 lg:hidden">
              <h1 className="font-display text-display font-light text-bone">
                Booking Online
              </h1>
              <p className="mt-3 measure text-base text-ash">
                Cek ketersediaan, isi data, bayar DP 30%.
              </p>
            </div>
            <Suspense fallback={null}>
              <BookingFlow locale={locale} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
