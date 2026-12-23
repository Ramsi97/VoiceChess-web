import api from '../client';
import authRefreshClient from '../refreshclient';
import { tokenStore } from '../tokenStore';

// ---------------------------------------------------------------------------
// Types — mirror VoiceChess-backend/src/controllers/authController.js
// ---------------------------------------------------------------------------
export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignUpPayload {
  username: string;
  email: string;
  password: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  title?: string | null;
  country?: string | null;
  profilePicture?: string | null;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

// ---------------------------------------------------------------------------
// Auth endpoints. Components should use `useAuth()` instead of calling these
// directly, so the app-wide user state stays in sync.
// ---------------------------------------------------------------------------

/** Login — stores the access token in memory; server sets the refresh cookie. */
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', payload);
  tokenStore.set(data.accessToken);
  return data;
}

/** Sign up — same contract as login on success. */
export async function signUp(payload: SignUpPayload): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', payload);
  tokenStore.set(data.accessToken);
  return data;
}

/** Logout — tells the server to clear the refresh cookie, then drops the token. */
export async function logout(): Promise<void> {
  try {
    await authRefreshClient.post('/auth/logout');
  } finally {
    tokenStore.clear();
  }
}

/**
 * Re-hydrate the session on app start (e.g. after a page refresh) using the
 * httpOnly refresh cookie. Returns null when there is no valid session.
 */
export async function rehydrateSession(): Promise<AuthResponse | null> {
  try {
    const { data } = await authRefreshClient.post<AuthResponse>('/auth/refresh');
    tokenStore.set(data.accessToken);
    return data;
  } catch {
    return null;
  }
}
