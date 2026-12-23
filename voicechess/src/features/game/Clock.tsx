import { useEffect, useState } from "react";

type ClockProps = {
  /** Milliseconds remaining when the server state was received. */
  ms: number;
  /** Whether this clock is counting down right now. */
  running: boolean;
  /** performance.now() at the moment the server state arrived. */
  receivedAt: number;
};

function format(ms: number) {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  // Tenths of a second when it matters (under 20s), like most chess sites.
  if (clamped < 20_000) return `${minutes}:${String(seconds).padStart(2, "0")}.${Math.floor((clamped % 1000) / 100)}`;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Displays a server-driven clock. The server sends remaining time; we count
 * down locally from the moment we received it, so client/server wall-clock
 * skew doesn't matter. The server alone decides when someone flags.
 */
const Clock = ({ ms, running, receivedAt }: ClockProps) => {
  const [now, setNow] = useState(() => performance.now());

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(performance.now()), 100);
    return () => clearInterval(id);
  }, [running]);

  const remaining = running ? ms - (now - receivedAt) : ms;
  const low = remaining < 20_000;

  return (
    <span
      className={`font-mono text-lg font-bold tabular-nums px-3 py-1 rounded-lg transition-colors duration-200
        ${running
          ? low
            ? "bg-red-500/90 text-white"
            : "bg-[#F0D9B5] text-[#1A2B4A]"
          : "bg-white/5 text-gray-400"}`}
      aria-label="Time remaining"
    >
      {format(remaining)}
    </span>
  );
};

export default Clock;
