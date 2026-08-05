const MicDot = () => (
  <span className="relative flex w-2.5 h-2.5">
    <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-60 animate-ping"></span>
    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4ADE80]"></span>
  </span>
);

const CommandRow = ({
  command,
  response,
  pending,
}: {
  command: string;
  response: string;
  pending?: boolean;
}) => (
  <div className="flex flex-col gap-1.5 w-full">
    {/* what the player said */}
    <div className="self-start max-w-[85%] px-4 py-2 rounded-2xl rounded-bl-sm bg-white/5 border border-white/10 text-gray-300 text-[13px] font-nunito">
      🎙️ “{command}”
    </div>
    {/* what the board did */}
    <span
      className={`self-end text-[12px] font-nunito font-semibold tracking-wide ${
        pending ? "text-gray-500 italic" : "text-[#4ADE80]"
      }`}
    >
      {pending ? response : `✓ ${response}`}
    </span>
  </div>
);

const VoiceCommands = () => {
  const commands = [
    { command: "Knight to f3", response: "Move played" },
    { command: "Castle kingside", response: "Move played" },
    { command: "Offer draw", response: "Draw offered" },
    { command: "Listening…", response: "Waiting for your move", pending: true },
  ];

  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          Command the Board <br /> with Your Voice
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Say “Knight to f3” and watch it happen. Every legal move, castle, and
          draw offer — hands-free, in plain language.
        </p>
      </div>

      {/* Voice console card */}
      <div className="flex items-center justify-center">
        <div className="flex flex-col gap-5 w-[320px] rounded-3xl border border-white/10 bg-[#16212F] p-6 shadow-[0_0_30px_rgba(201,168,76,0.1)]">
          {/* Card header */}
          <div className="flex items-center justify-between w-full">
            <span className="text-[#C9A84C] font-nunito font-bold text-[14px] tracking-wide">
              Voice Console
            </span>
            <div className="flex items-center gap-2">
              <MicDot />
              <span className="text-gray-500 text-[11px] font-nunito uppercase tracking-widest">
                Live
              </span>
            </div>
          </div>

          <div className="w-full h-px bg-white/5" />

          {/* Command feed */}
          <div className="flex flex-col gap-4">
            {commands.map((c, i) => (
              <CommandRow key={i} {...c} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceCommands;
