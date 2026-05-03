export default function LanguagePill() {
  return (
    <button
      type="button"
      className="bg-white rounded-full px-3 py-1.5 shadow-sm flex items-center gap-1.5 text-sm text-[#FF6B00] font-medium"
      aria-label="Taal: Nederlands"
    >
      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
      </svg>
      <span>NL</span>
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  );
}
