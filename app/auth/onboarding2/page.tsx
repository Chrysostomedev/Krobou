"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, ArrowRight, ArrowLeft } from "lucide-react";
import AuthHeader from "@/components/auth/AuthHeader";
import StepIndicator from "@/components/auth/StepIndicator";

const STEPS = [
  { label: "Identité",     icon: "👤" },
  { label: "Localisation", icon: "📍" },
  { label: "Famille",      icon: "🌳" },
];

type Lieu = "village" | "ville" | "diaspora";

const LIEUX: { id: Lieu; label: string; icon: string; desc: string }[] = [
  { id: "village",  label: "Au village",     icon: "🏡", desc: "Je vis au village" },
  { id: "ville",    label: "En ville",        icon: "🏙️", desc: "Abidjan, Bouaké, Yamoussoukro…" },
  { id: "diaspora", label: "Diaspora",        icon: "✈️", desc: "Je vis hors de Côte d'Ivoire" },
];

export default function Onboarding2() {
  const router = useRouter();
  const [lieu, setLieu] = useState<Lieu | null>(null);
  const [ville, setVille] = useState("");

  const handleNext = () => {
    if (!lieu) return;
    // TODO: sauvegarder en store/session
    router.push("/auth/onboarding3");
  };

  const canNext = !!lieu && (lieu === "village" || ville.trim().length > 0);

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
      <div style={{ paddingTop: 56, paddingBottom: 32, animation: "fadeIn 0.4s ease both" }}>
        <StepIndicator steps={STEPS} current={1} />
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
          titre="Où vis-tu ?"
          sousTitre="Pour mieux organiser les membres selon leur localisation"
          showLogo={false}
        />

        {/* Sélection lieu */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {LIEUX.map((l) => {
            const isSelected = lieu === l.id;
            return (
              <button
                key={l.id}
                onClick={() => { setLieu(l.id); if (l.id === "village") setVille(""); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px 18px",
                  background: isSelected ? "#FDE8DF" : "#FFFFFF",
                  border: `2px solid ${isSelected ? "#E8896A" : "#EAD9C4"}`,
                  borderRadius: 16,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s",
                  boxShadow: isSelected
                    ? "0 4px 16px rgba(232,137,106,0.22)"
                    : "0 1px 4px rgba(74,44,26,0.06)",
                }}
              >
                {/* Icône */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: isSelected ? "#E8896A" : "#F5EDE0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    flexShrink: 0,
                    transition: "all 0.2s",
                  }}
                >
                  {l.icon}
                </div>

                {/* Texte */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: isSelected ? "#D4694A" : "#3A1F10",
                    }}
                  >
                    {l.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.75rem",
                      color: isSelected ? "#E8896A" : "#8B6A58",
                      marginTop: 2,
                    }}
                  >
                    {l.desc}
                  </div>
                </div>

                {/* Check */}
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    border: `2px solid ${isSelected ? "#E8896A" : "#EAD9C4"}`,
                    background: isSelected ? "#E8896A" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.2s",
                  }}
                >
                  {isSelected && (
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFFFFF" }} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Champ ville (si ville ou diaspora) */}
        {lieu && lieu !== "village" && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              animation: "fadeIn 0.25s ease both",
            }}
          >
            <label
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "#7A5040",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <MapPin size={13} />
              {lieu === "diaspora" ? "Pays de résidence *" : "Ville *"}
            </label>
            <input
              type="text"
              placeholder={
                lieu === "diaspora" ? "Ex: France, Belgique, Canada…" : "Ex: Abidjan, Bouaké…"
              }
              value={ville}
              onChange={(e) => setVille(e.target.value)}
              style={{
                width: "100%",
                background: "#FFFFFF",
                border: "1.5px solid #EAD9C4",
                borderRadius: 12,
                padding: "13px 16px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.95rem",
                color: "#3A1F10",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#E8896A";
                e.target.style.boxShadow = "0 0 0 3px rgba(232,137,106,0.16)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#EAD9C4";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>
        )}
      </div>

      {/* Boutons nav */}
      <div style={{ paddingBottom: 40, paddingTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
        <button
          onClick={handleNext}
          disabled={!canNext}
          style={{
            width: "100%",
            background: canNext ? "linear-gradient(135deg, #E8896A, #D4694A)" : "#EAD9C4",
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
            boxShadow: canNext ? "0 4px 20px rgba(232,137,106,0.38)" : "none",
          }}
        >
          Continuer
          <ArrowRight size={17} />
        </button>

        <button
          onClick={() => router.push("/onboarding/step-1")}
          style={{
            width: "100%",
            background: "transparent",
            color: "#8B6A58",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: "0.88rem",
            padding: "12px",
            borderRadius: 99,
            border: "1.5px solid #EAD9C4",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <ArrowLeft size={15} />
          Retour
        </button>

        <p style={{ textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "#C8B8A8" }}>
          Étape 2 sur 3
        </p>
      </div>
    </main>
  );
}