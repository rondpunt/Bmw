import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton.jsx';

const FEATURES = [
  'Onbeperkt chatten met Noah',
  'Spraakoproepen zonder limiet',
  'Gepersonaliseerde oefeningen en inzichten',
  'Transcripts opslaan en terugkijken',
  'Prioritaire ondersteuning via e-mailadres'
];

export default function Premium() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-6 pt-8 pb-10 flex flex-col">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Terug"
          className="w-10 h-10 -ml-2 flex items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 6l-6 6 6 6"
              stroke="#1A1A1A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="text-sm text-[#888888]">Premium</span>
        <span className="w-10" />
      </div>

      <div className="mt-6 flex flex-col items-center">
        <div className="w-24 h-24">
          <svg viewBox="0 0 64 64" width="96" height="96">
            <defs>
              <linearGradient id="diamond2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFD4A8" />
                <stop offset="50%" stopColor="#FF6B00" />
                <stop offset="100%" stopColor="#CC5500" />
              </linearGradient>
            </defs>
            <path
              d="M32 6l18 14-18 38L14 20 32 6z"
              fill="url(#diamond2)"
              stroke="#CC5500"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M14 20h36M32 6v52" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.3" />
          </svg>
        </div>

        <h1 className="mt-6 font-lora text-[26px] text-[#FF6B00] text-center leading-tight">
          Ontgrendel onbeperkte toegang
        </h1>
        <p className="mt-3 text-center text-[#3D3D3D] max-w-sm">
          Voor ononderbroken ondersteuning — dag en nacht, altijd dichtbij.
        </p>
      </div>

      <ul className="mt-8 space-y-3">
        {FEATURES.map((f) => (
          <li
            key={f}
            className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 border border-[#F0E8DF]"
          >
            <span className="w-6 h-6 rounded-full bg-[#FFF3EA] flex items-center justify-center shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#FF6B00"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[#1A1A1A] text-base">{f}</span>
          </li>
        ))}
      </ul>

      <div className="flex-1" />

      <div className="mt-8">
        <PrimaryButton onClick={() => navigate('/chat')}>Nu ontgrendelen</PrimaryButton>
        <p className="mt-3 text-center text-xs text-[#888888]">
          Op elk moment op te zeggen. Je betaalt nooit meer dan je abonnement.
        </p>
      </div>
    </div>
  );
}
