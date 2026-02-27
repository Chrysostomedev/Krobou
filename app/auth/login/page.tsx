"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, ArrowRight, RotateCcw, MessageCircle } from "lucide-react";
import AuthHeader from "@/components/auth/AuthHeader";
import PhoneInput from "@/components/auth/PhoneInput";
import OtpInput from "@/components/auth/OtpInput";

type Step = "phone" | "otp";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep]           = useState<Step>("phone");
  const [phone, setPhone]         = useState("");
  const [otp, setOtp]             = useState("");
  const [loading, setLoading]     = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [otpError, setOtpError]   = useState("");
  const [countdown, setCountdown] = useState(0);

  /* ---- Validation téléphone ---- */
  const handleSendOtp = async () => {
    setPhoneError("");
    if (phone.replace(/\s/g, "").length < 8) {
      setPhoneError("Numéro invalide — vérifie et réessaie");
      return;
    }
    setLoading(true);
    // TODO: Firebase phone auth → sendOtp(phone)
    await new Promise((r) => setTimeout(r, 1200)); // Simul
    setLoading(false);
    setStep("otp");
    startCountdown();
  };

  /* ---- Countdown renvoi ---- */
  const startCountdown = () => {
    setCountdown(60);
    const iv = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(iv); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  /* ---- Vérification OTP ---- */
  const handleVerifyOtp = async () => {
    setOtpError("");
    if (otp.length < 6) {
      setOtpError("Entre les 6 chiffres du code reçu");
      return;
    }
    setLoading(true);
    // TODO: Firebase → verifyOtp(otp)
    await new Promise((r) => setTimeout(r, 1000)); // Simul
    setLoading(false);
    // Rediriger selon si nouveau membre ou existant
    router.push("/auth/onboarding1"); // nouveau
    // ou router.push("/accueil"); // existant
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "0 24px",
      }}
    >
      {/* Zone haute */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 60,
          paddingBottom: 24,
          gap: 32,
          animation: "fadeInUp 0.5s ease both",
        }}
      >
        <AuthHeader
          titre={step === "phone" ? "Bienvenue 👋" : "Code reçu ?"}
          sousTitre={
            step === "phone"
              ? "Entre ton numéro pour rejoindre ta famille sur Fanyi"
              : `Un code à 6 chiffres a été envoyé au ${phone}`
          }
        />

        {/* Formulaire */}
        <div style={{ width: "100%", maxWidth: 360 }}>
          {step === "phone" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <PhoneInput
                value={phone}
                onChange={setPhone}
                error={phoneError}
                disabled={loading}
              />

              <button
                onClick={handleSendOtp}
                disabled={loading || phone.length < 8}
                style={{
                  width: "100%",
                  background:
                    loading || phone.length < 8
                      ? "#EAD9C4"
                      : "linear-gradient(135deg, #E8896A, #D4694A)",
                  color: loading || phone.length < 8 ? "#B89A88" : "#FFFFFF",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  padding: "15px",
                  borderRadius: 99,
                  border: "none",
                  cursor: loading || phone.length < 8 ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "all 0.2s",
                  boxShadow:
                    loading || phone.length < 8
                      ? "none"
                      : "0 4px 20px rgba(232,137,106,0.40)",
                }}
              >
                {loading ? (
                  <>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        border: "2px solid #FFFFFF44",
                        borderTop: "2px solid #FFFFFF",
                        borderRadius: "50%",
                        animation: "spin 0.8s linear infinite",
                        display: "inline-block",
                      }}
                    />
                    Envoi en cours…
                  </>
                ) : (
                  <>
                    <MessageCircle size={18} />
                    Recevoir le code
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Info SMS */}
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.75rem",
                  color: "#B89A88",
                  textAlign: "center",
                  lineHeight: 1.6,
                }}
              >
                Tu recevras un SMS ou WhatsApp avec un code de vérification
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
              <OtpInput
                value={otp}
                onChange={setOtp}
                error={otpError}
                disabled={loading}
              />

              {/* Valider */}
              <button
                onClick={handleVerifyOtp}
                disabled={loading || otp.length < 6}
                style={{
                  width: "100%",
                  background:
                    loading || otp.length < 6
                      ? "#EAD9C4"
                      : "linear-gradient(135deg, #E8896A, #D4694A)",
                  color: loading || otp.length < 6 ? "#B89A88" : "#FFFFFF",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  padding: "15px",
                  borderRadius: 99,
                  border: "none",
                  cursor: loading || otp.length < 6 ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "all 0.2s",
                  boxShadow:
                    loading || otp.length < 6
                      ? "none"
                      : "0 4px 20px rgba(232,137,106,0.40)",
                }}
              >
                {loading ? (
                  <>
                    <span
                      style={{
                        width: 18, height: 18,
                        border: "2px solid #FFFFFF44",
                        borderTop: "2px solid #FFFFFF",
                        borderRadius: "50%",
                        animation: "spin 0.8s linear infinite",
                        display: "inline-block",
                      }}
                    />
                    Vérification…
                  </>
                ) : (
                  <>
                    Confirmer le code
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Renvoyer */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                {countdown > 0 ? (
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.78rem",
                      color: "#B89A88",
                    }}
                  >
                    Renvoyer dans {countdown}s
                  </p>
                ) : (
                  <button
                    onClick={() => { setOtp(""); startCountdown(); }}
                    style={{
                      background: "none",
                      border: "none",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.82rem",
                      color: "#E8896A",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <RotateCcw size={13} />
                    Renvoyer le code
                  </button>
                )}

                {/* Changer de numéro */}
                <button
                  onClick={() => { setStep("phone"); setOtp(""); setOtpError(""); }}
                  style={{
                    background: "none",
                    border: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.78rem",
                    color: "#8B6A58",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Phone size={12} />
                  Changer de numéro
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ paddingBottom: 36, textAlign: "center" }}>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.72rem",
            color: "#C8B8A8",
            lineHeight: 1.6,
          }}
        >
          En continuant, tu acceptes nos{" "}
          <span style={{ color: "#E8896A", fontWeight: 600 }}>
            Conditions d'utilisation
          </span>
        </p>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}