import Square from "./square";

const ActiveWave = () => {
  const bars = [
    { h: 3, dur: 0.5, del: 0 },
    { h: 9, dur: 0.62, del: 0.04 },
    { h: 5, dur: 0.74, del: 0.08 },
    { h: 14, dur: 0.86, del: 0.12 },
    { h: 7, dur: 0.98, del: 0.16 },
    { h: 18, dur: 0.5, del: 0.2 },
    { h: 10, dur: 0.62, del: 0.24 },
    { h: 6, dur: 0.74, del: 0.28 },
    { h: 13, dur: 0.86, del: 0.32 },
    { h: 4, dur: 0.98, del: 0.36 },
    { h: 16, dur: 0.5, del: 0.4 },
    { h: 8, dur: 0.62, del: 0.44 },
    { h: 5, dur: 0.74, del: 0.48 },
    { h: 11, dur: 0.86, del: 0.52 },
    { h: 4, dur: 0.98, del: 0.56 },
  ];

  return (
    <div className="flex items-end gap-[2.5px] h-[28px] mt-1">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="w-[2.5px] bg-[#C9A84C] rounded-sm origin-bottom"
          style={{
            height: `${bar.h}px`,
            animation: `${bar.dur}s ease-in-out ${bar.del}s infinite normal none running waveAnim`,
            transition: "height 0.3s"
          }}
        ></div>
      ))}
    </div>
  );
};

const SilentWave = () => {
  return (
    <div className="flex items-end gap-[2.5px] h-[28px] mt-1">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="w-[2.5px] h-[3px] bg-gray-400 rounded-sm origin-bottom transition-all duration-300"
        ></div>
      ))}
    </div>
  );
};

const VoiceSupport = () => {
  return (
    <div className="grid grid-cols-2 col-span-4">
      {/* text description part */}
      <div className="flex flex-col gap-10 justify-center items-start px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide">
          Play Chess, Talk Live
        </h1>
        <p className="text-sm tracking-[0.25em] text-gray-400 font-nunito">
          The first chess app with real-time voice chat built in. Hear your
          opponent's strategies — or their silence.
        </p>
      </div>

      {/* voice support image part */}
      <div className="flex items-center justify-center gap-6">
        {/* person 1 */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#3B6FBB] to-[#1A2B4A] border-[3px] border-[#C9A84C] flex items-center justify-center text-[26px]">
            👤
          </div>
          <ActiveWave />
        </div>

        {/* chess square between players */}
        <div className="drop-shadow-[0_0_16px_rgba(201,168,76,0.4)] rounded-xl overflow-hidden grid grid-cols-4 grid-rows-4">
          <Square
            light={true}
            piece="♔"
            pieceColor="white"
            onClick={() => {}}
          />
          <Square
            light={false}
            piece=""
            pieceColor="white"
            onClick={() => {}}
          />
          <Square
            light={true}
            piece=""
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={false}
            piece="♖"
            pieceColor="white"
            onClick={() => {}}
          />

          <Square
            light={false}
            piece=""
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={true}
            piece="♟"
            pieceColor="white"
            onClick={() => {}}
          />
          <Square
            light={false}
            piece=""
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={true}
            piece=""
            pieceColor="white"
            onClick={() => {}}
          />

          <Square
            light={true}
            piece=""
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={false}
            piece=""
            pieceColor="white"
            onClick={() => {}}
          />
          <Square
            light={true}
            piece="♟"
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={false}
            piece=""
            pieceColor="white"
            onClick={() => {}}
          />

          <Square
            light={false}
            piece="♔"
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={true}
            piece=""
            pieceColor="white"
            onClick={() => {}}
          />
          <Square
            light={false}
            piece=""
            pieceColor="black"
            onClick={() => {}}
          />
          <Square
            light={true}
            piece="♜"
            pieceColor="white"
            onClick={() => {}}
          />

        </div>

        {/* person 2 */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#991B1B] to-[#7F1D1D] border-[3px] border-[#DC2626]/50 flex items-center justify-center text-[26px] opacity-80">
            👤
          </div>
          <SilentWave />
        </div>
      </div>
    </div>
  );
};

export default VoiceSupport;
