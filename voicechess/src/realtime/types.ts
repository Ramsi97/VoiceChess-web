import type { Color } from "chess.js";
import type { EndReason, GameResult } from "../features/game/useChessGame";

// Mirrors GameManager.publicState() in VoiceChess-backend/src/realtime/gameManager.js
export type OnlinePlayer = { id: string; username: string; rating: number };

export type OnlineGameState = {
  id: string;
  type: "BULLET" | "BLITZ" | "RAPID" | "CLASSICAL";
  timeControl: string;
  status: "ONGOING" | "FINISHED";
  result: GameResult | null;
  endReason: EndReason | null;
  players: Record<Color, OnlinePlayer>;
  moves: string[]; // SAN
  fen: string;
  turn: Color;
  clocks: Record<Color, number>; // ms remaining as of serverNow
  clockRunning: Color | null;
  drawOfferBy: Color | null;
  ratingChanges: Record<Color, number> | null;
  serverNow: number;
};

export const TIME_CONTROL_GROUPS: { label: string; icon: string; controls: string[] }[] = [
  { label: "Bullet", icon: "⚡", controls: ["1+0", "2+1"] },
  { label: "Blitz", icon: "🔥", controls: ["3+2", "5+0", "5+3"] },
  { label: "Rapid", icon: "⏱", controls: ["10+0", "10+5", "15+10"] },
  { label: "Classical", icon: "♜", controls: ["30+20"] },
];
