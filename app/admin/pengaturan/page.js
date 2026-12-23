"use client";

import { useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { useAdminAuth } from "@/components/admin/AdminAuth";

export default function PengaturanPage() {
  const { user } = useAdminAuth();
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function changePassword(e) {
    e.preventDefault();
    setMsg(""); setErr("");
    if (pw.length < 6) return setErr("Password minimal 6 karakter.");
    if (pw !== pw2) return setErr("Konfirmasi password tidak cocok.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) setErr(error.message);
    else {
      setMsg("Password berhasil diubah.");
      setPw(""); setPw2("");
    }
  }

  const input = "w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-terracotta focus:ring-1 focus:ring-terracotta/30";
  const label = "mb-1.5 block text-xs font-medium text-slate-600";

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-800">Pengaturan</h1>
      <p className="mt-1 text-sm text-slate-500">Akun admin d'Viella.</p>

      <div className="mt-6 max-w-md space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-medium text-slate-800">Informasi Akun</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Email</dt>
              <dd className="font-medium">{user?.email || "—"}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={changePassword} className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-medium text-slate-800">Ubah Password</h2>
          {msg && <p className="mt-3 rounded bg-emerald-50 px-3 py-2 text-xs text-emerald-700">{msg}</p>}
          {err && <p className="mt-3 rounded bg-red-50 px-3 py-2 text-xs text-red-600">{err}</p>}
          <div className="mt-4 space-y-3">
            <div>
              <label className={label}>Password Baru</label>
              <input type="password" className={input} value={pw} onChange={(e) => setPw(e.target.value)} />
            </div>
            <div>
              <label className={label}>Konfirmasi Password</label>
              <input type="password" className={input} value={pw2} onChange={(e) => setPw2(e.target.value)} />
            </div>
          </div>
          <button type="submit" disabled={busy} className="mt-4 rounded-lg bg-terracotta px-4 py-2 text-sm font-medium text-white hover:bg-[#F47755] disabled:opacity-50">
            {busy ? "Menyimpan…" : "Simpan Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
