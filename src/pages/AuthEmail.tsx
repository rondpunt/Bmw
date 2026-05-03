import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/PrimaryButton";

export default function AuthEmail() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const onSubmit = () => {
    const trimmed = email.trim();
    if (!trimmed) return;
    sessionStorage.setItem("pending_email", trimmed);
    navigate("/auth/verify");
  };

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-6 pt-16 pb-32 flex flex-col">
      <h1 className="font-lora text-2xl text-[#1A1A1A] font-medium">Vul je e-mailadres in</h1>
      <p className="text-sm text-[#888888] mt-2 leading-relaxed">
        Enkel om je account veilig te houden. 100% privé en anoniem.
      </p>

      <input
        type="email"
        autoComplete="email"
        placeholder="Je e-mailadres"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mt-8 w-full bg-[#FFF3EA] rounded-2xl h-14 px-5 text-[#1A1A1A] text-base border-0 outline-none ring-0 focus:ring-2 focus:ring-[#FF6B00] placeholder:text-[#888888]"
      />

      <div className="mt-5 text-sm">
        <p className="text-[#3D3D3D]">Vroeger ingelogd met een gsm-nummer?</p>
        <button
          type="button"
          className="text-[#FF6B00] font-medium mt-1"
          onClick={() => {
            /* gsm-flow: nog niet gekoppeld */
          }}
        >
          Inloggen met gsm-nummer
        </button>
      </div>

      <p className="mt-auto mb-6 text-center text-xs text-[#888888]">
        Hulp nodig? Mail naar{" "}
        <a href="mailto:lara@heynoah.ai" className="text-[#FF6B00] underline">
          lara@heynoah.ai
        </a>
      </p>

      <div className="fixed bottom-0 left-0 right-0 px-6 pb-10 pt-4 bg-[#FFFAF5] border-t border-transparent">
        <PrimaryButton onClick={onSubmit}>Doorgaan</PrimaryButton>
        <p className="text-xs text-[#888888] text-center mt-3 leading-relaxed px-2">
          Door verder te gaan, ga ik akkoord met de{" "}
          <button type="button" className="text-[#FF6B00] font-medium">
            Voorwaarden
          </button>{" "}
          en het{" "}
          <button type="button" className="text-[#FF6B00] font-medium">
            Privacybeleid
          </button>
          .
        </p>
      </div>
    </div>
  );
}
