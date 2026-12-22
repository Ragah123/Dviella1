import { siteConfig } from "@/lib/site-config";
import { getDict } from "@/lib/i18n";

export default function LocationMap({ locale }) {
  const t = getDict(locale);

  return (
    <div className="grid items-start gap-8 md:grid-cols-5">
      <div className="md:col-span-2">
        <p className="text-base leading-relaxed text-charcoal/80">
          {siteConfig.address[locale]}
        </p>
        <a
          href={siteConfig.maps.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline mt-6"
        >
          {t.common.getDirections}
        </a>
        <p className="mt-6 text-xs italic text-soft-gray">
          {locale === "en"
            ? "Map location is a placeholder; replace with the exact coordinates."
            : "Titik peta masih placeholder; ganti dengan koordinat yang tepat."}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-sand-beige md:col-span-3">
        <iframe
          title="DVIELLA Location"
          src={siteConfig.maps.embedSrc}
          width="100%"
          height="380"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
