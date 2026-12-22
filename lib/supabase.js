import { createClient } from "@supabase/supabase-js";

// Kredensial dibaca dari .env.local (NEXT_PUBLIC_* agar tersedia di browser).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Apakah Supabase sudah dikonfigurasi (nilai asli, bukan placeholder).
export const isSupabaseConfigured = Boolean(
  url &&
    anonKey &&
    !url.includes("ISI_") &&
    !anonKey.includes("ISI_") &&
    url.startsWith("http")
);

// Buat client hanya jika terkonfigurasi; selain itu null (build statis aman).
export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;
