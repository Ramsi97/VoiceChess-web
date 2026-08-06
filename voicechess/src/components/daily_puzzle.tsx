import Square from "./square";

type Square = { light: boolean; piece: string; pieceColor: "white" | "black" };

const DailyPuzzle = () => {
  // ♗ mates on the long diagonal — decorative position only
  const board: Square[] = [
    { light: true, piece: "♚", pieceColor: "black" },
    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "", pieceColor: "white" },
    { light: false, piece: "♖", pieceColor: "white" },

    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "♙", pieceColor: "white" },
    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "", pieceColor: "white" },

    { light: true, piece: "", pieceColor: "white" },
    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "♗", pieceColor: "white" },
    { light: false, piece: "", pieceColor: "white" },

    { light: false, piece: "♔", pieceColor: "white" },
    { light: true, piece: "", pieceColor: "white" },
    { light: false, piece: "", pieceColor: "white" },
    { light: true, piece: "", pieceColor: "white" },
  ];

  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          A New Puzzle <br /> Every Day
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Sharpen your tactics with daily puzzles rated to your level. Solve by
          voice — just say the winning move out loud.
        </p>

        {/* Streak strip */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-[17px]">🔥</span>
          <span className="text-gray-300 text-sm font-nunito">
            <span className="text-[#C9A84C] font-bold">12-day</span> solving
            streak
          </span>
        </div>
      </div>

      {/* Puzzle card */}
      <div className="flex items-center justify-center">
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-white/10 bg-[#16212F] p-6 shadow-[0_0_30px_rgba(201,168,76,0.1)]">
          {/* Card header */}
          <div className="flex items-center justify-between w-full">
            <span className="text-[#C9A84C] font-nunito font-bold text-[14px] tracking-wide">
              Daily Puzzle
            </span>
            <span className="text-gray-500 text-[11px] font-nunito uppercase tracking-widest">
              #1,847
            </span>
          </div>

          {/* Mini board */}
          <div className="drop-shadow-[0_0_16px_rgba(201,168,76,0.4)] rounded-xl overflow-hidden grid grid-cols-4 grid-rows-4">
            {board.map((sq, i) => (
              <Square key={i} {...sq} onClick={() => {}} />
            ))}
          </div>

          {/* Objective */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FAFAFA] border border-black/30"></span>
            <span className="text-gray-300 text-[13px] font-nunito font-semibold">
              White to move — Mate in 2
            </span>
          </div>

          {/* Difficulty + solvers row */}
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((star) => (
                <span
                  key={star}
                  className={star <= 2 ? "text-[#C9A84C]" : "text-gray-600"}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-gray-500 text-[12px] font-nunito">
              Solved by 3.4K players
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyPuzzle;
