export default function LauwerKrans({ className = '' }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <svg viewBox="0 0 60 80" width="28" height="40" fill="none">
        <path
          d="M30 70 C28 55 22 45 25 30 C20 40 18 52 22 62
             C16 48 14 36 18 22 C12 34 11 48 16 58
             C10 42 10 28 15 16 C9 30 9 44 14 54
             C8 38 9 24 15 14"
          stroke="#FF6B00"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-sm font-medium text-[#FF6B00]">
        {/* children go here */}
      </span>
      <svg viewBox="0 0 60 80" width="28" height="40" fill="none" style={{ transform: 'scale(-1,1)' }}>
        <path
          d="M30 70 C28 55 22 45 25 30 C20 40 18 52 22 62
             C16 48 14 36 18 22 C12 34 11 48 16 58
             C10 42 10 28 15 16 C9 30 9 44 14 54
             C8 38 9 24 15 14"
          stroke="#FF6B00"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export function LauwerRow({ children, className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <svg viewBox="0 0 60 80" width="24" height="36" fill="none">
        <path
          d="M30 70 C28 55 22 45 25 30 C20 40 18 52 22 62
             C16 48 14 36 18 22 C12 34 11 48 16 58
             C10 42 10 28 15 16 C9 30 9 44 14 54
             C8 38 9 24 15 14"
          stroke="#FF6B00"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-sm font-medium text-[#FF6B00]">{children}</span>
      <svg viewBox="0 0 60 80" width="24" height="36" fill="none" style={{ transform: 'scaleX(-1)' }}>
        <path
          d="M30 70 C28 55 22 45 25 30 C20 40 18 52 22 62
             C16 48 14 36 18 22 C12 34 11 48 16 58
             C10 42 10 28 15 16 C9 30 9 44 14 54
             C8 38 9 24 15 14"
          stroke="#FF6B00"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
