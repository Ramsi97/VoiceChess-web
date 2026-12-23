import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/useAuth";
import { emitWithAck, getSocket } from "../realtime/socket";
import { TIME_CONTROL_GROUPS } from "../realtime/types";

type QueueAck = { status: "waiting" | "matched"; gameId?: string };

const LobbyPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searching, setSearching] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState(() => getSocket().connected);
  const [elapsed, setElapsed] = useState(0);

  // Socket lifecycle + the "you've been matched" push.
  useEffect(() => {
    const socket = getSocket();
    const onMatched = ({ gameId }: { gameId: string }) => navigate(`/game/${gameId}`);
    const onConnect = () => setConnected(true);
    const onDisconnect = () => {
      setConnected(false);
      setSearching(null); // the server drops our queue entry on disconnect
    };
    socket.on("queue:matched", onMatched);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    return () => {
      socket.off("queue:matched", onMatched);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [navigate]);

  // Leave the queue if the user navigates away mid-search.
  useEffect(() => {
    if (!searching) return;
    setElapsed(0);
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => {
      clearInterval(id);
      emitWithAck("queue:leave");
    };
  }, [searching]);

  const seek = async (timeControl: string) => {
    setError(null);
    if (searching === timeControl) {
      setSearching(null); // cleanup effect sends queue:leave
      return;
    }
    setSearching(timeControl);
    const res = await emitWithAck<QueueAck>("queue:join", { timeControl });
    if (!res.ok) {
      setError(res.error);
      setSearching(null);
    }
    // On a match the server pushes `queue:matched` to both players → navigate.
  };

  return (
    <div className="chessboard-bg grid grid-cols-5 w-full min-h-screen">
      <div className="hidden md:block col-span-1 relative z-50">
        <Sidebar />
      </div>

      <main className="col-span-5 md:col-span-4 flex justify-center px-4 py-10">
        <div className="flex flex-col gap-8 w-full max-w-3xl">
          <header className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-gray-100 font-playfair tracking-wide">Play</h1>
            <p className="text-gray-400 font-nunito text-sm">
              Pick a time control and we'll pair you with an opponent
              {user ? <> — playing as <span className="text-[#C9A84C] font-semibold">{user.username}</span></> : null}.
            </p>
          </header>

          {!connected && (
            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-amber-200 text-sm font-nunito">
              Connecting to the game server…
            </p>
          )}
          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-red-300 text-sm font-nunito">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-6">
            {TIME_CONTROL_GROUPS.map((group) => (
              <section key={group.label} className="flex flex-col gap-3">
                <h2 className="text-gray-300 font-nunito font-semibold text-sm uppercase tracking-widest">
                  <span className="mr-2">{group.icon}</span>
                  {group.label}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {group.controls.map((tc) => {
                    const active = searching === tc;
                    const [min, inc] = tc.split("+");
                    return (
                      <button
                        key={tc}
                        type="button"
                        disabled={!connected || (searching !== null && !active)}
                        onClick={() => seek(tc)}
                        className={`flex flex-col items-center justify-center gap-1 h-24 rounded-2xl border transition-all duration-150
                          disabled:opacity-35 disabled:cursor-not-allowed
                          ${active
                            ? "border-[#C9A84C] bg-[#C9A84C]/10 shadow-[0_0_30px_rgba(201,168,76,0.2)]"
                            : "border-white/8 bg-[#111D2B]/80 hover:border-[#C9A84C]/50 hover:bg-[#C9A84C]/[0.05]"}`}
                      >
                        <span className="text-2xl font-bold text-gray-100 font-playfair">{tc}</span>
                        <span className="text-[11px] text-gray-500 font-nunito">
                          {active ? (
                            <span className="text-[#C9A84C] animate-pulse">Searching… {elapsed}s · cancel</span>
                          ) : (
                            `${min} min${inc !== "0" ? ` + ${inc}s` : ""}`
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <Link
            to="/game/local"
            className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-4 hover:bg-white/[0.06] transition-colors duration-150"
          >
            <span className="flex flex-col">
              <span className="text-gray-200 font-nunito font-semibold text-sm">Pass &amp; play</span>
              <span className="text-gray-500 font-nunito text-xs">Two players on this device, no clock</span>
            </span>
            <span className="text-[#C9A84C] text-xl">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default LobbyPage;
