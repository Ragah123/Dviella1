"use client";

import { useState } from "react";
import { trackBooking } from "@/lib/booking";
import { formatPrice } from "@/lib/format";

export default function BookingTracker({ locale }) {
  const [code, setCode] = useState("");
  const [wa, setWa] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [booking, setBooking] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setBooking(null);
    if (!code.trim() || !wa.trim()) return setErr("Isi kode booking dan nomor WhatsApp.");
    setBusy(true);
    const r = await trackBooking(code, wa);
    setBusy(false);
    if (r.error) return setErr(r.error);
    setBooking(r.booking);
  }

  const inputCls =
    "w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta/20";
  const labelCls = "mb-2 block text-[0.7rem] font-semibold uppercase tracking-caps text-olivegray";

  const statusLabel = {
    pending: "Menunggu konfirmasi",
    confirmed: "Terkonfirmasi",
    checked_in: "Sedang menginap",
    checked_out: "Selesai",
    cancelled: "Dibatalkan",
  };

  return (
    <div className="rounded-lg bg-limewash p-6 text-ink shadow-xl shadow-canopy/20 ring-1 ring-brass/10 md:p-8">
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label className={labelCls}>Kode Booking</label>
          <input className={inputCls} placeholder="DVL-202701-0001" value={code} onChange={(e) => setCode(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Nomor WhatsApp</label>
          <input className={inputCls} placeholder="08xxxxxxxxxx" value={wa} onChange={(e) => setWa(e.target.value)} />
        </div>
        <button type="submit" disabled={busy} className="btn-sage disabled:opacity-50">
          {busy ? "Mencari…" : "Lacak"}
        </button>
      </form>

      {err && <p className="mt-5 rounded bg-red-50 px-4 py-2.5 text-sm text-red-600">{err}</p>}

      {booking && (
        <div className="mt-8 border-t border-ink/10 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl">{booking.code}</h3>
            <span className="rounded-full bg-terracotta/10 px-3 py-1 text-xs font-semibold text-terracotta">
              {statusLabel[booking.status] || booking.status}
            </span>
          </div>
          <dl className="mt-5 space-y-2 text-sm">
            <Row l="Pemesan" v={booking.guest_name} />
            <Row l="Akomodasi" v={booking.accommodation} />
            <Row l="Check-in" v={booking.check_in} />
            <Row l="Check-out" v={booking.check_out} />
            <Row l="Jumlah tamu" v={`${booking.adults} dewasa${booking.children ? ` · ${booking.children} anak` : ""}`} />
            <div className="my-2 border-t border-ink/10" />
            <Row l="Total harga" v={formatPrice(booking.total_price, locale)} bold />
            <Row l="Sudah dibayar" v={formatPrice(booking.paid, locale)} />
            <Row l="Sisa pembayaran" v={formatPrice(booking.remaining, locale)} accent />
          </dl>
        </div>
      )}
    </div>
  );
}

function Row({ l, v, bold, accent }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-olivegray">{l}</dt>
      <dd className={`text-right ${accent ? "font-semibold text-terracotta" : bold ? "font-semibold text-ink" : "text-ink"}`}>{v}</dd>
    </div>
  );
}
