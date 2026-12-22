import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center text-center px-6">
      <p className="eyebrow mb-3">404</p>
      <h1 className="heading text-5xl">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-soft-gray">Page not found.</p>
      <Link href="/id" className="btn-primary mt-8">
        Beranda / Home
      </Link>
    </div>
  );
}
