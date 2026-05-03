import { useNavigate } from 'react-router-dom'
import OnboardingBase from './OnboardingBase'
import ChatBubblesSvg from '../components/svg/ChatBubblesSvg'

export default function Onboarding1() {
  const navigate = useNavigate()

  return (
    <OnboardingBase
      slideIndex={0}
      totalSlides={3}
      svgComponent={ChatBubblesSvg}
      text="Begin gewoon met praten en ik zal de weg wijzen."
      buttonLabel="Klinkt goed"
      onNext={() => navigate('/onboarding/2')}
    />
  )
}
