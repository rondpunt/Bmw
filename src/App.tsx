import type { ReactNode } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Welcome from "./pages/Welcome";
import OnboardingSlide from "./pages/OnboardingSlide";
import AuthEmail from "./pages/AuthEmail";
import AuthVerify from "./pages/AuthVerify";
import Chat from "./pages/Chat";
import Premium from "./pages/Premium";

function RequireOnboarding({ children }: { children: ReactNode }) {
  const done = localStorage.getItem("onboarding_done") === "true";
  if (!done) return <Navigate to="/onboarding/1" replace />;
  return <>{children}</>;
}

function RequireAuth({ children }: { children: ReactNode }) {
  const onboarding = localStorage.getItem("onboarding_done") === "true";
  const token = localStorage.getItem("auth_token");
  if (!onboarding) return <Navigate to="/onboarding/1" replace />;
  if (!token) return <Navigate to="/auth/email" replace />;
  return <>{children}</>;
}

/** Welkomstscherm, tenzij onboarding klaar is (dan auth of chat). */
function WelcomeGate() {
  const onboarding = localStorage.getItem("onboarding_done") === "true";
  const token = localStorage.getItem("auth_token");
  if (onboarding && token) return <Navigate to="/chat" replace />;
  if (onboarding && !token) return <Navigate to="/auth/email" replace />;
  return <Welcome />;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", location.pathname === "/instellingen");
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<WelcomeGate />} />
      <Route path="/onboarding/1" element={<OnboardingSlide step={1} />} />
      <Route path="/onboarding/2" element={<OnboardingSlide step={2} />} />
      <Route path="/onboarding/3" element={<OnboardingSlide step={3} />} />
      <Route
        path="/auth/email"
        element={
          <RequireOnboarding>
            <AuthEmail />
          </RequireOnboarding>
        }
      />
      <Route
        path="/auth/verify"
        element={
          <RequireOnboarding>
            <AuthVerify />
          </RequireOnboarding>
        }
      />
      <Route
        path="/chat"
        element={
          <RequireAuth>
            <Chat settingsOpen={false} />
          </RequireAuth>
        }
      />
      <Route
        path="/instellingen"
        element={
          <RequireAuth>
            <Chat settingsOpen />
          </RequireAuth>
        }
      />
      <Route
        path="/premium"
        element={
          <RequireAuth>
            <Premium />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
