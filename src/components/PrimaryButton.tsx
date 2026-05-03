import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  className?: string;
};

export default function PrimaryButton({ children, className = "", ...rest }: Props) {
  return (
    <button
      type="button"
      className={`w-full bg-[#FF6B00] hover:bg-[#CC5500] disabled:opacity-50 disabled:pointer-events-none active:scale-95 transition-transform duration-150 rounded-full h-14 text-white font-semibold text-base shadow-btn ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
