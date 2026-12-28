import { siteConfig } from "@/lib/site-config";
import { getDict } from "@/lib/i18n";

export default function LocationMap({ locale }) {
  const t = getDict(locale);

  return (
    <div className="grid items-stretch gap-8 md:grid-cols-5">
      <div className="md:col-span-2">
        <p className="font-display text-2xl font-light leading-snug text-ink">
          {siteConfig.address[locale]}
        </p>
        <a
          href={siteConfig.maps.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-line-ink mt-7"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {t.common.getDirections}
        </a>
        <p className="mt-7 measure text-xs italic text-olivegray">
          {locale === "en"
            ? "Map location is a placeholder; replace with exact coordinates."
            : "Titik peta masih placeholder; ganti dengan koordinat yang tepat."}
        </p>
      </div>

      <div className="overflow-hidden md:col-span-3">
        <iframe
          title="d'Viella Location"
          src={siteConfig.maps.embedSrc}
          width="100%"
          height="100%"
          className="min-h-[360px] grayscale-[0.3]"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
