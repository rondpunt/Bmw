import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AuthEmailPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("vdg.niels@gmail.com");

  const handleContinue = () => {
    localStorage.setItem("pending_email", email.trim() || "je e-mailadres");
    navigate("/auth/verify");
  };

  return (
    <main className="auth-page">
      <h1 className="title" style={{ fontSize: 32, fontWeight: 500 }}>
        Vul je e-mailadres in
      </h1>
      <p className="auth-subtitle">
        Enkel om je account veilig te houden.
        <br />
        100% privé en anoniem.
      </p>

      <label>
        <span className="sr-only">Je e-mailadres</span>
        <input
          type="email"
          className="auth-input"
          placeholder="Je e-mailadres"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <div style={{ marginTop: 20, fontSize: 14 }}>
        <p style={{ color: "var(--color-dark)", margin: 0 }}>Vroeger ingelogd met een gsm-nummer?</p>
        <button
          type="button"
          className="link-orange"
          style={{ marginTop: 4, border: 0, background: "transparent", padding: 0 }}
          onClick={() => navigate("/auth/email")}
        >
          Inloggen met gsm-nummer
        </button>
      </div>

      <div style={{ marginTop: "auto" }}>
        <p className="help-line">
          Hulp nodig? Mail naar{" "}
          <a className="link-orange" style={{ textDecoration: "underline" }} href="mailto:lara@heynoah.ai">
            lara@heynoah.ai
          </a>
        </p>

        <button type="button" className="btn-primary" onClick={handleContinue}>
          Doorgaan
        </button>

        <p className="disclaimer">
          Door verder te gaan, ga ik akkoord met de{" "}
          <Link className="link-orange" to="/chat">
            Voorwaarden
          </Link>{" "}
          en het{" "}
          <Link className="link-orange" to="/chat">
            Privacybeleid
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
