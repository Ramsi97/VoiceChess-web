import axios, { type AxiosRequestConfig } from 'axios';
import { tokenStore } from './tokenStore';
import authRefreshClient from './refreshclient';

// ---------------------------------------------------------------------------
// 1. Base instance
// ---------------------------------------------------------------------------
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,  // automatically sends httpOnly auth cookies
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---------------------------------------------------------------------------
// 2. Request interceptor — attach token, handle FormData
// ---------------------------------------------------------------------------
api.interceptors.request.use(
  (config) => {
    const token = tokenStore.get();

    // Only attach to own API paths — prevents leaking token to third-party URLs
    if (token && (config.url?.startsWith('/') || !config.url?.startsWith('http'))) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    // Let the browser set Content-Type + boundary for FormData
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    // ⚠️ Never log config or config.headers here — easy token leak to Sentry/console

    return config;
  },
  (error) => Promise.reject(error)
);

// ---------------------------------------------------------------------------
// 3. Response interceptor — silent token refresh with race-condition guard
// ---------------------------------------------------------------------------

// Queue of failed requests waiting for the in-flight refresh to complete
let isRefreshing = false;
let refreshQueue: Array<(newToken: string) => void> = [];

function subscribeToRefresh(callback: (newToken: string) => void) {
  refreshQueue.push(callback);
}

function onRefreshed(newToken: string) {
  refreshQueue.forEach((cb) => cb(newToken));
  refreshQueue = [];
}

// Extend AxiosRequestConfig to carry the _retry flag
interface RetryableRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest: RetryableRequestConfig = error.config;

    // Auth endpoints answer 401 for "wrong password" etc. — that must reach the
    // form as an error message, not trigger a refresh + redirect to /login.
    const isAuthEndpoint = originalRequest?.url?.startsWith('/auth/');

    // Only handle 401s — and never retry a request that already triggered a refresh
    if (error.response?.status !== 401 || originalRequest._retry || isAuthEndpoint) {
      // Attach a clean, UI-safe message so components never touch raw response data
      error.userMessage = error.response
        ? (error.response.data?.message ?? 'Something went wrong. Please try again.')
        : 'Cannot reach the server. Check your connection and try again.';
      return Promise.reject(error);
    }

    // Another refresh is already in flight — queue this request until it resolves
    if (isRefreshing) {
      return new Promise<void>((resolve) => {
        subscribeToRefresh((newToken) => {
          originalRequest.headers = {
            ...originalRequest.headers,
            Authorization: `Bearer ${newToken}`,
          };
          resolve(api(originalRequest) as unknown as void);
        });
      });
    }

    // First 401 — kick off the refresh
    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // authRefreshClient has no interceptors → no risk of infinite loop
      const { data } = await authRefreshClient.post<{ accessToken: string }>('/auth/refresh');
      tokenStore.set(data.accessToken);
      onRefreshed(data.accessToken);

      originalRequest.headers = {
        ...originalRequest.headers,
        Authorization: `Bearer ${data.accessToken}`,
      };
      return api(originalRequest);
    } catch (refreshError) {
      tokenStore.clear();
      // Full reload intentionally — clears all in-memory state (Redux, component state, etc.)
      window.location.href = '/login';
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

// ---------------------------------------------------------------------------
// 4. CSRF protection (double-submit cookie pattern)
//    Only runs on state-changing requests when a csrf_token cookie is present.
// ---------------------------------------------------------------------------
api.interceptors.request.use((config) => {
  const mutatingMethods = ['post', 'put', 'patch', 'delete'];
  if (config.method && mutatingMethods.includes(config.method.toLowerCase())) {
    const csrfToken = document.cookie
      .split('; ')
      .find((row) => row.startsWith('csrf_token='))
      ?.split('=')[1];

    if (csrfToken) {
      config.headers['X-CSRF-Token'] = csrfToken;
    }
  }
  return config;
});

export default api;