// =============================================================
// Jembatan data website ⇄ Supabase.
// Website membaca data dari Supabase bila tersedia; jika gagal,
// jatuh kembali ke data statis di lib/accommodations.js.
// Dipanggil dari komponen client (runtime, data live).
// =============================================================

import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { accommodations as fallback } from "@/lib/accommodations";

// Ambil tipe akomodasi + harga dari Supabase, lalu gabungkan dengan
// data statis (foto lokal & fasilitas tetap dari file sebagai dasar).
export async function fetchAccommodations() {
  if (!isSupabaseConfigured) return fallback;

  try {
    const [{ data: types, error: e1 }, { data: prices, error: e2 }] =
      await Promise.all([
        supabase
          .from("accommodation_types")
          .select("slug,name,category,description,capacity,bedrooms,facilities,active"),
        supabase.from("price_rules").select("type_id,day_type,price"),
      ]);

    if (e1 || !types || types.length === 0) return fallback;

    // Peta harga per type (butuh id; ambil id juga).
    const { data: typeIds } = await supabase
      .from("accommodation_types")
      .select("id,slug");
    const idToSlug = Object.fromEntries((typeIds || []).map((t) => [t.id, t.slug]));

    const priceBySlug = {};
    (prices || []).forEach((p) => {
      const slug = idToSlug[p.type_id];
      if (!slug) return;
      priceBySlug[slug] = priceBySlug[slug] || {};
      priceBySlug[slug][p.day_type] = Number(p.price);
    });

    // Gabungkan: mulai dari fallback (punya foto & teks lengkap),
    // timpa dengan nilai dari DB bila ada.
    return fallback.map((base) => {
      const db = types.find((t) => t.slug === base.slug);
      if (!db) return base;
      const p = priceBySlug[base.slug] || {};
      return {
        ...base,
        name: db.name || base.name,
        capacity: db.capacity ?? base.capacity,
        bedrooms: db.bedrooms ?? base.bedrooms,
        pricing: {
          weekday: p.weekday ?? base.pricing.weekday,
          weekend: p.weekend ?? base.pricing.weekend,
          holiday: p.holiday ?? p.weekend ?? base.pricing.holiday,
        },
      };
    });
  } catch {
    return fallback;
  }
}
