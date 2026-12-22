import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "About",
  description:
    "Profil dan cerita DVIELLA — penginapan luxury minimalist di Kemiling, Bandar Lampung.",
};

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const t = getDict(locale);
  const base = `/${locale}`;

  const content = {
    id: {
      title: "Tentang DVIELLA",
      lead: "Penginapan dengan filosofi luxury minimalist di Kemiling, Bandar Lampung.",
      paras: [
        "DVIELLA hadir untuk mereka yang mencari ketenangan tanpa kehilangan kenyamanan. Kami memadukan desain minimalis yang hangat dengan ruang yang lapang, privasi, dan perhatian pada detail.",
        "Kami menyediakan Villa pribadi serta dua pilihan akomodasi hotel: Kirana, yang memiliki pool kecil, dan Tedja Family Room yang dirancang untuk keluarga.",
        "Setiap akomodasi dirawat agar tamu merasa seperti di rumah sendiri. Reservasi dilakukan secara personal melalui WhatsApp agar kami dapat memastikan ketersediaan dan kebutuhan Anda.",
      ],
      note: "Konten ini bersifat umum dan tidak mengklaim fasilitas yang belum dikonfirmasi pemilik. Detail akan diperbarui setelah data lengkap tersedia.",
    },
    en: {
      title: "About DVIELLA",
      lead: "A luxury minimalist retreat in Kemiling, Bandar Lampung.",
      paras: [
        "DVIELLA is made for those seeking calm without giving up comfort. We blend a warm minimalist design with spacious living, privacy, and attention to detail.",
        "We offer a private Villa and two hotel options: Kirana, featuring a small pool, and Tedja Family Room, designed for families.",
        "Every accommodation is cared for so guests feel at home. Reservations are handled personally via WhatsApp so we can confirm availability and your needs.",
      ],
      note: "This content is general and does not claim facilities that are not yet confirmed by the owner. Details will be updated once complete data is available.",
    },
  };

  const c = content[locale] || content.id;

  return (
    <article className="pt-32">
      <div className="container-dv max-w-3xl pb-16">
        <p className="eyebrow mb-3">{t.homeAbout.eyebrow}</p>
        <h1 className="heading text-5xl leading-tight md:text-6xl">
          {c.title}
        </h1>
        <p className="mt-5 text-lg text-soft-gray">{c.lead}</p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-charcoal/85">
          {c.paras.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="mt-10 rounded-xl bg-sand-beige/40 p-5 text-sm italic text-soft-gray">
          {c.note}
        </p>

        <p className="mt-10 heading text-2xl text-champagne">
          {siteConfig.tagline[locale]}
        </p>

        <div className="mt-10 flex gap-4">
          <Link href={base} className="btn-outline">
            {t.common.backToHome}
          </Link>
          <Link href={`${base}/reservation`} className="btn-primary">
            {t.nav.reservation}
          </Link>
        </div>
      </div>
    </article>
  );
}
