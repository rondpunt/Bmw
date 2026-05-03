import React from 'react';

function Row({ icon, label, value, onClick, showArrow = true, danger = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center px-6 py-4 bg-white border-b border-[#FAFAFA] hover:bg-[#FFFAF5] transition-colors"
    >
      <span className="w-5 h-5 mr-4 flex items-center justify-center text-[#FF6B00] shrink-0">
        {icon}
      </span>
      <span
        className={
          'flex-1 text-left text-base ' + (danger ? 'text-[#FF6B00]' : 'text-[#1A1A1A]')
        }
      >
        {label}
      </span>
      {value && <span className="text-sm text-[#888888] mr-2 truncate max-w-[45%]">{value}</span>}
      {showArrow && (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 6l6 6-6 6"
            stroke="#888888"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

function SectionHeader({ children }) {
  return (
    <h3 className="text-xs font-semibold tracking-widest uppercase text-[#888888] px-6 pt-5 pb-2">
      {children}
    </h3>
  );
}

const icons = {
  user: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M4 20c1.5-3.5 5-5 8-5s6.5 1.5 8 5" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  email: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M3 7l9 7 9-7" stroke="#FF6B00" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  card: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M3 10h18" stroke="#FF6B00" strokeWidth="1.8" />
    </svg>
  ),
  chat: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 5h16v11H8l-4 3V5z" stroke="#FF6B00" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  refresh: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M20 11A8 8 0 105 17" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 5v6h-6" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  trash: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 7h14M10 7V4h4v3M6 7l1 13h10l1-13"
        stroke="#FF6B00"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  ),
  mic: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="9" y="3" width="6" height="12" rx="3" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M5 11a7 7 0 0014 0M12 18v3" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  heart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 20s-8-5-8-11a5 5 0 018-4 5 5 0 018 4c0 6-8 11-8 11z"
        stroke="#FF6B00"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  sun: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" stroke="#FF6B00" strokeWidth="1.8" />
      <path
        d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2 2M17.1 17.1l2 2M4.9 19.1l2-2M17.1 6.9l2-2"
        stroke="#FF6B00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  globe: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3 -3 15 0 18" stroke="#FF6B00" strokeWidth="1.6" />
    </svg>
  ),
  lock: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="10" width="14" height="10" rx="2" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M8 10V7a4 4 0 018 0v3" stroke="#FF6B00" strokeWidth="1.8" />
    </svg>
  ),
  doc: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 3h9l4 4v14H6V3z"
        stroke="#FF6B00"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M15 3v5h4" stroke="#FF6B00" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  question: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#FF6B00" strokeWidth="1.8" />
      <path
        d="M9.5 9a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17.5h.01"
        stroke="#FF6B00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  check: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#FF6B00" strokeWidth="1.8" />
      <path d="M8 12l3 3 5-6" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
};

export default function Instellingen({
  onClose,
  onClearChat,
  onOpenToon,
  toon = 'Gefocust en Therapeutisch',
  onOpenPremium
}) {
  const email = localStorage.getItem('auth_email') || 'vdg.niels@gmail.com';

  return (
    <div className="fixed inset-0 z-50" aria-modal="true" role="dialog">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute inset-x-0 bottom-0 animate-slideUpSheet">
        <div className="bg-white rounded-t-3xl shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar">
          <div className="w-10 h-1 bg-[#F0E8DF] rounded-full mx-auto mt-3" />

          <div className="flex items-center justify-between px-6 pt-5 pb-4">
            <h2 className="font-lora text-xl text-[#1A1A1A]">Instellingen</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Sluiten"
              className="w-8 h-8 bg-[#F5F5F5] rounded-full flex items-center justify-center text-[#1A1A1A]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="#1A1A1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Premium banner */}
          <div className="mx-4 mt-2 mb-4 bg-[#FFF3EA] rounded-2xl p-5 border border-[#FFD4A8] flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-base text-[#1A1A1A] leading-snug">
                Ontgrendel onbeperkte toegang
              </p>
              <p className="text-xs text-[#888888] mt-1">
                Voor ononderbroken ondersteuning 24/7
              </p>
              <button
                type="button"
                onClick={onOpenPremium}
                className="mt-3 bg-[#FF6B00] rounded-full px-5 py-2 text-sm font-semibold text-white active:scale-95 transition-transform"
              >
                Nu ontgrendelen
              </button>
            </div>
            <div className="shrink-0 w-16 h-16 flex items-center justify-center text-[52px] leading-none">
              {/* diamant illustratie */}
              <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
                <defs>
                  <linearGradient id="diamond" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFD4A8" />
                    <stop offset="50%" stopColor="#FF6B00" />
                    <stop offset="100%" stopColor="#CC5500" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 6l18 14-18 38L14 20 32 6z"
                  fill="url(#diamond)"
                  stroke="#CC5500"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 20h36M32 6v52"
                  stroke="#FFFFFF"
                  strokeOpacity="0.55"
                  strokeWidth="1.3"
                />
              </svg>
            </div>
          </div>

          {/* Account */}
          <SectionHeader>Account</SectionHeader>
          <Row icon={icons.user} label="Bijnaam" value="n" />
          <Row icon={icons.email} label="E-mailadres" value={email} showArrow={false} />
          <Row icon={icons.card} label="Huidig abonnement" value="Gratis abonnement" showArrow={false} />
          <Row icon={icons.chat} label="Probleem melden" />
          <Row icon={icons.refresh} label="Aankopen herstellen" />

          {/* App */}
          <SectionHeader>App</SectionHeader>
          <Row icon={icons.trash} label="Chat wissen" onClick={onClearChat} showArrow={false} danger />
          <Row icon={icons.mic} label="Noah's stem" value="Mannelijk" />
          <Row icon={icons.heart} label="Noah's toon" value={toon} onClick={onOpenToon} />
          <Row icon={icons.sun} label="App-thema" value="Licht" />
          <Row icon={icons.globe} label="Taal" value="Nederlands (NL)" />

          {/* Over */}
          <SectionHeader>Over</SectionHeader>
          <Row icon={icons.lock} label="Privacybeleid" />
          <Row icon={icons.doc} label="Servicevoorwaarden" />
          <Row icon={icons.question} label="Feedback versturen" />
          <Row icon={icons.check} label="Versie" value="7.2.8" showArrow={false} />

          <div className="h-10" />
        </div>
      </div>
    </div>
  );
}
