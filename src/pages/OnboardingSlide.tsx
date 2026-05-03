import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import PrimaryButton from "../components/PrimaryButton";
import { AnimatedStrokeGroup } from "../components/AnimatedStrokeGroup";

const slides = [
  {
    svg: (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-[210px]" aria-hidden>
        <AnimatedStrokeGroup>
          <path d="M0 100 Q40 100 60 100" stroke="#FF6B00" strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="60" y="40" width="150" height="90" rx="18" stroke="#FF6B00" strokeWidth="2" fill="none" />
          <line x1="82" y1="72" x2="190" y2="72" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
          <line x1="82" y1="92" x2="172" y2="92" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M210 85 Q240 85 240 115 Q240 130 220 130"
            stroke="#FF6B00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="110" y="120" width="150" height="80" rx="18" stroke="#FF6B00" strokeWidth="2" fill="none" />
          <line x1="130" y1="150" x2="240" y2="150" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
          <line x1="130" y1="170" x2="216" y2="170" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />
          <path d="M260 160 Q290 160 320 160" stroke="#FF6B00" strokeWidth="2" fill="none" strokeLinecap="round" />
        </AnimatedStrokeGroup>
      </svg>
    ),
    text: "Begin gewoon met praten en ik zal de weg wijzen.",
    cta: "Klinkt goed",
    next: "/onboarding/2" as const,
  },
  {
    svg: (
      <svg viewBox="0 0 320 200" fill="none" className="w-full h-[200px]" aria-hidden>
        <AnimatedStrokeGroup>
          <path
            d="M10 100 C30 60 60 160 90 80
           C115 15 140 140 160 100
           C180 60 190 130 210 80
           C230 30 255 140 270 90
           C285 50 300 110 310 100"
            stroke="#FF6B00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M10 100 C-10 80 0 50 20 60 C40 70 30 110 10 100"
            stroke="#FF6B00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M270 90 C290 70 310 80 305 100 C300 120 275 115 270 90"
            stroke="#FF6B00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </AnimatedStrokeGroup>
      </svg>
    ),
    text: "Soms zijn onze gedachten moeilijk te begrijpen.",
    cta: "Ik ken dat gevoel",
    next: "/onboarding/3" as const,
  },
  {
    svg: (
      <svg viewBox="0 0 320 180" fill="none" className="w-full h-[180px]" aria-hidden>
        <AnimatedStrokeGroup>
          <path
            d="M10 90 C20 60 40 120 60 90
           C70 75 65 55 80 65
           C95 75 85 105 70 100
           C55 95 60 70 75 80"
            stroke="#FF6B00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M90 90 C130 60 170 120 210 80
           C240 55 270 90 310 90"
            stroke="#FF6B00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </AnimatedStrokeGroup>
      </svg>
    ),
    text: "Samen kunnen we die gedachten en gevoelens ontwarren.",
    cta: "Laat me zien hoe",
    next: "done" as const,
  },
];

type Step = 1 | 2 | 3;

export default function OnboardingSlide({ step }: { step: Step }) {
  const navigate = useNavigate();
  const idx = step - 1;
  const slide = slides[idx];
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (localStorage.getItem("onboarding_done") === "true") {
      const token = localStorage.getItem("auth_token");
      navigate(token ? "/chat" : "/auth/email", { replace: true });
    }
  }, [navigate]);

  const goNext = () => {
    if (slide.next === "done") {
      localStorage.setItem("onboarding_done", "true");
      navigate("/auth/email", { replace: true });
    } else {
      navigate(slide.next);
    }
  };

  const goPrev = () => {
    if (step === 1) return;
    navigate(`/onboarding/${step - 1}`);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -48) goNext();
    else if (dx > 48) goPrev();
  };

  return (
    <div
      className="min-h-screen bg-[#FFFAF5] flex flex-col px-6 overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div key={step} className="flex flex-col flex-1 onboard-slide-enter">
        <div className="w-full h-52 mt-10 flex items-center justify-center">{slide.svg}</div>

        <div className="mt-4 flex flex-row gap-2 justify-center">
          {[1, 2, 3].map((dot) => (
            <span
              key={dot}
              className={
                dot === step
                  ? "w-6 h-2 rounded-full bg-[#FF6B00]"
                  : "w-2 h-2 rounded-full bg-[#FFD4A8]"
              }
            />
          ))}
        </div>

        <div className="flex-1 flex items-center justify-center px-8">
          <p className="font-inter text-lg text-[#1A1A1A] text-center leading-relaxed">{slide.text}</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 px-6 pb-10 pt-4 bg-gradient-to-t from-[#FFFAF5] to-transparent">
        <PrimaryButton onClick={goNext}>{slide.cta}</PrimaryButton>
      </div>
    </div>
  );
}
