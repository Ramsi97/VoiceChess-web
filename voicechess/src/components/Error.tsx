import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

const Error = () => {
  const error = useRouteError();

  // Distinguish a proper 404 from unexpected runtime errors
  const is404 =
    !error || (isRouteErrorResponse(error) && error.status === 404);

  const title = is404 ? "404" : "Error";
  const heading = is404 ? "Page not found" : "Something went wrong";
  const body = is404
    ? "Looks like this square is off the board. The page you're looking for doesn't exist."
    : "An unexpected error occurred. Try going back or returning home.";

  return (
    <div className="chessboard-bg flex items-center justify-center min-h-screen px-6">
      <div className="flex flex-col items-center gap-8 text-center max-w-md">
        {/* Chess piece motif */}
        <div className="text-[96px] leading-none select-none drop-shadow-[0_0_40px_rgba(201,168,76,0.45)] text-[#C9A84C]">
          ♟
        </div>

        {/* Status code */}
        <span className="text-[80px] font-playfair font-bold text-white/10 leading-none select-none -mt-4">
          {title}
        </span>

        {/* Divider */}
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent -mt-2" />

        {/* Message */}
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold text-gray-200 font-playfair tracking-wide">
            {heading}
          </h1>
          <p className="text-[15px] leading-relaxed text-gray-500 font-nunito">
            {body}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <Link
            to="/"
            className="bg-[#C9A84C] text-[#1A2B4A] font-bold text-[15px] px-8 py-3 rounded-full shadow-[0_6px_28px_rgba(201,168,76,0.35)] transition-all duration-200 hover:scale-105 hover:shadow-[0_8px_36px_rgba(201,168,76,0.55)] active:scale-95 font-nunito"
          >
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="text-gray-400 font-nunito text-[15px] px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 hover:text-gray-200 transition-all duration-150"
          >
            Go Back
          </button>
        </div>

        {/* Footer brand */}
        <div className="flex items-center gap-2 text-gray-700 text-xs font-nunito tracking-widest uppercase mt-4">
          <span className="text-[#C9A84C]/40 text-sm">♞</span>
          <span>VoiceChess</span>
        </div>
      </div>
    </div>
  );
};

export default Error;
