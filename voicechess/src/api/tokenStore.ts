// In-memory access token — not localStorage.
// Invisible to XSS-scanning malware; disappears on page refresh
// (which is fine — refresh token cookie re-hydrates it).
let _accessToken: string | null = null;

export const tokenStore = {
  get: (): string | null => _accessToken,
  set: (token: string): void => {
    _accessToken = token;
  },
  clear: (): void => {
    _accessToken = null;
  },
};