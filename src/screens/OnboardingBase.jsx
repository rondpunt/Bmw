import { useEffect, useRef, useState } from 'react'
import OrangeButton from '../components/OrangButton'

function ProgressDots({ total, current }) {
  return (
    <div className="flex items-center gap-2 justify-center mt-4">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`rounded-full transition-all duration-300 ${
            i === current
              ? 'w-6 h-2 bg-[#FF6B00]'
              : 'w-2 h-2 bg-[#FFD4A8]'
          }`}
        />
      ))}
    </div>
  )
}

export default function OnboardingBase({
  slideIndex,
  totalSlides,
  svgComponent: SvgComponent,
  text,
  buttonLabel,
  onNext,
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className="min-h-screen bg-[#FFFAF5] flex flex-col px-6"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(40px)',
        transition: 'opacity 300ms ease-out, transform 300ms ease-out',
      }}
    >
      {/* SVG illustration */}
      <div className="mt-10 w-full">
        <SvgComponent />
      </div>

      {/* Progress dots */}
      <ProgressDots total={totalSlides} current={slideIndex} />

      {/* Text */}
      <div className="flex-1 flex items-center justify-center px-8">
        <p className="font-inter text-lg text-[#1A1A1A] text-center leading-relaxed">
          {text}
        </p>
      </div>

      {/* Button */}
      <div className="pb-10 w-full">
        <OrangeButton onClick={onNext}>
          {buttonLabel}
        </OrangeButton>
      </div>
    </div>
  )
}
