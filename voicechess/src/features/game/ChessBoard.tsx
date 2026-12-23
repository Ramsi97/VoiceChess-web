import { useMemo, useState, type CSSProperties } from "react";
import { Chessboard } from "react-chessboard";
import type { Color, PieceSymbol, Square } from "chess.js";
import type { BoardGame } from "./useChessGame";
import PromotionPicker from "./PromotionPicker";

type ChessBoardProps = {
  game: BoardGame;
  orientation: "white" | "black";
  /** Which colours the local user may move. Pass-and-play = both. */
  playableColors?: Color[];
};

const LIGHT = "#F0D9B5";
const DARK = "#B58863";
const HIGHLIGHT = "rgba(201, 168, 76, 0.45)"; // brand gold
const SELECTED = "rgba(201, 168, 76, 0.7)";

const dotStyle: CSSProperties = {
  backgroundImage: "radial-gradient(circle, rgba(20, 30, 45, 0.35) 22%, transparent 24%)",
};
const captureRingStyle: CSSProperties = {
  backgroundImage: "radial-gradient(circle, transparent 58%, rgba(20, 30, 45, 0.35) 60%)",
};
const checkStyle: CSSProperties = {
  backgroundImage: "radial-gradient(circle, rgba(239, 68, 68, 0.95) 0%, rgba(239, 68, 68, 0.5) 45%, transparent 75%)",
};

const ChessBoard = ({ game, orientation, playableColors = ["w", "b"] }: ChessBoardProps) => {
  const { state, legalTargets, isPromotionMove, makeMove } = game;
  const [selected, setSelected] = useState<Square | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(null);

  const canMoveNow = !state.isGameOver && playableColors.includes(state.turn);
  const targets = useMemo(() => (selected ? legalTargets(selected) : []), [selected, legalTargets]);

  const attemptMove = (from: Square, to: Square): boolean => {
    setSelected(null);
    if (isPromotionMove(from, to)) {
      setPendingPromotion({ from, to });
      return false; // snap back; the picker will play the move
    }
    return makeMove(from, to) !== null;
  };

  const ownsPiece = (pieceType: string | undefined) =>
    !!pieceType && pieceType[0] === state.turn && canMoveNow;

  const onSquareClick = ({ piece, square }: { piece: { pieceType: string } | null; square: string }) => {
    if (pendingPromotion) return;
    const sq = square as Square;

    if (selected && targets.some((t) => t.to === sq)) {
      attemptMove(selected, sq);
      return;
    }
    if (ownsPiece(piece?.pieceType)) {
      setSelected(selected === sq ? null : sq);
      return;
    }
    setSelected(null);
  };

  const squareStyles = useMemo(() => {
    const styles: Record<string, CSSProperties> = {};
    if (state.lastMove) {
      styles[state.lastMove.from] = { backgroundColor: HIGHLIGHT };
      styles[state.lastMove.to] = { backgroundColor: HIGHLIGHT };
    }
    if (state.checkSquare) styles[state.checkSquare] = checkStyle;
    if (selected) styles[selected] = { backgroundColor: SELECTED };
    for (const t of targets) {
      styles[t.to] = { ...styles[t.to], ...(t.capture ? captureRingStyle : dotStyle) };
    }
    return styles;
  }, [state.lastMove, state.checkSquare, selected, targets]);

  const onPromotionPick = (piece: PieceSymbol | null) => {
    if (piece && pendingPromotion) makeMove(pendingPromotion.from, pendingPromotion.to, piece);
    setPendingPromotion(null);
  };

  return (
    <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
      <Chessboard
        options={{
          id: "voicechess-board",
          position: state.fen,
          boardOrientation: orientation,
          lightSquareStyle: { backgroundColor: LIGHT },
          darkSquareStyle: { backgroundColor: DARK },
          squareStyles,
          dropSquareStyle: { boxShadow: "inset 0 0 0 4px rgba(201, 168, 76, 0.8)" },
          animationDurationInMs: 180,
          allowDragging: canMoveNow && !pendingPromotion,
          allowDrawingArrows: true,
          canDragPiece: ({ piece }) => ownsPiece(piece.pieceType),
          onPieceDrag: ({ square }) => setSelected(square as Square | null),
          onPieceDrop: ({ sourceSquare, targetSquare }) =>
            targetSquare ? attemptMove(sourceSquare as Square, targetSquare as Square) : false,
          onSquareClick,
        }}
      />

      {pendingPromotion && (
        <PromotionPicker color={state.turn} onPick={onPromotionPick} />
      )}
    </div>
  );
};

export default ChessBoard;
