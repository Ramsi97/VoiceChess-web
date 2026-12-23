import type { EndReason, GameResult } from "./useChessGame";

type GameOverModalProps = {
  result: GameResult;
  endReason: EndReason;
  onNewGame: () => void;
  onClose: () => void;
  /** Rating change for the viewing player (online games). */
  ratingChange?: number;
  newGameLabel?: string;
};

const REASON_TEXT: Record<EndReason, string> = {
  CHECKMATE: "by checkmate",
  RESIGNATION: "by resignation",
  TIMEOUT: "on time",
  STALEMATE: "Stalemate",
  DRAW_AGREEMENT: "Draw by agreement",
  INSUFFICIENT_MATERIAL: "Insufficient material",
  THREEFOLD_REPETITION: "Threefold repetition",
  FIFTY_MOVE_RULE: "Fifty-move rule",
  ABANDONED: "Game abandoned",
};

const GameOverModal = ({ result, endReason, onNewGame, onClose, ratingChange, newGameLabel = "New game" }: GameOverModalProps) => {
  const isDraw = result === "DRAW";
  const title = isDraw ? "Draw" : result === "WHITE_WINS" ? "White wins" : "Black wins";
  const icon = isDraw ? "½" : result === "WHITE_WINS" ? "♔" : "♚";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-over-title"
    >
      <div
        className="w-full max-w-xs rounded-3xl border border-white/10 bg-[#111D2B] p-8 text-center shadow-[0_0_80px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-6xl leading-none text-[#C9A84C] drop-shadow-[0_0_24px_rgba(201,168,76,0.5)] mb-4">
          {icon}
        </div>
        <h2 id="game-over-title" className="text-2xl font-bold text-gray-100 font-playfair">
          {title}
        </h2>
        <p className="text-gray-400 font-nunito text-sm mt-1">{REASON_TEXT[endReason]}</p>
        {ratingChange !== undefined && (
          <p
            className={`mt-3 font-nunito text-sm font-bold ${
              ratingChange > 0 ? "text-green-400" : ratingChange < 0 ? "text-red-400" : "text-gray-400"
            }`}
          >
            Rating {ratingChange > 0 ? `+${ratingChange}` : ratingChange}
          </p>
        )}

        <div className="flex flex-col gap-2 mt-7">
          <button
            type="button"
            onClick={onNewGame}
            className="w-full py-2.5 rounded-xl bg-[#C9A84C] text-[#1A2B4A] font-nunito font-bold text-sm
              hover:bg-[#D9B85C] transition-colors duration-150 shadow-[0_2px_16px_rgba(201,168,76,0.3)]"
          >
            {newGameLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl border border-white/10 text-gray-300 font-nunito text-sm
              hover:bg-white/5 transition-colors duration-150"
          >
            View board
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
