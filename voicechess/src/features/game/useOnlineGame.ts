import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";
import { emitWithAck, getSocket } from "../../realtime/socket";
import type { OnlineGameState } from "../../realtime/types";
import { takeSnapshot, type BoardGame, type GameSnapshot, type LegalTarget } from "./useChessGame";

type JoinAck = { state: OnlineGameState; color: Color | null };

function replay(moves: string[]): Chess {
  const chess = new Chess();
  for (const san of moves) chess.move(san);
  return chess;
}

function snapshotOf(chess: Chess, server: OnlineGameState | null): GameSnapshot {
  const outcome =
    server?.status === "FINISHED" && server.result && server.endReason
      ? { result: server.result, endReason: server.endReason }
      : null;
  return takeSnapshot(chess, outcome);
}

/**
 * Online game, server-authoritative.
 *
 * - The server's `game:state` is the truth; on every update we rebuild the
 *   board by replaying its SAN move list.
 * - Our own moves are applied locally right away (no round-trip lag), then
 *   sent to the server. If it rejects them we snap back to the last server state.
 * - Game-over detection is never done locally: the result comes from the server.
 */
export function useOnlineGame(gameId: string) {
  const [server, setServer] = useState<OnlineGameState | null>(null);
  const [receivedAt, setReceivedAt] = useState(0);
  const [myColor, setMyColor] = useState<Color | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState(true);
  const [snapshot, setSnapshot] = useState<GameSnapshot>(() => takeSnapshot(new Chess(), null));

  const chessRef = useRef(new Chess());
  const serverRef = useRef<OnlineGameState | null>(null);

  const applyServerState = useCallback((state: OnlineGameState) => {
    // Ignore stale snapshots (socket messages can race the join ack).
    const prev = serverRef.current;
    if (prev && state.serverNow < prev.serverNow) return;

    serverRef.current = state;
    chessRef.current = replay(state.moves);
    setServer(state);
    setReceivedAt(performance.now());
    setSnapshot(snapshotOf(chessRef.current, state));
  }, []);

  // Join the game room, and re-join after reconnects (the server forgets rooms).
  useEffect(() => {
    const socket = getSocket();
    let cancelled = false;

    const join = async () => {
      const res = await emitWithAck<JoinAck>("game:join", { gameId });
      if (cancelled) return;
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setError(null);
      setMyColor(res.color);
      applyServerState(res.state);
    };

    const onConnect = () => {
      setConnected(true);
      join();
    };
    const onDisconnect = () => setConnected(false);

    socket.on("game:state", applyServerState);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    if (socket.connected) join();

    return () => {
      cancelled = true;
      socket.off("game:state", applyServerState);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [gameId, applyServerState]);

  const canMove = !!server && server.status === "ONGOING" && myColor === snapshot.turn;

  const legalTargets = useCallback(
    (from: Square): LegalTarget[] => {
      if (!canMove) return [];
      return chessRef.current
        .moves({ square: from, verbose: true })
        .map((m) => ({ to: m.to, capture: m.isCapture() }));
    },
    // snapshot.fen: recompute after every position change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [canMove, snapshot.fen],
  );

  const isPromotionMove = useCallback(
    (from: Square, to: Square) =>
      chessRef.current.moves({ square: from, verbose: true }).some((m) => m.to === to && m.isPromotion()),
    [],
  );

  const resync = useCallback(() => {
    if (serverRef.current) {
      chessRef.current = replay(serverRef.current.moves);
      setSnapshot(snapshotOf(chessRef.current, serverRef.current));
    }
  }, []);

  const makeMove = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol) => {
      if (!canMove) return null;
      let move;
      try {
        move = chessRef.current.move({ from, to, promotion });
      } catch {
        return null;
      }
      // Optimistic: show it now. Clocks/result still come from the server.
      setSnapshot(snapshotOf(chessRef.current, serverRef.current));

      emitWithAck("game:move", { gameId, from, to, promotion }).then((res) => {
        if (!res.ok) {
          setError(res.error);
          resync();
        }
      });
      return move;
    },
    [canMove, gameId, resync],
  );

  const resign = useCallback(() => emitWithAck("game:resign", { gameId }), [gameId]);
  const draw = useCallback(
    (action: "offer" | "accept" | "decline") => emitWithAck("game:draw", { gameId, action }),
    [gameId],
  );

  const board: BoardGame = useMemo(
    () => ({ state: snapshot, legalTargets, isPromotionMove, makeMove }),
    [snapshot, legalTargets, isPromotionMove, makeMove],
  );

  return { board, server, receivedAt, myColor, error, clearError: () => setError(null), connected, resign, draw };
}
