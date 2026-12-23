import { io, type Socket } from "socket.io-client";
import { tokenStore } from "../api/tokenStore";
import authRefreshClient from "../api/refreshclient";

// One shared connection for the whole app. Auth happens in the handshake with
// the in-memory access token (see backend src/realtime/socketServer.js).
let socket: Socket | null = null;

export function getSocket(): Socket {
  if (socket) return socket;

  const s = io(import.meta.env.VITE_SOCKET_URL || "/", {
    auth: (cb) => cb({ token: tokenStore.get() }),
    withCredentials: true,
  });

  // Access token expired between page load and connect → refresh once, retry.
  let retried = false;
  s.on("connect_error", async (err) => {
    if (err.message !== "unauthorized" || retried) return;
    retried = true;
    try {
      const { data } = await authRefreshClient.post<{ accessToken: string }>("/auth/refresh");
      tokenStore.set(data.accessToken);
      s.connect();
    } catch {
      /* session is gone; ProtectedRoute will send the user to /login */
    }
  });
  s.on("connect", () => {
    retried = false;
  });

  socket = s;
  return s;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}

export type Ack<T = object> = ({ ok: true } & T) | { ok: false; error: string };

/** Emit with an acknowledgement, as a promise (times out instead of hanging). */
export function emitWithAck<T = object>(event: string, payload?: unknown, timeoutMs = 8000): Promise<Ack<T>> {
  return new Promise((resolve) => {
    getSocket()
      .timeout(timeoutMs)
      .emit(event, payload, (err: Error | null, res: Ack<T>) => {
        resolve(err ? { ok: false, error: "Server did not respond — check your connection" } : res);
      });
  });
}
