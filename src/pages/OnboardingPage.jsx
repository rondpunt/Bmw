import { useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AnimatedPathSvg from "../components/AnimatedPathSvg";

const onboardingSlides = [
  {
    id: 1,
    text: "Begin gewoon met praten en ik zal de weg wijzen.",
    cta: "Klinkt goed",
    renderSvg: () => (
      <svg viewBox="0 0 320 220" fill="none" style={{ width: "100%", height: "210px" }}>
        <AnimatedPathSvg d="M0 100 Q40 100 60 100" />
        <rect x="60" y="40" width="150" height="90" rx="18" className="line-draw-rect" />
        <AnimatedPathSvg d="M82 72 L190 72" />
        <AnimatedPathSvg d="M82 92 L172 92" />
        <AnimatedPathSvg d="M210 85 Q240 85 240 115 Q240 130 220 130" />
        <rect x="110" y="120" width="150" height="80" rx="18" className="line-draw-rect" />
        <AnimatedPathSvg d="M130 150 L240 150" />
        <AnimatedPathSvg d="M130 170 L216 170" />
        <AnimatedPathSvg d="M260 160 Q290 160 320 160" />
      </svg>
    ),
  },
  {
    id: 2,
    text: "Soms zijn onze gedachten moeilijk te begrijpen.",
    cta: "Ik ken dat gevoel",
    renderSvg: () => (
      <svg viewBox="0 0 320 200" fill="none" style={{ width: "100%", height: "200px" }}>
        <AnimatedPathSvg d="M10 100 C30 60 60 160 90 80 C115 15 140 140 160 100 C180 60 190 130 210 80 C230 30 255 140 270 90 C285 50 300 110 310 100" />
        <AnimatedPathSvg d="M10 100 C-10 80 0 50 20 60 C40 70 30 110 10 100" />
        <AnimatedPathSvg d="M270 90 C290 70 310 80 305 100 C300 120 275 115 270 90" />
      </svg>
    ),
  },
  {
    id: 3,
    text: "Samen kunnen we die gedachten en gevoelens ontwarren.",
    cta: "Laat me zien hoe",
    renderSvg: () => (
      <svg viewBox="0 0 320 180" fill="none" style={{ width: "100%", height: "180px" }}>
        <AnimatedPathSvg d="M10 90 C20 60 40 120 60 90 C70 75 65 55 80 65 C95 75 85 105 70 100 C55 95 60 70 75 80" />
        <AnimatedPathSvg d="M90 90 C130 60 170 120 210 80 C240 55 270 90 310 90" />
      </svg>
    ),
  },
];

function clampSlide(value) {
  if (Number.isNaN(value) || value < 1) return 1;
  if (value > 3) return 3;
  return value;
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const params = useParams();
  const current = clampSlide(Number(params.step || "1"));
  const slide = useMemo(() => onboardingSlides[current - 1], [current]);
  const startXRef = useRef(0);
  const [leaving, setLeaving] = useState(false);
  const [direction, setDirection] = useState("left");

  const goToSlide = (step, dir) => {
    setDirection(dir);
    setLeaving(true);
    window.setTimeout(() => {
      navigate(`/onboarding/${step}`);
      setLeaving(false);
    }, 280);
  };

  const onNext = () => {
    if (current < 3) {
      goToSlide(current + 1, "left");
      return;
    }
    localStorage.setItem("onboarding_done", "true");
    navigate("/auth/email");
  };

  const onTouchStart = (event) => {
    startXRef.current = event.touches[0]?.clientX || 0;
  };

  const onTouchEnd = (event) => {
    const endX = event.changedTouches[0]?.clientX || 0;
    const delta = endX - startXRef.current;
    if (delta < -55 && current < 3) {
      goToSlide(current + 1, "left");
      return;
    }
    if (delta > 55 && current > 1) {
      goToSlide(current - 1, "right");
    }
  };

  return (
    <main
      className="onboarding-page"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <section
        className={`onboarding-body ${leaving ? (direction === "left" ? "slide-out-left" : "slide-out-right") : ""}`}
      >
        <div className="onboarding-illustration">{slide.renderSvg()}</div>
        <div className="onboarding-dots" aria-label="Voortgang onboarding">
          {onboardingSlides.map((item) => (
            <span key={item.id} className={item.id === current ? "onboarding-dot-active" : "onboarding-dot-idle"} />
          ))}
        </div>
      </section>

      <section className="onboarding-copy">
        <p>{slide.text}</p>
      </section>

      <div className="onboarding-cta">
        <button type="button" onClick={onNext} className="btn-primary">
          {slide.cta}
        </button>
      </div>
    </main>
  );
}
