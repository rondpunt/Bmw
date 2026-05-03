import { Navigate, Route, Routes } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import OnboardingPage from "./pages/OnboardingPage";
import AuthEmailPage from "./pages/AuthEmailPage";
import AuthVerifyPage from "./pages/AuthVerifyPage";
import ChatPage from "./pages/ChatPage";
import PremiumPage from "./pages/PremiumPage";

function LaunchRedirect() {
  const onboardingDone = localStorage.getItem("onboarding_done");
  const authToken = localStorage.getItem("auth_token");

  if (!onboardingDone) {
    return <Navigate to="/onboarding/1" replace />;
  }

  if (!authToken) {
    return <Navigate to="/auth/email" replace />;
  }

  return <Navigate to="/chat" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/launch" element={<LaunchRedirect />} />
      <Route path="/onboarding/:step" element={<OnboardingPage />} />
      <Route path="/auth/email" element={<AuthEmailPage />} />
      <Route path="/auth/verify" element={<AuthVerifyPage />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/instellingen" element={<ChatPage forceSettingsOpen />} />
      <Route path="/premium" element={<PremiumPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
