import { useState, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChessBoard from "../features/game/ChessBoard";
import PlayerBar from "../features/game/PlayerBar";
import MoveList from "../features/game/MoveList";
import GameOverModal from "../features/game/GameOverModal";
import { useChessGame } from "../features/game/useChessGame";

type Confirming = "resign" | "draw" | null;

const ActionButton = ({
  onClick,
  disabled,
  danger,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`flex-1 py-2 rounded-lg text-[13px] font-nunito font-semibold border transition-colors duration-150
      disabled:opacity-35 disabled:cursor-not-allowed
      ${danger
        ? "border-red-500/40 text-red-300 bg-red-500/10 hover:bg-red-500/20"
        : "border-white/10 text-gray-300 hover:bg-white/5"}`}
  >
    {children}
  </button>
);

const GamePage = () => {
  // For now every game is a local pass-and-play game. Once multiplayer lands,
  // `gameId` will identify the server-side game; "new" stays the local board.
  const { gameId } = useParams<{ gameId: string }>();
  const game = useChessGame();
  const { state } = game;

  const [orientation, setOrientation] = useState<"white" | "black">("white");
  const [confirming, setConfirming] = useState<Confirming>(null);
  const [modalDismissed, setModalDismissed] = useState(false);

  const newGame = () => {
    game.reset();
    setConfirming(null);
    setModalDismissed(false);
  };
  const takeBack = () => {
    game.undo();
    setConfirming(null);
    setModalDismissed(false);
  };
  const confirmOrRun = (kind: Exclude<Confirming, null>, action: () => void) => {
    if (confirming === kind) {
      action();
      setConfirming(null);
    } else {
      setConfirming(kind);
    }
  };

  const turnName = state.turn === "w" ? "White" : "Black";
  const status = state.isGameOver
    ? "Game over"
    : state.checkSquare
      ? `${turnName} is in check!`
      : `${turnName} to move`;

  const topColor = orientation === "white" ? "b" : "w";
  const bottomColor = orientation === "white" ? "w" : "b";
  const bar = (color: "w" | "b") => (
    <PlayerBar
      name={color === "w" ? "White" : "Black"}
      color={color}
      captured={state.captured[color]}
      advantage={color === "w" ? state.materialBalance : -state.materialBalance}
      isTurn={!state.isGameOver && state.turn === color}
    />
  );

  return (
    <div className="chessboard-bg grid grid-cols-5 w-full min-h-screen">
      <div className="hidden md:block col-span-1 relative z-50">
        <Sidebar />
      </div>

      <main className="col-span-5 md:col-span-4 flex justify-center px-4 py-6 md:py-10">
        <div className="flex flex-col lg:flex-row gap-6 w-full max-w-5xl items-start">
          {/* ── Board column ── */}
          {/* Board + both player bars must fit the viewport height, otherwise
              dragging a piece auto-scrolls the page mid-move. */}
          <div className="flex flex-col gap-3 w-full lg:flex-1 mx-auto max-w-[min(640px,calc(100svh-230px))] min-w-[280px]">
            {bar(topColor)}
            <ChessBoard game={game} orientation={orientation} />
            {bar(bottomColor)}
          </div>

          {/* ── Side panel ── */}
          <aside className="flex flex-col gap-4 w-full lg:w-80 shrink-0 rounded-3xl border border-white/8 bg-[#111D2B]/80 backdrop-blur-md p-5 shadow-[0_0_60px_rgba(0,0,0,0.4)]">
            <div className="flex items-center justify-between">
              <h1 className="text-gray-100 font-playfair font-bold text-lg tracking-wide">
                {gameId === "new" ? "Local game" : "Game"}
              </h1>
              <span className="text-[10px] font-nunito uppercase tracking-widest text-gray-500 border border-white/10 rounded-full px-2.5 py-1">
                Pass &amp; play
              </span>
            </div>

            <p
              className={`text-sm font-nunito font-semibold ${
                state.checkSquare && !state.isGameOver ? "text-red-300" : "text-[#C9A84C]"
              }`}
              aria-live="polite"
            >
              {status}
            </p>

            <MoveList history={state.history} />

            <div className="flex gap-2">
              <ActionButton onClick={takeBack} disabled={state.history.length === 0 && !state.isGameOver}>
                ↶ Undo
              </ActionButton>
              <ActionButton onClick={() => setOrientation((o) => (o === "white" ? "black" : "white"))}>
                ⇅ Flip
              </ActionButton>
            </div>

            <div className="flex gap-2">
              <ActionButton
                onClick={() => confirmOrRun("draw", game.agreeDraw)}
                disabled={state.isGameOver}
              >
                {confirming === "draw" ? "Confirm draw?" : "½ Draw"}
              </ActionButton>
              <ActionButton
                danger
                onClick={() => confirmOrRun("resign", () => game.resign(state.turn))}
                disabled={state.isGameOver}
              >
                {confirming === "resign" ? `${turnName} resigns?` : "⚑ Resign"}
              </ActionButton>
            </div>

            <button
              type="button"
              onClick={newGame}
              className="w-full py-2.5 rounded-xl bg-[#C9A84C] text-[#1A2B4A] font-nunito font-bold text-sm
                hover:bg-[#D9B85C] transition-colors duration-150 shadow-[0_2px_16px_rgba(201,168,76,0.3)]"
            >
              New game
            </button>
          </aside>
        </div>
      </main>

      {state.isGameOver && !modalDismissed && state.result && state.endReason && (
        <GameOverModal
          result={state.result}
          endReason={state.endReason}
          onNewGame={newGame}
          onClose={() => setModalDismissed(true)}
        />
      )}
    </div>
  );
};

export default GamePage;
