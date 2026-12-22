"use client";

import { useState, useMemo } from "react";
import { accommodations } from "@/lib/accommodations";
import { getDict } from "@/lib/i18n";

// =============================================================
// Pratinjau kalender ketersediaan (PRD 4.9).
// Tanggal dikelola TERPISAH per akomodasi: memblokir satu
// akomodasi tidak memengaruhi yang lain.
//
// CATATAN: Data "booked"/"unavailable" di sini masih placeholder
// dari demo. Pada Fase 2 akan diambil dari database reservasi
// & tabel blocked_dates (Supabase).
// =============================================================

// Tanggal placeholder yang "terpesan"/"tidak tersedia" per slug.
// Format: "YYYY-MM-DD" relatif terhadap bulan berjalan dibuat dinamis di bawah.
const DEMO_OFFSETS = {
  villa: { booked: [5, 6, 7], unavailable: [20] },
  kirana: { booked: [10, 11], unavailable: [25, 26] },
  "tedja-family-room": { booked: [14, 15, 16], unavailable: [] },
};

function statusForDay(slug, y, m, day) {
  const offsets = DEMO_OFFSETS[slug] || { booked: [], unavailable: [] };
  if (offsets.unavailable.includes(day)) return "unavailable";
  if (offsets.booked.includes(day)) return "booked";
  return "available";
}

export default function AvailabilityCalendar({ locale }) {
  const t = getDict(locale);
  const [slug, setSlug] = useState(accommodations[0].slug);
  const [offset, setOffset] = useState(0); // 0 = bulan ini, 1 = bulan depan

  const { year, month, cells, label } = useMemo(() => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const y = d.getFullYear();
    const m = d.getMonth();
    const firstDay = new Date(y, m, 1).getDay(); // 0 = Minggu
    const daysInMonth = new Date(y, m + 1, 0).getDate();

    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let day = 1; day <= daysInMonth; day++) arr.push(day);

    const loc = locale === "en" ? "en-US" : "id-ID";
    const label = d.toLocaleDateString(loc, { month: "long", year: "numeric" });
    return { year: y, month: m, cells: arr, label };
  }, [offset, locale]);

  const weekdays =
    locale === "en"
      ? ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
      : ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const statusStyle = {
    available: "bg-warm-white text-charcoal border-sand-beige",
    booked: "bg-sand-beige/70 text-soft-gray line-through border-sand-beige",
    unavailable: "bg-charcoal/10 text-soft-gray/60 border-transparent",
  };

  const today = new Date();
  const isPast = (day) =>
    offset === 0 &&
    day &&
    new Date(year, month, day) <
      new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="rounded-2xl border border-sand-beige bg-warm-white p-6 md:p-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <label className="eyebrow mb-2 block">
            {t.availability.selectAccommodation}
          </label>
          <select
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="rounded-full border border-sand-beige bg-ivory px-5 py-2.5 text-sm focus:border-champagne focus:outline-none"
          >
            {accommodations.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOffset((o) => Math.max(0, o - 1))}
            disabled={offset === 0}
            className="h-9 w-9 rounded-full border border-sand-beige disabled:opacity-30 hover:border-champagne"
            aria-label="Prev"
          >
            ‹
          </button>
          <span className="heading min-w-[160px] text-center text-lg">
            {label}
          </span>
          <button
            onClick={() => setOffset((o) => Math.min(11, o + 1))}
            className="h-9 w-9 rounded-full border border-sand-beige hover:border-champagne"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center">
        {weekdays.map((w) => (
          <div key={w} className="py-2 text-xs font-medium text-soft-gray">
            {w}
          </div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const status = statusForDay(slug, year, month, day);
          const past = isPast(day);
          return (
            <div
              key={day}
              className={`aspect-square rounded-lg border text-sm flex items-center justify-center ${
                past
                  ? "opacity-30 border-transparent"
                  : statusStyle[status]
              }`}
              title={t.availability[status]}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-5 text-xs">
        <span className="font-medium text-charcoal/80">
          {t.availability.legend}:
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded border border-sand-beige bg-warm-white" />
          {t.availability.available}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-sand-beige/70" />
          {t.availability.booked}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-charcoal/10" />
          {t.availability.unavailable}
        </span>
      </div>

      <p className="mt-5 text-xs italic text-soft-gray">
        {t.availability.note}
      </p>
    </div>
  );
}
