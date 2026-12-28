"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const STATUS = ["pending", "confirmed", "checked_in", "checked_out", "cancelled"];
const STATUS_STYLE = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-emerald-100 text-emerald-700",
  checked_in: "bg-blue-100 text-blue-700",
  checked_out: "bg-slate-100 text-slate-600",
  cancelled: "bg-red-100 text-red-600",
};
const SOURCES = ["website", "whatsapp", "walk_in", "agoda", "tiket", "manual"];

function genCode() {
  return "DV" + Date.now().toString().slice(-6);
}

export default function BookingPage() {
  const [rows, setRows] = useState([]);
  const [types, setTypes] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState("");

  async function load() {
    if (!isSupabaseConfigured) return setLoading(false);
    setLoading(true);
    const [{ data: b }, { data: t }, { data: u }] = await Promise.all([
      supabase
        .from("bookings")
        .select("id,code,check_in,check_out,adults,children,source,total_price,status,notes,customers(name,whatsapp),accommodation_types(name)")
        .order("created_at", { ascending: false }),
      supabase.from("accommodation_types").select("id,name").order("name"),
      supabase.from("accommodation_units").select("id,name,type_id").order("name"),
    ]);
    setRows(b || []);
    setTypes(t || []);
    setUnits(u || []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  async function changeStatus(id, status) {
    await supabase.from("bookings").update({ status }).eq("id", id);
    load();
  }

  const filtered = rows.filter((r) => {
    if (filter !== "all" && r.status !== filter) return false;
    if (q) {
      const hay = `${r.code} ${r.customers?.name || ""}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Manajemen Booking</h1>
          <p className="mt-1 text-sm text-slate-500">Kelola reservasi pelanggan.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755]"
        >
          + Booking Manual
        </button>
      </div>

      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">{msg}</p>}

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          placeholder="Cari kode / nama…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-terracotta"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta"
        >
          <option value="all">Semua status</option>
          {STATUS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <p className="px-5 py-10 text-center text-sm text-slate-400">Memuat…</p>
        ) : filtered.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-400">Belum ada booking.</p>
        ) : (
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Tamu</th>
                <th className="px-4 py-3">Akomodasi</th>
                <th className="px-4 py-3">Check-in</th>
                <th className="px-4 py-3">Check-out</th>
                <th className="px-4 py-3">Sumber</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b border-slate-50 last:border-0">
                  <td className="px-4 py-3 font-medium">{r.code}</td>
                  <td className="px-4 py-3">{r.customers?.name || "—"}</td>
                  <td className="px-4 py-3">{r.accommodation_types?.name || "—"}</td>
                  <td className="px-4 py-3">{r.check_in}</td>
                  <td className="px-4 py-3">{r.check_out}</td>
                  <td className="px-4 py-3 text-slate-500">{r.source}</td>
                  <td className="px-4 py-3">
                    <select
                      value={r.status}
                      onChange={(e) => changeStatus(r.id, e.target.value)}
                      className={`rounded-full border-0 px-2.5 py-1 text-xs font-medium ${STATUS_STYLE[r.status]}`}
                    >
                      {STATUS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {new Intl.NumberFormat("id-ID").format(r.total_price || 0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <BookingForm
          types={types}
          units={units}
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            setMsg("Booking ditambahkan.");
            setTimeout(() => setMsg(""), 3000);
            load();
          }}
        />
      )}
    </div>
  );
}

function BookingForm({ types, units, onClose, onSaved }) {
  const [f, setF] = useState({
    name: "", whatsapp: "", type_id: "", unit_id: "", check_in: "", check_out: "",
    adults: 1, children: 0, source: "manual", total_price: 0, status: "pending",
  });
  // Unit yang cocok dengan tipe terpilih.
  const unitOptions = units.filter((u) => u.type_id === f.type_id);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const up = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (!f.name || !f.type_id || !f.check_in || !f.check_out) {
      setErr("Nama, akomodasi, dan tanggal wajib diisi.");
      return;
    }
    if (f.check_out <= f.check_in) {
      setErr("Check-out harus setelah check-in.");
      return;
    }
    // Unit WAJIB (BUG-005): hindari booking dengan unit_id null yang lolos
    // proteksi double-booking. Auto-pilih bila tipe hanya punya 1 unit.
    const resolvedUnitId =
      f.unit_id || (unitOptions.length === 1 ? unitOptions[0].id : "");
    if (!resolvedUnitId) {
      setErr("Pilih unit untuk tipe ini.");
      return;
    }
    // Pastikan unit yang dipilih memang milik tipe terpilih.
    if (!unitOptions.some((u) => u.id === resolvedUnitId)) {
      setErr("Unit tidak sesuai dengan tipe akomodasi.");
      return;
    }
    setBusy(true);
    // buat customer
    const { data: cust, error: ce } = await supabase
      .from("customers")
      .insert({ name: f.name, whatsapp: f.whatsapp })
      .select("id")
      .single();
    if (ce) {
      setBusy(false);
      setErr(ce.message);
      return;
    }
    const { error } = await supabase.from("bookings").insert({
      code: genCode(),
      customer_id: cust.id,
      type_id: f.type_id,
      unit_id: resolvedUnitId,
      check_in: f.check_in,
      check_out: f.check_out,
      adults: Number(f.adults),
      children: Number(f.children),
      source: f.source,
      total_price: Number(f.total_price),
      status: f.status,
    });
    setBusy(false);
    if (error) setErr(error.message);
    else onSaved();
  }

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta";
  const label = "mb-1 block text-xs font-medium text-slate-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="text-lg font-semibold text-slate-800">Booking Manual</h2>
        {err && <p className="mt-3 rounded bg-red-50 px-3 py-2 text-xs text-red-600">{err}</p>}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="col-span-2"><label className={label}>Nama Tamu *</label><input className={input} value={f.name} onChange={up("name")} /></div>
          <div><label className={label}>WhatsApp</label><input className={input} value={f.whatsapp} onChange={up("whatsapp")} /></div>
          <div><label className={label}>Akomodasi *</label>
            <select
              className={input}
              value={f.type_id}
              onChange={(e) => setF((s) => ({ ...s, type_id: e.target.value, unit_id: "" }))}
            >
              <option value="">— pilih —</option>
              {types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div><label className={label}>Unit {unitOptions.length > 1 ? "*" : ""}</label>
            <select className={input} value={f.unit_id} onChange={up("unit_id")} disabled={!f.type_id}>
              <option value="">
                {!f.type_id ? "— pilih tipe dulu —" : unitOptions.length === 1 ? unitOptions[0].name : "— pilih unit —"}
              </option>
              {unitOptions.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div><label className={label}>Check-in *</label><input type="date" className={input} value={f.check_in} onChange={up("check_in")} /></div>
          <div><label className={label}>Check-out *</label><input type="date" className={input} value={f.check_out} onChange={up("check_out")} /></div>
          <div><label className={label}>Dewasa</label><input type="number" min="1" className={input} value={f.adults} onChange={up("adults")} /></div>
          <div><label className={label}>Anak</label><input type="number" min="0" className={input} value={f.children} onChange={up("children")} /></div>
          <div><label className={label}>Sumber</label>
            <select className={input} value={f.source} onChange={up("source")}>
              {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div><label className={label}>Total Harga (Rp)</label><input type="number" className={input} value={f.total_price} onChange={up("total_price")} /></div>
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600">Batal</button>
          <button type="submit" disabled={busy} className="rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755] disabled:opacity-50">
            {busy ? "Menyimpan…" : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
