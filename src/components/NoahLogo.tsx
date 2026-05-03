type Size = "lg" | "sm" | "xs";

export default function NoahLogo({ size = "lg" }: { size?: Size }) {
  const outer = size === "lg" ? 120 : size === "sm" ? 32 : 28;
  const ring = size === "lg" ? "ring-4 ring-[#FF6B00]/40" : size === "sm" ? "ring-2 ring-[#FF6B00]/30" : "ring-2 ring-[#FF6B00]/25";
  const inner = outer - (size === "lg" ? 8 : size === "xs" ? 4 : 6);
  const icon = Math.round(inner * 0.55);
  const strokeMain = size === "lg" ? 4 : 2.5;
  const strokeSub = size === "lg" ? 3 : 2;

  return (
    <div
      className={`relative rounded-full ${ring} logo-pulse-glow flex items-center justify-center shrink-0`}
      style={{ width: outer, height: outer }}
    >
      <div
        className="rounded-full overflow-hidden flex items-center justify-center"
        style={{
          width: inner,
          height: inner,
          background: "radial-gradient(circle at 30% 30%, #CC5500 0%, #1A1A1A 72%)",
        }}
      >
        <svg viewBox="0 0 100 100" width={icon} height={icon} fill="none" aria-hidden>
          <path
            d="M10 55 Q25 35 40 50 T70 48 Q85 42 92 58"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth={strokeMain}
            strokeLinecap="round"
          />
          <path
            d="M15 68 Q35 52 52 65 T88 62"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth={strokeSub}
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
