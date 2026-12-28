"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { accommodations } from "@/lib/accommodations";
import { siteConfig, buildWhatsAppUrl, assetPath } from "@/lib/site-config";
import { formatPrice, normalizeWhatsApp } from "@/lib/format";
import {
  findAvailableUnits,
  calcTotal,
  nights,
  createBooking,
  uploadPaymentProof,
  DP_RATE,
} from "@/lib/booking";

const today = new Date().toISOString().split("T")[0];

export default function BookingFlow({ locale }) {
  const params = useSearchParams();
  const preSlug = params.get("accommodation") || "";

  const [step, setStep] = useState(1); // 1 cari, 2 form, 3 checkout, 4 selesai
  const [search, setSearch] = useState({
    slug: accommodations.some((a) => a.slug === preSlug) ? preSlug : "villa",
    checkIn: "",
    checkOut: "",
    guests: 2,
  });
  const [result, setResult] = useState(null); // {available, typeId, total}
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [pick, setPick] = useState(null); // unit terpilih
  const [form, setForm] = useState({ name: "", whatsapp: "", email: "", notes: "" });
  const [done, setDone] = useState(null); // {code}
  const [payMethod, setPayMethod] = useState("transfer"); // transfer | qris
  const [proofFile, setProofFile] = useState(null);
  const [proofBusy, setProofBusy] = useState(false);
  const [proofMsg, setProofMsg] = useState("");

  const acc = accommodations.find((a) => a.slug === search.slug);
  const n = nights(search.checkIn, search.checkOut);
  const total = acc && n > 0 ? calcTotal(acc.pricing, search.checkIn, search.checkOut) : 0;
  const dp = Math.round(total * DP_RATE);
  const rest = total - dp;

  async function doSearch(e) {
    e?.preventDefault();
    setErr("");
    if (!search.checkIn || !search.checkOut) return setErr("Isi tanggal check-in dan check-out.");
    if (search.checkOut <= search.checkIn) return setErr("Check-out harus setelah check-in.");
    if (acc && Number(search.guests) > acc.capacity)
      return setErr(`Jumlah tamu melebihi kapasitas (maks ${acc.capacity}).`);
    setBusy(true);
    const r = await findAvailableUnits(search.slug, search.checkIn, search.checkOut);
    setBusy(false);
    setResult(r);
    if (!r.available || r.available.length === 0) {
      setErr("Tidak ada unit tersedia untuk tanggal ini. Coba tanggal lain.");
    }
  }

  function choose(unit) {
    setPick({ ...unit, typeId: result.typeId });
    setStep(2);
    setErr("");
  }

  function toCheckout(e) {
    e.preventDefault();
    setErr("");
    if (!form.name.trim()) return setErr("Nama wajib diisi.");
    const wa = normalizeWhatsApp(form.whatsapp);
    if (!wa.ok) return setErr(wa.error);
    // Simpan nomor ter-normalisasi agar konsisten dgn tracking.
    setForm((s) => ({ ...s, whatsapp: wa.value }));
    setStep(3);
  }

  async function confirmBooking() {
    setErr("");
    setBusy(true);
    const r = await createBooking({
      slug: search.slug,
      unitId: pick.id,
      typeId: pick.typeId,
      name: form.name,
      whatsapp: form.whatsapp,
      email: form.email,
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      adults: Number(search.guests),
      children: 0,
      notes: form.notes,
      totalPrice: total,
    });
    setBusy(false);
    if (r.error) return setErr(r.error);
    setDone({ code: r.code });
    setStep(4);
  }

  async function submitProof() {
    setProofMsg("");
    if (!proofFile) {
      setProofMsg("Pilih file bukti transfer/QRIS dulu.");
      return;
    }
    setProofBusy(true);
    const r = await uploadPaymentProof({
      code: done.code,
      file: proofFile,
      amount: dp,
      method: payMethod,
    });
    setProofBusy(false);
    if (r.error) {
      setProofMsg(`Gagal: ${r.error}`);
      return;
    }
    setProofMsg("ok");
  }

  const inputCls =
    "w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta/20";
  const labelCls = "mb-2 block text-[0.7rem] font-semibold uppercase tracking-caps text-olivegray";

  const steps = ["Cari", "Data Pemesan", "Checkout", "Selesai"];

  return (
    <div className="rounded-lg bg-limewash p-6 text-ink shadow-xl shadow-canopy/20 ring-1 ring-brass/10 md:p-8">
      {/* Stepper elegan: nomor + garis penghubung */}
      <ol className="mb-8 flex items-center">
        {steps.map((s, i) => {
          const num = i + 1;
          const active = step === num;
          const doneStep = step > num;
          return (
            <li key={s} className="flex flex-1 items-center last:flex-none">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-terracotta text-white"
                      : doneStep
                      ? "bg-sage-dark text-white"
                      : "bg-ink/10 text-olivegray"
                  }`}
                >
                  {doneStep ? "✓" : num}
                </span>
                <span
                  className={`hidden text-xs font-medium sm:block ${
                    active ? "text-ink" : "text-olivegray"
                  }`}
                >
                  {s}
                </span>
              </div>
              {num < steps.length && (
                <span
                  className={`mx-3 h-px flex-1 ${doneStep ? "bg-sage-dark/40" : "bg-ink/10"}`}
                />
              )}
            </li>
          );
        })}
      </ol>

      {err && (
        <p className="mb-5 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-600">
          {err}
        </p>
      )}

      {/* STEP 1: Cari ketersediaan */}
      {step === 1 && (
        <form onSubmit={doSearch} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Akomodasi</label>
              <select className={inputCls} value={search.slug} onChange={(e) => { setSearch({ ...search, slug: e.target.value }); setResult(null); }}>
                {accommodations.map((a) => (
                  <option key={a.slug} value={a.slug}>{a.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Jumlah Tamu</label>
              <input type="number" min={1} max={acc?.capacity || 25} className={inputCls} value={search.guests} onChange={(e) => setSearch({ ...search, guests: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Check-in</label>
              <input type="date" min={today} className={inputCls} value={search.checkIn} onChange={(e) => setSearch({ ...search, checkIn: e.target.value, })} />
            </div>
            <div>
              <label className={labelCls}>Check-out</label>
              <input type="date" min={search.checkIn || today} className={inputCls} value={search.checkOut} onChange={(e) => setSearch({ ...search, checkOut: e.target.value })} />
            </div>
          </div>
          <button type="submit" disabled={busy} className="btn-sage w-full disabled:opacity-50">
            {busy ? "Memeriksa…" : "Cek Ketersediaan"}
          </button>

          {result && result.available && result.available.length > 0 && (
            <div className="mt-6 border-t border-ink/10 pt-6">
              <p className="mb-1 text-sm text-olivegray">
                {result.available.length} dari {result.total} unit tersedia · {n} malam · {formatPrice(total, locale)}
              </p>
              <div className="mt-3 space-y-2.5">
                {result.available.map((u) => (
                  <div key={u.id} className="flex items-center justify-between rounded-md border border-ink/12 bg-white px-5 py-4 transition-colors hover:border-terracotta/40">
                    <span className="font-display text-lg">{u.name}</span>
                    <button onClick={() => choose(u)} className="btn-sage px-5 py-2 text-xs">Pilih & Pesan</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
      )}

      {/* STEP 2: Data pemesan */}
      {step === 2 && (
        <form onSubmit={toCheckout} className="space-y-4">
          <p className="text-sm text-olivegray">
            {acc.name} — {pick?.name} · {search.checkIn} → {search.checkOut} ({n} malam)
          </p>
          <div>
            <label className={labelCls}>Nama Lengkap *</label>
            <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Nomor WhatsApp *</label>
              <input className={inputCls} placeholder="08xxxxxxxxxx" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Email (opsional)</label>
              <input type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Catatan (opsional)</label>
            <textarea rows={2} className={inputCls} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="btn-line-ink">Kembali</button>
            <button type="submit" className="btn-sage flex-1">Lanjut ke Checkout</button>
          </div>
        </form>
      )}

      {/* STEP 3: Checkout */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="rounded-md border border-ink/12 bg-white p-6">
            <h3 className="font-display text-xl">Ringkasan Pesanan</h3>
            <dl className="mt-4 space-y-2 text-sm">
              <Row l="Akomodasi" v={`${acc.name} — ${pick?.name}`} />
              <Row l="Pemesan" v={form.name} />
              <Row l="Check-in" v={search.checkIn} />
              <Row l="Check-out" v={search.checkOut} />
              <Row l="Jumlah malam" v={`${n} malam`} />
              <Row l="Jumlah tamu" v={search.guests} />
              <div className="my-2 border-t border-ink/10" />
              <Row l="Total harga" v={formatPrice(total, locale)} bold />
              <Row l="DP 30%" v={formatPrice(dp, locale)} accent />
              <Row l="Sisa (bayar saat check-in)" v={formatPrice(rest, locale)} />
            </dl>
          </div>

          <div className="rounded-md border border-ink/12 bg-white p-6">
            <h3 className="font-display text-xl">Pembayaran DP</h3>
            <p className="mt-2 text-sm text-olivegray">
              Bayar DP <b>{formatPrice(dp, locale)}</b>, lalu konfirmasi via WhatsApp dengan kode booking Anda.
            </p>

            {/* Pilih metode */}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setPayMethod("transfer")}
                className={`flex-1 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${payMethod === "transfer" ? "border-terracotta bg-terracotta text-white" : "border-ink/15 text-ink hover:border-terracotta/40"}`}
              >
                Transfer Bank
              </button>
              <button
                type="button"
                onClick={() => setPayMethod("qris")}
                className={`flex-1 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${payMethod === "qris" ? "border-terracotta bg-terracotta text-white" : "border-ink/15 text-ink hover:border-terracotta/40"}`}
              >
                QRIS
              </button>
            </div>

            {payMethod === "transfer" ? (
              <dl className="mt-5 space-y-1.5 text-sm">
                <Row l="Bank" v={siteConfig.bank.name} />
                <Row l="No. Rekening" v={siteConfig.bank.account} />
                <Row l="Atas Nama" v={siteConfig.bank.holder} />
              </dl>
            ) : (
              <div className="mt-5 flex flex-col items-center">
                <div className="overflow-hidden rounded-md border border-ink/12 bg-white p-2">
                  <Image
                    src={assetPath(siteConfig.qrisImage)}
                    alt="QRIS DVIELLA LAMPUNG"
                    width={280}
                    height={395}
                    className="h-auto w-[240px]"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-olivegray">
                  Scan dengan aplikasi bank/e-wallet apa pun · DVIELLA LAMPUNG
                </p>
              </div>
            )}

            <p className="mt-4 rounded bg-mustard/20 px-3 py-2 text-xs text-ink">
              Booking belum terkonfirmasi sampai pemilik memverifikasi pembayaran Anda. Batas bayar {siteConfig.paymentDeadlineHours} jam.
            </p>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="btn-line-ink">Kembali</button>
            <button onClick={confirmBooking} disabled={busy} className="btn-sage flex-1 disabled:opacity-50">
              {busy ? "Menyimpan…" : "Konfirmasi & Buat Booking"}
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Selesai */}
      {step === 4 && done && (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-dark/15 text-sage-dark">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <h3 className="mt-4 font-display text-2xl">Booking Dibuat</h3>
          <p className="mt-2 text-sm text-olivegray">Simpan kode booking Anda:</p>
          <p className="mt-2 font-display text-3xl text-terracotta">{done.code}</p>

          <div className="mx-auto mt-6 max-w-sm rounded-md border border-ink/12 bg-white p-6 text-left text-sm">
            <Row l="Akomodasi" v={`${acc.name} — ${pick?.name}`} />
            <Row l="Check-in" v={search.checkIn} />
            <Row l="Check-out" v={search.checkOut} />
            <Row l="DP yang harus dibayar" v={formatPrice(dp, locale)} accent />
          </div>

          {/* Upload bukti bayar (opsional) — admin verifikasi dari dashboard */}
          <div className="mx-auto mt-6 max-w-sm rounded-md border border-ink/12 bg-white p-6 text-left">
            <h4 className="font-display text-lg">Unggah Bukti Bayar</h4>
            <p className="mt-1 text-xs text-olivegray">
              Opsional. Unggah screenshot transfer/QRIS; admin akan memverifikasi dari sistem.
            </p>
            {proofMsg === "ok" ? (
              <p className="mt-4 rounded bg-sage-dark/10 px-3 py-2.5 text-sm text-sage-dark">
                ✓ Bukti terkirim. Menunggu verifikasi pemilik.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                  className="block w-full text-sm text-ink file:mr-3 file:rounded-md file:border-0 file:bg-ink/10 file:px-3 file:py-2 file:text-xs file:font-medium"
                />
                {proofMsg && proofMsg !== "ok" && (
                  <p className="text-xs text-red-600">{proofMsg}</p>
                )}
                <button
                  onClick={submitProof}
                  disabled={proofBusy}
                  className="btn-sage w-full py-2.5 text-sm disabled:opacity-50"
                >
                  {proofBusy ? "Mengunggah…" : "Kirim Bukti"}
                </button>
              </div>
            )}
          </div>

          <p className="mt-6 text-sm text-olivegray">
            Atau konfirmasi via WhatsApp:
          </p>
          <a
            href={buildWhatsAppUrl(
              `Halo d'Viella, saya sudah booking.\nKode: ${done.code}\nNama: ${form.name}\nAkomodasi: ${acc.name} (${pick?.name})\nCheck-in: ${search.checkIn}\nCheck-out: ${search.checkOut}\nDP: ${formatPrice(dp, "id")}\nSaya akan/sudah transfer DP. Mohon konfirmasi.`
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-line-ink mt-3"
          >
            Konfirmasi via WhatsApp
          </a>
          <p className="mt-4 text-xs text-olivegray">
            Lacak status kapan saja di halaman <b>Lacak Booking</b> dengan kode & nomor WhatsApp Anda.
          </p>
        </div>
      )}
    </div>
  );
}

function Row({ l, v, bold, accent }) {
  return (
    <div className="flex justify-between gap-4 py-0.5">
      <dt className="text-olivegray">{l}</dt>
      <dd className={`text-right ${accent ? "font-semibold text-terracotta" : bold ? "font-semibold text-ink" : "text-ink"}`}>{v}</dd>
    </div>
  );
}
