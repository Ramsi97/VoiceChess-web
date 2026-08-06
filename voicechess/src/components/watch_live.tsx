import Square from "./square";

type SquareData = { light: boolean; piece: string; pieceColor: "white" | "black" };

const LiveDot = () => (
  <span className="relative flex w-2 h-2">
    <span className="absolute inline-flex h-full w-full rounded-full bg-[#EF4444] opacity-60 animate-ping"></span>
    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF4444]"></span>
  </span>
);

const PlayerRow = ({
  name,
  rating,
  clock,
  toMove,
}: {
  name: string;
  rating: string;
  clock: string;
  toMove?: boolean;
}) => (
  <div className="flex items-center justify-between w-full">
    <div className="flex items-center gap-2">
      <span className="text-gray-200 font-nunito font-bold text-[13px]">
        {name}
      </span>
      <span className="text-gray-500 font-nunito text-[11px]">{rating}</span>
    </div>
    <span
      className={`font-nunito font-bold text-[13px] px-2 py-0.5 rounded ${
        toMove
          ? "bg-[#C9A84C]/15 text-[#C9A84C]"
          : "bg-white/5 text-gray-500"
      }`}
    >
      {clock}
    </span>
  </div>
);

const WatchLive = () => {
  // mid-game snapshot — decorative position only
  const board: SquareData[] = [
    { light: true, piece: "♜", pieceColor: "black" },
    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "♚", pieceColor: "black" },
    { light: false, piece: "", pieceColor: "white" },

    { light: false, piece: "♟", pieceColor: "black" },
    { light: true, piece: "", pieceColor: "white" },
    { light: false, piece: "♟", pieceColor: "black" },
    { light: true, piece: "♕", pieceColor: "white" },

    { light: true, piece: "", pieceColor: "white" },
    { light: false, piece: "♘", pieceColor: "white" },
    { light: true, piece: "", pieceColor: "white" },
    { light: false, piece: "", pieceColor: "white" },

    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "♙", pieceColor: "white" },
    { light: false, piece: "♔", pieceColor: "white" },
    { light: true, piece: "", pieceColor: "white" },
  ];

  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          Watch Games, <br /> Hear the Trash Talk
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Spectate live matches with the players' voice chat on air. It's chess
          as a spectator sport — commentary included, free of charge.
        </p>

        {/* Live count strip */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <LiveDot />
          <span className="text-gray-300 text-sm font-nunito">
            <span className="text-[#EF4444] font-bold">214 games</span> live
            right now
          </span>
        </div>
      </div>

      {/* Live game card */}
      <div className="flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-[#16212F] p-6 shadow-[0_0_30px_rgba(201,168,76,0.1)]">
          {/* Card header */}
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <LiveDot />
              <span className="text-[#EF4444] font-nunito font-bold text-[12px] uppercase tracking-widest">
                Live
              </span>
            </div>
            <span className="text-gray-500 text-[11px] font-nunito">
              👁 1.2K watching
            </span>
          </div>

          {/* Black player */}
          <PlayerRow name="NightRider" rating="2140" clock="3:12" />

          {/* Mini board */}
          <div className="drop-shadow-[0_0_16px_rgba(201,168,76,0.4)] rounded-xl overflow-hidden grid grid-cols-4 grid-rows-4">
            {board.map((sq, i) => (
              <Square key={i} {...sq} onClick={() => {}} />
            ))}
          </div>

          {/* White player */}
          <PlayerRow name="GoldenPawn" rating="2085" clock="4:47" toMove />

          {/* Voice commentary line */}
          <div className="w-full h-px bg-white/5" />
          <div className="flex items-center gap-2 w-full">
            <span className="text-[15px]">🎙️</span>
            <span className="text-gray-400 text-[12px] font-nunito italic truncate">
              "Queen g5 is coming, she just doesn't see it yet…"
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchLive;
