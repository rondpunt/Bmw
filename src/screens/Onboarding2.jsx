import { useNavigate } from 'react-router-dom'
import OnboardingBase from './OnboardingBase'
import VerwardeSvg from '../components/svg/VerwardeSvg'

export default function Onboarding2() {
  const navigate = useNavigate()

  return (
    <OnboardingBase
      slideIndex={1}
      totalSlides={3}
      svgComponent={VerwardeSvg}
      text="Soms zijn onze gedachten moeilijk te begrijpen."
      buttonLabel="Ik ken dat gevoel"
      onNext={() => navigate('/onboarding/3')}
    />
  )
}
