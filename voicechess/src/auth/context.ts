import { createContext } from "react";
import type { LoginPayload, SignUpPayload, User } from "../api/endpoints/auth";

export type AuthStatus = "loading" | "authenticated" | "guest";

export type AuthContextValue = {
  status: AuthStatus;
  user: User | null;
  login: (payload: LoginPayload) => Promise<User>;
  signUp: (payload: SignUpPayload) => Promise<User>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

