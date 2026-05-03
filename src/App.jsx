import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Camera,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  CreditCard,
  FileText,
  Globe,
  Languages,
  Lock,
  Mail,
  Menu,
  MessageCircleWarning,
  Mic,
  Pencil,
  Phone,
  RefreshCcw,
  Shield,
  Sun,
  Trash2,
  User,
  X,
} from "lucide-react";

const WELCOME_MESSAGES = [
  "Welkom. Ik ben er voor je. Hoe gaat het vandaag met je?",
  "Dag. Wat brengt je hier vanavond?",
  "Welkom terug. Hoe voel je je op dit moment?",
];

const ONBOARDING_SLIDES = [
  { id: 1, text: "Begin gewoon met praten en ik zal de weg wijzen.", button: "Klinkt goed" },
  { id: 2, text: "Soms zijn onze gedachten moeilijk te begrijpen.", button: "Ik ken dat gevoel" },
  {
    id: 3,
    text: "Samen kunnen we die gedachten en gevoelens ontwarren.",
    button: "Laat me zien hoe",
  },
];

const TONE_OPTIONS = [
  "Vriendelijk en troostend",
  "Gefocust en therapeutisch",
  "Motiverend",
  "Neutraal en professioneel",
];

const BASE_CHAT_MESSAGES = [
  { role: "assistant", content: "Welkom. Ik ben er voor je. Hoe gaat het vandaag met je?" },
  { role: "user", content: "Ik voel me wat overweldigd na een drukke dag." },
  {
    role: "assistant",
    content:
      "Dank je om dat te delen. Wil je vertellen wat vandaag het zwaarst aanvoelde, zodat we het samen kunnen ontwarren?",
  },
  {
    role: "call",
    title: "Spraakoproep",
    meta: "Vandaag om 21:14 - 12 min",
    action: "Transcript bekijken",
  },
  { role: "typing" },
];

function getSessionGreeting() {
  const key = "noah_welcome_message";
  const storedGreeting = window.localStorage.getItem(key);
  if (storedGreeting) return storedGreeting;

  const greeting = WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)];
  window.localStorage.setItem(key, greeting);
  return greeting;
}

function getStoredTone() {
  return window.localStorage.getItem("noah_tone") || "Gefocust en therapeutisch";
}

function NoahLogo({ size = 120, className = "" }) {
  return (
    <div
      className={`noah-logo-ring relative overflow-hidden rounded-full ring-4 ring-[rgba(255,107,0,0.4)] ${className}`}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 35% 30%, rgba(255,107,0,0.8) 0%, rgba(204,85,0,0.95) 35%, #1A1A1A 76%)",
      }}
    >
      <div className="absolute inset-0">
        <div className="absolute left-[18%] top-[18%] h-[26%] w-[62%] rounded-full bg-white/95" />
        <div className="absolute left-[22%] top-[42%] h-[18%] w-[46%] rounded-full bg-white/82" />
        <div className="absolute bottom-[18%] right-[14%] h-[22%] w-[52%] rounded-full bg-[#FFF3EA]/95" />
      </div>
    </div>
  );
}

