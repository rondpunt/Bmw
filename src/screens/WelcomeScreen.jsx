import { useNavigate } from 'react-router-dom'
import NoahLogo from '../components/NoahLogo'
import { LauwerRow } from '../components/LauwerKrans'
import OrangeButton from '../components/OrangButton'

export default function WelcomeScreen() {
  const navigate = useNavigate()

  const handleBegin = () => {
    if (!localStorage.getItem('onboarding_done')) {
      navigate('/onboarding/1')
    } else if (!localStorage.getItem('auth_token')) {
      navigate('/auth/email')
    } else {
      navigate('/chat')
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col items-center px-6 pt-8 pb-10">
      {/* Language pill */}
      <div className="self-end mb-4">
        <button className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
          <span className="text-sm font-medium text-[#FF6B00]">NL</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* Logo */}
      <div className="flex flex-col items-center mt-4">
        <NoahLogo size={120} />
      </div>

      {/* Title */}
      <div className="mt-6 text-center">
        <h1 className="font-lora text-[26px] font-semibold text-[#FF6B00] leading-tight">
          Ik ben Noah
        </h1>
        <h2 className="font-lora text-[22px] font-medium text-[#FF6B00] mt-1">
          Jouw Emotionele Coach
        </h2>
      </div>

      {/* Description */}
      <p className="mt-5 text-[15px] text-[#3D3D3D] text-center leading-relaxed max-w-xs">
        Ik ben er om te luisteren, te ondersteunen en samen met jou te werken aan een gelukkiger leven.
      </p>

      {/* Stats with laurel */}
      <div className="mt-6 flex flex-col gap-2 w-full">
        <LauwerRow>1 Miljoen+ tevreden gebruikers</LauwerRow>
        <LauwerRow>#1 AI Emotionele Coach</LauwerRow>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* CTA Button */}
      <div className="w-full mt-6">
        <OrangeButton onClick={handleBegin}>
          Begin het gesprek
        </OrangeButton>
      </div>

      {/* Trust badge */}
      <p className="mt-4 text-xs text-[#888888] text-center">
        🛡️ Veilig, Vertrouwelijk, Anoniem
      </p>
    </div>
  )
}
