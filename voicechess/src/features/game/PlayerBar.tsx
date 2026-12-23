import type { ReactNode } from "react";
import type { Color, PieceSymbol } from "chess.js";

type PlayerBarProps = {
  name: string;
  color: Color;
  rating?: number;
  /** Pieces this player has captured from the opponent. */
  captured: PieceSymbol[];
  /** Material lead for this player (only shown when > 0). */
  advantage: number;
  isTurn: boolean;
  /** Shown on the right instead of the "To move" badge (online games). */
  clock?: ReactNode;
  /** e.g. "(you)" */
  tag?: string;
};

// Captured pieces belong to the opponent, so render them in the opponent's glyphs.
const GLYPH: Record<Color, Record<PieceSymbol, string>> = {
  w: { p: "♙", n: "♘", b: "♗", r: "♖", q: "♕", k: "♔" },
  b: { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" },
};
const ORDER: PieceSymbol[] = ["q", "r", "b", "n", "p"];

const PlayerBar = ({ name, color, rating, captured, advantage, isTurn, clock, tag }: PlayerBarProps) => {
  const opponent: Color = color === "w" ? "b" : "w";
  const sorted = [...captured].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));

  return (
    <div
      className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border transition-colors duration-200
        ${isTurn ? "border-[#C9A84C]/50 bg-[#C9A84C]/[0.07]" : "border-white/8 bg-white/[0.03]"}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-lg
            ${color === "w" ? "bg-[#F0D9B5] text-[#1A2B4A]" : "bg-[#1A2B4A] text-[#F0D9B5] ring-1 ring-white/15"}`}
        >
          ♚
        </span>
        <div className="flex flex-col min-w-0">
          <span className="text-gray-200 font-nunito font-semibold text-sm truncate">
            {name}
            {rating !== undefined && <span className="text-gray-500 font-normal ml-1.5">({rating})</span>}
            {tag && <span className="text-[#C9A84C] font-normal text-xs ml-1.5">{tag}</span>}
          </span>
          <span className="text-gray-300 text-[18px] leading-none h-5 tracking-tight truncate">
            {sorted.map((p, i) => (
              <span key={i}>{GLYPH[opponent][p]}</span>
            ))}
            {advantage > 0 && (
              <span className="text-gray-500 text-xs font-nunito ml-1.5 align-middle">+{advantage}</span>
            )}
          </span>
        </div>
      </div>

      {clock ?? (isTurn && (
        <span className="flex items-center gap-1.5 text-[11px] font-nunito font-semibold uppercase tracking-widest text-[#C9A84C]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
          To move
        </span>
      ))}
    </div>
  );
};

export default PlayerBar;
