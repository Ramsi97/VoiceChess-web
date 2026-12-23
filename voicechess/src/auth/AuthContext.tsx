import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import * as authApi from "../api/endpoints/auth";
import type { LoginPayload, SignUpPayload, User } from "../api/endpoints/auth";
import { AuthContext, type AuthStatus } from "./context";
import { disconnectSocket } from "../realtime/socket";

// Shared across StrictMode's double-mount so we only hit /auth/refresh once.
let bootPromise: Promise<authApi.AuthResponse | null> | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  // On boot: trade the httpOnly refresh cookie for an access token.
  useEffect(() => {
    let cancelled = false;
    bootPromise ??= authApi.rehydrateSession();
    bootPromise.then((session) => {
      if (cancelled) return;
      setUser(session?.user ?? null);
      setStatus(session ? "authenticated" : "guest");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const { user } = await authApi.login(payload);
    setUser(user);
    setStatus("authenticated");
    return user;
  }, []);

  const signUp = useCallback(async (payload: SignUpPayload) => {
    const { user } = await authApi.signUp(payload);
    setUser(user);
    setStatus("authenticated");
    return user;
  }, []);

  const logout = useCallback(async () => {
    disconnectSocket();
    await authApi.logout();
    bootPromise = null;
    setUser(null);
    setStatus("guest");
  }, []);

  const value = useMemo(
    () => ({ status, user, login, signUp, logout }),
    [status, user, login, signUp, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
