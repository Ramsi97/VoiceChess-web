const OpeningCard = ({
  name,
  status,
  percentage,
  color,
  progressColor,
}: {
  name: string;
  status: string;
  percentage: number;
  color: string;
  progressColor: string;
}) => (
  <div className="flex flex-col gap-3 w-[380px] rounded-xl border border-white/10 bg-[#1D2A3A] p-5 shadow-lg">
    <div className="flex justify-between items-center w-full">
      <span className="text-gray-200 font-nunito font-bold text-[14px]">
        {name}
      </span>
      <div className="flex items-center gap-3">
        <span className="text-gray-400 font-nunito text-[12px]">{status}</span>
        <span className={`font-nunito font-bold text-[13px] ${color}`}>
          {percentage}%
        </span>
      </div>
    </div>
    <div className="w-full h-1.5 bg-[#0C1620] rounded-full overflow-hidden">
      <div
        className={`h-full ${progressColor} rounded-full`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  </div>
);

const OpeningMastery = () => {
  const openings = [
    {
      name: "Sicilian Defense",
      status: "Due in 2d",
      percentage: 78,
      color: "text-[#4ADE80]",
      progressColor: "bg-[#4ADE80]",
    },
    {
      name: "King's Indian",
      status: "Due today",
      percentage: 52,
      color: "text-[#F59E0B]",
      progressColor: "bg-[#F59E0B]",
    },
    {
      name: "Ruy Lopez",
      status: "Overdue!",
      percentage: 34,
      color: "text-[#EF4444]",
      progressColor: "bg-[#EF4444]",
    },
    {
      name: "French Defense",
      status: "Due in 5d",
      percentage: 91,
      color: "text-[#4ADE80]",
      progressColor: "bg-[#4ADE80]",
    },
  ];

  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">

        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          Master Openings Faster
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Drill with spaced repetition. Build a solid repertoire in days, not
          months — just like the grandmasters.
        </p>

        
      </div>

      {/* Cards part */}
      <div className="flex flex-col items-center justify-center gap-4">
        {openings.map((op, i) => (
          <OpeningCard key={i} {...op} />
        ))}
      </div>
    </div>
  );
};

export default OpeningMastery;
