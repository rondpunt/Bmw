import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton.jsx';

export default function AuthVerify() {
  const navigate = useNavigate();
  const email = localStorage.getItem('auth_email') || 'jouw@e-mailadres.be';

  const [code, setCode] = useState(['', '', '', '']);
  const [countdown, setCountdown] = useState(29);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const setDigit = (idx, val) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...code];
    next[idx] = clean;
    setCode(next);
    if (clean && idx < 3) inputsRef.current[idx + 1]?.focus();
  };

  const onKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !code[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const full = code.every((d) => d !== '');

  const confirm = () => {
    if (!full) return;
    localStorage.setItem('auth_token', 'demo-' + code.join(''));
    navigate('/chat');
  };

  const resend = () => {
    if (countdown > 0) return;
    setCountdown(29);
  };

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-6 pt-16 pb-10 flex flex-col">
      <h1 className="font-lora text-2xl text-[#1A1A1A] leading-snug">
        Je verificatiecode is verstuurd naar
      </h1>
      <div className="mt-1 flex items-center gap-2">
        <span className="text-[#FF6B00] font-medium text-lg">{email}</span>
        <button
          type="button"
          onClick={() => navigate('/auth/email')}
          aria-label="E-mailadres wijzigen"
          className="text-[#FF6B00]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 21l3.5-.7L19 7.8l-2.8-2.8L3.7 17.5 3 21z"
              stroke="#FF6B00"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <p className="text-sm text-[#888888] mt-2">Zo houden we je account beveiligd.</p>

      <div className="mt-8 flex items-center justify-center gap-3">
        {code.map((digit, i) => {
          const filled = digit !== '';
          return (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              className={
                'w-16 h-16 text-center text-2xl font-bold text-[#1A1A1A] rounded-2xl ' +
                (filled
                  ? 'bg-[#FFE8D4] border-2 border-[#FF6B00] animate-codeBoxPop'
                  : 'bg-[#FFF3EA] border border-transparent') +
                ' focus:ring-2 focus:ring-[#FF6B00] focus:outline-none transition-all'
              }
            />
          );
        })}
      </div>

      <div className="mt-4 text-center">
        {countdown > 0 ? (
          <p className="text-sm text-[#888888]">
            Code opnieuw versturen over {countdown}s
          </p>
        ) : (
          <button
            type="button"
            onClick={resend}
            className="text-sm text-[#FF6B00] font-medium underline"
          >
            Code opnieuw versturen
          </button>
        )}
      </div>

      <div className="flex-1" />

      <PrimaryButton onClick={confirm} disabled={!full}>
        Bevestigen
      </PrimaryButton>
    </div>
  );
}
