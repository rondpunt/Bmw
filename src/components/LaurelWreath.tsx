export function LaurelWreath({ mirrored }: { mirrored?: boolean }) {
  const transform = mirrored ? "scale(-1,1) translate(-60,0)" : undefined;
  return (
    <svg
      viewBox="0 0 60 80"
      width={32}
      height={44}
      fill="none"
      aria-hidden
      style={{ transform }}
    >
      <path
        d="M30 70 C28 55 22 45 25 30 C20 40 18 52 22 62
           C16 48 14 36 18 22 C12 34 11 48 16 58
           C10 42 10 28 15 16 C9 30 9 44 14 54
           C8 38 9 24 15 14"
        stroke="#FF6B00"
        strokeWidth={1.8}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
