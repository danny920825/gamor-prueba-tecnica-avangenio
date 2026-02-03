"use client";

import { signIn as authSignIn } from "@/services/auth.service";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "gamor_auth";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSession(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load auth session", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = async (credentials) => {
    const result = await authSignIn(credentials);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    setSession(result);
    return result;
  };

  const signOut = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setSession(null);
  };

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      token: session?.token ?? null,
      loading,
      signIn,
      signOut,
      isAuthenticated: Boolean(session?.user),
    }),
    [session, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
