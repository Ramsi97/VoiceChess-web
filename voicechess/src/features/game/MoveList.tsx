import { useEffect, useRef } from "react";
import type { Move } from "chess.js";

type MoveListProps = { history: Move[] };

const MoveList = ({ history }: MoveListProps) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [history.length]);

  const rows: { n: number; white?: Move; black?: Move }[] = [];
  for (let i = 0; i < history.length; i += 2) {
    rows.push({ n: i / 2 + 1, white: history[i], black: history[i + 1] });
  }
  const lastIndex = history.length - 1;

  const cell = (move: Move | undefined, index: number) => (
    <span
      className={`px-2 py-0.5 rounded-md ${
        index === lastIndex ? "bg-[#C9A84C]/20 text-[#E8C968] font-semibold" : "text-gray-300"
      }`}
    >
      {move?.san ?? ""}
    </span>
  );

  return (
    <div className="flex-1 min-h-[160px] max-h-[340px] overflow-y-auto rounded-xl border border-white/8 bg-[#0C1620]/60 p-2">
      {rows.length === 0 ? (
        <p className="text-gray-600 text-sm font-nunito text-center py-8">No moves yet — White to play.</p>
      ) : (
        <div className="grid grid-cols-[2.5rem_1fr_1fr] gap-y-0.5 font-mono text-[13px]">
          {rows.map(({ n, white, black }) => (
            <div key={n} className="contents">
              <span className="text-gray-600 text-right pr-2 py-0.5">{n}.</span>
              {cell(white, (n - 1) * 2)}
              {cell(black, (n - 1) * 2 + 1)}
            </div>
          ))}
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
};

export default MoveList;
