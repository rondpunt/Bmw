import React from 'react';

export default function LanguagePill() {
  return (
    <button
      type="button"
      className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-sm text-sm text-[#FF6B00] font-medium"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#FF6B00" strokeWidth="1.8" />
        <path d="M3 12h18" stroke="#FF6B00" strokeWidth="1.6" />
        <path d="M12 3c3 3 3 15 0 18M12 3c-3 3 -3 15 0 18" stroke="#FF6B00" strokeWidth="1.6" />
      </svg>
      <span>NL</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 9l6 6 6-6" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
