import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import WelcomeScreen from './screens/WelcomeScreen'
import Onboarding1 from './screens/Onboarding1'
import Onboarding2 from './screens/Onboarding2'
import Onboarding3 from './screens/Onboarding3'
import EmailScreen from './screens/EmailScreen'
import VerifyScreen from './screens/VerifyScreen'
import ChatScreen from './screens/ChatScreen'
import InstellingenScreen from './screens/InstellingenScreen'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/onboarding/1" element={<Onboarding1 />} />
        <Route path="/onboarding/2" element={<Onboarding2 />} />
        <Route path="/onboarding/3" element={<Onboarding3 />} />
        <Route path="/auth/email" element={<EmailScreen />} />
        <Route path="/auth/verify" element={<VerifyScreen />} />
        <Route path="/chat" element={<ChatScreen />} />
        <Route path="/instellingen" element={<InstellingenScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
