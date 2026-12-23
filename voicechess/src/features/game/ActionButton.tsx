import type { ReactNode } from "react";

type ActionButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
};

const ActionButton = ({ onClick, disabled, danger, children }: ActionButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`flex-1 py-2 rounded-lg text-[13px] font-nunito font-semibold border transition-colors duration-150
      disabled:opacity-35 disabled:cursor-not-allowed
      ${danger
        ? "border-red-500/40 text-red-300 bg-red-500/10 hover:bg-red-500/20"
        : "border-white/10 text-gray-300 hover:bg-white/5"}`}
  >
    {children}
  </button>
);

export default ActionButton;
