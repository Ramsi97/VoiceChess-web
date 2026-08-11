import { Link } from "react-router-dom";

const FinalCta = () => {
  return (
    <div className="flex flex-col items-center gap-8 col-span-4 px-8 py-24 text-center">
      {/* Pawn-to-queen motif */}
      <div className="flex items-center gap-4 text-4xl select-none">
        <span className="text-gray-500">♙</span>
        <span className="text-gray-600 text-2xl">→</span>
        <span className="text-[#C9A84C] drop-shadow-[0_0_24px_rgba(201,168,76,0.6)]">
          ♕
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold text-gray-200 font-playfair tracking-wide">
          Your Move.
        </h1>
        <p className="text-[15px] leading-relaxed text-gray-400 font-nunito max-w-md">
          Free to play. No downloads. Just you, the board, and your voice.
        </p>
      </div>

      <Link
        to="/login"
        className="bg-[#C9A84C] text-[#1A2B4A] font-bold text-[17px] px-14 py-4 rounded-full shadow-[0_6px_28px_rgba(201,168,76,0.45)] transition-all duration-200 hover:scale-105 hover:shadow-[0_8px_36px_rgba(201,168,76,0.65)] active:scale-95"
      >
        Play Your First Game →
      </Link>

      {/* Footer strip */}
      <div className="flex flex-col items-center gap-4 mt-12 w-full max-w-lg">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
        <div className="flex items-center gap-2 text-gray-600 text-xs font-nunito tracking-widest uppercase">
          <span className="text-[#C9A84C]/60 text-sm">♞</span>
          <span>VoiceChess · Chess · Voice · Community</span>
        </div>
      </div>
    </div>
  );
};

export default FinalCta;
