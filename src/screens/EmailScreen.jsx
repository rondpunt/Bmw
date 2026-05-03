import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OrangeButton from '../components/OrangButton'

export default function EmailScreen() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = () => {
    if (email.trim()) {
      localStorage.setItem('pending_email', email.trim())
      navigate('/auth/verify')
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col px-6 pt-16 pb-10">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-[#888888] text-sm self-start"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Terug
      </button>

      {/* Title */}
      <h1 className="font-lora text-2xl font-medium text-[#1A1A1A] leading-snug">
        Vul je e-mailadres in
      </h1>

      {/* Subtitle */}
      <p className="text-sm text-[#888888] mt-2 leading-relaxed">
        Enkel om je account veilig te houden. 100% privé en anoniem.
      </p>

      {/* Email input */}
      <div className="mt-8">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Je e-mailadres"
          className="w-full bg-[#FFF3EA] rounded-2xl h-14 px-5 text-[#1A1A1A] text-base outline-none transition-all duration-150 placeholder:text-[#888888]"
          style={{
            border: 'none',
            boxShadow: focused ? '0 0 0 2px #FF6B00' : 'none',
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />
      </div>

      {/* GSM link */}
      <div className="mt-5">
        <p className="text-sm text-[#888888]">
          Vroeger ingelogd met een gsm-nummer?{' '}
          <button className="text-[#FF6B00] font-medium">
            Inloggen met gsm-nummer
          </button>
        </p>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Help */}
      <p className="mb-6 text-xs text-[#888888] text-center">
        Hulp nodig? Mail naar{' '}
        <a href="mailto:lara@heynoah.ai" className="text-[#FF6B00] underline">
          lara@heynoah.ai
        </a>
      </p>

      {/* Button */}
      <OrangeButton onClick={handleSubmit} disabled={!email.trim()}>
        Doorgaan
      </OrangeButton>

      {/* Disclaimer */}
      <p className="mt-3 text-xs text-[#888888] text-center leading-relaxed">
        Door verder te gaan, ga ik akkoord met de{' '}
        <button className="text-[#FF6B00] font-medium">Voorwaarden</button>{' '}
        en het{' '}
        <button className="text-[#FF6B00] font-medium">Privacybeleid</button>.
      </p>
    </div>
  )
}
