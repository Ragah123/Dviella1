"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export default function PenginapanPage() {
  const [types, setTypes] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(null); // type being edited
  const [msg, setMsg] = useState("");

  async function load() {
    if (!isSupabaseConfigured) {
      setMsg("Supabase belum terkonfigurasi.");
      return setLoading(false);
    }
    setLoading(true);
    const [{ data: t, error: e1 }, { data: u, error: e2 }] = await Promise.all([
      supabase.from("accommodation_types").select("id,slug,name,category,description,capacity,bedrooms,facilities,active").order("name"),
      supabase.from("accommodation_units").select("id,name,status,type_id").order("name"),
    ]);
    if (e1 || e2) setMsg(`Gagal memuat: ${(e1 || e2).message}`);
    setTypes(t || []);
    setUnits(u || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function save(e) {
    e.preventDefault();
    const { id, name, description, capacity, bedrooms, active } = edit;
    const { error } = await supabase.from("accommodation_types")
      .update({ name, description, capacity: Number(capacity), bedrooms: Number(bedrooms), active })
      .eq("id", id);
    if (error) { setMsg(`Gagal: ${error.message}`); return; }
    setEdit(null);
    setMsg("Tersimpan. Website akan ikut terbarui.");
    setTimeout(() => setMsg(""), 3000);
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Manajemen Penginapan</h1>
      <p className="mt-1 text-sm text-slate-500">Kelola tipe & unit. Perubahan tampil di website.</p>

      {msg && (
        <p className={`mt-4 rounded-lg px-4 py-2.5 text-sm ${msg.startsWith("Gagal") ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"}`}>
          {msg}
        </p>
      )}
      {!loading && types.length === 0 && !msg && (
        <p className="mt-4 rounded-lg bg-amber-50 px-4 py-2.5 text-sm text-amber-700">
          Data penginapan kosong. Pastikan tabel accommodation_types terisi & izin baca aktif.
        </p>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-slate-400">Memuat…</p>
      ) : (
        <div className="mt-6 space-y-5">
          {types.map((t) => (
            <div key={t.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium text-slate-800">{t.name}</h2>
                  <p className="mt-0.5 text-xs text-slate-400">{t.category} · {t.capacity} tamu · {t.bedrooms} kamar</p>
                  <p className="mt-2 max-w-2xl text-sm text-slate-600">{t.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {units.filter((u) => u.type_id === t.id).map((u) => (
                      <span key={u.id} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{u.name}</span>
                    ))}
                  </div>
                </div>
                <button onClick={() => setEdit({ ...t })} className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:border-terracotta hover:text-terracotta">Edit</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {edit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setEdit(null)}>
          <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-800">Edit {edit.name}</h2>
            <div className="mt-4 space-y-3">
              <div><label className="mb-1 block text-xs font-medium text-slate-500">Nama</label>
                <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
              <div><label className="mb-1 block text-xs font-medium text-slate-500">Deskripsi</label>
                <textarea rows={4} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" value={edit.description || ""} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1 block text-xs font-medium text-slate-500">Kapasitas</label>
                  <input type="number" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" value={edit.capacity || 0} onChange={(e) => setEdit({ ...edit, capacity: e.target.value })} /></div>
                <div><label className="mb-1 block text-xs font-medium text-slate-500">Kamar</label>
                  <input type="number" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta" value={edit.bedrooms || 0} onChange={(e) => setEdit({ ...edit, bedrooms: e.target.value })} /></div>
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} /> Aktif (tampil di website)
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={() => setEdit(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600">Batal</button>
              <button type="submit" className="rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755]">Simpan</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
