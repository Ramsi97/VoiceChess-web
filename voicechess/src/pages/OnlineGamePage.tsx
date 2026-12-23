import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Color } from "chess.js";
import Sidebar from "../components/Sidebar";
import ChessBoard from "../features/game/ChessBoard";
import PlayerBar from "../features/game/PlayerBar";
import MoveList from "../features/game/MoveList";
import GameOverModal from "../features/game/GameOverModal";
import ActionButton from "../features/game/ActionButton";
import Clock from "../features/game/Clock";
import { useOnlineGame } from "../features/game/useOnlineGame";

const OnlineGame = ({ gameId }: { gameId: string }) => {
  const navigate = useNavigate();
  const { board, server, receivedAt, myColor, error, clearError, connected, resign, draw } = useOnlineGame(gameId);
  const { state } = board;

  const [flipped, setFlipped] = useState(false);
  const [confirmResign, setConfirmResign] = useState(false);
  const [modalDismissed, setModalDismissed] = useState(false);

  if (!server) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        {error ? (
          <>
            <p className="text-red-300 font-nunito">{error}</p>
            <Link to="/play" className="text-[#C9A84C] font-nunito text-sm hover:underline">
              ← Back to the lobby
            </Link>
          </>
        ) : (
          <span className="text-[#C9A84C] text-5xl animate-pulse">♞</span>
        )}
      </div>
    );
  }

  const isPlayer = myColor !== null;
  const opponentColor: Color = myColor === "b" ? "w" : "b";
  const baseOrientation = myColor === "b" ? "black" : "white";
  const orientation = flipped ? (baseOrientation === "white" ? "black" : "white") : baseOrientation;
  const topColor: Color = orientation === "white" ? "b" : "w";
  const bottomColor: Color = orientation === "white" ? "w" : "b";
  const ongoing = server.status === "ONGOING";

  const status = !ongoing
    ? "Game over"
    : !isPlayer
      ? `${server.turn === "w" ? "White" : "Black"} to move · spectating`
      : state.turn === myColor
        ? state.checkSquare
          ? "You're in check!"
          : "Your move"
        : "Waiting for opponent…";

  const bar = (color: Color) => (
    <PlayerBar
      name={server.players[color].username}
      rating={server.players[color].rating}
      tag={color === myColor ? "(you)" : undefined}
      color={color}
      captured={state.captured[color]}
      advantage={color === "w" ? state.materialBalance : -state.materialBalance}
      isTurn={ongoing && state.turn === color}
      clock={
        <Clock
          ms={server.clocks[color]}
          running={server.clockRunning === color && server.moves.length === state.history.length}
          receivedAt={receivedAt}
        />
      }
    />
  );

  const opponentOfferedDraw = isPlayer && ongoing && server.drawOfferBy === opponentColor;
  const iOfferedDraw = isPlayer && ongoing && server.drawOfferBy === myColor;

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full max-w-5xl items-start">
      <div className="flex flex-col gap-3 w-full lg:flex-1 mx-auto max-w-[min(640px,calc(100svh-230px))] min-w-[280px]">
        {bar(topColor)}
        <ChessBoard game={board} orientation={orientation} playableColors={myColor ? [myColor] : []} />
        {bar(bottomColor)}
      </div>

      <aside className="flex flex-col gap-4 w-full lg:w-80 shrink-0 rounded-3xl border border-white/8 bg-[#111D2B]/80 backdrop-blur-md p-5 shadow-[0_0_60px_rgba(0,0,0,0.4)]">
        <div className="flex items-center justify-between">
          <h1 className="text-gray-100 font-playfair font-bold text-lg tracking-wide">
            {server.type.charAt(0) + server.type.slice(1).toLowerCase()} · {server.timeControl}
          </h1>
          <span className="text-[10px] font-nunito uppercase tracking-widest text-gray-500 border border-white/10 rounded-full px-2.5 py-1">
            {isPlayer ? "Rated" : "Spectating"}
          </span>
        </div>

        {!connected && (
          <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-200 text-xs font-nunito">
            Connection lost — reconnecting… your clock keeps running.
          </p>
        )}
        {error && (
          <button
            type="button"
            onClick={clearError}
            className="text-left rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300 text-xs font-nunito"
          >
            {error} <span className="text-red-400/60">(dismiss)</span>
          </button>
        )}

        <p
          className={`text-sm font-nunito font-semibold ${
            state.checkSquare && ongoing ? "text-red-300" : "text-[#C9A84C]"
          }`}
          aria-live="polite"
        >
          {status}
        </p>

        {opponentOfferedDraw && (
          <div className="flex flex-col gap-2 rounded-xl border border-[#C9A84C]/40 bg-[#C9A84C]/10 p-3">
            <p className="text-gray-200 text-sm font-nunito">Your opponent offers a draw.</p>
            <div className="flex gap-2">
              <ActionButton onClick={() => draw("accept")}>Accept</ActionButton>
              <ActionButton onClick={() => draw("decline")}>Decline</ActionButton>
            </div>
          </div>
        )}

        <MoveList history={state.history} />

        <div className="flex gap-2">
          <ActionButton onClick={() => setFlipped((f) => !f)}>⇅ Flip</ActionButton>
          {isPlayer && (
            <ActionButton onClick={() => draw("offer")} disabled={!ongoing || iOfferedDraw || opponentOfferedDraw}>
              {iOfferedDraw ? "Draw offered" : "½ Offer draw"}
            </ActionButton>
          )}
        </div>
        {isPlayer && (
          <ActionButton
            danger
            disabled={!ongoing}
            onClick={() => {
              if (confirmResign) {
                resign();
                setConfirmResign(false);
              } else setConfirmResign(true);
            }}
          >
            {confirmResign ? "Click again to resign" : "⚑ Resign"}
          </ActionButton>
        )}

        {!ongoing && (
          <Link
            to="/play"
            className="w-full py-2.5 rounded-xl bg-[#C9A84C] text-[#1A2B4A] font-nunito font-bold text-sm text-center
              hover:bg-[#D9B85C] transition-colors duration-150 shadow-[0_2px_16px_rgba(201,168,76,0.3)]"
          >
            New opponent
          </Link>
        )}
      </aside>

      {!ongoing && !modalDismissed && server.result && server.endReason && (
        <GameOverModal
          result={server.result}
          endReason={server.endReason}
          ratingChange={myColor && server.ratingChanges ? server.ratingChanges[myColor] : undefined}
          newGameLabel="New opponent"
          onNewGame={() => navigate("/play")}
          onClose={() => setModalDismissed(true)}
        />
      )}
    </div>
  );
};

const OnlineGamePage = () => {
  const { gameId = "" } = useParams<{ gameId: string }>();
  return (
    <div className="chessboard-bg grid grid-cols-5 w-full min-h-screen">
      <div className="hidden md:block col-span-1 relative z-50">
        <Sidebar />
      </div>
      <main className="col-span-5 md:col-span-4 flex justify-center px-4 py-6 md:py-10">
        {/* key: fresh state when navigating from one game straight into another */}
        <OnlineGame key={gameId} gameId={gameId} />
      </main>
    </div>
  );
};

export default OnlineGamePage;
