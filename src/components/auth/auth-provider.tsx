"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";

type Account = { email?: string; name?: string };
type AuthCtx = { user: Account | null; loading: boolean };

const Ctx = createContext<AuthCtx>({ user: null, loading: true });

const configured = !!(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

function toAccount(user: User): Account {
  const name: unknown = user.user_metadata?.full_name;
  return { email: user.email, name: typeof name === "string" ? name : undefined };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Account | null>(null);
  const [loading, setLoading] = useState(configured);

  /**
   * The marketing pages can render without waiting for authentication. Load the
   * browser client at idle to show the visitor's account and react to changes.
   */
  useEffect(() => {
    if (!configured) return;
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    const connect = async () => {
      const { createClient } = await import("@/lib/supabase/browser");
      if (cancelled) return;
      const {
        data: { subscription },
      } = createClient().auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ? toAccount(session.user) : null);
        setLoading(false);
      });
      unsubscribe = () => subscription.unsubscribe();
    };

    // Safari only shipped requestIdleCallback in 16.4, so keep the timer fallback.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle
      ? window.requestIdleCallback(connect, { timeout: 3000 })
      : window.setTimeout(connect, 1200);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else clearTimeout(handle);
      unsubscribe?.();
    };
  }, []);

  return <Ctx value={{ user, loading }}>{children}</Ctx>;
}

export function useAuth() {
  return useContext(Ctx);
}
