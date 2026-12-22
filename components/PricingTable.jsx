"use client";

import { useEffect, useState } from "react";
import { accommodations as fallback } from "@/lib/accommodations";
import { fetchAccommodations } from "@/lib/accommodations-db";
import { getDict } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";

// Harga diambil live dari Supabase (admin → website). Fallback: data file.
export default function PricingTable({ locale }) {
  const t = getDict(locale);
  const [list, setList] = useState(fallback);

  useEffect(() => {
    let active = true;
    fetchAccommodations().then((data) => {
      if (active && data) setList(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const rows = [
    ["weekday", t.pricing.weekday],
    ["weekend", t.pricing.weekend],
    ["holiday", t.pricing.holiday],
  ];

  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[640px] border-t border-bone/15">
          <div className="grid grid-cols-4 border-b border-bone/15">
            <div className="p-5" />
            {list.map((a) => (
              <div key={a.slug} className="border-l border-bone/15 p-5">
                <p className="font-display text-xl text-bone">{a.name}</p>
                <p className="mt-1 text-xs text-ash">
                  {a.capacity} {t.common.guests}
                </p>
              </div>
            ))}
          </div>

          {rows.map(([key, label]) => (
            <div key={key} className="grid grid-cols-4 border-b border-bone/15">
              <div className="flex items-center p-5 text-xs font-semibold uppercase tracking-caps text-sage">
                {label}
              </div>
              {list.map((a) => (
                <div
                  key={a.slug}
                  className="border-l border-bone/15 p-5 font-display text-lg text-clay"
                >
                  {formatPrice(a.pricing[key], locale)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs italic text-ash">{t.pricing.note}</p>
    </div>
  );
}
