import { defaultPieces } from "react-chessboard";
import type { Color, PieceSymbol } from "chess.js";

type PromotionPickerProps = {
  color: Color;
  /** null = cancelled */
  onPick: (piece: PieceSymbol | null) => void;
};

const CHOICES: { piece: PieceSymbol; label: string }[] = [
  { piece: "q", label: "Queen" },
  { piece: "r", label: "Rook" },
  { piece: "b", label: "Bishop" },
  { piece: "n", label: "Knight" },
];

const PromotionPicker = ({ color, onPick }: PromotionPickerProps) => (
  <div
    className="absolute inset-0 z-20 flex items-center justify-center bg-[#0C1620]/70 backdrop-blur-sm"
    onClick={() => onPick(null)}
  >
    <div
      className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#111D2B] px-6 py-5 shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <p className="text-gray-300 font-nunito text-sm font-semibold tracking-wide">Promote to</p>
      <div className="flex gap-3">
        {CHOICES.map(({ piece, label }) => {
          const Piece = defaultPieces[`${color}${piece.toUpperCase()}`];
          return (
            <button
              key={piece}
              type="button"
              aria-label={label}
              title={label}
              onClick={() => onPick(piece)}
              className="w-16 h-16 rounded-xl bg-[#F0D9B5] hover:bg-[#C9A84C] transition-colors duration-150 p-1.5"
            >
              <Piece />
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => onPick(null)}
        className="text-gray-500 hover:text-gray-300 text-xs font-nunito"
      >
        Cancel
      </button>
    </div>
  </div>
);

export default PromotionPicker;
