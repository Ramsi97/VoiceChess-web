import { Link } from "react-router-dom";
import chess from "../assets/chessv.webm";
import Sidebar from "../components/Sidebar";
import VoiceSupport from "../components/voice_support";
import VoiceOptions from "../components/voice_options";
import OpeningMastery from "../components/opening_mastery";
import VoiceCommands from "../components/voice_commands";
import DailyPuzzle from "../components/daily_puzzle";
import PlayBots from "../components/play_bots";
import Community from "../components/community";
import WatchLive from "../components/watch_live";
import FinalCta from "../components/final_cta";

const Onboarding = () => {
  return (
    <div className="chessboard-bg grid grid-cols-5 w-full min-h-screen">
      {/* Sidebar */}
      <div className="hidden md:block col-span-1 relative z-50">
        <Sidebar />
      </div>
      <div className="grid grid-cols-4 col-span-4">
        {/* Left — video panel */}
        <div className="hidden md:flex flex-col items-center justify-center gap-8 col-span-2 p-8 lg:p-12">
          <video
            src={chess}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full max-w-xs h-auto max-h-[55vh] object-cover rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.5)]"
          />

          {/* Stats below video */}
          <div className="w-full max-w-xs">
            <div className="h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent mb-6" />
            <div className="flex justify-around text-center">
              {[
                { value: "10K+", label: "Games Played" },
                { value: "4.8★", label: "Rating" },
                { value: "2K+", label: "Players" },
              ].map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-[#C9A84C] font-bold text-xl font-playfair">
                    {value}
                  </span>
                  <span className="text-gray-500 text-xs font-nunito uppercase tracking-widest">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — content panel */}
        <div className="flex items-center justify-center flex-col gap-14 col-span-2 px-8 py-16">
          <div className="text-[140px] leading-none select-none drop-shadow-[0_0_40px_rgba(201,168,76,0.6)] text-white">
            ♞
          </div>

          <div className="flex flex-col gap-4 text-center">
            <h1 className="text-6xl font-bold text-gray-200 font-playfair tracking-wide">
              VoiceChess
            </h1>
            <p className="text-sm tracking-[0.25em] text-gray-400 font-nunito uppercase">
              Chess · Voice · Community
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: "🎙️", label: "Voice Commands" },
              { icon: "♟️", label: "Real-time Play" },
              { icon: "👥", label: "Community" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-gray-300 text-sm font-nunito"
              >
                <span>{icon}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

          <div className="flex flex-col items-center gap-4">
            <Link
              to="/login"
              className="bg-[#C9A84C] text-[#1A2B4A] font-bold text-[17px] px-14 py-4 rounded-full shadow-[0_6px_28px_rgba(201,168,76,0.45)] transition-all duration-200 hover:scale-105 hover:shadow-[0_8px_36px_rgba(201,168,76,0.65)] active:scale-95"
            >
              Get Started →
            </Link>
            <p className="text-gray-500 font-nunito text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#C9A84C] hover:underline transition-colors duration-150"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
        <VoiceSupport />
        <VoiceCommands />
        <VoiceOptions />
        <DailyPuzzle />
        <PlayBots />
        <OpeningMastery />
        <Community />
        <WatchLive />
        <FinalCta />
      </div>
    </div>
  );
};

export default Onboarding;
