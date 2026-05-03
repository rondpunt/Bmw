import React from 'react';
import { useNavigate } from 'react-router-dom';
import NoahLogo from '../components/NoahLogo.jsx';
import Laurel from '../components/Laurel.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import LanguagePill from '../components/LanguagePill.jsx';

export default function Welkom() {
  const navigate = useNavigate();

  const handleStart = () => {
    if (!localStorage.getItem('onboarding_done')) {
      navigate('/onboarding/1');
    } else if (!localStorage.getItem('auth_token')) {
      navigate('/auth/email');
    } else {
      navigate('/chat');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col items-center px-6 pt-8 pb-10">
      <div className="w-full flex justify-end">
        <LanguagePill />
      </div>

      <div className="mt-8">
        <NoahLogo size={120} />
      </div>

      <h1 className="mt-8 font-lora text-[26px] leading-tight text-[#FF6B00] text-center">
        Ik ben Noah
      </h1>
      <h2 className="font-lora text-[22px] leading-tight text-[#FF6B00] text-center">
        Jouw Emotionele Coach
      </h2>

      <p className="mt-5 max-w-sm text-center text-[15px] leading-relaxed text-[#3D3D3D] font-inter">
        Ik ben er om te luisteren, te ondersteunen en samen met jou te werken
        aan een gelukkiger leven.
      </p>

      <div className="mt-10 w-full max-w-sm">
        <div className="flex items-center justify-center gap-3">
          <Laurel side="left" />
          <p className="text-[15px] font-inter text-[#1A1A1A] text-center font-medium">
            1 Miljoen+ tevreden gebruikers
          </p>
          <Laurel side="right" />
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <Laurel side="left" />
          <p className="text-[15px] font-inter text-[#1A1A1A] text-center font-medium">
            🏆 #1 AI Emotionele Coach
          </p>
          <Laurel side="right" />
        </div>
      </div>

      <div className="flex-1" />

      <div className="w-full max-w-sm">
        <PrimaryButton onClick={handleStart}>Begin het gesprek</PrimaryButton>

        <p className="mt-4 text-xs text-[#888888] text-center flex items-center justify-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"
              stroke="#888888"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          Veilig, Vertrouwelijk, Anoniem
        </p>
      </div>
    </div>
  );
}
