"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { accommodations } from "@/lib/accommodations";
import { getDict } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { formatDate } from "@/lib/format";

export default function ReservationForm({ locale }) {
  const t = getDict(locale);
  const searchParams = useSearchParams();
  const preselect = searchParams.get("accommodation") || "";

  const [form, setForm] = useState({
    accommodation: accommodations.some((a) => a.slug === preselect)
      ? preselect
      : "",
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guestCount: 1,
    notes: "",
  });
  const [errors, setErrors] = useState({});

  const today = new Date().toISOString().split("T")[0];

  const accName = useMemo(() => {
    const a = accommodations.find((x) => x.slug === form.accommodation);
    return a ? a.name : "";
  }, [form.accommodation]);

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function validate() {
    const err = {};
    if (!form.accommodation) err.accommodation = t.reservation.required;
    if (!form.name.trim()) err.name = t.reservation.required;
    if (!form.phone.trim()) err.phone = t.reservation.required;
    if (!form.checkIn) err.checkIn = t.reservation.required;
    if (!form.checkOut) err.checkOut = t.reservation.required;
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      err.checkOut = t.reservation.invalidDates;
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  const ready =
    form.accommodation &&
    form.name.trim() &&
    form.phone.trim() &&
    form.checkIn &&
    form.checkOut &&
    form.checkOut > form.checkIn;

  function buildMessage() {
    return [
      t.reservation.msgGreeting,
      `${t.reservation.msgNameLabel}: ${form.name}`,
      `${t.reservation.msgAccLabel}: ${accName}`,
      `${t.reservation.msgCheckIn}: ${form.checkIn}`,
      `${t.reservation.msgCheckOut}: ${form.checkOut}`,
      `${t.reservation.msgGuests}: ${form.guestCount}`,
      `${t.reservation.msgNotes}: ${form.notes || "-"}`,
      "",
      t.reservation.msgClosing,
    ].join("\n");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    window.open(buildWhatsAppUrl(buildMessage()), "_blank", "noopener");
  }

  const inputCls =
    "w-full border border-bone/20 bg-canopy-700 px-4 py-3.5 text-sm text-bone placeholder:text-ash/50 focus:border-sage focus:outline-none transition-colors [color-scheme:dark]";
  const labelCls =
    "mb-2 block text-[0.65rem] font-semibold uppercase tracking-caps text-ash";
  const errCls = "mt-1.5 text-xs text-clay";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Akomodasi */}
        <div>
          <label className={labelCls}>{t.reservation.accommodation} *</label>
          <select
            value={form.accommodation}
            onChange={update("accommodation")}
            className={inputCls}
          >
            <option value="">{t.reservation.selectPlaceholder}</option>
            {accommodations.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
                {a.type === "hotel" ? " (Hotel)" : " (Villa)"}
              </option>
            ))}
          </select>
          {errors.accommodation && (
            <p className={errCls}>{errors.accommodation}</p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>{t.reservation.name} *</label>
            <input
              type="text"
              value={form.name}
              onChange={update("name")}
              className={inputCls}
              autoComplete="name"
            />
            {errors.name && <p className={errCls}>{errors.name}</p>}
          </div>
          <div>
            <label className={labelCls}>{t.reservation.phone} *</label>
            <input
              type="tel"
              value={form.phone}
              onChange={update("phone")}
              className={inputCls}
              placeholder="08xxxxxxxxxx"
              autoComplete="tel"
            />
            {errors.phone && <p className={errCls}>{errors.phone}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>{t.reservation.checkIn} *</label>
            <input
              type="date"
              min={today}
              value={form.checkIn}
              onChange={update("checkIn")}
              className={inputCls}
            />
            {errors.checkIn && <p className={errCls}>{errors.checkIn}</p>}
          </div>
          <div>
            <label className={labelCls}>{t.reservation.checkOut} *</label>
            <input
              type="date"
              min={form.checkIn || today}
              value={form.checkOut}
              onChange={update("checkOut")}
              className={inputCls}
            />
            {errors.checkOut && <p className={errCls}>{errors.checkOut}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>{t.reservation.guestCount} *</label>
            <input
              type="number"
              min={1}
              max={20}
              value={form.guestCount}
              onChange={update("guestCount")}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>{t.reservation.notes}</label>
          <textarea
            value={form.notes}
            onChange={update("notes")}
            rows={3}
            className={inputCls}
          />
        </div>

        <button
          type="submit"
          className="btn-sage w-full disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!ready}
        >
          {t.reservation.continue}
        </button>
      </form>

      {/* Request summary (PRD 4.12 & 5) */}
      <aside className="h-fit bg-limewash p-8 text-ink lg:sticky lg:top-28">
        <h3 className="font-display text-2xl font-light">{t.reservation.summary}</h3>
        <dl className="mt-6 space-y-3 text-sm">
          <Row label={t.reservation.accommodation} value={accName || "—"} />
          <Row label={t.reservation.name} value={form.name || "—"} />
          <Row label={t.reservation.phone} value={form.phone || "—"} />
          <Row
            label={t.reservation.checkIn}
            value={form.checkIn ? formatDate(form.checkIn, locale) : "—"}
          />
          <Row
            label={t.reservation.checkOut}
            value={form.checkOut ? formatDate(form.checkOut, locale) : "—"}
          />
          <Row label={t.reservation.guestCount} value={form.guestCount} />
          <Row label={t.reservation.notes} value={form.notes || "—"} />
        </dl>
        <p className="mt-6 border-l-2 border-sage/60 bg-sand p-4 text-xs italic text-olivegray">
          {t.reservation.notConfirmed}
        </p>
      </aside>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-ink/10 pb-2.5 last:border-0">
      <dt className="text-olivegray">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
