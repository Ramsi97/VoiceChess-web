import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import LoginForm from "../components/LoginForm";
import SignUpForm from "../components/SignUpForm";

type Tab = "signin" | "signup";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>("signin");
  const location = useLocation();
  const navigate = useNavigate();

  // Where to send the user after a successful login/signup.
  // If a ProtectedRoute bounced them here it will have set location.state.from.
  const from: string = (location.state as { from?: string })?.from ?? "/";

  const onAuthSuccess = () => navigate(from, { replace: true });

  return (
    <div className="chessboard-bg grid grid-cols-5 w-full min-h-screen">
      {/* Sidebar */}
      <div className="hidden md:block col-span-1 relative z-50">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="col-span-5 md:col-span-4 flex items-center justify-center px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-4xl gap-8 items-center">

          {/* ── Left decorative panel ── */}
          <div className="hidden md:flex flex-col items-center justify-center gap-10 px-8">
            {/* Giant chess piece */}
            <div className="text-[120px] leading-none select-none drop-shadow-[0_0_48px_rgba(201,168,76,0.5)] text-white">
              ♞
            </div>

            <div className="flex flex-col gap-3 text-center">
              <h2 className="text-3xl font-bold text-gray-200 font-playfair tracking-wide">
                {activeTab === "signin" ? "Welcome back." : "Join VoiceChess."}
              </h2>
              <p className="text-[14px] leading-relaxed text-gray-500 font-nunito max-w-xs">
                {activeTab === "signin"
                  ? "Your board is waiting. Sign in and pick up where you left off."
                  : "Free to play. No downloads. Just you, the board, and your voice."}
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-col gap-2 w-full max-w-xs">
              {[
                { icon: "🎙️", text: "Play entirely by voice" },
                { icon: "♟️", text: "Real-time matches & bots" },
                { icon: "👥", text: "Live community voice rooms" },
              ].map(({ icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-white/8 bg-white/[0.03]"
                >
                  <span className="text-[16px]">{icon}</span>
                  <span className="text-gray-400 text-[13px] font-nunito">{text}</span>
                </div>
              ))}
            </div>

            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

            {/* Stats */}
            <div className="flex justify-around w-full max-w-xs text-center">
              {[
                { value: "10K+", label: "Games Played" },
                { value: "4.8★", label: "Rating" },
                { value: "2K+", label: "Players" },
              ].map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-[#C9A84C] font-bold text-lg font-playfair">{value}</span>
                  <span className="text-gray-600 text-[10px] font-nunito uppercase tracking-widest">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right auth card ── */}
          <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
            {/* Card */}
            <div className="rounded-3xl border border-white/8 bg-[#111D2B]/80 backdrop-blur-md p-8 shadow-[0_0_60px_rgba(0,0,0,0.4)]">

              {/* Logo row (visible on mobile where sidebar is hidden) */}
              <div className="flex items-center gap-2 mb-6 md:hidden">
                <span className="text-[#C9A84C] text-xl drop-shadow-[0_0_12px_rgba(201,168,76,0.5)]">♞</span>
                <span className="text-gray-200 font-playfair font-bold text-base tracking-wide">VoiceChess</span>
              </div>

              {/* Tab switcher */}
              <div className="flex rounded-xl bg-[#0C1620] p-1 mb-6">
                {(["signin", "signup"] as Tab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 rounded-lg text-[13px] font-nunito font-semibold transition-all duration-200
                      ${activeTab === tab
                        ? "bg-[#C9A84C] text-[#1A2B4A] shadow-[0_2px_12px_rgba(201,168,76,0.3)]"
                        : "text-gray-500 hover:text-gray-300"
                      }`}
                  >
                    {tab === "signin" ? "Sign In" : "Sign Up"}
                  </button>
                ))}
              </div>

              {/* Form */}
              {activeTab === "signin" ? (
                <LoginForm
                  onSwitchToSignUp={() => setActiveTab("signup")}
                  onSuccess={onAuthSuccess}
                />
              ) : (
                <SignUpForm
                  onSwitchToLogin={() => setActiveTab("signin")}
                  onSuccess={onAuthSuccess}
                />
              )}
            </div>

            {/* Back link */}
            <p className="text-center text-gray-600 text-[12px] font-nunito">
              <Link to="/" className="hover:text-gray-400 transition-colors duration-150">
                ← Back to home
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AuthPage;
