const ClubCard = ({
  emblem,
  name,
  members,
  activity,
  live,
}: {
  emblem: string;
  name: string;
  members: string;
  activity: string;
  live?: boolean;
}) => (
  <div className="flex items-center gap-4 w-[340px] rounded-xl border border-white/10 bg-[#1D2A3A] p-4 shadow-lg">
    {/* Club emblem */}
    <div className="w-[46px] h-[46px] rounded-xl bg-[#0C1620] border border-white/10 flex items-center justify-center text-[22px] select-none shrink-0">
      {emblem}
    </div>

    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
      <span className="text-gray-200 font-nunito font-bold text-[14px] truncate">
        {name}
      </span>
      <span className="text-gray-500 font-nunito text-[12px]">
        {members} members
      </span>
    </div>

    <div className="flex flex-col items-end gap-1 shrink-0">
      {live && (
        <span className="flex items-center gap-1.5 text-[#4ADE80] text-[11px] font-nunito font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]"></span>
          Voice room open
        </span>
      )}
      <span className="text-gray-500 text-[11px] font-nunito">{activity}</span>
    </div>
  </div>
);

const Community = () => {
  const clubs = [
    {
      emblem: "♞",
      name: "Knight Owls",
      members: "1.2K",
      activity: "Blitz night · Fri",
      live: true,
    },
    {
      emblem: "🏰",
      name: "Castle Crew",
      members: "860",
      activity: "Weekly tournament",
      live: true,
    },
    {
      emblem: "🌱",
      name: "First Movers",
      members: "2.4K",
      activity: "Beginner friendly",
    },
  ];

  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* Cards part — left, alternating the rhythm */}
      <div className="flex flex-col items-center justify-center gap-4">
        {clubs.map((club) => (
          <ClubCard key={club.name} {...club} />
        ))}
      </div>

      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          Find Your Club
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Join voice-first chess clubs — hang out in open rooms, run team
          matches, and make rivals you actually talk to.
        </p>

        {/* Members strip */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-[17px]">👥</span>
          <span className="text-gray-300 text-sm font-nunito">
            <span className="text-[#C9A84C] font-bold">340+</span> clubs and
            counting
          </span>
        </div>
      </div>
    </div>
  );
};

export default Community;
