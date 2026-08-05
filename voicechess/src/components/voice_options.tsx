import React from "react";

const MicIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="22"></line>
  </svg>
);

const SpeakerIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
  </svg>
);

const MiniWave = () => {
  const bars = [
    { h: 2, dur: 0.5, del: 0 },
    { h: 4, dur: 0.62, del: 0.05 },
    { h: 3, dur: 0.74, del: 0.1 },
    { h: 6, dur: 0.86, del: 0.15 },
    { h: 4, dur: 0.98, del: 0.2 },
    { h: 8, dur: 0.5, del: 0.25 },
    { h: 5, dur: 0.62, del: 0.3 },
    { h: 3, dur: 0.74, del: 0.35 },
    { h: 5, dur: 0.86, del: 0.4 },
    { h: 2, dur: 0.98, del: 0.45 },
    { h: 4, dur: 0.5, del: 0.5 },
  ];
  return (
    <div className="flex items-end gap-[3px] h-[12px]">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="w-[2px] bg-[#C9A84C] rounded-sm origin-bottom"
          style={{
            height: `${bar.h}px`,
            animation: `${bar.dur}s ease-in-out ${bar.del}s infinite normal none running waveAnim`,
          }}
        ></div>
      ))}
    </div>
  );
};

const VoiceOptions = () => {
  return (
    <div className="grid grid-cols-2 col-span-4 mt-8">
      {/* text description part */}
      <div className="flex flex-col gap-6 justify-center items-start px-8 py-16">

        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide leading-[1.2]">
          Voice or Text — Your <br /> Choice
        </h1>

        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Push-to-talk for quick reactions, always-on for natural conversation.
          Switch mid-game with a single tap.
        </p>
      </div>

      {/* Cards part */}
      <div className="flex items-center justify-center gap-8">
        {/* Push to Talk Card */}
        <div className="flex flex-col items-center justify-center gap-6 w-[220px] h-[220px] rounded-3xl border border-[#C9A84C] bg-[#16212F] shadow-[0_0_30px_rgba(201,168,76,0.1)]">
          <div className="w-[60px] h-[60px] rounded-full bg-[#C9A84C] flex items-center justify-center text-[#16212F]">
            <MicIcon />
          </div>
          <span className="text-[#C9A84C] font-nunito font-bold text-[15px]">
            Push to Talk
          </span>
          <MiniWave />
        </div>

        {/* Always On Card */}
        <div className="flex flex-col items-center justify-center gap-6 w-[220px] h-[220px] rounded-3xl border border-white/10 bg-[#2A374A]">
          <div className="w-[60px] h-[60px] rounded-full bg-[#1A2B4A] flex items-center justify-center text-gray-300">
            <SpeakerIcon />
          </div>
          <span className="text-white font-nunito font-bold text-[15px]">
            Always On
          </span>
          {/* Toggle Switch */}
          <div className="flex items-center gap-2">
            <div className="w-11 h-6 bg-[#4ADE80] rounded-full p-[3px] flex items-center shadow-inner cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full translate-x-5 shadow-sm"></div>
            </div>
            <span className="text-[#4ADE80] text-xs font-bold font-nunito tracking-wider">
              ON
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceOptions;
