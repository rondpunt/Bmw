export default function OrangeButton({ children, onClick, className = '', disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        bg-[#FF6B00] text-white font-semibold text-base h-14 rounded-full w-full
        transition-all duration-150 active:scale-95
        disabled:opacity-60 disabled:cursor-not-allowed
        ${className}
      `}
      style={{ boxShadow: '0 4px 20px rgba(255,107,0,0.30)' }}
    >
      {children}
    </button>
  )
}
