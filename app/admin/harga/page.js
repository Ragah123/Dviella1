"use client";

import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const DAY_LABELS = { weekday: "Hari Kerja", weekend: "Akhir Pekan", holiday: "Hari Libur" };
const DAY_ORDER = ["weekday", "weekend", "holiday"];

export default function HargaPage() {
  const [types, setTypes] = useState([]);
  const [prices, setPrices] = useState({}); // { typeId: { weekday: {id,price}, ... } }
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const [{ data: t }, { data: p }] = await Promise.all([
      supabase.from("accommodation_types").select("id,name,slug").order("name"),
      supabase.from("price_rules").select("id,type_id,day_type,price"),
    ]);
    const map = {};
    (p || []).forEach((row) => {
      map[row.type_id] = map[row.type_id] || {};
      // ambil satu per day_type (abaikan duplikat lama)
      if (!map[row.type_id][row.day_type]) {
        map[row.type_id][row.day_type] = { id: row.id, price: row.price };
      }
    });
    setTypes(t || []);
    setPrices(map);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function setLocal(typeId, day, value) {
    setPrices((prev) => ({
      ...prev,
      [typeId]: {
        ...prev[typeId],
        [day]: { ...(prev[typeId]?.[day] || {}), price: value },
      },
    }));
  }

  async function saveRow(typeId, day) {
    setMsg("");
    setSaving(`${typeId}-${day}`);
    const cell = prices[typeId]?.[day];
    const price = Number(cell?.price) || 0;
    let error;
    if (cell?.id) {
      ({ error } = await supabase.from("price_rules").update({ price }).eq("id", cell.id));
    } else {
      const { data, error: e } = await supabase
        .from("price_rules")
        .insert({ type_id: typeId, day_type: day, price })
        .select("id")
        .single();
      error = e;
      if (data) setLocal(typeId, day, price);
    }
    setSaving("");
    setMsg(error ? `Gagal: ${error.message}` : "Tersimpan. Website akan ikut terbarui.");
    if (!error) setTimeout(() => setMsg(""), 3000);
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Manajemen Harga</h1>
      <p className="mt-1 text-sm text-slate-500">
        Ubah harga per tipe. Perubahan langsung tampil di website publik.
      </p>

      {msg && (
        <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">
          {msg}
        </p>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-slate-400">Memuat…</p>
      ) : (
        <div className="mt-6 space-y-5">
          {types.map((t) => (
            <div key={t.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-medium text-slate-800">{t.name}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {DAY_ORDER.map((day) => (
                  <div key={day}>
                    <label className="mb-1.5 block text-xs font-medium text-slate-500">
                      {DAY_LABELS[day]}
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                          Rp
                        </span>
                        <input
                          type="number"
                          value={prices[t.id]?.[day]?.price ?? ""}
                          onChange={(e) => setLocal(t.id, day, e.target.value)}
                          className="w-full rounded-lg border border-slate-300 py-2 pl-8 pr-3 text-sm outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30"
                        />
                      </div>
                      <button
                        onClick={() => saveRow(t.id, day)}
                        disabled={saving === `${t.id}-${day}`}
                        className="rounded-lg bg-terracotta px-3 py-2 text-xs font-medium text-white hover:bg-[#F47755] disabled:opacity-50"
                      >
                        {saving === `${t.id}-${day}` ? "…" : "Simpan"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
