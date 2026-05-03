import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BellIcon, CloseIcon, HamburgerIcon, MicrophoneIcon, PhoneIcon, PhotoIcon } from "../icons/Icons";
import NoahLogo from "../components/NoahLogo";

const randomGreeting = () => {
  const greetings = [
    "Welkom. Ik ben er voor je. Hoe gaat het vandaag met je?",
    "Dag. Wat brengt je hier vanavond?",
    "Welkom terug. Hoe voel je je op dit moment?",
  ];

  return greetings[Math.floor(Math.random() * greetings.length)];
};

const initialMessages = [
  {
    id: "noah-1",
    role: "noah",
    text: randomGreeting(),
  },
  {
    id: "user-1",
    role: "user",
    text: "Het voelt druk in mijn hoofd vandaag.",
  },
  {
    id: "noah-2",
    role: "noah",
    text: "Dank je om dat te delen. Wil je samen stap voor stap bekijken wat het zwaar maakt?",
  },
  {
    id: "call",
    role: "call",
  },
];

const accountRows = [
  { icon: "👤", label: "Bijnaam", value: "n", hasChevron: true },
  { icon: "✉️", label: "E-mailadres", value: "vdg.niels@gmail.com" },
  { icon: "💳", label: "Huidig abonnement", value: "Gratis abonnement" },
  { icon: "💬", label: "Probleem melden", hasChevron: true },
  { icon: "🔄", label: "Aankopen herstellen", hasChevron: true },
];

const appRows = [
  { icon: "🗑️", label: "Chat wissen" },
  { icon: "🎙️", label: "Noah's stem", value: "Mannelijk", hasChevron: true },
  {
    icon: "🧡",
    label: "Noah's toon",
    value: "Gefocust en therapeutisch",
    hasChevron: true,
    key: "tone",
  },
  { icon: "☀️", label: "App-thema", value: "Licht", hasChevron: true },
  { icon: "🌐", label: "Taal", value: "Nederlands (NL)", hasChevron: true },
];

const aboutRows = [
  { icon: "🔒", label: "Privacybeleid", hasChevron: true },
  { icon: "📄", label: "Servicevoorwaarden", hasChevron: true },
  { icon: "❓", label: "Feedback versturen", hasChevron: true },
  { icon: "✅", label: "Versie", value: "7.2.8" },
];

const toneOptions = [
  "Vriendelijk en troostend",
  "Gefocust en therapeutisch",
  "Motiverend",
  "Neutraal en professioneel",
];

function TypingIndicator() {
  return (
    <div className="typing-wrap">
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
    </div>
  );
}

