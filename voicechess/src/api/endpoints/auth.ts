import api from '../client';
import authRefreshClient from '../refreshclient';
import { tokenStore } from '../tokenStore';

// ---------------------------------------------------------------------------
// Types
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

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
}

// ---------------------------------------------------------------------------
// Auth endpoints
// ---------------------------------------------------------------------------

/**
 * Login — stores the returned access token in memory.
 * The server is expected to set the httpOnly refresh-token cookie itself.
 */
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', payload);
  tokenStore.set(data.accessToken);
  return data;
}

/**
 * Sign up — same contract as login on success.
 */
export async function signUp(payload: SignUpPayload): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', payload);
  tokenStore.set(data.accessToken);
  return data;
}

/**
 * Logout — clears in-memory token and tells the server to invalidate
 * the refresh-token cookie (server should set it to expired).
 */
export async function logout(): Promise<void> {
  try {
    await api.post('/auth/logout');
  } finally {
    tokenStore.clear();
    // Full reload to clear all in-memory state
    window.location.href = '/login';
  }
}

/**
 * Re-hydrate the access token on app start (e.g. after a page refresh).
 * Called once at app boot — sends the httpOnly refresh cookie to get a fresh token.
 */
export async function rehydrateToken(): Promise<string | null> {
  try {
    const { data } = await authRefreshClient.post<{ accessToken: string }>('/auth/refresh');
    tokenStore.set(data.accessToken);
    return data.accessToken;
  } catch {
    // Refresh cookie is expired/invalid — user must log in again
    return null;
  }
}
