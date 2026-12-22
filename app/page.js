"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DEFAULT_LOCALE } from "@/lib/i18n";

// Static export tidak mendukung redirect() server-side.
// Alihkan ke locale default di sisi browser; router Next.js
// otomatis menambahkan basePath (/Dviella1) saat di produksi.
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${DEFAULT_LOCALE}`);
  }, [router]);

  return (
    <div className="flex min-h-[60svh] items-center justify-center">
      <Link href={`/${DEFAULT_LOCALE}`} className="link-underline text-champagne">
        DVIELLA — Masuk ke situs / Enter site
      </Link>
    </div>
  );
}
