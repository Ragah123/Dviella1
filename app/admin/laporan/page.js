"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const fmt = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n || 0);

export default function LaporanPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    (async () => {
      const [{ data: bookings }, { data: payments }] = await Promise.all([
        supabase.from("bookings").select("status,total_price,source,accommodation_types(name)"),
        supabase.from("payments").select("type,amount,status"),
      ]);

      const b = bookings || [];
      const p = payments || [];

      const bookingStats = {
        total: b.length,
        confirmed: b.filter((x) => ["confirmed", "checked_in", "checked_out"].includes(x.status)).length,
        cancelled: b.filter((x) => x.status === "cancelled").length,
        pending: b.filter((x) => x.status === "pending").length,
      };

      const revenueByType = {};
      b.filter((x) => ["confirmed", "checked_in", "checked_out"].includes(x.status)).forEach((x) => {
        const name = x.accommodation_types?.name || "Lainnya";
        revenueByType[name] = (revenueByType[name] || 0) + Number(x.total_price || 0);
      });

      const bySource = {};
      b.forEach((x) => { bySource[x.source] = (bySource[x.source] || 0) + 1; });

      const paySum = {
        dp: p.filter((x) => x.type === "dp" && x.status === "verified").reduce((s, x) => s + Number(x.amount), 0),
        pelunasan: p.filter((x) => x.type === "pelunasan" && x.status === "verified").reduce((s, x) => s + Number(x.amount), 0),
        depositIn: p.filter((x) => x.type === "deposit" && x.status === "verified").reduce((s, x) => s + Number(x.amount), 0),
        depositOut: p.filter((x) => x.type === "pengembalian_deposit" && x.status === "verified").reduce((s, x) => s + Number(x.amount), 0),
        pending: p.filter((x) => x.status === "pending").reduce((s, x) => s + Number(x.amount), 0),
      };

      setData({ bookingStats, revenueByType, bySource, paySum, totalRevenue: Object.values(revenueByType).reduce((s, v) => s + v, 0) });
    })();
  }, []);

  if (!data) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Laporan</h1>
        <p className="mt-8 text-sm text-slate-400">Memuat…</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Laporan</h1>
      <p className="mt-1 text-sm text-slate-500">Ringkasan operasional d'Viella.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Total Booking" value={data.bookingStats.total} />
        <Stat label="Berhasil" value={data.bookingStats.confirmed} />
        <Stat label="Pending" value={data.bookingStats.pending} />
        <Stat label="Dibatalkan" value={data.bookingStats.cancelled} />
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Total Pendapatan</p>
        <p className="mt-2 text-3xl font-semibold text-terracotta">{fmt(data.totalRevenue)}</p>
        <p className="mt-1 text-xs text-slate-400">Deposit tidak dihitung sebagai pendapatan.</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Pendapatan per Tipe">
          {Object.keys(data.revenueByType).length === 0 ? <Empty /> : (
            <ul className="space-y-2.5 text-sm">
              {Object.entries(data.revenueByType).map(([k, v]) => (
                <li key={k} className="flex justify-between"><span className="text-slate-600">{k}</span><span className="font-medium">{fmt(v)}</span></li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Booking per Sumber">
          {Object.keys(data.bySource).length === 0 ? <Empty /> : (
            <ul className="space-y-2.5 text-sm">
              {Object.entries(data.bySource).map(([k, v]) => (
                <li key={k} className="flex justify-between"><span className="text-slate-600">{k}</span><span className="font-medium">{v}</span></li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Pembayaran">
          <ul className="space-y-2.5 text-sm">
            <Row l="Total DP (verified)" v={fmt(data.paySum.dp)} />
            <Row l="Total Pelunasan" v={fmt(data.paySum.pelunasan)} />
            <Row l="Deposit Diterima" v={fmt(data.paySum.depositIn)} />
            <Row l="Deposit Dikembalikan" v={fmt(data.paySum.depositOut)} />
            <Row l="Menunggu Verifikasi" v={fmt(data.paySum.pending)} />
          </ul>
        </Panel>
      </div>

      <p className="mt-6 text-xs text-slate-400">
        Ekspor PDF/Excel akan ditambahkan pada tahap berikutnya.
      </p>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-800">{value}</p>
    </div>
  );
}
function Panel({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="mb-4 font-medium text-slate-700">{title}</h2>
      {children}
    </div>
  );
}
function Row({ l, v }) {
  return <li className="flex justify-between"><span className="text-slate-600">{l}</span><span className="font-medium">{v}</span></li>;
}
function Empty() {
  return <p className="text-sm text-slate-400">Belum ada data.</p>;
}
