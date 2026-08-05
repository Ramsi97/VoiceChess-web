const BotCard = ({
  piece,
  name,
  rating,
  tagline,
  featured,
}: {
  piece: string;
  name: string;
  rating: string;
  tagline: string;
  featured?: boolean;
}) => (
  <div
    className={`flex flex-col items-center gap-3 w-[150px] rounded-2xl p-5 ${
      featured
        ? "border border-[#C9A84C] bg-[#16212F] shadow-[0_0_30px_rgba(201,168,76,0.15)]"
        : "border border-white/10 bg-[#1D2A3A]"
    }`}
  >
    {/* Bot avatar */}
    <div
      className={`w-[52px] h-[52px] rounded-full flex items-center justify-center text-[26px] select-none ${
        featured
          ? "bg-[#C9A84C]/15 border-2 border-[#C9A84C]/60 drop-shadow-[0_0_12px_rgba(201,168,76,0.5)]"
          : "bg-[#0C1620] border border-white/10"
      }`}
    >
      {piece}
    </div>

    <div className="flex flex-col items-center gap-0.5">
      <span
        className={`font-nunito font-bold text-[14px] ${
          featured ? "text-[#C9A84C]" : "text-gray-200"
        }`}
      >
        {name}
      </span>
      <span className="text-gray-500 text-[11px] font-nunito uppercase tracking-widest">
        {rating}
      </span>
    </div>

    <span className="text-gray-400 text-[11px] font-nunito text-center leading-snug">
      {tagline}
    </span>
  </div>
);

const PlayBots = () => {
  const bots = [
    {
      piece: "♙",
      name: "Pawn",
      rating: "~600",
      tagline: "Learns as you do. Great first opponent.",
    },
    {
      piece: "♘",
      name: "Knight",
      rating: "~1200",
      tagline: "Tricky and tactical. Keeps you honest.",
      featured: true,
    },
    {
      piece: "♕",
      name: "Queen",
      rating: "~2200",
      tagline: "Ruthless. Bring your best prep.",
    },
  ];

  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* Cards part — on the left this time to alternate the rhythm */}
      <div className="flex items-center justify-center gap-4">
        {bots.map((bot) => (
          <BotCard key={bot.name} {...bot} />
        ))}
      </div>

      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          Spar with Bots, <br /> at Your Pace
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          From gentle beginners to grandmaster-level engines — pick an opponent
          that matches your mood. They even talk back.
        </p>

        {/* Voice hint strip */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-[17px]">🎙️</span>
          <span className="text-gray-300 text-sm font-nunito italic">
            “Nice try — but my knight saw that coming.”
          </span>
        </div>
      </div>
    </div>
  );
};

export default PlayBots;
