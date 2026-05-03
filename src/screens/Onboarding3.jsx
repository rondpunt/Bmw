import { useNavigate } from 'react-router-dom'
import OnboardingBase from './OnboardingBase'
import OntwarrenSvg from '../components/svg/OntwarrenSvg'

export default function Onboarding3() {
  const navigate = useNavigate()

  const handleNext = () => {
    localStorage.setItem('onboarding_done', 'true')
    navigate('/auth/email')
  }

  return (
    <OnboardingBase
      slideIndex={2}
      totalSlides={3}
      svgComponent={OntwarrenSvg}
      text="Samen kunnen we die gedachten en gevoelens ontwarren."
      buttonLabel="Laat me zien hoe"
      onNext={handleNext}
    />
  )
}
