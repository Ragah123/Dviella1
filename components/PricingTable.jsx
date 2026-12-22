import { accommodations } from "@/lib/accommodations";
import { getDict } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";

export default function PricingTable({ locale }) {
  const t = getDict(locale);

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {accommodations.map((a) => (
          <div
            key={a.slug}
            className="rounded-2xl border border-sand-beige bg-warm-white p-7"
          >
            <h3 className="heading text-2xl">{a.name}</h3>
            <p className="mt-1 text-xs text-soft-gray">
              {t.common.capacity}: {a.capacity} {t.common.guests}
            </p>

            <dl className="mt-6 space-y-3">
              {[
                ["weekday", t.pricing.weekday],
                ["weekend", t.pricing.weekend],
                ["holiday", t.pricing.holiday],
              ].map(([key, label]) => (
                <div
                  key={key}
                  className="flex items-center justify-between border-b border-sand-beige/50 pb-2 last:border-0"
                >
                  <dt className="text-sm text-charcoal/80">{label}</dt>
                  <dd className="heading text-lg text-champagne">
                    {formatPrice(a.pricing[key], locale)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs italic text-soft-gray">{t.pricing.note}</p>
    </div>
  );
}
