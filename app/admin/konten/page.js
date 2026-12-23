"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export default function KontenPage() {
  const [tab, setTab] = useState("testimonials");
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Konten Website</h1>
      <p className="mt-1 text-sm text-slate-500">Kelola testimoni & promo yang tampil di website.</p>

      <div className="mt-5 flex gap-2">
        {[["testimonials", "Testimoni"], ["promotions", "Promo"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-4 py-2 text-sm ${tab === k ? "bg-terracotta text-white" : "border border-slate-300 text-slate-600"}`}>{l}</button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "testimonials" ? <Testimonials /> : <Promotions />}
      </div>
    </div>
  );
}

function Testimonials() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [f, setF] = useState({ guest_name: "", rating: 5, review: "" });

  async function load() {
    if (!isSupabaseConfigured) return setLoading(false);
    const { data } = await supabase.from("testimonials").select("id,guest_name,rating,review,approved").order("created_at", { ascending: false });
    setRows(data || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function add(e) {
    e.preventDefault();
    if (!f.guest_name || !f.review) return;
    await supabase.from("testimonials").insert({ guest_name: f.guest_name, rating: Number(f.rating), review: f.review, approved: false });
    setF({ guest_name: "", rating: 5, review: "" });
    load();
  }
  async function toggle(id, approved) { await supabase.from("testimonials").update({ approved }).eq("id", id); load(); }
  async function remove(id) { await supabase.from("testimonials").delete().eq("id", id); load(); }

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta";

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-medium text-slate-700">Tambah Testimoni</h3>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <input className={input} placeholder="Nama tamu" value={f.guest_name} onChange={(e) => setF({ ...f, guest_name: e.target.value })} />
          <select className={input} value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
          </select>
        </div>
        <textarea className={`${input} mt-3`} rows={2} placeholder="Ulasan" value={f.review} onChange={(e) => setF({ ...f, review: e.target.value })} />
        <button className="mt-3 rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755]">Tambah</button>
      </form>

      {loading ? <p className="text-sm text-slate-400">Memuat…</p> : rows.length === 0 ? (
        <p className="text-sm text-slate-400">Belum ada testimoni.</p>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div>
                <p className="text-sm font-medium text-slate-800">{r.guest_name} <span className="text-amber-500">{"★".repeat(r.rating)}</span></p>
                <p className="mt-1 text-sm text-slate-600">{r.review}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button onClick={() => toggle(r.id, !r.approved)} className={`rounded-full px-2.5 py-1 text-xs font-medium ${r.approved ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                  {r.approved ? "Tampil" : "Disembunyikan"}
                </button>
                <button onClick={() => remove(r.id)} className="text-xs text-red-500 hover:underline">Hapus</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-slate-400">Hanya testimoni "Tampil" yang muncul di website.</p>
    </div>
  );
}

function Promotions() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [f, setF] = useState({ title: "", description: "" });

  async function load() {
    if (!isSupabaseConfigured) return setLoading(false);
    const { data } = await supabase.from("promotions").select("id,title,description,active").order("created_at", { ascending: false });
    setRows(data || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function add(e) {
    e.preventDefault();
    if (!f.title) return;
    await supabase.from("promotions").insert({ title: f.title, description: f.description, active: true });
    setF({ title: "", description: "" });
    load();
  }
  async function toggle(id, active) { await supabase.from("promotions").update({ active }).eq("id", id); load(); }
  async function remove(id) { await supabase.from("promotions").delete().eq("id", id); load(); }

  const input = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-terracotta";

  return (
    <div className="space-y-6">
      <form onSubmit={add} className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-medium text-slate-700">Tambah Promo</h3>
        <input className={input} placeholder="Judul promo" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        <textarea className={`${input} mt-3`} rows={2} placeholder="Deskripsi" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
        <button className="mt-3 rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755]">Tambah</button>
      </form>

      {loading ? <p className="text-sm text-slate-400">Memuat…</p> : rows.length === 0 ? (
        <p className="text-sm text-slate-400">Belum ada promo.</p>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <div><p className="text-sm font-medium text-slate-800">{r.title}</p><p className="mt-1 text-sm text-slate-600">{r.description}</p></div>
              <div className="flex shrink-0 items-center gap-2">
                <button onClick={() => toggle(r.id, !r.active)} className={`rounded-full px-2.5 py-1 text-xs font-medium ${r.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>{r.active ? "Aktif" : "Nonaktif"}</button>
                <button onClick={() => remove(r.id)} className="text-xs text-red-500 hover:underline">Hapus</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
