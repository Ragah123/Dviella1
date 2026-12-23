"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const AuthCtx = createContext({ user: null, loading: true });

export function useAdminAuth() {
  return useContext(AuthCtx);
}

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    let done = false;
    const finish = (u) => {
      done = true;
      setUser(u ?? null);
      setLoading(false);
    };

    supabase.auth
      .getSession()
      .then(({ data }) => finish(data.session?.user))
      .catch(() => finish(null));

    // Jaring pengaman: jika getSession lambat, baca ulang sesi (bukan
    // sekadar matikan loading dgn user=null, yang bisa menendang admin login).
    const t = setTimeout(() => {
      if (!done) {
        supabase.auth
          .getSession()
          .then(({ data }) => finish(data.session?.user))
          .catch(() => finish(null));
      }
    }, 4000);

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => {
      clearTimeout(t);
      sub.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthCtx.Provider value={{ user, loading }}>{children}</AuthCtx.Provider>
  );
}
