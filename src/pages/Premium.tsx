import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/PrimaryButton";
import NoahLogo from "../components/NoahLogo";

export default function Premium() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#FFFAF5] px-6 pt-16 pb-10 flex flex-col items-center">
      <button type="button" className="self-start text-[#FF6B00] font-medium mb-6" onClick={() => navigate(-1)}>
        Terug
      </button>
      <NoahLogo size="lg" />
      <h1 className="font-lora text-2xl text-[#1A1A1A] font-medium mt-8 text-center">Premium</h1>
      <p className="text-center text-[#3D3D3D] mt-3 leading-relaxed">
        Ontgrendel onbeperkte toegang tot Noah voor ononderbroken ondersteuning, wanneer je ze nodig hebt.
      </p>
      <div className="mt-10 w-full max-w-md">
        <PrimaryButton onClick={() => navigate("/chat")}>Doorgaan naar chat</PrimaryButton>
      </div>
    </div>
  );
}
