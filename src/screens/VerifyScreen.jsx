import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import OrangeButton from '../components/OrangButton'

export default function VerifyScreen() {
  const navigate = useNavigate()
  const [code, setCode] = useState(['', '', '', ''])
  const [countdown, setCountdown] = useState(29)
  const [canResend, setCanResend] = useState(false)
  const inputRefs = [useRef(), useRef(), useRef(), useRef()]
  const email = localStorage.getItem('pending_email') || 'je@e-mailadres.be'

  useEffect(() => {
    inputRefs[0].current?.focus()
  }, [])

  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true)
      return
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const handleInput = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const newCode = [...code]
    newCode[index] = value.slice(-1)
    setCode(newCode)

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
    const newCode = ['', '', '', '']
    pasted.split('').forEach((char, i) => {
      newCode[i] = char
    })
    setCode(newCode)
    const lastFilled = Math.min(pasted.length, 3)
    inputRefs[lastFilled].current?.focus()
  }

  const handleVerify = () => {
    const fullCode = code.join('')
    if (fullCode.length === 4) {
      localStorage.setItem('auth_token', 'verified_' + Date.now())
      navigate('/chat')
    }
  }

  const handleResend = () => {
    if (canResend) {
      setCountdown(29)
      setCanResend(false)
      setCode(['', '', '', ''])
      inputRefs[0].current?.focus()
    }
  }

  const isComplete = code.every((d) => d !== '')

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col px-6 pt-16 pb-10">
      {/* Back button */}
      <button
        onClick={() => navigate('/auth/email')}
        className="mb-6 flex items-center gap-2 text-[#888888] text-sm self-start"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Terug
      </button>

      {/* Title */}
      <h1 className="font-lora text-2xl text-[#1A1A1A] font-medium leading-snug">
        Je verificatiecode is verstuurd naar
      </h1>

      {/* Email + edit */}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-[#FF6B00] font-medium text-lg">{email}</span>
        <button onClick={() => navigate('/auth/email')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
      </div>

      {/* Subtitle */}
      <p className="text-sm text-[#888888] mt-2">
        Zo houden we je account beveiligd.
      </p>

      {/* OTP boxes */}
      <div className="mt-8 flex gap-3 justify-center">
        {code.map((digit, i) => (
          <input
            key={i}
            ref={inputRefs[i]}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInput(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className="w-16 h-16 text-center text-2xl font-bold text-[#1A1A1A] rounded-2xl outline-none transition-all duration-150"
            style={{
              background: digit ? '#FFE8D4' : '#FFF3EA',
              border: digit ? '2px solid #FF6B00' : '2px solid transparent',
              boxShadow: document.activeElement === inputRefs[i]?.current ? '0 0 0 2px #FF6B00' : 'none',
            }}
          />
        ))}
      </div>

      {/* Countdown / Resend */}
      <div className="mt-4 text-center">
        {canResend ? (
          <button onClick={handleResend} className="text-sm text-[#FF6B00] font-medium">
            Code opnieuw versturen
          </button>
        ) : (
          <p className="text-sm text-[#888888]">
            Code opnieuw versturen over {countdown}s
          </p>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Verify button */}
      <OrangeButton onClick={handleVerify} disabled={!isComplete}>
        Bevestigen
      </OrangeButton>
    </div>
  )
}
