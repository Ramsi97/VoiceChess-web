type SquareProps = {
  light: boolean;
  piece: string;
  pieceColor: "white" | "black";
  onClick: () => void;
};

export default function Square({ light, piece, pieceColor, onClick }: SquareProps) {
  return (
    <div
      onClick={onClick}
      className={`
        relative flex items-center justify-center
        w-10 h-10 leading-none select-none
        cursor-pointer
        ${light ? "bg-[#F0D9B5]" : "bg-[#B58863]"}
        group transition-colors duration-100
      `}
    >
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-100" />

      {piece && (
        <span
          className={`
            relative z-10 text-[26px] leading-none
            ${
              pieceColor === "white"
                ? "text-[#FAFAFA] [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.8))]"
                : "text-[#1a1a1a] [filter:drop-shadow(0_1px_1px_rgba(255,255,255,0.3))]"
            }
          `}
        >
          {piece}
        </span>
      )}
    </div>
  );
}
