import { useCallback, useState } from "react";
import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";

// Mirrors the Prisma enums in VoiceChess-backend/prisma/schema.prisma so a
// finished game can be persisted later without any translation layer.
export type GameResult = "WHITE_WINS" | "BLACK_WINS" | "DRAW";
export type EndReason =
  | "CHECKMATE"
  | "RESIGNATION"
  | "TIMEOUT"
  | "STALEMATE"
  | "DRAW_AGREEMENT"
  | "INSUFFICIENT_MATERIAL"
  | "THREEFOLD_REPETITION"
  | "FIFTY_MOVE_RULE"
  | "ABANDONED";

export type LegalTarget = { to: Square; capture: boolean };

export type GameSnapshot = {
  fen: string;
  turn: Color;
  history: Move[];
  lastMove: { from: Square; to: Square } | null;
  /** Square of the king that is currently in check, if any. */
  checkSquare: Square | null;
  isGameOver: boolean;
  result: GameResult | null;
  endReason: EndReason | null;
  /** Pieces each side has captured (captured.w = black pieces taken by white). */
  captured: Record<Color, PieceSymbol[]>;
  /** Material balance from white's point of view (positive = white ahead). */
  materialBalance: number;
};

const PIECE_VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

export type Outcome = { result: GameResult; endReason: EndReason } | null;

function detectOutcome(game: Chess): Outcome {
  if (game.isCheckmate()) {
    // The side to move is the one that got mated.
    return { result: game.turn() === "w" ? "BLACK_WINS" : "WHITE_WINS", endReason: "CHECKMATE" };
  }
  if (game.isStalemate()) return { result: "DRAW", endReason: "STALEMATE" };
  if (game.isInsufficientMaterial()) return { result: "DRAW", endReason: "INSUFFICIENT_MATERIAL" };
  if (game.isThreefoldRepetition()) return { result: "DRAW", endReason: "THREEFOLD_REPETITION" };
  if (game.isDrawByFiftyMoves()) return { result: "DRAW", endReason: "FIFTY_MOVE_RULE" };
  return null;
}

export function takeSnapshot(game: Chess, manualOutcome: Outcome): GameSnapshot {
  const history = game.history({ verbose: true });
  const last = history.at(-1);
  const outcome = manualOutcome ?? detectOutcome(game);

  const captured: Record<Color, PieceSymbol[]> = { w: [], b: [] };
  for (const m of history) {
    if (m.captured) captured[m.color].push(m.captured);
  }
  const score = (pieces: PieceSymbol[]) => pieces.reduce((s, p) => s + PIECE_VALUE[p], 0);
  // Promotions change material too: a promoted pawn adds (piece - pawn).
  const promoBonus = (color: Color) =>
    history
      .filter((m) => m.color === color && m.promotion)
      .reduce((s, m) => s + PIECE_VALUE[m.promotion!] - PIECE_VALUE.p, 0);

  const checkSquare = game.inCheck()
    ? (game.findPiece({ type: "k", color: game.turn() })[0] ?? null)
    : null;

  return {
    fen: game.fen(),
    turn: game.turn(),
    history,
    lastMove: last ? { from: last.from, to: last.to } : null,
    checkSquare,
    isGameOver: outcome !== null,
    result: outcome?.result ?? null,
    endReason: outcome?.endReason ?? null,
    captured,
    materialBalance:
      score(captured.w) + promoBonus("w") - (score(captured.b) + promoBonus("b")),
  };
}

/**
 * Single source of truth for one chess game.
 *
 * The UI never touches chess.js directly — it reads `state` and calls the
 * actions below. When multiplayer lands, moves arriving over the socket go
 * through the same `makeMove`, so the board components stay unchanged.
 */
export function useChessGame(initialFen?: string) {
  const [game] = useState(() => new Chess(initialFen));
  const [manualOutcome, setManualOutcome] = useState<Outcome>(null);
  const [state, setState] = useState<GameSnapshot>(() => takeSnapshot(game, null));

  const refresh = useCallback(
    (outcome: Outcome) => {
      setManualOutcome(outcome);
      setState(takeSnapshot(game, outcome));
    },
    [game],
  );

  const legalTargets = useCallback(
    (from: Square): LegalTarget[] => {
      if (state.isGameOver) return [];
      return game
        .moves({ square: from, verbose: true })
        .map((m) => ({ to: m.to, capture: m.isCapture() }));
    },
    [game, state.isGameOver],
  );

  const isPromotionMove = useCallback(
    (from: Square, to: Square) =>
      game.moves({ square: from, verbose: true }).some((m) => m.to === to && m.isPromotion()),
    [game],
  );

  /** Returns the played move, or null if it was illegal / the game is over. */
  const makeMove = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol): Move | null => {
      if (state.isGameOver) return null;
      try {
        const move = game.move({ from, to, promotion });
        refresh(null);
        return move;
      } catch {
        return null; // chess.js throws on illegal moves
      }
    },
    [game, refresh, state.isGameOver],
  );

  const resign = useCallback(
    (color: Color) => {
      if (state.isGameOver) return;
      refresh({ result: color === "w" ? "BLACK_WINS" : "WHITE_WINS", endReason: "RESIGNATION" });
    },
    [refresh, state.isGameOver],
  );

  const agreeDraw = useCallback(() => {
    if (state.isGameOver) return;
    refresh({ result: "DRAW", endReason: "DRAW_AGREEMENT" });
  }, [refresh, state.isGameOver]);

  /** Take back the last move (local games only). Also clears a resign/draw. */
  const undo = useCallback(() => {
    if (manualOutcome) {
      refresh(null);
      return;
    }
    if (game.undo()) refresh(null);
  }, [game, manualOutcome, refresh]);

  const reset = useCallback(() => {
    game.reset();
    refresh(null);
  }, [game, refresh]);

  return { state, legalTargets, isPromotionMove, makeMove, resign, agreeDraw, undo, reset };
}

export type ChessGame = ReturnType<typeof useChessGame>;

/**
 * The minimal surface <ChessBoard> needs. Implemented by `useChessGame`
 * (local pass-and-play) and `useOnlineGame` (server-authoritative).
 */
export type BoardGame = {
  state: GameSnapshot;
  legalTargets: (from: Square) => LegalTarget[];
  isPromotionMove: (from: Square, to: Square) => boolean;
  makeMove: (from: Square, to: Square, promotion?: PieceSymbol) => Move | null;
};