function SettingsSection({ title, rows, onToneClick }) {
  return (
    <section>
      <h3 className="settings-section-title">{title}</h3>
      <div>
        {rows.map((row) => {
          const isToneRow = row.key === "tone";
          return (
            <button
              type="button"
              key={row.label}
              onClick={isToneRow ? onToneClick : undefined}
              className="settings-row"
            >
              <span style={{ marginRight: 16, color: "var(--color-primary)", fontSize: 20 }}>{row.icon}</span>
              <span className="settings-label">{row.label}</span>
              {row.value ? <span className="settings-value">{row.value}</span> : null}
              {row.hasChevron ? <span style={{ color: "var(--color-muted)" }}>&gt;</span> : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ToneModal({ selectedTone, onClose, onSelect }) {
  return (
    <div className="tone-overlay">
      <div className="tone-modal">
        <h3 className="title" style={{ fontSize: 22 }}>
          Kies Noah&apos;s toon
        </h3>
        <p className="auth-subtitle" style={{ marginTop: 4, marginBottom: 16 }}>
          Hoe wil je dat ons gesprek aanvoelt?
        </p>

        <div className="tone-list">
          {toneOptions.map((tone) => {
            const selected = tone === selectedTone;
            return (
              <button
                type="button"
                key={tone}
                onClick={() => onSelect(tone)}
                className={`tone-option ${selected ? "selected" : ""}`}
              >
                <span>{tone}</span>
                {selected ? <span style={{ color: "var(--color-primary)" }}>✓</span> : null}
              </button>
            );
          })}
        </div>

        <button type="button" onClick={onClose} className="btn-primary" style={{ marginTop: 16 }}>
          Bevestigen
        </button>
      </div>
    </div>
  );
}

function SettingsSheet({ tone, onClose, onToneClick, onPremiumClick }) {
  return (
    <div className="overlay">
      <button type="button" aria-label="Instellingen sluiten" className="sheet-close-area" onClick={onClose} />
      <div className="sheet">
        <div className="sheet-handle" />
        <header className="sheet-header">
          <h2 className="title" style={{ fontSize: 28 }}>
            Instellingen
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluiten"
            className="close-round"
          >
            <CloseIcon className="icon-20" />
          </button>
        </header>

        <section className="premium-banner">
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0, color: "var(--color-black)", fontSize: 16, fontWeight: 600 }}>
              Ontgrendel onbeperkte toegang
            </h3>
            <p style={{ margin: "4px 0 0", color: "var(--color-muted)", fontSize: 12 }}>
              Voor ononderbroken ondersteuning 24/7
            </p>
            <button type="button" className="premium-chip" onClick={onPremiumClick}>
              Nu ontgrendelen
            </button>
          </div>
          <div style={{ fontSize: 52, lineHeight: 1 }}>💎</div>
        </section>

        <SettingsSection title="Account" rows={accountRows} />
        <SettingsSection title="App" rows={appRows.map((row) => (row.key === "tone" ? { ...row, value: tone } : row))} onToneClick={onToneClick} />
        <SettingsSection title="Over" rows={aboutRows} />
      </div>
    </div>
  );
}

export default function ChatPage({ forceSettingsOpen = false }) {
  const navigate = useNavigate();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const closeSettings = () => {
    if (forceSettingsOpen) {
      navigate("/chat");
      return;
    }
    setSettingsOpen(false);
    setToneModalOpen(false);
  };

  const [toneModalOpen, setToneModalOpen] = useState(false);
  const [tone, setTone] = useState("Gefocust en therapeutisch");
  const [input, setInput] = useState("");
  const [micPressed, setMicPressed] = useState(false);

  const messages = useMemo(() => initialMessages, []);

  return (
    <div className="chat-page">
      <header className="chat-topbar">
        <div className="chat-topbar-inner">
          <button
            type="button"
            aria-label="Menu openen"
            onClick={() => setSettingsOpen(true)}
            className="topbar-btn"
          >
            <HamburgerIcon className="icon-24" />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <NoahLogo size={32} ring={false} />
            <span style={{ color: "var(--color-black)", fontSize: 14, fontWeight: 600 }}>Noah AI</span>
          </div>
          <button type="button" aria-label="Spraakoproep" className="topbar-btn" style={{ color: "var(--color-primary)" }}>
            <BellIcon className="icon-24" />
          </button>
        </div>
      </header>

      <main className="chat-messages">
        {messages.map((message, idx) => {
          if (message.role === "user") {
            return (
              <div key={message.id} className="message-appear user-message">
                {message.text}
              </div>
            );
          }

          if (message.role === "call") {
            return (
              <div key={message.id} className="message-appear call-card">
                <PhoneIcon className="icon-20" style={{ color: "var(--color-primary)" }} />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, color: "var(--color-black)", fontWeight: 600 }}>Spraakoproep</p>
                  <p style={{ margin: "2px 0 0", color: "var(--color-muted)", fontSize: 12 }}>Vandaag om 21:17 · 07:42</p>
                </div>
                <button type="button" className="call-chip">
                  Transcript bekijken
                </button>
              </div>
            );
          }

          return (
            <div
              key={message.id}
              className="message-appear noah-message"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <NoahLogo size={28} ring={false} />
              <p className="noah-text">{message.text}</p>
            </div>
          );
        })}

        <TypingIndicator />
      </main>

      <footer className="chat-inputbar">
        <div className="chat-inputrow">
          <button type="button" aria-label="Foto toevoegen" className="topbar-btn" style={{ color: "var(--color-muted)" }}>
            <PhotoIcon className="icon-24" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Stuur een bericht..."
            className="chat-input"
          />
          <button
            type="button"
            aria-label="Spraakbericht"
            className="topbar-btn"
            style={{ color: micPressed ? "var(--color-primary)" : "var(--color-muted)" }}
            onMouseDown={() => setMicPressed(true)}
            onMouseUp={() => setMicPressed(false)}
            onMouseLeave={() => setMicPressed(false)}
            onTouchStart={() => setMicPressed(true)}
            onTouchEnd={() => setMicPressed(false)}
          >
            <MicrophoneIcon className="icon-24" />
          </button>
        </div>
      </footer>

      {settingsOpen || forceSettingsOpen ? (
        <SettingsSheet
          tone={tone}
          onClose={closeSettings}
          onToneClick={() => setToneModalOpen(true)}
          onPremiumClick={() => navigate("/premium")}
        />
      ) : null}

      {toneModalOpen ? (
        <ToneModal
          selectedTone={tone}
          onClose={() => setToneModalOpen(false)}
          onSelect={setTone}
        />
      ) : null}
    </div>
  );
}
