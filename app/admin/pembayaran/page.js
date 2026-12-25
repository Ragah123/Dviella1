"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const PTYPE = { dp: "DP", pelunasan: "Pelunasan", deposit: "Deposit", pengembalian_deposit: "Pengembalian Deposit" };
const PSTATUS = ["pending", "verified", "rejected"];
const PSTYLE = {
  pending: "bg-amber-100 text-amber-700",
  verified: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-600",
};

export default function PembayaranPage() {
  const [rows, setRows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState("");

  async function load() {
    if (!isSupabaseConfigured) return setLoading(false);
    setLoading(true);
    const [{ data: p }, { data: b }] = await Promise.all([
      supabase.from("payments").select("id,type,amount,method,status,paid_at,proof_url,bookings(code,customers(name))").order("created_at", { ascending: false }),
      supabase.from("bookings").select("id,code,customers(name)").order("created_at", { ascending: false }),
    ]);
    setRows(p || []);
    setBookings(b || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function setStatus(id, status) {
    await supabase.from("payments").update({ status }).eq("id", id);
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Pembayaran</h1>
          <p className="mt-1 text-sm text-slate-500">Catat & verifikasi DP, pelunasan, deposit.</p>
        </div>
        <button onClick={() => setShowForm(true)} className="rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755]">+ Catat Pembayaran</button>
      </div>

      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">{msg}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <p className="px-5 py-10 text-center text-sm text-slate-400">Memuat…</p>
        ) : rows.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-400">Belum ada pembayaran.</p>
        ) : (
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3">Booking</th>
                <th className="px-4 py-3">Tamu</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3 text-right">Nominal</th>
                <th className="px-4 py-3">Metode</th>
                <th className="px-4 py-3">Bukti</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-slate-50 last:border-0">
                  <td className="px-4 py-3 font-medium">{r.bookings?.code || "—"}</td>
                  <td className="px-4 py-3">{r.bookings?.customers?.name || "—"}</td>
                  <td className="px-4 py-3">{PTYPE[r.type]}</td>
                  <td className="px-4 py-3 text-right">{new Intl.NumberFormat("id-ID").format(r.amount || 0)}</td>
                  <td className="px-4 py-3 text-slate-500">{r.method || "—"}</td>
                  <td className="px-4 py-3">
                    {r.proof_url ? (
                      <a href={r.proof_url} target="_blank" rel="noreferrer" className="text-terracotta hover:underline">
                        Lihat
                      </a>
                    ) : (
                      <span className="text-slate-300">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} className={`rounded-full border-0 px-2.5 py-1 text-xs font-medium ${PSTYLE[r.status]}`}>
                      {PSTATUS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <PaymentForm bookings={bookings} onClose={() => setShowForm(false)} onSaved={() => { setShowForm(false); setMsg("Pembayaran dicatat."); setTimeout(() => setMsg(""), 3000); load(); }} />
      )}
    </div>
  );
}

function PaymentForm({ bookings, onClose, onSaved }) {
  const [f, setF] = useState({ booking_id: "", type: "dp", amount: 0, method: "Transfer", status: "pending" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const up = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (!f.booking_id || !f.amount) return setErr("Booking dan nominal wajib diisi.");
    setBusy(true);
    const { error } = await supabase.from("payments").insert({
      booking_id: f.booking_id, type: f.type, amount: Number(f.amount),
      method: f.method, status: f.status, paid_at: new Date().toISOString(),
    });
    setBusy(false);
    if (error) setErr(error.message);
    else onSaved();
  }

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta";
  const label = "mb-1 block text-xs font-medium text-slate-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-slate-800">Catat Pembayaran</h2>
        {err && <p className="mt-3 rounded bg-red-50 px-3 py-2 text-xs text-red-600">{err}</p>}
        <div className="mt-4 space-y-3">
          <div><label className={label}>Booking *</label>
            <select className={input} value={f.booking_id} onChange={up("booking_id")}>
              <option value="">— pilih —</option>
              {bookings.map((b) => <option key={b.id} value={b.id}>{b.code} — {b.customers?.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={label}>Jenis</label>
              <select className={input} value={f.type} onChange={up("type")}>
                {Object.entries(PTYPE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div><label className={label}>Nominal (Rp)</label><input type="number" className={input} value={f.amount} onChange={up("amount")} /></div>
          </div>
          <div><label className={label}>Metode</label><input className={input} value={f.method} onChange={up("method")} /></div>
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600">Batal</button>
          <button type="submit" disabled={busy} className="rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755] disabled:opacity-50">{busy ? "…" : "Simpan"}</button>
        </div>
      </form>
    </div>
  );
}
