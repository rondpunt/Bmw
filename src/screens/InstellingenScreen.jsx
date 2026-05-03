import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ToonSelectorModal from '../components/ToonSelectorModal'

function SectionHeader({ label }) {
  return (
    <div className="text-xs font-semibold tracking-widest uppercase text-[#888888] px-6 pt-5 pb-2">
      {label}
    </div>
  )
}

function SettingsRow({ icon, label, value, onClick, arrow = true }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center px-6 py-4 border-b border-[#FAFAFA] bg-white w-full text-left transition-colors active:bg-[#FFF3EA]"
    >
      <span className="text-[#FF6B00] mr-4 text-xl flex-shrink-0">{icon}</span>
      <span className="text-base text-[#1A1A1A] flex-1">{label}</span>
      {value && <span className="text-sm text-[#888888] mr-2">{value}</span>}
      {arrow && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      )}
    </button>
  )
}

export default function InstellingenScreen() {
  const navigate = useNavigate()
  const [showToonModal, setShowToonModal] = useState(false)
  const [selectedToon, setSelectedToon] = useState('Gefocust en therapeutisch')

  const handleClose = () => {
    navigate('/chat')
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    navigate('/auth/email')
  }

  const handleClearChat = () => {
    if (window.confirm('Ben je zeker dat je de chat wilt wissen?')) {
      // clear chat logic
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] flex flex-col">
      {/* Header - fixed */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#F0E8DF]">
        {/* Drag handle */}
        <div className="flex justify-center pt-3">
          <div className="w-10 h-1 bg-[#F0E8DF] rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4">
          <h2 className="font-lora text-xl text-[#1A1A1A]">Instellingen</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 bg-[#F5F5F5] rounded-full flex items-center justify-center text-[#1A1A1A] text-lg font-medium"
          >
            ×
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto bg-white">
        {/* Premium banner */}
        <div className="mx-4 mt-4 mb-2 bg-[#FFF3EA] rounded-2xl p-5 border border-[#FFD4A8] flex items-center justify-between">
          <div className="flex-1">
            <p className="font-semibold text-base text-[#1A1A1A]">
              Ontgrendel onbeperkte toegang
            </p>
            <p className="text-xs text-[#888888] mt-1">
              Voor ononderbroken ondersteuning 24/7
            </p>
            <button
              className="mt-3 bg-[#FF6B00] rounded-full px-5 py-2 text-sm font-semibold text-white transition-all duration-150 active:scale-95 block"
              style={{ boxShadow: '0 4px 16px rgba(255,107,0,0.25)' }}
            >
              Nu ontgrendelen
            </button>
          </div>
          <div className="ml-4 text-5xl select-none">💎</div>
        </div>

        {/* ACCOUNT section */}
        <SectionHeader label="Account" />
        <SettingsRow icon="👤" label="Bijnaam" value="n" />
        <SettingsRow
          icon="✉️"
          label="E-mailadres"
          value={localStorage.getItem('pending_email') || 'vdg.niels@gmail.com'}
          arrow={false}
        />
        <SettingsRow icon="💳" label="Huidig abonnement" value="Gratis abonnement" arrow={false} />
        <SettingsRow icon="💬" label="Probleem melden" onClick={() => {}} />
        <SettingsRow icon="🔄" label="Aankopen herstellen" onClick={() => {}} />

        {/* APP section */}
        <SectionHeader label="App" />
        <SettingsRow icon="🗑️" label="Chat wissen" onClick={handleClearChat} />
        <SettingsRow icon="🎙️" label="Noah's stem" value="Mannelijk" onClick={() => {}} />
        <SettingsRow
          icon="💚"
          label="Noah's toon"
          value={selectedToon}
          onClick={() => setShowToonModal(true)}
        />
        <SettingsRow icon="☀️" label="App-thema" value="Licht" onClick={() => {}} />
        <SettingsRow icon="🌐" label="Taal" value="Nederlands (NL)" onClick={() => {}} />

        {/* OVER section */}
        <SectionHeader label="Over" />
        <SettingsRow icon="🔒" label="Privacybeleid" onClick={() => {}} />
        <SettingsRow icon="📄" label="Servicevoorwaarden" onClick={() => {}} />
        <SettingsRow icon="❓" label="Feedback versturen" onClick={() => {}} />
        <SettingsRow icon="✅" label="Versie" value="7.2.8" arrow={false} />

        {/* Logout */}
        <div className="px-6 py-8">
          <button
            onClick={handleLogout}
            className="w-full text-center text-sm text-[#888888]"
          >
            Uitloggen
          </button>
        </div>
      </div>

      {/* Toon selector modal */}
      {showToonModal && (
        <ToonSelectorModal
          selected={selectedToon}
          onSelect={(toon) => {
            setSelectedToon(toon)
            setShowToonModal(false)
          }}
          onClose={() => setShowToonModal(false)}
        />
      )}
    </div>
  )
}
