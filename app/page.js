"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DEFAULT_LOCALE } from "@/lib/i18n";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${DEFAULT_LOCALE}`);
  }, [router]);

  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-canopy">
      <Link href={`/${DEFAULT_LOCALE}`} className="font-display text-xl text-sage link-quiet">
        d'Viella — Masuk ke situs / Enter site
      </Link>
    </div>
  );
}
