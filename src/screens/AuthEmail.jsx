import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton.jsx';

export default function AuthEmail() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const submit = () => {
    if (!valid) return;
    localStorage.setItem('auth_email', email);
    navigate('/auth/verify');
  };

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-6 pt-16 pb-10 flex flex-col">
      <h1 className="font-lora text-2xl text-[#1A1A1A] font-medium leading-snug">
        Vul je e-mailadres in
      </h1>
      <p className="text-sm text-[#888888] mt-2 leading-relaxed">
        Enkel om je account veilig te houden. 100% privé en anoniem.
      </p>

      <div className="mt-8">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Je e-mailadres"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={
            'w-full h-14 rounded-2xl px-5 text-base text-[#1A1A1A] placeholder-[#888888] bg-[#FFF3EA] ' +
            'transition-all ' +
            (focused ? 'ring-2 ring-[#FF6B00]' : '')
          }
        />

        <button
          type="button"
          onClick={() => {}}
          className="mt-5 block text-[#FF6B00] text-sm font-medium"
        >
          Vroeger ingelogd met een gsm-nummer?{' '}
          <span className="underline">Inloggen met gsm-nummer</span>
        </button>
      </div>

      <div className="flex-1" />

      <p className="text-center text-xs text-[#888888] mb-6">
        Hulp nodig? Mail naar{' '}
        <a href="mailto:lara@heynoah.ai" className="text-[#FF6B00] underline">
          lara@heynoah.ai
        </a>
      </p>

      <PrimaryButton onClick={submit} disabled={!valid}>
        Doorgaan
      </PrimaryButton>

      <p className="mt-3 text-center text-xs text-[#888888]">
        Door verder te gaan, ga ik akkoord met de{' '}
        <span className="text-[#FF6B00] font-medium">Voorwaarden</span> en het{' '}
        <span className="text-[#FF6B00] font-medium">Privacybeleid</span>.
      </p>
    </div>
  );
}
