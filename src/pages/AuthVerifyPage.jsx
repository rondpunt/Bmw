import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckIcon, EditIcon } from "../icons/Icons";

const CODE_LENGTH = 4;

function AuthVerifyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || localStorage.getItem("pending_email") || "je e-mailadres";
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(29);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const code = useMemo(() => digits.join(""), [digits]);

  const handleChange = (index, value) => {
    const nextChar = value.replace(/\D/g, "").slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = nextChar;
    setDigits(nextDigits);

    if (nextChar && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    if (code.length !== CODE_LENGTH) return;
    localStorage.setItem("auth_token", "mock-noah-token");
    navigate("/chat");
  };

  const handleResend = () => {
    setSecondsLeft(29);
  };

  return (
    <main className="auth-page" style={{ paddingBottom: "120px" }}>
      <h1 className="title" style={{ fontSize: "32px", lineHeight: 1.2 }}>
        Je verificatiecode is verstuurd naar
      </h1>
      <div className="verify-email-line">
        <span>{email}</span>
        <button
          type="button"
          onClick={() => navigate("/auth/email")}
          className="topbar-btn"
          style={{ color: "var(--color-primary)" }}
          aria-label="E-mailadres aanpassen"
        >
          <EditIcon className="icon-16" />
        </button>
      </div>
      <p className="auth-subtitle">Zo houden we je account beveiligd.</p>

      <section className="otp-row">
        {digits.map((digit, index) => {
          const isFilled = Boolean(digit);
          return (
            <input
              key={`digit-${index}`}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              className={`otp-box ${isFilled ? "filled" : ""}`}
              value={digit}
              inputMode="numeric"
              maxLength={1}
              onChange={(event) => handleChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
            />
          );
        })}
      </section>

      <div className="verify-countdown">
        {secondsLeft > 0 ? (
          <p>Code opnieuw versturen over {secondsLeft}s</p>
        ) : (
          <button type="button" onClick={handleResend} className="link-orange" style={{ textDecoration: "underline" }}>
            Code opnieuw versturen
          </button>
        )}
      </div>

      <div className="verify-submit">
        <button type="button" onClick={handleSubmit} className="btn-primary" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          <CheckIcon className="icon-20" />
          Bevestigen
        </button>
      </div>
    </main>
  );
}

export default AuthVerifyPage;
