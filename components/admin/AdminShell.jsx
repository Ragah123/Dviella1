"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { useAdminAuth } from "@/components/admin/AdminAuth";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "grid" },
  { href: "/admin/booking", label: "Manajemen Booking", icon: "calendar-check" },
  { href: "/admin/kalender", label: "Kalender Ketersediaan", icon: "calendar" },
  { href: "/admin/penginapan", label: "Manajemen Penginapan", icon: "home" },
  { href: "/admin/harga", label: "Manajemen Harga", icon: "tag" },
  { href: "/admin/pembayaran", label: "Pembayaran", icon: "wallet" },
  { href: "/admin/konten", label: "Konten Website", icon: "image" },
  { href: "/admin/laporan", label: "Laporan", icon: "chart" },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: "settings" },
];

export default function AdminShell({ children }) {
  const { user, loading } = useAdminAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Guard: belum login → ke /admin/login (kecuali sedang di login).
  // pathname bisa punya trailing slash (trailingSlash: true), jadi normalkan.
  const isLogin = pathname.replace(/\/$/, "") === "/admin/login";
  useEffect(() => {
    if (!loading && !user && !isLogin) router.replace("/admin/login");
  }, [loading, user, isLogin, router]);

  if (isLogin) return children;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
        Memuat…
      </div>
    );
  }
  if (!user) return null;

  async function signOut() {
    if (isSupabaseConfigured) await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-6">
          <span className="font-semibold tracking-wide text-terracotta">
            d'Viella
          </span>
          <span className="text-xs text-slate-400">Admin</span>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {NAV.map((n) => {
            const current = pathname.replace(/\/$/, "");
            const active =
              n.href === "/admin"
                ? current === "/admin"
                : current.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-terracotta text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon name={n.icon} />
                {n.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-8">
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden rounded p-2 hover:bg-slate-100"
            aria-label="Menu"
          >
            <Icon name="menu" />
          </button>
          <div className="ml-auto flex items-center gap-4">
            <span className="hidden text-sm text-slate-500 sm:block">
              {user.email}
            </span>
            <button
              onClick={signOut}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:border-terracotta hover:text-terracotta"
            >
              Keluar
            </button>
          </div>
        </header>
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

// Ikon SVG garis sederhana.
function Icon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    "calendar-check": <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4M9 15l2 2 4-4" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></>,
    home: <><path d="M3 11l9-8 9 8M5 10v10h14V10" /></>,
    tag: <><path d="M3 11l8-8 10 10-8 8z" /><circle cx="8.5" cy="8.5" r="1.5" /></>,
    wallet: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M16 14h2" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="9" r="2" /><path d="M21 16l-5-5L4 20" /></>,
    chart: <><path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 00-.1-1l2-1.5-2-3.5-2.4 1a7 7 0 00-1.7-1L14.5 2h-5l-.3 2.5a7 7 0 00-1.7 1l-2.4-1-2 3.5L2.1 11a7 7 0 000 2l-2 1.5 2 3.5 2.4-1a7 7 0 001.7 1l.3 2.5h5l.3-2.5a7 7 0 001.7-1l2.4 1 2-3.5-2-1.5a7 7 0 00.1-1z" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}
