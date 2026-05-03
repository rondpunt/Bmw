import React, { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton.jsx';

const STEPS = {
  '1': {
    svg: (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="svg-draw w-full h-[210px]"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <path d="M0 100 Q40 100 60 100" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
        <rect x="60" y="40" width="150" height="90" rx="18" stroke="#FF6B00" strokeWidth="2" />
        <line x1="82" y1="72" x2="190" y2="72" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
        <line x1="82" y1="92" x2="172" y2="92" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
        <path d="M210 85 Q240 85 240 115 Q240 130 220 130" stroke="#FF6B00" strokeWidth="2" />
        <rect x="110" y="120" width="150" height="80" rx="18" stroke="#FF6B00" strokeWidth="2" />
        <line x1="130" y1="150" x2="240" y2="150" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
        <line x1="130" y1="170" x2="216" y2="170" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
        <path d="M260 160 Q290 160 320 160" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    text: 'Begin gewoon met praten en ik zal de weg wijzen.',
    button: 'Klinkt goed'
  },
  '2': {
    svg: (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        className="svg-draw w-full h-[200px]"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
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
    ),
    text: 'Soms zijn onze gedachten moeilijk te begrijpen.',
    button: 'Ik ken dat gevoel'
  },
  '3': {
    svg: (
      <svg
        viewBox="0 0 320 180"
        fill="none"
        className="svg-draw w-full h-[180px]"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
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
    ),
    text: 'Samen kunnen we die gedachten en gevoelens ontwarren.',
    button: 'Laat me zien hoe'
  }
};

export default function Onboarding() {
  const { step } = useParams();
  const navigate = useNavigate();
  const current = STEPS[step] ? step : '1';
  const config = STEPS[current];
  const touchX = useRef(null);
  const [animKey, setAnimKey] = useState(current);

  const goNext = () => {
    if (current === '3') {
      localStorage.setItem('onboarding_done', 'true');
      navigate('/auth/email');
    } else {
      const next = String(Number(current) + 1);
      setAnimKey(next);
      navigate(`/onboarding/${next}`);
    }
  };

  const goPrev = () => {
    if (current === '1') return;
    const prev = String(Number(current) - 1);
    setAnimKey(prev);
    navigate(`/onboarding/${prev}`);
  };

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    if (delta < -50) goNext();
    else if (delta > 50) goPrev();
    touchX.current = null;
  };

  return (
    <div
      className="min-h-screen bg-[#FFFAF5] flex flex-col px-6"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div key={animKey} className="mt-10 animate-slideInRight">
        {config.svg}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {['1', '2', '3'].map((s) => {
          const active = s === current;
          return (
            <span
              key={s}
              className={
                active
                  ? 'w-6 h-2 rounded-full bg-[#FF6B00] transition-all'
                  : 'w-2 h-2 rounded-full bg-[#FFD4A8] transition-all'
              }
            />
          );
        })}
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        <p className="font-inter text-lg text-[#1A1A1A] text-center leading-relaxed max-w-sm">
          {config.text}
        </p>
      </div>

      <div className="mb-10">
        <PrimaryButton onClick={goNext}>{config.button}</PrimaryButton>
      </div>
    </div>
  );
}
