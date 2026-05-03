import { useNavigate } from "react-router-dom";
import NoahLogo from "../components/NoahLogo";
import PrimaryButton from "../components/PrimaryButton";
import LanguagePill from "../components/LanguagePill";
import { LaurelWreath } from "../components/LaurelWreath";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col items-center px-6 pt-8 pb-10">
      <div className="w-full flex justify-end">
        <LanguagePill />
      </div>

      <div className="flex-1 flex flex-col items-center w-full max-w-md mt-6">
        <NoahLogo size="lg" />

        <h1 className="font-lora text-[26px] text-[#FF6B00] font-medium mt-8 text-center">Ik ben Noah</h1>
        <p className="font-lora text-[22px] text-[#FF6B00] text-center mt-1">Jouw emotionele coach</p>

        <p className="text-center text-[15px] text-[#3D3D3D] leading-relaxed mt-6 px-2">
          Ik ben er om te luisteren, te ondersteunen en samen met jou te werken aan een gelukkiger leven.
        </p>

        <div className="mt-8 w-full rounded-2xl border border-[#F0E8DF] bg-white/60 py-4 px-3 flex flex-col gap-3">
          <div className="flex items-center justify-center gap-2">
            <LaurelWreath />
            <p className="text-sm text-center text-[#1A1A1A] font-medium flex-1">
              1 miljoen+ tevreden gebruikers
            </p>
            <LaurelWreath mirrored />
          </div>
          <div className="flex items-center justify-center gap-2">
            <LaurelWreath />
            <p className="text-sm text-center text-[#1A1A1A] font-medium flex-1">#1 AI-emotionele coach</p>
            <LaurelWreath mirrored />
          </div>
        </div>

        <div className="mt-auto w-full pt-10">
          <PrimaryButton onClick={() => navigate("/onboarding/1")}>Begin het gesprek</PrimaryButton>
          <p className="text-xs text-[#888888] text-center mt-4">
            Veilig, Vertrouwelijk, Anoniem
          </p>
        </div>
      </div>
    </div>
  );
}
