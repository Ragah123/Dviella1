"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    (async () => {
      try {
        const today = new Date().toISOString().split("T")[0];

        const [all, pending, checkinToday, checkoutToday, revenue, latest] =
          await Promise.all([
            supabase.from("bookings").select("id", { count: "exact", head: true }),
            supabase.from("bookings").select("id", { count: "exact", head: true }).eq("status", "pending"),
            supabase.from("bookings").select("id", { count: "exact", head: true }).eq("check_in", today),
            supabase.from("bookings").select("id", { count: "exact", head: true }).eq("check_out", today),
            supabase.from("bookings").select("total_price").in("status", ["confirmed", "checked_in", "checked_out"]),
            supabase.from("bookings").select("code,check_in,check_out,status,total_price").order("created_at", { ascending: false }).limit(5),
          ]);

        const totalRevenue = (revenue.data || []).reduce(
          (s, b) => s + Number(b.total_price || 0),
          0
        );

        setStats({
          total: all.count ?? 0,
          pending: pending.count ?? 0,
          checkinToday: checkinToday.count ?? 0,
          checkoutToday: checkoutToday.count ?? 0,
          revenue: totalRevenue,
        });
        setRecent(latest.data || []);
      } catch (e) {
        setErr(e.message);
      }
    })();
  }, []);

  const cards = [
    { label: "Total Booking", value: stats?.total },
    { label: "Pending Booking", value: stats?.pending },
    { label: "Check-in Hari Ini", value: stats?.checkinToday },
    { label: "Check-out Hari Ini", value: stats?.checkoutToday },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">
        Ringkasan operasional d'Viella Lampung.
      </p>

      {err && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {err}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {c.label}
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-800">
              {c.value ?? "—"}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Total Pendapatan
        </p>
        <p className="mt-2 text-3xl font-semibold text-terracotta">
          {stats
            ? new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              }).format(stats.revenue)
            : "—"}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Dari booking confirmed/checked-in/checked-out (deposit tidak dihitung).
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-medium text-slate-700">Booking Terbaru</h2>
        </div>
        {recent.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-400">
            Belum ada data booking.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3">Kode</th>
                <th className="px-5 py-3">Check-in</th>
                <th className="px-5 py-3">Check-out</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((b) => (
                <tr key={b.code} className="border-b border-slate-50 last:border-0">
                  <td className="px-5 py-3 font-medium">{b.code}</td>
                  <td className="px-5 py-3">{b.check_in}</td>
                  <td className="px-5 py-3">{b.check_out}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    {new Intl.NumberFormat("id-ID").format(b.total_price || 0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    pending: "bg-amber-100 text-amber-700",
    confirmed: "bg-emerald-100 text-emerald-700",
    checked_in: "bg-blue-100 text-blue-700",
    checked_out: "bg-slate-100 text-slate-600",
    cancelled: "bg-red-100 text-red-600",
  };
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${map[status] || "bg-slate-100"}`}>
      {status}
    </span>
  );
}
