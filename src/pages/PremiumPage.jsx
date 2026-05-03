import { useNavigate } from "react-router-dom";

export default function PremiumPage() {
  const navigate = useNavigate();

  return (
    <main className="premium-page">
      <h1 className="title" style={{ fontSize: "32px" }}>
        Ontgrendel onbeperkte toegang
      </h1>
      <p style={{ marginTop: "12px", color: "var(--color-dark)" }}>
        Krijg ononderbroken ondersteuning 24/7 met Noah Premium.
      </p>

      <div className="premium-card">
        <p style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "var(--color-black)" }}>
          Premium ondersteuning
        </p>
        <p style={{ marginTop: "8px", color: "var(--color-dark)", fontSize: "14px", lineHeight: 1.5 }}>
          Meer gesprekken, snellere reacties en extra tools om je emotioneel welzijn te ondersteunen.
        </p>
      </div>

      <div style={{ marginTop: "28px" }}>
        <button type="button" className="btn-primary" onClick={() => navigate("/chat")}>
          Nu ontgrendelen
        </button>
        <button
          type="button"
          onClick={() => navigate("/chat")}
          style={{
            marginTop: "14px",
            width: "100%",
            border: 0,
            background: "transparent",
            color: "var(--color-primary)",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Annuleren
        </button>
      </div>
    </main>
  );
}
