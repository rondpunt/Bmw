import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/PrimaryButton";

export default function AuthVerify() {
  const navigate = useNavigate();
  const email = sessionStorage.getItem("pending_email") ?? "";
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [resendSec, setResendSec] = useState(29);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const [springIdx, setSpringIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!email) {
      navigate("/auth/email", { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    if (resendSec <= 0) return;
    const t = setInterval(() => setResendSec((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendSec]);

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    if (d) {
      setSpringIdx(i);
      window.setTimeout(() => setSpringIdx(null), 220);
      if (i < 3) inputsRef.current[i + 1]?.focus();
    }
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      inputsRef.current[i - 1]?.focus();
    }
  };

  const onPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    const arr = ["", "", "", ""];
    for (let k = 0; k < 4; k++) arr[k] = text[k] ?? "";
    setDigits(arr);
    const last = Math.min(text.length, 3);
    inputsRef.current[last]?.focus();
  };

  const filled = digits.every(Boolean);

  const confirm = () => {
    if (!filled) return;
    localStorage.setItem("auth_token", "demo");
    navigate("/chat", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-6 pt-16 pb-36 flex flex-col">
      <h1 className="font-lora text-2xl text-[#1A1A1A]">Je verificatiecode is verstuurd naar</h1>
      <div className="flex items-center gap-2 mt-1 flex-wrap">
        <span className="text-[#FF6B00] font-medium text-lg">{email || "—"}</span>
        <button
          type="button"
          aria-label="E-mailadres wijzigen"
          className="text-[#FF6B00] p-1"
          onClick={() => navigate("/auth/email")}
        >
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>
      </div>
      <p className="text-sm text-[#888888] mt-2">Zo houden we je account beveiligd.</p>

      <div className="mt-8 flex flex-row gap-3 justify-center" onPaste={onPaste}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            className={`w-16 h-16 rounded-2xl text-center text-2xl font-bold text-[#1A1A1A] outline-none border-0 focus:ring-2 focus:ring-[#FF6B00] ${
              d ? "bg-[#FFE8D4] border-2 border-[#FF6B00]" : "bg-[#FFF3EA]"
            } ${springIdx === i ? "spring-pop" : ""}`}
          />
        ))}
      </div>

      <div className="mt-4 text-sm text-[#888888] text-center">
        {resendSec > 0 ? (
          <span>Code opnieuw versturen over {resendSec}s</span>
        ) : (
          <button type="button" className="text-[#FF6B00] font-medium">
            Code opnieuw versturen
          </button>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 px-6 pb-10 pt-4 bg-[#FFFAF5]">
        <PrimaryButton onClick={confirm} disabled={!filled}>
          Bevestigen
        </PrimaryButton>
      </div>
    </div>
  );
}
