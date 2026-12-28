import Link from "next/link";
import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { siteConfig, assetPath } from "@/lib/site-config";
import TapisOrnament from "@/components/TapisOrnament";

export const metadata = {
  title: "About",
  description:
    "Profil dan cerita d'Viella — penginapan tenang di Kemiling, Bandar Lampung.",
};

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);
  const base = `/${locale}`;

  const content = {
    id: {
      title: "Tentang d'Viella",
      lead: "Sebuah peristirahatan yang tenang di Kemiling, Bandar Lampung.",
      paras: [
        "d'Viella hadir untuk mereka yang mencari ketenangan tanpa kehilangan kenyamanan. Ruang yang lapang, privasi penuh, dan perhatian pada detail, di antara cahaya hangat dan dedaunan.",
        "Kami menyediakan Villa pribadi serta dua pilihan akomodasi hotel: Kirana, yang memiliki pool kecil, dan Tedja Family Room yang dirancang untuk keluarga.",
        "Setiap akomodasi dirawat agar tamu merasa seperti di rumah sendiri. Reservasi dilakukan secara personal melalui WhatsApp agar kami dapat memastikan ketersediaan dan kebutuhan Anda.",
      ],
      note: "Konten ini bersifat umum dan tidak mengklaim fasilitas yang belum dikonfirmasi pemilik. Detail akan diperbarui setelah data lengkap tersedia.",
    },
    en: {
      title: "About d'Viella",
      lead: "A quiet retreat in Kemiling, Bandar Lampung.",
      paras: [
        "d'Viella is made for those seeking calm without giving up comfort. Spacious living, full privacy, and attention to detail, among warm light and foliage.",
        "We offer a private Villa and two hotel options: Kirana, featuring a small pool, and Tedja Family Room, designed for families.",
        "Every accommodation is cared for so guests feel at home. Reservations are handled personally via WhatsApp so we can confirm availability and your needs.",
      ],
      note: "This content is general and does not claim facilities that are not yet confirmed by the owner. Details will be updated once complete data is available.",
    },
  };

  const c = content[locale] || content.id;

  return (
    <article className="bg-canopy">
      {/* Opening band */}
      <div className="relative overflow-hidden pt-40 pb-20">
        <Image
          src={assetPath("/images/villa/villa-11.jpg")}
          alt=""
          aria-hidden="true"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canopy/70 to-canopy" />
        <TapisOrnament corner="tr" tone="brass" className="absolute right-0 top-20 h-32 w-32 opacity-25 md:h-48 md:w-48" />
        <div className="container-dv relative max-w-measure">
          <h1 className="font-display text-display-lg font-light text-bone">
            {c.title}
          </h1>
          <p className="mt-6 font-display text-2xl font-light italic text-clay">
            {c.lead}
          </p>
        </div>
      </div>

      <div className="container-dv max-w-measure pb-24">
        <div className="space-y-7 text-lg leading-relaxed text-ash">
          {c.paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="mt-12 border-l-2 border-sage/50 bg-canopy-700 p-6 text-sm italic text-ash">
          {c.note}
        </p>

        <p className="mt-12 font-display text-3xl font-light text-bone">
          {siteConfig.tagline[locale]}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={base} className="btn-line">
            {t.common.backToHome}
          </Link>
          <Link href={`${base}/booking`} className="btn-sage">
            {t.nav.reservation}
          </Link>
        </div>
      </div>
    </article>
  );
}
