export default function NoahLogo({ size = 120, className = '' }) {
  const r = size / 2

  return (
    <div
      className={`relative logo-glow ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 40% 40%, #CC5500, #1A1A1A)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size * 0.75}
        height={size * 0.75}
        fill="none"
      >
        <path
          d="M20 80 Q35 50 60 60 Q85 70 100 40"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M15 95 Q40 65 65 75 Q90 85 105 55"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M25 65 Q45 40 70 50 Q92 58 108 28"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="60" cy="60" r="4" fill="rgba(255,107,0,0.8)" />
        <circle cx="35" cy="72" r="2.5" fill="rgba(255,255,255,0.6)" />
        <circle cx="85" cy="48" r="2.5" fill="rgba(255,255,255,0.6)" />
      </svg>
    </div>
  )
}
