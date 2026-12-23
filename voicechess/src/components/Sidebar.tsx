import { type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

// ─── SVG Icons ────────────────────────────────────────────────────────────────

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PuzzleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-2 .9-2 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z" />
  </svg>
);

const LearnIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
  </svg>
);

const CommunityIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);

const BotIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M12 2a1 1 0 0 1 1 1v1.06A7 7 0 0 1 19 11v5l2 2v1H3v-1l2-2v-5a7 7 0 0 1 6-6.94V3a1 1 0 0 1 1-1zm-3 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM9 20h6a3 3 0 0 1-6 0z" />
  </svg>
);

const VoiceRoomIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-[18px] h-[18px]"
  >
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="22"></line>
  </svg>
);

const WatchIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
  </svg>
);

const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
  </svg>
);

// ─── Types ────────────────────────────────────────────────────────────────────

type NavItem = {
  id: string;
  label: string;
  icon: ReactNode;
  href: string;
  /** Optional small badge shown at the right edge (e.g. "Live", "12") */
  badge?: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: "play", label: "Play", icon: <PlayIcon />, href: "/play" },
  { id: "bots", label: "Bots", icon: <BotIcon />, href: "/bots" },
  {
    id: "puzzles",
    label: "Puzzles",
    icon: <PuzzleIcon />,
    href: "/puzzles",
    badge: "",
  },
  { id: "learn", label: "Learn", icon: <LearnIcon />, href: "/learn" },
  {
    id: "voice-rooms",
    label: "Voice Rooms",
    icon: <VoiceRoomIcon />,
    href: "/voice-rooms",
    badge: "Live",
  },
  {
    id: "community",
    label: "Community",
    icon: <CommunityIcon />,
    href: "/community",
  },
  { id: "watch", label: "Watch", icon: <WatchIcon />, href: "/watch" },
];

export interface SidebarProps {
  /** Label shown in the avatar bubble (e.g. first letter of username or "?") */
  avatarLabel?: string;
}

const NavItem = ({
  href,
  label,
  icon,
  isActive,
  badge,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  isActive: boolean;
  badge?: string;
}) => {
  return (
    <Link
      to={href}
      className={`relative flex items-center gap-3 w-full px-4 py-2.5 rounded-lg transition-all duration-150
        ${
          isActive
            ? "bg-[#C9A84C]/10 text-[#C9A84C]"
            : "text-gray-500 hover:bg-white/5 hover:text-gray-300"
        }`}
    >
      {/* Active indicator bar */}
      {isActive && (
        <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#C9A84C]" />
      )}

      {/* Icon */}
      <span className="shrink-0">{icon}</span>

      {/* Label */}
      <span className="text-sm font-nunito font-semibold tracking-wide truncate flex-1">
        {label}
      </span>

      {/* Badge */}
      {badge && (
        <span
          className={`shrink-0 text-[10px] font-nunito font-bold px-1.5 py-0.5 rounded-full ${
            badge === "Live"
              ? "bg-[#4ADE80]/10 text-[#4ADE80]"
              : "bg-white/5 text-gray-400"
          }`}
        >
          {badge}
        </span>
      )}
    </Link>
  );
};

// ─── Sidebar ─────────────────────────────────────────────────────────────────

const Sidebar = ({ avatarLabel }: SidebarProps) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, status, logout } = useAuth();
  const initial = avatarLabel ?? user?.username.charAt(0).toUpperCase() ?? "?";

  return (
    <nav className="sticky top-0 flex flex-col h-screen w-full bg-[#0C1620] border-r border-white/5 py-5 overflow-y-auto">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 px-4 mb-5">
        <span className="text-[#C9A84C] text-2xl select-none drop-shadow-[0_0_12px_rgba(201,168,76,0.5)]">
          ♞
        </span>
        <span className="text-gray-200 font-playfair font-bold text-base tracking-wide">
          VoiceChess
        </span>
      </Link>

      {/* Top divider */}
      <div className="w-full h-px bg-white/5 mb-3" />

      {/* Nav items */}
      <div className="flex flex-col w-full px-2 gap-0.5 flex-1">
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.id}
            href={item.href}
            label={item.label}
            icon={item.icon}
            isActive={pathname === item.href || pathname.startsWith(item.href + "/")}
            badge={item.badge}
          />
        ))}
      </div>

      {/* Bottom section */}
      <div className="flex flex-col w-full px-2 gap-1">
        {/* Bottom divider */}
        <div className="w-full h-px bg-white/5 mb-2" />

        {/* Settings */}
        <Link
          to="/settings"
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-gray-500 hover:bg-white/5 hover:text-gray-300 transition-all duration-150"
        >
          <span className="shrink-0">
            <SettingsIcon />
          </span>
          <span className="text-sm font-nunito font-semibold tracking-wide">
            Settings
          </span>
        </Link>

        {/* Account row */}
        {user ? (
          <div className="flex items-center gap-2 px-4 py-2">
            <Link to="/profile" className="flex items-center gap-3 min-w-0 flex-1 rounded-lg hover:opacity-80 transition-opacity">
              <div className="w-7 h-7 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] text-xs font-bold font-nunito select-none shrink-0">
                {initial}
              </div>
              <span className="text-gray-300 text-xs font-nunito font-semibold truncate">{user.username}</span>
            </Link>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate("/");
              }}
              className="text-gray-600 hover:text-gray-300 text-[11px] font-nunito transition-colors"
            >
              Log out
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-150"
          >
            <div className="w-7 h-7 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] text-xs font-bold font-nunito select-none shrink-0">
              {initial}
            </div>
            <span className="text-gray-500 text-xs font-nunito truncate">
              {status === "loading" ? "…" : "Guest · Sign in"}
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Sidebar;
