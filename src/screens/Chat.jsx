import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NoahLogo from '../components/NoahLogo.jsx';
import Instellingen from './Instellingen.jsx';
import ToonModal from './ToonModal.jsx';

const NOAH_OPENERS = [
  'Welkom. Ik ben er voor je. Hoe gaat het vandaag met je?',
  'Dag. Wat brengt je hier vanavond?',
  'Welkom terug. Hoe voel je je op dit moment?'
];

function randomOpener() {
  return NOAH_OPENERS[Math.floor(Math.random() * NOAH_OPENERS.length)];
}

const NOAH_RESPONSES = [
  'Dank je dat je dat deelt. Kan je me iets meer vertellen over wat er speelt?',
  'Ik hoor je. Neem gerust de tijd die je nodig hebt.',
  'Goeiedag, dat klinkt niet evident. Wat voel je precies op dit moment?',
  'Dat is een belangrijke observatie. Wanneer merk je dat dit het sterkst aanwezig is?',
  'Ik begrijp je. Wat zou voor jou een eerste kleine stap kunnen zijn?'
];

export default function Chat({ openSettings = false }) {
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(openSettings);
  const [showToonModal, setShowToonModal] = useState(false);
  const [toon, setToon] = useState(
    localStorage.getItem('noah_toon') || 'Gefocust en Therapeutisch'
  );
  const [messages, setMessages] = useState(() => [
    {
      id: 'opener',
      role: 'noah',
      text: randomOpener()
    },
    {
      id: 'call-card',
      role: 'call',
      time: 'Gisteren · 21:14',
      duration: '12 min 38 sec'
    }
  ]);
  const [draft, setDraft] = useState('');
  const [noahTyping, setNoahTyping] = useState(false);
  const scrollRef = useRef(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, 30);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, noahTyping]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const id = 'u-' + Date.now();
    setMessages((m) => [...m, { id, role: 'user', text }]);
    setDraft('');
    setNoahTyping(true);
    const delay = 900 + Math.random() * 1200;
    setTimeout(() => {
      setNoahTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: 'n-' + Date.now(),
          role: 'noah',
          text: NOAH_RESPONSES[Math.floor(Math.random() * NOAH_RESPONSES.length)]
        }
      ]);
    }, delay);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const clearChat = () => {
    setMessages([{ id: 'opener-' + Date.now(), role: 'noah', text: randomOpener() }]);
    setShowSettings(false);
  };

  const toonLabel = useMemo(() => toon, [toon]);

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col relative">
      {/* TOPBAR */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-[#FFFAF5] border-b border-[#F0E8DF] px-5 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowSettings(true)}
          aria-label="Instellingen openen"
          className="w-10 h-10 -ml-2 flex items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <NoahLogo size={32} withGlow={false} pulse={false} />
          <span className="font-inter font-semibold text-[#1A1A1A]">Noah AI</span>
        </div>
        <button
          type="button"
          aria-label="Spraakoproep"
          className="w-10 h-10 -mr-2 flex items-center justify-center"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 5c0 8 6 14 14 14l1.5-3.5-4.2-1.8-2.1 2a11.3 11.3 0 01-5.9-5.9l2-2.1L8.5 3.5 5 5z"
              stroke="#FF6B00"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* BERICHTENLIJST */}
      <div
        ref={scrollRef}
        className="flex-1 pt-[72px] pb-[96px] px-5 overflow-y-auto no-scrollbar"
      >
        <div className="flex flex-col gap-4 max-w-2xl mx-auto w-full">
          {messages.map((m) => {
            if (m.role === 'noah') {
              return (
                <div key={m.id} className="flex gap-2 items-start animate-fadeUp">
                  <div className="shrink-0 mt-0.5">
                    <NoahLogo size={28} withGlow={false} pulse={false} />
                  </div>
                  <p className="text-[#1A1A1A] text-base leading-relaxed">{m.text}</p>
                </div>
              );
            }
            if (m.role === 'user') {
              return (
                <div key={m.id} className="self-end max-w-[80%] animate-fadeUp">
                  <div className="bg-white rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm text-[#1A1A1A] text-base">
                    {m.text}
                  </div>
                </div>
              );
            }
            if (m.role === 'call') {
              return (
                <div
                  key={m.id}
                  className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 animate-fadeUp"
                >
                  <div className="w-9 h-9 rounded-full bg-[#FFF3EA] flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 5c0 8 6 14 14 14l1.5-3.5-4.2-1.8-2.1 2a11.3 11.3 0 01-5.9-5.9l2-2.1L8.5 3.5 5 5z"
                        stroke="#FF6B00"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#1A1A1A]">Spraakoproep</p>
                    <p className="text-xs text-[#888888]">
                      {m.time} · {m.duration}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="bg-[#FFF3EA] text-[#FF6B00] rounded-full px-3 py-1 text-sm font-medium"
                  >
                    Transcript bekijken
                  </button>
                </div>
              );
            }
            return null;
          })}
          {noahTyping && (
            <div className="flex gap-2 items-start animate-fadeUp">
              <div className="shrink-0 mt-0.5">
                <NoahLogo size={28} withGlow={false} pulse={false} />
              </div>
              <div className="bg-[#FFF3EA] rounded-full px-4 py-2.5 inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-typingDot" />
                <span
                  className="w-2 h-2 rounded-full bg-[#FF6B00] animate-typingDot"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="w-2 h-2 rounded-full bg-[#FF6B00] animate-typingDot"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* INPUTBAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFAF5] border-t border-[#F0E8DF] px-4 py-3 pb-safe">
        <div className="flex items-center gap-3 max-w-2xl mx-auto">
          <button
            type="button"
            aria-label="Foto versturen"
            className="w-10 h-10 flex items-center justify-center text-[#888888]"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="14" rx="3" stroke="#888888" strokeWidth="1.8" />
              <circle cx="8.5" cy="10.5" r="1.6" stroke="#888888" strokeWidth="1.6" />
              <path
                d="M4 18l5-5 4 4 3-3 4 4"
                stroke="#888888"
                strokeWidth="1.8"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Stuur een bericht..."
            className="flex-1 bg-[#FFF3EA] rounded-full h-11 px-5 text-base text-[#1A1A1A] placeholder-[#888888] focus:ring-2 focus:ring-[#FF6B00]"
          />
          <button
            type="button"
            onClick={send}
            aria-label="Bericht versturen"
            className="w-10 h-10 flex items-center justify-center text-[#FF6B00]"
          >
            {draft.trim() ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 11l18-8-8 18-2-8-8-2z"
                  stroke="#FF6B00"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill="#FF6B00"
                  fillOpacity="0.15"
                />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="9" y="3" width="6" height="12" rx="3" stroke="#888888" strokeWidth="1.8" />
                <path
                  d="M5 11a7 7 0 0014 0M12 18v3"
                  stroke="#888888"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* INSTELLINGEN BOTTOM SHEET */}
      {showSettings && (
        <Instellingen
          onClose={() => setShowSettings(false)}
          onClearChat={clearChat}
          onOpenToon={() => setShowToonModal(true)}
          toon={toonLabel}
          onOpenPremium={() => {
            setShowSettings(false);
            navigate('/premium');
          }}
        />
      )}

      {showToonModal && (
        <ToonModal
          current={toon}
          onSelect={(t) => {
            setToon(t);
            localStorage.setItem('noah_toon', t);
          }}
          onClose={() => setShowToonModal(false)}
        />
      )}
    </div>
  );
}
