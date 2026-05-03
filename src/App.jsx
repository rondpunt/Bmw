import React, { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';

import Welkom from './screens/Welkom.jsx';
import Onboarding from './screens/Onboarding.jsx';
import AuthEmail from './screens/AuthEmail.jsx';
import AuthVerify from './screens/AuthVerify.jsx';
import Chat from './screens/Chat.jsx';
import Premium from './screens/Premium.jsx';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Launch-logica: pas alleen toe wanneer expliciet op de root of /start wordt geland
    if (location.pathname === '/start') {
      if (!localStorage.getItem('onboarding_done')) {
        navigate('/onboarding/1', { replace: true });
      } else if (!localStorage.getItem('auth_token')) {
        navigate('/auth/email', { replace: true });
      } else {
        navigate('/chat', { replace: true });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Welkom />} />
      <Route path="/onboarding/:step" element={<Onboarding />} />
      <Route path="/auth/email" element={<AuthEmail />} />
      <Route path="/auth/verify" element={<AuthVerify />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/instellingen" element={<Chat openSettings />} />
      <Route path="/premium" element={<Premium />} />
      <Route path="*" element={<Welkom />} />
    </Routes>
  );
}
