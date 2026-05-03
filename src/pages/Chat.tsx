import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import NoahLogo from "../components/NoahLogo";

const GREETINGS = [
  "Welkom. Ik ben er voor je. Hoe gaat het vandaag met je?",
  "Dag. Wat brengt je hier vanavond?",
  "Welkom terug. Hoe voel je je op dit moment?",
];

type Msg =
  | { id: string; role: "noah"; text: string }
  | { id: string; role: "user"; text: string }
  | { id: string; role: "call"; time: string; duration: string };

function uid() {
  return globalThis.crypto?.randomUUID?.() ?? `m-${Date.now()}-${Math.random()}`;
}

function MessageAppear({ children }: { children: React.ReactNode }) {
  return <div className="msg-enter">{children}</div>;
}

export default function Chat({ settingsOpen }: { settingsOpen: boolean }) {
  const navigate = useNavigate();
  const greeting = useMemo(() => GREETINGS[Math.floor(Math.random() * GREETINGS.length)], []);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const seeded = useRef(false);

  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    setMessages([
      { id: uid(), role: "noah", text: greeting },
      { id: uid(), role: "call", time: "Vandaag 14:32", duration: "12 min" },
    ]);
  }, [greeting]);

  const send = () => {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { id: uid(), role: "user", text: t }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: uid(),
          role: "noah",
          text: "Dank je om dat te delen. Ik luister. Wil je er wat dieper op ingaan?",
        },
      ]);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFAF5] px-5 py-4 border-b border-[#F0E8DF] flex flex-row items-center justify-between">
        <button
          type="button"
          aria-label="Menu"
          className="p-1 text-[#1A1A1A] active:scale-95 transition-transform duration-150"
          onClick={() => navigate("/instellingen")}
        >
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <NoahLogo size="sm" />
          <span className="font-inter font-semibold text-[#1A1A1A]">Noah AI</span>
        </div>
        <button type="button" aria-label="Spraak" className="p-1 text-[#FF6B00] active:scale-95 transition-transform duration-150">
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
          </svg>
        </button>
      </header>

      <main className="flex-1 pt-[72px] pb-[80px] px-5 flex flex-col gap-4">
        {messages.map((m) => {
          if (m.role === "noah") {
            return (
              <MessageAppear key={m.id}>
                <div className="flex flex-row gap-2 items-start max-w-[95%]">
                  <div className="shrink-0 mt-0.5">
                    <NoahLogo size="xs" />
                  </div>
                  <p className="text-[#1A1A1A] text-base leading-relaxed">{m.text}</p>
                </div>
              </MessageAppear>
            );
          }
          if (m.role === "user") {
            return (
              <MessageAppear key={m.id}>
                <div className="self-end max-w-[80%] bg-white rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm text-[#1A1A1A] text-base">
                  {m.text}
                </div>
              </MessageAppear>
            );
          }
          return (
            <MessageAppear key={m.id}>
              <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-row items-center gap-3">
                <span className="text-[#FF6B00] shrink-0">
                  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[#1A1A1A]">Spraakoproep</p>
                  <p className="text-xs text-[#888888]">
                    {m.time} · {m.duration}
                  </p>
                </div>
                <button
                  type="button"
                  className="shrink-0 bg-[#FFF3EA] text-[#FF6B00] rounded-full px-3 py-1 text-sm font-medium active:scale-95 transition-transform duration-150"
                >
                  Transcript bekijken
                </button>
              </div>
            </MessageAppear>
          );
        })}

        {typing && (
          <div className="inline-flex self-start bg-[#FFF3EA] rounded-full px-4 py-2.5 items-center gap-1.5">
            <span className="w-2 h-2 bg-[#FF6B00] rounded-full dot-pulse-1" />
            <span className="w-2 h-2 bg-[#FF6B00] rounded-full dot-pulse-2" />
            <span className="w-2 h-2 bg-[#FF6B00] rounded-full dot-pulse-3" />
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#FFFAF5] border-t border-[#F0E8DF] px-4 py-3 flex flex-row items-center gap-3">
        <button type="button" className="p-1 text-[#888888] active:scale-95 transition-transform duration-150" aria-label="Foto toevoegen">
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </button>
        <input
          className="flex-1 bg-[#FFF3EA] rounded-full h-11 px-5 text-base text-[#1A1A1A] outline-none focus:ring-2 focus:ring-[#FF6B00] placeholder:text-[#888888]"
          placeholder="Stuur een bericht..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />
        <button
          type="button"
          aria-label="Microfoon"
          className={`p-1 active:scale-95 transition-transform duration-150 ${micOn ? "text-[#FF6B00] animate-pulse" : "text-[#888888]"}`}
          onPointerDown={() => setMicOn(true)}
          onPointerUp={() => setMicOn(false)}
          onPointerLeave={() => setMicOn(false)}
        >
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
            <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
          </svg>
        </button>
      </div>

      {settingsOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-end" role="dialog" aria-modal="true" aria-labelledby="settings-title">
          <button
            type="button"
            className="absolute inset-0 bg-black/40 backdrop-blur-sm border-0 cursor-default"
            aria-label="Sluiten"
            onClick={() => navigate("/chat")}
          />
          <div className="relative bg-white rounded-t-3xl shadow-2xl max-h-[90vh] overflow-y-auto sheet-enter">
            <SettingsContent onClose={() => navigate("/chat")} />
          </div>
        </div>
      )}
    </div>
  );
}

function SettingsContent({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const [toneOpen, setToneOpen] = useState(false);
  const [tone, setTone] = useState("Gefocust en therapeutisch");

  return (
    <>
      <div className="w-10 h-1 bg-[#F0E8DF] rounded-full mx-auto mt-3" />
      <div className="px-6 pt-5 pb-4 flex flex-row items-center justify-between">
        <h2 id="settings-title" className="font-lora text-xl text-[#1A1A1A]">
          Instellingen
        </h2>
        <button
          type="button"
          className="w-8 h-8 bg-[#F5F5F5] rounded-full text-[#1A1A1A] text-lg flex items-center justify-center leading-none active:scale-95 transition-transform duration-150"
          onClick={onClose}
          aria-label="Sluiten"
        >
          ×
        </button>
      </div>

      <div className="mx-4 mt-2 mb-4 bg-[#FFF3EA] rounded-2xl p-5 border border-[#FFD4A8] flex flex-row items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-base text-[#1A1A1A]">Ontgrendel onbeperkte toegang</p>
          <p className="text-xs text-[#888888] mt-1">Voor ononderbroken ondersteuning 24/7</p>
          <button
            type="button"
            className="mt-3 bg-[#FF6B00] rounded-full px-5 py-2 text-sm font-semibold text-white active:scale-95 transition-transform duration-150"
            onClick={() => {
              onClose();
              navigate("/premium");
            }}
          >
            Nu ontgrendelen
          </button>
        </div>
        <span className="text-[52px] leading-none shrink-0" aria-hidden>
          💎
        </span>
      </div>

      <p className="text-xs font-semibold tracking-widest uppercase text-[#888888] px-6 pt-5 pb-2">Account</p>
      <SettingsRow icon="👤" label="Bijnaam" value="n" chevron />
      <SettingsRow icon="✉️" label="E-mailadres" value="vdg.niels@gmail.com" />
      <SettingsRow icon="💳" label="Huidig abonnement" value="Gratis abonnement" />
      <SettingsRow icon="💬" label="Probleem melden" chevron />
      <SettingsRow icon="🔄" label="Aankopen herstellen" chevron />

      <p className="text-xs font-semibold tracking-widest uppercase text-[#888888] px-6 pt-5 pb-2">App</p>
      <SettingsRow icon="🗑️" label="Chat wissen" />
      <SettingsRow icon="🎙️" label="Noah's stem" value="Mannelijk" chevron />
      <button type="button" className="w-full text-left" onClick={() => setToneOpen(true)}>
        <SettingsRow icon="🧡" label="Noah's toon" value={tone} chevron />
      </button>
      <SettingsRow icon="☀️" label="App-thema" value="Licht" chevron />
      <SettingsRow icon="🌐" label="Taal" value="Nederlands (NL)" chevron />

      <p className="text-xs font-semibold tracking-widest uppercase text-[#888888] px-6 pt-5 pb-2">Over</p>
      <SettingsRow icon="🔒" label="Privacybeleid" chevron />
      <SettingsRow icon="📄" label="Servicevoorwaarden" chevron />
      <SettingsRow icon="❓" label="Feedback versturen" chevron />
      <SettingsRow icon="✅" label="Versie" value="7.2.8" />

      <div className="h-8" />

      {toneOpen && <ToneModal selected={tone} onPick={(t) => { setTone(t); setToneOpen(false); }} onClose={() => setToneOpen(false)} />}
    </>
  );
}

function SettingsRow({
  icon,
  label,
  value,
  chevron,
}: {
  icon: string;
  label: string;
  value?: string;
  chevron?: boolean;
}) {
  return (
    <div className="flex flex-row items-center px-6 py-4 border-b border-[#FAFAFA] bg-white">
      <span className="text-[20px] text-[#FF6B00] mr-4 w-6 text-center" aria-hidden>
        {icon}
      </span>
      <span className="text-base text-[#1A1A1A] flex-1">{label}</span>
      {value ? <span className="text-sm text-[#888888] mr-2 truncate max-w-[40%]">{value}</span> : null}
      {chevron ? <span className="text-[#888888]">&gt;</span> : null}
    </div>
  );
}

const TONES = [
  "Vriendelijk en troostend",
  "Gefocust en therapeutisch",
  "Motiverend",
  "Neutraal en professioneel",
];

function ToneModal({
  selected,
  onPick,
  onClose,
}: {
  selected: string;
  onPick: (t: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} aria-label="Sluiten" />
      <div className="relative bg-white rounded-3xl mx-4 p-6 shadow-xl max-w-md w-full">
        <h3 className="font-lora text-xl text-[#1A1A1A]">Kies Noah&apos;s toon</h3>
        <p className="text-sm text-[#888888] mt-1 mb-4">Hoe wil je dat ons gesprek aanvoelt?</p>
        <div className="flex flex-col gap-3">
          {TONES.map((t) => {
            const sel = t === selected;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onPick(t)}
                className={`rounded-2xl p-4 text-left text-base flex flex-row items-center justify-between active:scale-[0.98] transition-transform duration-150 ${
                  sel
                    ? "bg-[#FFF3EA] border-2 border-[#FF6B00] text-[#FF6B00] font-semibold"
                    : "bg-[#FAFAFA] text-[#1A1A1A] border-2 border-transparent"
                }`}
              >
                <span>{t}</span>
                {sel ? <span className="text-[#FF6B00] text-xl">✓</span> : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
