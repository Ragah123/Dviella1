import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center bg-canopy px-6 text-center">
      <p className="font-display text-7xl font-light text-sage">404</p>
      <h1 className="mt-4 font-display text-3xl font-light text-bone">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-ash">Page not found.</p>
      <Link href="/id" className="btn-sage mt-10">
        Beranda / Home
      </Link>
    </div>
  );
}
