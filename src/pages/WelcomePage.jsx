import { useNavigate } from "react-router-dom";
import LaurelRow from "../components/LaurelRow";
import NoahLogo from "../components/NoahLogo";
import { ChevronDownIcon, GlobeIcon } from "../icons/Icons";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <main className="page welcome-page">
      <button type="button" className="lang-pill" aria-label="Taal kiezen">
        <GlobeIcon className="icon-20" />
        <span>NL</span>
        <ChevronDownIcon className="icon-16" />
      </button>

      <div style={{ marginTop: 28 }}>
        <NoahLogo />
      </div>

      <div className="welcome-heading">
        <h1>Ik ben Noah</h1>
        <h2>Jouw Emotionele Coach</h2>
      </div>

      <p className="welcome-copy">
        Ik ben er om te luisteren, te ondersteunen en samen met jou te werken aan een gelukkiger leven.
      </p>

      <div className="stats-card">
        <LaurelRow text="1 Miljoen+ tevreden gebr." />
        <LaurelRow text="🏆 #1 AI Emotionele Coach" />
      </div>

      <div style={{ marginTop: 28, width: "100%" }}>
        <button type="button" onClick={() => navigate("/onboarding/1")} className="btn-primary">
          Begin het gesprek
        </button>
      </div>

      <p className="welcome-privacy">Veilig, Vertrouwelijk, Anoniem</p>
    </main>
  );
}
