// =============================================================
// Logika booking online (Fase A) — berjalan di browser via Supabase.
// Cek ketersediaan per unit, hitung harga & DP, buat kode, simpan booking.
// =============================================================

import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export const DP_RATE = 0.3; // DP 30%

// Hitung jumlah malam (check-out tidak dihitung sebagai malam).
export function nights(checkIn, checkOut) {
  const a = new Date(checkIn);
  const b = new Date(checkOut);
  return Math.max(0, Math.round((b - a) / 86400000));
}

// Apakah suatu tanggal termasuk weekend (Jumat/Sabtu) atau biasa.
// Villa: Jumat & Minggu = weekend, Sabtu & malam libur = holiday.
// Untuk kesederhanaan Fase A: Sabtu = holiday, Jumat/Minggu = weekend, lainnya weekday.
function dayType(date) {
  const d = date.getDay(); // 0 Min, 5 Jum, 6 Sab
  if (d === 6) return "holiday";
  if (d === 5 || d === 0) return "weekend";
  return "weekday";
}

// Hitung total harga menginap berdasarkan tarif per jenis hari tiap malam.
export function calcTotal(pricing, checkIn, checkOut) {
  const start = new Date(checkIn);
  const n = nights(checkIn, checkOut);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    total += pricing[dayType(d)] ?? pricing.weekday;
  }
  return total;
}

// Format kode booking DVL-YYYYMM-XXXX
export function makeBookingCode() {
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `DVL-${ym}-${rand}`;
}

// Ambil unit untuk sebuah tipe (slug) dari Supabase.
export async function getUnitsForType(slug) {
  if (!isSupabaseConfigured) return [];
  const { data: t } = await supabase
    .from("accommodation_types")
    .select("id")
    .eq("slug", slug)
    .single();
  if (!t) return [];
  const { data: units } = await supabase
    .from("accommodation_units")
    .select("id,name,status")
    .eq("type_id", t.id)
    .order("name");
  return { typeId: t.id, units: units || [] };
}

// Apakah dua rentang [aIn,aOut) dan [bIn,bOut) bertabrakan.
function overlaps(aIn, aOut, bIn, bOut) {
  return aIn < bOut && bIn < aOut;
}

// Cek unit mana dari sebuah tipe yang TERSEDIA pada rentang tanggal.
// Mengembalikan daftar unit tersedia (kosong = penuh).
export async function findAvailableUnits(slug, checkIn, checkOut) {
  if (!isSupabaseConfigured) return { available: [], total: 0 };
  const { typeId, units } = await getUnitsForType(slug);
  if (!units || units.length === 0) return { available: [], total: 0 };

  const unitIds = units.map((u) => u.id);

  // Booking aktif yang bertabrakan — lewat RPC aman (hanya unit_id + tanggal,
  // tanpa kode/harga/nama/customer_id). Lihat get_availability di SQL.
  const { data: bookings } = await supabase.rpc("get_availability", {
    p_type_slug: slug,
  });

  // Blokir maintenance.
  const { data: blocks } = await supabase
    .from("availability_blocks")
    .select("unit_id,start_date,end_date")
    .in("unit_id", unitIds);

  const taken = new Set();
  (bookings || []).forEach((b) => {
    if (overlaps(checkIn, checkOut, b.check_in, b.check_out)) taken.add(b.unit_id);
  });
  (blocks || []).forEach((bl) => {
    // block inklusif: end_date dianggap sampai hari itu
    const blOut = new Date(bl.end_date);
    blOut.setDate(blOut.getDate() + 1);
    if (overlaps(checkIn, checkOut, bl.start_date, blOut.toISOString().split("T")[0]))
      taken.add(bl.unit_id);
  });

  const available = units.filter(
    (u) => u.status === "active" && !taken.has(u.id)
  );
  return { typeId, available, total: units.length };
}

// Buat booking (status pending, source website). Mengembalikan {code, bookingId} atau {error}.
export async function createBooking({
  slug,
  unitId,
  typeId,
  name,
  whatsapp,
  email,
  checkIn,
  checkOut,
  adults,
  children,
  notes,
  totalPrice,
}) {
  if (!isSupabaseConfigured) return { error: "Supabase belum terkonfigurasi." };

  // Cek ulang ketersediaan tepat sebelum simpan (cegah double booking).
  const { available } = await findAvailableUnits(slug, checkIn, checkOut);
  const stillFree = available.some((u) => u.id === unitId);
  if (!stillFree) {
    return { error: "Maaf, unit baru saja terpesan. Silakan pilih tanggal/unit lain." };
  }

  // Pakai RPC: buat customer+booking di server (anon tak boleh SELECT balik).
  const { data, error } = await supabase.rpc("create_website_booking", {
    p_type_slug: slug,
    p_unit_id: unitId,
    p_name: name,
    p_whatsapp: whatsapp,
    p_email: email || "",
    p_check_in: checkIn,
    p_check_out: checkOut,
    p_adults: Number(adults),
    p_children: Number(children),
    p_total: totalPrice,
    p_notes: notes || "",
  });
  if (error) return { error: error.message };
  const row = Array.isArray(data) ? data[0] : data;
  if (!row || !row.ok) return { error: row?.message || "Gagal membuat booking." };

  return { code: row.code };
}

// Upload bukti bayar ke Storage lalu catat ke payments (via RPC).
export async function uploadPaymentProof({ code, file, amount, method }) {
  if (!isSupabaseConfigured) return { error: "Supabase belum terkonfigurasi." };
  if (!file) return { error: "Pilih file bukti transfer." };

  // Nama file unik: <kode>-<timestamp>.<ext>
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${code}-${Date.now()}.${ext}`;

  const { error: upErr } = await supabase.storage
    .from("bukti-bayar")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (upErr) return { error: `Gagal unggah: ${upErr.message}` };

  const { data: pub } = supabase.storage.from("bukti-bayar").getPublicUrl(path);
  const proofUrl = pub?.publicUrl || path;

  const { data, error } = await supabase.rpc("attach_payment_proof", {
    p_code: code,
    p_amount: amount,
    p_proof_url: proofUrl,
    p_method: method || "transfer",
  });
  if (error) return { error: error.message };
  const row = Array.isArray(data) ? data[0] : data;
  if (!row || !row.ok) return { error: row?.message || "Gagal mencatat bukti." };

  return { ok: true, proofUrl };
}

// Lacak booking lewat RPC aman (kode + whatsapp).
export async function trackBooking(code, whatsapp) {
  if (!isSupabaseConfigured) return { error: "Supabase belum terkonfigurasi." };
  const { data, error } = await supabase.rpc("track_booking", {
    p_code: code.trim(),
    p_whatsapp: whatsapp.trim(),
  });
  if (error) return { error: error.message };
  if (!data || data.length === 0)
    return { error: "Booking tidak ditemukan. Periksa kode & nomor WhatsApp." };
  return { booking: data[0] };
}
