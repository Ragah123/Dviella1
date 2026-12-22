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
