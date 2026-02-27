"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Tag, ArrowRight } from "lucide-react";
import AuthHeader from "@/components/auth/AuthHeader";
import StepIndicator from "@/components/auth/StepIndicator";

const STEPS = [
  { label: "Identité",    icon: "👤" },
  { label: "Localisation", icon: "📍" },
  { label: "Famille",     icon: "🌳" },
];

const FIELD_STYLE = {
  wrapper: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 6,
  },
  label: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.82rem",
    fontWeight: 600,
    color: "#7A5040",
    display: "flex",
    alignItems: "center",
    gap: 5,
  },
  input: {
    width: "100%",
    background: "#FFFFFF",
    border: "1.5px solid #EAD9C4",
    borderRadius: 12,
    padding: "13px 16px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    color: "#3A1F10",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  hint: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.72rem",
    color: "#B89A88",
  },
};

export default function Onboarding1() {
  const router = useRouter();
  const [form, setForm] = useState({ prenom: "", nom: "", surnom: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.prenom.trim()) e.prenom = "Prénom obligatoire";
    if (!form.nom.trim()) e.nom = "Nom de famille obligatoire";
    return e;
  };

  const handleNext = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    // TODO: sauvegarder en store/session
    router.push("/auth/onboarding2");
  };

  const canNext = form.prenom.trim() && form.nom.trim();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "0 24px",
      }}
    >
      {/* Indicateur */}
      <div
        style={{
          paddingTop: 56,
          paddingBottom: 32,
          animation: "fadeIn 0.4s ease both",
        }}
      >
        <StepIndicator steps={STEPS} current={0} />
      </div>

      {/* Contenu */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          animation: "fadeInUp 0.45s ease 0.05s both",
        }}
      >
        <AuthHeader
          titre="Qui es-tu ?"
          sousTitre="Dis-nous comment ta famille te connaît"
          showLogo={false}
        />

        {/* Champs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Prénom */}
          <div style={FIELD_STYLE.wrapper}>
            <label style={FIELD_STYLE.label}>
              <User size={13} />
              Prénom(s) *
            </label>
            <input
              type="text"
              placeholder="Ex: Kouassi Jean"
              value={form.prenom}
              onChange={(e) => set("prenom", e.target.value)}
              style={{
                ...FIELD_STYLE.input,
                borderColor: errors.prenom ? "#9B2335" : "#EAD9C4",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#E8896A";
                e.target.style.boxShadow = "0 0 0 3px rgba(232,137,106,0.16)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = errors.prenom ? "#9B2335" : "#EAD9C4";
                e.target.style.boxShadow = "none";
              }}
            />
            {errors.prenom && (
              <span style={{ ...FIELD_STYLE.hint, color: "#9B2335" }}>
                ⚠ {errors.prenom}
              </span>
            )}
          </div>

          {/* Nom */}
          <div style={FIELD_STYLE.wrapper}>
            <label style={FIELD_STYLE.label}>
              <User size={13} />
              Nom de famille *
            </label>
            <input
              type="text"
              placeholder="Ex: Kouamé"
              value={form.nom}
              onChange={(e) => set("nom", e.target.value)}
              style={{
                ...FIELD_STYLE.input,
                borderColor: errors.nom ? "#9B2335" : "#EAD9C4",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#E8896A";
                e.target.style.boxShadow = "0 0 0 3px rgba(232,137,106,0.16)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = errors.nom ? "#9B2335" : "#EAD9C4";
                e.target.style.boxShadow = "none";
              }}
            />
            {errors.nom && (
              <span style={{ ...FIELD_STYLE.hint, color: "#9B2335" }}>
                ⚠ {errors.nom}
              </span>
            )}
          </div>

          {/* Surnom village */}
          <div style={FIELD_STYLE.wrapper}>
            <label style={FIELD_STYLE.label}>
              <Tag size={13} />
              Surnom au village
              <span
                style={{
                  background: "#FDE8DF",
                  color: "#D4694A",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  padding: "1px 8px",
                  borderRadius: 99,
                  marginLeft: 4,
                }}
              >
                Optionnel
              </span>
            </label>
            <input
              type="text"
              placeholder="Ex: Tonton Brou, Vieux Koffi…"
              value={form.surnom}
              onChange={(e) => set("surnom", e.target.value)}
              style={FIELD_STYLE.input}
              onFocus={(e) => {
                e.target.style.borderColor = "#E8896A";
                e.target.style.boxShadow = "0 0 0 3px rgba(232,137,106,0.16)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#EAD9C4";
                e.target.style.boxShadow = "none";
              }}
            />
            <span style={FIELD_STYLE.hint}>
              Le nom par lequel tout le monde te connaît au village
            </span>
          </div>
        </div>
      </div>

      {/* Bouton suite */}
      <div style={{ paddingBottom: 40, paddingTop: 20 }}>
        <button
          onClick={handleNext}
          disabled={!canNext}
          style={{
            width: "100%",
            background: canNext
              ? "linear-gradient(135deg, #E8896A, #D4694A)"
              : "#EAD9C4",
            color: canNext ? "#FFFFFF" : "#B89A88",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: "0.95rem",
            padding: "15px",
            borderRadius: 99,
            border: "none",
            cursor: canNext ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transition: "all 0.2s",
            boxShadow: canNext
              ? "0 4px 20px rgba(232,137,106,0.38)"
              : "none",
          }}
        >
          Continuer
          <ArrowRight size={17} />
        </button>

        {/* Étape 1 sur 3 */}
        <p
          style={{
            textAlign: "center",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.72rem",
            color: "#C8B8A8",
            marginTop: 12,
          }}
        >
          Étape 1 sur 3 · Moins d'une minute
        </p>
      </div>
    </main>
  );
}