function LaurelIcon({ mirrored = false }) {
  return (
    <svg
      viewBox="0 0 60 80"
      width="32"
      height="44"
      fill="none"
      style={mirrored ? { transform: "scale(-1, 1)" } : undefined}
      aria-hidden="true"
    >
      <path
        d="M30 70 C28 55 22 45 25 30 C20 40 18 52 22 62 C16 48 14 36 18 22 C12 34 11 48 16 58 C10 42 10 28 15 16 C9 30 9 44 14 54 C8 38 9 24 15 14"
        stroke="#FF6B00"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AnimatedStroke({ children, className = "" }) {
  return <div className={`illustration-draw ${className}`}>{children}</div>;
}

function OnboardingIllustration({ slideId }) {
  if (slideId === 1) {
    return (
      <AnimatedStroke className="w-full">
        <svg viewBox="0 0 320 220" fill="none" className="h-[210px] w-full">
          <path d="M0 100 Q40 100 60 100" stroke="#FF6B00" strokeWidth="2" />
          <rect x="60" y="40" width="150" height="90" rx="18" stroke="#FF6B00" strokeWidth="2" />
          <line x1="82" y1="72" x2="190" y2="72" stroke="#FF6B00" strokeWidth="2" />
          <line x1="82" y1="92" x2="172" y2="92" stroke="#FF6B00" strokeWidth="2" />
          <path d="M210 85 Q240 85 240 115 Q240 130 220 130" stroke="#FF6B00" strokeWidth="2" />
          <rect x="110" y="120" width="150" height="80" rx="18" stroke="#FF6B00" strokeWidth="2" />
          <line x1="130" y1="150" x2="240" y2="150" stroke="#FF6B00" strokeWidth="2" />
          <line x1="130" y1="170" x2="216" y2="170" stroke="#FF6B00" strokeWidth="2" />
          <path d="M260 160 Q290 160 320 160" stroke="#FF6B00" strokeWidth="2" />
        </svg>
      </AnimatedStroke>
    );
  }

  if (slideId === 2) {
    return (
      <AnimatedStroke className="w-full">
        <svg viewBox="0 0 320 200" fill="none" className="h-[200px] w-full">
          <path
            d="M10 100 C30 60 60 160 90 80 C115 15 140 140 160 100 C180 60 190 130 210 80 C230 30 255 140 270 90 C285 50 300 110 310 100"
            stroke="#FF6B00"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M10 100 C-10 80 0 50 20 60 C40 70 30 110 10 100"
            stroke="#FF6B00"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M270 90 C290 70 310 80 305 100 C300 120 275 115 270 90"
            stroke="#FF6B00"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </AnimatedStroke>
    );
  }

  return (
    <AnimatedStroke className="w-full">
      <svg viewBox="0 0 320 180" fill="none" className="h-[180px] w-full">
        <path
          d="M10 90 C20 60 40 120 60 90 C70 75 65 55 80 65 C95 75 85 105 70 100 C55 95 60 70 75 80"
          stroke="#FF6B00"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M90 90 C130 60 170 120 210 80 C240 55 270 90 310 90"
          stroke="#FF6B00"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </AnimatedStroke>
  );
}

function PrimaryButton({ children, className = "", ...props }) {
  return (
    <button
      className={`h-14 w-full rounded-full bg-[var(--color-primary)] px-6 text-base font-semibold text-white shadow-[var(--btn-shadow)] transition duration-150 active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center bg-[var(--bg-main)] px-6 pb-10 pt-8">
      <div className="flex w-full justify-end">
        <button className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-[var(--color-primary)] shadow-sm">
          <Globe size={18} />
          <span>NL</span>
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="mt-8 flex flex-col items-center">
        <NoahLogo size={120} />
        <h1 className="mt-8 text-center font-[var(--font-title)] text-[26px] text-[var(--color-primary)]">
          Ik ben Noah
        </h1>
        <h2 className="text-center font-[var(--font-title)] text-[22px] text-[var(--color-primary)]">
          Jouw Emotionele Coach
        </h2>
      </div>

      <p className="mt-6 max-w-sm text-center text-[15px] leading-7 text-[var(--color-dark)]">
        Ik ben er om te luisteren, te ondersteunen en samen met jou te werken aan een
        gelukkiger leven.
      </p>

      <div className="mt-8 w-full max-w-sm rounded-[var(--radius-card)] bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center justify-center gap-3 border-b border-[var(--color-border)] pb-3">
          <LaurelIcon />
          <p className="text-center text-sm font-semibold text-[var(--color-black)]">
            1 Miljoen+ tevreden gebruikers
          </p>
          <LaurelIcon mirrored />
        </div>
        <div className="flex items-center justify-center gap-3 pt-3">
          <LaurelIcon />
          <p className="text-center text-sm font-semibold text-[var(--color-black)]">
            #1 AI Emotionele Coach
          </p>
          <LaurelIcon mirrored />
        </div>
      </div>

      <div className="mt-auto w-full pt-10">
        <PrimaryButton onClick={() => navigate("/onboarding/1")}>Begin het gesprek</PrimaryButton>
        <p className="mt-4 text-center text-xs text-[var(--color-muted)]">
          Veilig, Vertrouwelijk, Anoniem
        </p>
      </div>
    </div>
  );
}

function OnboardingScreen({ slideId }) {
  const navigate = useNavigate();
  const touchStartX = useRef(null);
  const slide = ONBOARDING_SLIDES.find((item) => item.id === slideId);

  const goNext = () => {
    if (slideId < 3) {
      navigate(`/onboarding/${slideId + 1}`);
      return;
    }

    window.localStorage.setItem("onboarding_done", "true");
    navigate("/auth/email");
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].screenX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current == null) return;

    const delta = touchStartX.current - event.changedTouches[0].screenX;
    if (delta > 50) goNext();
    if (delta < -50 && slideId > 1) navigate(`/onboarding/${slideId - 1}`);
    touchStartX.current = null;
  };

  return (
    <div
      className="slide-in-screen flex min-h-screen flex-col bg-[var(--bg-main)] px-6"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mt-10 flex h-52 items-center justify-center">
        <OnboardingIllustration slideId={slideId} />
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {ONBOARDING_SLIDES.map((item) => (
          <div
            key={item.id}
            className={
              item.id === slideId
                ? "h-2 w-6 rounded-full bg-[var(--color-primary)]"
                : "h-2 w-2 rounded-full bg-[var(--color-primary-lt)]"
            }
          />
        ))}
      </div>

      <div className="flex flex-1 items-center justify-center px-8">
        <p className="text-center text-lg leading-relaxed text-[var(--color-black)]">{slide.text}</p>
      </div>

      <div className="mb-10 mt-auto">
        <PrimaryButton onClick={goNext}>{slide.button}</PrimaryButton>
      </div>
    </div>
  );
}

function EmailAuthScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(window.localStorage.getItem("pending_email") || "");

  const handleContinue = () => {
    if (!email.trim()) return;

    window.localStorage.setItem("pending_email", email.trim());
    navigate("/auth/verify");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-main)] px-6 pb-8 pt-16">
      <h1 className="font-[var(--font-title)] text-2xl font-medium text-[var(--color-black)]">
        Vul je e-mailadres in
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
        Enkel om je account veilig te houden. 100% privé en anoniem.
      </p>

      <div className="mt-8">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Je e-mailadres"
          className="h-14 w-full rounded-2xl border-none bg-[var(--bg-input)] px-5 text-base text-[var(--color-black)] outline-none placeholder:text-[var(--color-muted)] focus:ring-2 focus:ring-[var(--color-primary)]"
        />
      </div>

      <button className="mt-5 text-left text-sm text-[var(--color-dark)]">
        <span>Vroeger ingelogd met een gsm-nummer? </span>
        <span className="font-medium text-[var(--color-primary)]">Inloggen met gsm-nummer</span>
      </button>

      <div className="mt-auto">
        <p className="mb-6 text-center text-xs text-[var(--color-muted)]">
          Hulp nodig? Mail naar{" "}
          <a className="text-[var(--color-primary)] underline" href="mailto:lara@heynoah.ai">
            lara@heynoah.ai
          </a>
        </p>

        <PrimaryButton onClick={handleContinue}>Doorgaan</PrimaryButton>

        <p className="mt-3 text-center text-xs leading-relaxed text-[var(--color-muted)]">
          Door verder te gaan, ga ik akkoord met de{" "}
          <a href="#" className="font-medium text-[var(--color-primary)]">
            Voorwaarden
          </a>{" "}
          en het{" "}
          <a href="#" className="font-medium text-[var(--color-primary)]">
            Privacybeleid
          </a>
          .
        </p>
      </div>
    </div>
  );
}

function VerifyScreen() {
  const navigate = useNavigate();
  const storedEmail = window.localStorage.getItem("pending_email") || "jouw@e-mailadres.be";
  const [code, setCode] = useState(["", "", "", ""]);
  const [countdown, setCountdown] = useState(29);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((value) => (value > 0 ? value - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const updateCode = (index, value) => {
    const sanitized = value.replace(/\D/g, "").slice(-1);
    const nextCode = [...code];
    nextCode[index] = sanitized;
    setCode(nextCode);

    if (sanitized && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && code[index]) {
      const nextCode = [...code];
      nextCode[index] = "";
      setCode(nextCode);
      return;
    }

    if (event.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleConfirm = () => {
    if (!code.every(Boolean)) return;

    window.localStorage.setItem("auth_token", "demo-token");
    navigate("/chat");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-main)] px-6 pb-10 pt-16">
      <h1 className="font-[var(--font-title)] text-2xl text-[var(--color-black)]">
        Je verificatiecode is verstuurd naar
      </h1>

      <button
        className="mt-1 inline-flex items-center gap-2 self-start text-lg font-medium text-[var(--color-primary)]"
        onClick={() => navigate("/auth/email")}
      >
        <span>{storedEmail}</span>
        <Pencil size={16} />
      </button>

      <p className="mt-2 text-sm text-[var(--color-muted)]">Zo houden we je account beveiligd.</p>

      <div className="mt-8 flex justify-center gap-3">
        {code.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            value={digit}
            onChange={(event) => updateCode(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            maxLength={1}
            inputMode="numeric"
            className={`h-16 w-16 rounded-2xl text-center text-2xl font-bold text-[var(--color-black)] outline-none focus:ring-2 focus:ring-[var(--color-primary)] ${
              digit
                ? "otp-pop border-2 border-[var(--color-primary)] bg-[var(--color-filled)]"
                : "border-none bg-[var(--bg-input)]"
            }`}
          />
        ))}
      </div>

      <div className="mt-4 text-center text-sm">
        {countdown > 0 ? (
          <span className="text-[var(--color-muted)]">Code opnieuw versturen over {countdown}s</span>
        ) : (
          <button
            className="font-medium text-[var(--color-primary)]"
            onClick={() => setCountdown(29)}
          >
            Code opnieuw versturen
          </button>
        )}
      </div>

      <div className="mt-auto">
        <PrimaryButton onClick={handleConfirm}>Bevestigen</PrimaryButton>
      </div>
    </div>
  );
}

function NoahMessage({ content }) {
  return (
    <div className="message-appear flex gap-2">
      <div className="pt-1">
        <NoahLogo size={28} />
      </div>
      <div className="max-w-[85%] text-base leading-relaxed text-[var(--color-black)]">{content}</div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--bg-input)] px-4 py-2.5">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="typing-dot h-2 w-2 rounded-full bg-[var(--color-primary)]"
          style={{ animationDelay: `${index * 150}ms` }}
        />
      ))}
    </div>
  );
}

function CallCard({ title, meta, action }) {
  return (
    <div className="message-appear flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
      <div className="rounded-full bg-[var(--bg-input)] p-2 text-[var(--color-primary)]">
        <Phone size={20} />
      </div>
      <div className="flex-1">
        <div className="font-semibold text-[var(--color-black)]">{title}</div>
        <div className="text-xs text-[var(--color-muted)]">{meta}</div>
      </div>
      <button className="rounded-full bg-[var(--bg-input)] px-3 py-1 text-sm font-medium text-[var(--color-primary)]">
        {action}
      </button>
    </div>
  );
}

function SectionHeader({ title }) {
  return (
    <div className="px-6 pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
      {title}
    </div>
  );
}

function HeartBadgeIcon(props) {
  return <Shield {...props} />;
}

function SettingsSheet({ open, onClose, onOpenPremium, selectedTone, onToneClick }) {
  if (!open) return null;

  const accountRows = [
    { icon: User, label: "Bijnaam", value: "n", chevron: true },
    { icon: Mail, label: "E-mailadres", value: "vdg.niels@gmail.com" },
    { icon: CreditCard, label: "Huidig abonnement", value: "Gratis abonnement" },
    { icon: MessageCircleWarning, label: "Probleem melden", chevron: true },
    { icon: RefreshCcw, label: "Aankopen herstellen", chevron: true },
  ];

  const appRows = [
    { icon: Trash2, label: "Chat wissen" },
    { icon: Mic, label: "Noah's stem", value: "Mannelijk", chevron: true },
    {
      icon: HeartBadgeIcon,
      label: "Noah's toon",
      value: selectedTone,
      chevron: true,
      onClick: onToneClick,
    },
    { icon: Sun, label: "App-thema", value: "Licht", chevron: true },
    { icon: Languages, label: "Taal", value: "Nederlands (NL)", chevron: true },
  ];

  const aboutRows = [
    { icon: Lock, label: "Privacybeleid", chevron: true },
    { icon: FileText, label: "Servicevoorwaarden", chevron: true },
    { icon: CircleHelp, label: "Feedback versturen", chevron: true },
    { icon: BadgeCheck, label: "Versie", value: "7.2.8" },
  ];

  const renderRows = (rows) =>
    rows.map(({ icon: Icon, label, value, chevron, onClick }) => (
      <button
        key={label}
        className="flex w-full items-center border-b border-[#FAFAFA] bg-white px-6 py-4 text-left"
        onClick={onClick}
      >
        <Icon size={20} className="mr-4 text-[var(--color-primary)]" />
        <span className="flex-1 text-base text-[var(--color-black)]">{label}</span>
        {value ? <span className="mr-2 text-sm text-[var(--color-muted)]">{value}</span> : null}
        {chevron ? <ChevronRight size={18} className="text-[var(--color-muted)]" /> : null}
      </button>
    ));

  return (
    <div className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm">
      <div className="absolute inset-x-0 bottom-0 max-h-[90vh] overflow-y-auto rounded-t-3xl bg-white shadow-2xl sheet-enter">
        <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-[var(--color-border)]" />
        <div className="flex items-center justify-between px-6 pb-4 pt-5">
          <h2 className="font-[var(--font-title)] text-xl text-[var(--color-black)]">Instellingen</h2>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-[var(--color-black)]"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mx-4 mb-4 mt-2 flex items-center justify-between rounded-2xl border border-[var(--color-primary-lt)] bg-[var(--bg-premium)] p-5">
          <div className="flex-1">
            <div className="text-base font-semibold text-[var(--color-black)]">
              Ontgrendel onbeperkte toegang
            </div>
            <div className="mt-1 text-xs text-[var(--color-muted)]">
              Voor ononderbroken ondersteuning 24/7
            </div>
            <button
              className="mt-3 rounded-full bg-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-white"
              onClick={onOpenPremium}
            >
              Nu ontgrendelen
            </button>
          </div>
          <div className="ml-4 text-[52px]">💎</div>
        </div>

        <SectionHeader title="Account" />
        {renderRows(accountRows)}

        <SectionHeader title="App" />
        {renderRows(appRows)}

        <SectionHeader title="Over" />
        {renderRows(aboutRows)}
      </div>
    </div>
  );
}

function ToneModal({ open, selectedTone, onSelect, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/30 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-[var(--font-title)] text-xl text-[var(--color-black)]">
              Kies Noah&apos;s toon
            </h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Hoe wil je dat ons gesprek aanvoelt?
            </p>
          </div>
          <button
            className="rounded-full bg-[#F5F5F5] p-2 text-[var(--color-black)]"
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {TONE_OPTIONS.map((tone) => {
            const isSelected = tone === selectedTone;
            return (
              <button
                key={tone}
                className={`flex w-full items-center justify-between rounded-2xl p-4 text-left ${
                  isSelected
                    ? "border-2 border-[var(--color-primary)] bg-[var(--bg-input)] font-semibold text-[var(--color-primary)]"
                    : "bg-[#FAFAFA] text-[var(--color-black)]"
                }`}
                onClick={() => onSelect(tone)}
              >
                <span className="text-base">{tone}</span>
                {isSelected ? <BadgeCheck size={18} className="text-[var(--color-primary)]" /> : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ChatScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [selectedTone, setSelectedTone] = useState(getStoredTone);
  const [toneModalOpen, setToneModalOpen] = useState(false);
  const settingsOpen = location.pathname === "/instellingen";
  const greeting = useMemo(() => getSessionGreeting(), []);
  const messages = useMemo(() => {
    const nextMessages = [...BASE_CHAT_MESSAGES];
    nextMessages[0] = { role: "assistant", content: greeting };
    return nextMessages;
  }, [greeting]);

  useEffect(() => {
    if (!settingsOpen) {
      setToneModalOpen(false);
    }
  }, [settingsOpen]);

  const openSettings = () => navigate("/instellingen");
  const closeSettings = () => navigate("/chat");
  const openPremium = () => {
    setToneModalOpen(false);
    navigate("/premium");
  };

  const selectTone = (tone) => {
    window.localStorage.setItem("noah_tone", tone);
    setSelectedTone(tone);
    setToneModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--bg-main)] px-5 py-4">
        <button onClick={openSettings} className="text-[var(--color-black)]">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2">
          <NoahLogo size={32} />
          <span className="text-sm font-semibold text-[var(--color-black)]">Noah AI</span>
        </div>
        <button className="text-[var(--color-primary)]">
          <Phone size={24} />
        </button>
      </header>

      <main className="flex flex-col gap-4 px-5 pb-[96px] pt-[84px]">
        {messages.map((item, index) => {
          if (item.role === "assistant") return <NoahMessage key={index} content={item.content} />;

          if (item.role === "user") {
            return (
              <div key={index} className="message-appear self-end">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-white px-4 py-2.5 text-base text-[var(--color-black)] shadow-sm">
                  {item.content}
                </div>
              </div>
            );
          }

          if (item.role === "call") {
            return <CallCard key={index} title={item.title} meta={item.meta} action={item.action} />;
          }

          return (
            <div key={index} className="message-appear">
              <TypingIndicator />
            </div>
          );
        })}
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t border-[var(--color-border)] bg-[var(--bg-main)] px-4 py-3">
        <button className="text-[var(--color-muted)]">
          <Camera size={24} />
        </button>
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Stuur een bericht..."
          className="h-11 flex-1 rounded-full bg-[var(--bg-input)] px-5 text-base text-[var(--color-black)] outline-none placeholder:text-[var(--color-muted)] focus:ring-2 focus:ring-[var(--color-primary)]"
        />
        <button className="text-[var(--color-muted)] transition active:scale-95 active:text-[var(--color-primary)]">
          <Mic size={24} />
        </button>
      </footer>

      <SettingsSheet
        open={settingsOpen}
        onClose={closeSettings}
        onOpenPremium={openPremium}
        selectedTone={selectedTone}
        onToneClick={() => setToneModalOpen(true)}
      />
      <ToneModal
        open={toneModalOpen}
        selectedTone={selectedTone}
        onSelect={selectTone}
        onClose={() => setToneModalOpen(false)}
      />
    </div>
  );
}

function PremiumScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-main)] px-6 pb-10 pt-16">
      <div className="rounded-3xl border border-[var(--color-primary-lt)] bg-white p-6 shadow-sm">
        <div className="text-5xl">💎</div>
        <h1 className="mt-6 font-[var(--font-title)] text-3xl text-[var(--color-black)]">
          Ontgrendel onbeperkte toegang
        </h1>
        <p className="mt-3 leading-7 text-[var(--color-dark)]">
          Krijg dag en nacht ondersteuning, langere gesprekken en extra rustmomenten die bij jouw
          ritme passen.
        </p>
        <ul className="mt-6 space-y-3 text-[var(--color-black)]">
          <li>- Ononderbroken ondersteuning 24/7</li>
          <li>- Uitgebreide transcripten en inzichten</li>
          <li>- Prioritaire toegang tot nieuwe functies</li>
        </ul>
        <PrimaryButton className="mt-8">Nu ontgrendelen</PrimaryButton>
        <button
          className="mt-4 w-full text-sm font-medium text-[var(--color-primary)]"
          onClick={() => navigate("/chat")}
        >
          Annuleren
        </button>
      </div>
    </div>
  );
}

function BootstrapRedirect() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const onboardingDone = window.localStorage.getItem("onboarding_done");
    const authToken = window.localStorage.getItem("auth_token");

    if (onboardingDone && !authToken) {
      navigate("/auth/email", { replace: true });
    }

    if (authToken) {
      navigate("/chat", { replace: true });
    }
  }, [location.pathname, navigate]);

  return null;
}

function RouteGuard({ children }) {
  const location = useLocation();
  const onboardingDone = window.localStorage.getItem("onboarding_done");
  const authToken = window.localStorage.getItem("auth_token");

  if (location.pathname === "/") return children;

  if (!onboardingDone && !location.pathname.startsWith("/onboarding")) {
    return <Navigate to="/onboarding/1" replace />;
  }

  if (onboardingDone && !authToken && !location.pathname.startsWith("/auth")) {
    return <Navigate to="/auth/email" replace />;
  }

  return children;
}

export default function App() {
  return (
    <RouteGuard>
      <BootstrapRedirect />
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/onboarding/1" element={<OnboardingScreen slideId={1} />} />
        <Route path="/onboarding/2" element={<OnboardingScreen slideId={2} />} />
        <Route path="/onboarding/3" element={<OnboardingScreen slideId={3} />} />
        <Route path="/auth/email" element={<EmailAuthScreen />} />
        <Route path="/auth/verify" element={<VerifyScreen />} />
        <Route path="/chat" element={<ChatScreen />} />
        <Route path="/instellingen" element={<ChatScreen />} />
        <Route path="/premium" element={<PremiumScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </RouteGuard>
  );
}
