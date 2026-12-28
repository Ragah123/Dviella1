"use client";

import { useState, useMemo, useEffect } from "react";
import { accommodations } from "@/lib/accommodations";
import { getDict } from "@/lib/i18n";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

// Ketersediaan nyata per akomodasi (BUG-004: tidak lagi memakai data DEMO).
// Sumber: RPC get_availability (hanya unit_id + rentang tanggal, tanpa data
// pribadi) + availability_blocks (maintenance). Sebuah tanggal "terpesan"
// bila SELURUH unit tipe itu terisi; "tidak tersedia" bila diblokir.

export default function AvailabilityCalendar({ locale }) {
  const t = getDict(locale);
  const [slug, setSlug] = useState(accommodations[0].slug);
  const [offset, setOffset] = useState(0);

  const [totalUnits, setTotalUnits] = useState(0);
  const [unitIds, setUnitIds] = useState([]);
  const [bookings, setBookings] = useState([]); // {unit_id, check_in, check_out}
  const [blocks, setBlocks] = useState([]); // {unit_id, start_date, end_date}
  const [status, setStatus] = useState("loading"); // loading | ready | error

  // Ambil unit + ketersediaan tiap kali akomodasi berubah.
  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!isSupabaseConfigured) {
        setStatus("error");
        return;
      }
      setStatus("loading");
      try {
        const { data: ty } = await supabase
          .from("accommodation_types")
          .select("id")
          .eq("slug", slug)
          .single();
        if (!ty) throw new Error("type");
        const { data: units } = await supabase
          .from("accommodation_units")
          .select("id,status")
          .eq("type_id", ty.id);
        const activeUnits = (units || []).filter((u) => u.status === "active");
        const ids = activeUnits.map((u) => u.id);

        const [{ data: bk }, { data: bl }] = await Promise.all([
          supabase.rpc("get_availability", { p_type_slug: slug }),
          ids.length
            ? supabase
                .from("availability_blocks")
                .select("unit_id,start_date,end_date")
                .in("unit_id", ids)
            : Promise.resolve({ data: [] }),
        ]);

        if (cancelled) return;
        setTotalUnits(activeUnits.length);
        setUnitIds(ids);
        setBookings(bk || []);
        setBlocks(bl || []);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const { year, month, cells, label } = useMemo(() => {
    const now = new Date();
    const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const y = d.getFullYear();
    const m = d.getMonth();
    const firstDay = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let day = 1; day <= daysInMonth; day++) arr.push(day);
    const loc = locale === "en" ? "en-US" : "id-ID";
    const label = d.toLocaleDateString(loc, { month: "long", year: "numeric" });
    return { year: y, month: m, cells: arr, label };
  }, [offset, locale]);

  // Status tanggal: available bila minimal 1 unit bebas; booked bila semua
  // unit terpesan; unavailable bila semua unit diblokir (maintenance).
  function statusForDay(day) {
    if (status !== "ready" || totalUnits === 0) return "available";
    const dayStr = new Date(year, month, day).toISOString().split("T")[0];
    const takenByBooking = new Set();
    const takenByBlock = new Set();
    // Satu malam [dayStr, next). Booking menutup malam jika check_in<=day<check_out.
    bookings.forEach((b) => {
      if (b.check_in <= dayStr && dayStr < b.check_out) takenByBooking.add(b.unit_id);
    });
    blocks.forEach((bl) => {
      if (bl.start_date <= dayStr && dayStr <= bl.end_date) takenByBlock.add(bl.unit_id);
    });
    const freeUnits = unitIds.filter(
      (id) => !takenByBooking.has(id) && !takenByBlock.has(id)
    );
    if (freeUnits.length > 0) return "available";
    // Tidak ada unit bebas: bedakan diblokir vs terpesan.
    const allBlocked = unitIds.every((id) => takenByBlock.has(id));
    return allBlocked ? "unavailable" : "booked";
  }

  const weekdays =
    locale === "en"
      ? ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
      : ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const statusStyle = {
    available: "bg-white text-ink border-ink/15",
    booked: "bg-sand text-olivegray line-through border-transparent",
    unavailable: "bg-ink/10 text-olivegray/50 border-transparent",
  };

  const today = new Date();
  const isPast = (day) =>
    offset === 0 &&
    day &&
    new Date(year, month, day) <
      new Date(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      {/* Controls + legend */}
      <div>
        <label className="caps-label mb-3 block">
          {t.availability.selectAccommodation}
        </label>
        <div className="flex flex-col gap-2">
          {accommodations.map((a) => (
            <button
              key={a.slug}
              onClick={() => setSlug(a.slug)}
              className={`flex items-center justify-between border px-5 py-4 text-left transition-colors ${
                slug === a.slug
                  ? "border-sage-dark bg-ink text-limewash"
                  : "border-ink/15 text-ink hover:border-sage-dark"
              }`}
            >
              <span className="font-display text-lg">{a.name}</span>
              <span className={`text-xs ${slug === a.slug ? "text-sage-light" : "text-olivegray"}`}>
                {a.type === "villa" ? t.nav.villa : t.nav.hotel}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-2.5 text-sm">
          <p className="caps-label mb-3">{t.availability.legend}</p>
          <Legend swatch="bg-white border border-ink/20" label={t.availability.available} />
          <Legend swatch="bg-sand" label={t.availability.booked} />
          <Legend swatch="bg-ink/10" label={t.availability.unavailable} />
        </div>
        <p className="mt-6 measure text-xs italic text-olivegray">
          {t.availability.note}
        </p>
      </div>

      {/* Calendar */}
      <div className="bg-white p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display text-2xl text-ink">{label}</h3>
          <div className="flex items-center gap-2">
            <CalBtn onClick={() => setOffset((o) => Math.max(0, o - 1))} disabled={offset === 0} label="Prev">‹</CalBtn>
            <CalBtn onClick={() => setOffset((o) => Math.min(11, o + 1))} label="Next">›</CalBtn>
          </div>
        </div>

        {status === "loading" && (
          <p className="py-16 text-center text-sm text-olivegray">
            {locale === "en" ? "Loading availability…" : "Memuat ketersediaan…"}
          </p>
        )}
        {status === "error" && (
          <p className="py-16 text-center text-sm text-terracotta">
            {locale === "en"
              ? "Availability could not be loaded. Please check dates on the booking page."
              : "Ketersediaan gagal dimuat. Silakan cek tanggal di halaman booking."}
          </p>
        )}

        {status === "ready" && (
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {weekdays.map((w) => (
              <div key={w} className="py-2 text-[0.65rem] font-semibold uppercase tracking-caps text-olivegray">
                {w}
              </div>
            ))}
            {cells.map((day, i) => {
              if (!day) return <div key={`e-${i}`} />;
              const s = statusForDay(day);
              const past = isPast(day);
              const isToday =
                offset === 0 &&
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();
              return (
                <div
                  key={day}
                  className={`relative flex aspect-square items-center justify-center border text-sm ${
                    past ? "opacity-25 border-transparent" : statusStyle[s]
                  } ${isToday ? "ring-2 ring-terracotta ring-offset-1 font-semibold" : ""}`}
                  title={isToday ? (locale === "en" ? "Today" : "Hari ini") : t.availability[s]}
                >
                  {day}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Legend({ swatch, label }) {
  return (
    <span className="flex items-center gap-3 text-ink/80">
      <span className={`h-4 w-4 ${swatch}`} />
      {label}
    </span>
  );
}

function CalBtn({ onClick, disabled, label, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-sage-dark hover:text-sage-dark disabled:opacity-25"
    >
      {children}
    </button>
  );
}
