// Format harga & tanggal secara konsisten (PRD bagian 7).

export function formatPrice(amount, locale) {
  const loc = locale === "en" ? "en-US" : "id-ID";
  try {
    return new Intl.NumberFormat(loc, {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `Rp ${Number(amount).toLocaleString("id-ID")}`;
  }
}

// Normalisasi nomor WhatsApp Indonesia ke format lokal 08xxxxxxxxxx.
// Menerima input "+62", "62", "08", atau dengan spasi/tanda hubung.
// Mengembalikan { ok, value, error }.
export function normalizeWhatsApp(raw) {
  if (!raw) return { ok: false, value: "", error: "Nomor WhatsApp wajib diisi." };
  // Buang semua karakter selain digit dan '+'.
  let s = String(raw).trim().replace(/[\s\-().]/g, "");
  if (/[^\d+]/.test(s)) {
    return { ok: false, value: s, error: "Nomor hanya boleh berisi angka." };
  }
  // Seragamkan ke awalan 0.
  if (s.startsWith("+62")) s = "0" + s.slice(3);
  else if (s.startsWith("62")) s = "0" + s.slice(2);
  else if (s.startsWith("+")) s = s.slice(1);
  // Nomor seluler Indonesia: 08 diikuti 8-11 digit (total 10-13 digit).
  if (!/^08\d{8,11}$/.test(s)) {
    return {
      ok: false,
      value: s,
      error: "Masukkan nomor WhatsApp Indonesia yang valid (mis. 081234567890).",
    };
  }
  return { ok: true, value: s, error: "" };
}

export function formatDate(dateStr, locale) {
  if (!dateStr) return "";
  const loc = locale === "en" ? "en-US" : "id-ID";
  try {
    return new Date(dateStr).toLocaleDateString(loc, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}
