"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export default function KalenderPage() {
  const [units, setUnits] = useState([]);
  const [unitId, setUnitId] = useState("");
  const [bookings, setBookings] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [blockForm, setBlockForm] = useState({ start: "", end: "", reason: "" });
  const [blocking, setBlocking] = useState(false);

  async function loadUnits() {
    if (!isSupabaseConfigured) return setLoading(false);
    const { data } = await supabase
      .from("accommodation_units")
      .select("id,name,accommodation_types(name)")
      .order("name");
    setUnits(data || []);
    if (data && data.length && !unitId) setUnitId(data[0].id);
    setLoading(false);
  }

  async function loadData() {
    if (!unitId) return;
    const [{ data: b }, { data: bl }] = await Promise.all([
      supabase.from("bookings").select("check_in,check_out,status,customers(name)").eq("unit_id", unitId).neq("status", "cancelled"),
      supabase.from("availability_blocks").select("id,start_date,end_date,reason").eq("unit_id", unitId),
    ]);
    setBookings(b || []);
    setBlocks(bl || []);
  }

  useEffect(() => { loadUnits(); }, []);
  useEffect(() => { loadData(); }, [unitId]);

  const { year, month, cells, label } = useMemo(() => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + offset);
    const y = d.getFullYear(), m = d.getMonth();
    const first = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    const arr = [];
    for (let i = 0; i < first; i++) arr.push(null);
    for (let i = 1; i <= days; i++) arr.push(i);
    return { year: y, month: m, cells: arr, label: d.toLocaleDateString("id-ID", { month: "long", year: "numeric" }) };
  }, [offset]);

  function dayStatus(day) {
    if (!day) return null;
    const date = new Date(year, month, day);
    const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    for (const bl of blocks) {
      if (iso >= bl.start_date && iso <= bl.end_date) return { type: "blocked" };
    }
    for (const b of bookings) {
      if (iso >= b.check_in && iso < b.check_out)
        return { type: b.status === "pending" ? "pending" : "booked", name: b.customers?.name };
    }
    return { type: "available" };
  }

  async function blockRange(e) {
    e.preventDefault();
    setMsg("");
    const { start, end, reason } = blockForm;
    if (!start || !end) {
      setMsg("Isi tanggal mulai dan selesai.");
      return;
    }
    if (end < start) {
      setMsg("Tanggal selesai harus setelah atau sama dengan tanggal mulai.");
      return;
    }
    setBlocking(true);
    const { error } = await supabase
      .from("availability_blocks")
      .insert({ unit_id: unitId, start_date: start, end_date: end, reason: reason || "Maintenance" });
    setBlocking(false);
    if (error) {
      setMsg(`Gagal: ${error.message}`);
      return;
    }
    const days = Math.round((new Date(end) - new Date(start)) / 86400000) + 1;
    setMsg(`Tanggal diblokir (${days} hari).`);
    setBlockForm({ start: "", end: "", reason: "" });
    setTimeout(() => setMsg(""), 3000);
    loadData();
  }

  const style = {
    available: "bg-white text-slate-700 border-slate-200",
    booked: "bg-emerald-100 text-emerald-800 border-emerald-200",
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    blocked: "bg-slate-300 text-slate-500 border-slate-300",
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Kalender Ketersediaan</h1>
      <p className="mt-1 text-sm text-slate-500">Jadwal per unit. Blokir tanggal untuk maintenance/libur.</p>

      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">{msg}</p>}

      {loading ? (
        <p className="mt-8 text-sm text-slate-400">Memuat…</p>
      ) : (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <select value={unitId} onChange={(e) => setUnitId(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta">
              {units.map((u) => (
                <option key={u.id} value={u.id}>{u.name} — {u.accommodation_types?.name}</option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              <button onClick={() => setOffset((o) => o - 1)} className="h-9 w-9 rounded-lg border border-slate-200 hover:border-terracotta">‹</button>
              <span className="min-w-[150px] text-center font-medium">{label}</span>
              <button onClick={() => setOffset((o) => o + 1)} className="h-9 w-9 rounded-lg border border-slate-200 hover:border-terracotta">›</button>
            </div>
          </div>

          {/* Blokir rentang tanggal (maintenance) */}
          <form onSubmit={blockRange} className="mt-5 flex flex-wrap items-end gap-3 rounded-xl bg-slate-50 p-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Blokir dari</label>
              <input type="date" value={blockForm.start} onChange={(e) => setBlockForm({ ...blockForm, start: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Sampai</label>
              <input type="date" min={blockForm.start} value={blockForm.end} onChange={(e) => setBlockForm({ ...blockForm, end: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" />
            </div>
            <div className="flex-1 min-w-[160px]">
              <label className="mb-1 block text-xs font-medium text-slate-500">Alasan</label>
              <input type="text" placeholder="Maintenance" value={blockForm.reason} onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" />
            </div>
            <button type="submit" disabled={blocking} className="rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755] disabled:opacity-50">
              {blocking ? "…" : "Blokir Tanggal"}
            </button>
          </form>

          <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
            {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
              <div key={d} className="py-2 text-xs font-medium text-slate-400">{d}</div>
            ))}
            {cells.map((day, i) => {
              if (!day) return <div key={i} />;
              const s = dayStatus(day);
              return (
                <div key={day} className={`flex min-h-[48px] flex-col items-center justify-center rounded-lg border p-1 text-sm ${style[s.type]}`} title={s.name || s.type}>
                  <span>{day}</span>
                  {s.name && <span className="mt-0.5 w-full truncate text-[10px]">{s.name}</span>}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
            <Legend c="bg-white border border-slate-300" l="Tersedia" />
            <Legend c="bg-emerald-200" l="Terpesan" />
            <Legend c="bg-amber-200" l="Pending" />
            <Legend c="bg-slate-300" l="Diblokir" />
          </div>

          {blocks.length > 0 && (
            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">Tanggal Diblokir</p>
              <ul className="space-y-1.5 text-sm">
                {blocks.map((bl) => (
                  <li key={bl.id} className="flex items-center justify-between">
                    <span>{bl.start_date} → {bl.end_date} {bl.reason && <span className="text-slate-400">({bl.reason})</span>}</span>
                    <button onClick={async () => { await supabase.from("availability_blocks").delete().eq("id", bl.id); loadData(); }} className="text-xs text-red-500 hover:underline">Buka blokir</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Legend({ c, l }) {
  return <span className="flex items-center gap-2"><span className={`h-4 w-4 rounded ${c}`} />{l}</span>;
}
