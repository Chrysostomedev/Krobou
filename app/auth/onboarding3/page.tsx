"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Trees, ArrowLeft, CheckCircle } from "lucide-react";
import AuthHeader from "@/components/auth/AuthHeader";
import StepIndicator from "@/components/auth/StepIndicator";

const STEPS = [
  { label: "Identité",     icon: "👤" },
  { label: "Localisation", icon: "📍" },
  { label: "Famille",      icon: "🌳" },
];

const LIGNEES = [
  "Branche Konan", "Branche Kouassi", "Branche Brou",
  "Branche Koffi", "Branche Yao", "Branche Assi",
  "Branche Akossi", "Autre",
];

export default function Onboarding3() {
  const router   = useRouter();
  const [lignee, setLignee]     = useState("");
  const [ligneeCustom, setLigneeCustom] = useState("");
  const [photo, setPhoto]       = useState<string | null>(null);
  const [loading, setLoading]   = useState(false);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleFinish = async () => {
    setLoading(true);
    // TODO: Firebase → créer profil complet + rediriger
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    router.push("/membre");
  };

  const finalLignee = lignee === "Autre" ? ligneeCustom : lignee;
  const canFinish   = !!lignee && (lignee !== "Autre" || ligneeCustom.trim());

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
        <StepIndicator steps={STEPS} current={2} />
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
          titre="Ta famille"
          sousTitre="Dis-nous ta branche familiale pour que tout le monde te retrouve"
          showLogo={false}
        />

        {/* Photo profil */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <label
            htmlFor="photo-upload"
            style={{
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: photo ? "transparent" : "#FDE8DF",
                border: `2.5px dashed ${photo ? "#E8896A" : "#EAD9C4"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                transition: "all 0.2s",
                boxShadow: photo ? "0 4px 20px rgba(232,137,106,0.25)" : "none",
              }}
            >
              {photo ? (
                <img src={photo} alt="Photo profil" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <Camera size={24} color="#D4C8BC" />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", color: "#C8B8A8" }}>Photo</span>
                </div>
              )}
            </div>

            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                color: "#E8896A",
                fontWeight: 600,
              }}
            >
              {photo ? "Changer la photo" : "Ajouter une photo"}
              <span style={{ color: "#B89A88", fontWeight: 400 }}> (optionnel)</span>
            </span>
          </label>

          <input
            id="photo-upload"
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            style={{ display: "none" }}
          />
        </div>

        {/* Lignée */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
            <Trees size={13} />
            Branche familiale *
          </label>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {LIGNEES.map((l) => {
              const isSelected = lignee === l;
              return (
                <button
                  key={l}
                  onClick={() => setLignee(l)}
                  style={{
                    padding: "11px 12px",
                    background: isSelected ? "#FDE8DF" : "#FFFFFF",
                    border: `1.5px solid ${isSelected ? "#E8896A" : "#EAD9C4"}`,
                    borderRadius: 12,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.82rem",
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected ? "#D4694A" : "#3A1F10",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s",
                    boxShadow: isSelected ? "0 2px 10px rgba(232,137,106,0.20)" : "none",
                  }}
                >
                  {l}
                </button>
              );
            })}
          </div>

          {/* Saisie libre si "Autre" */}
          {lignee === "Autre" && (
            <input
              type="text"
              placeholder="Nom de ta branche…"
              value={ligneeCustom}
              onChange={(e) => setLigneeCustom(e.target.value)}
              autoFocus
              style={{
                width: "100%",
                background: "#FFFFFF",
                border: "1.5px solid #E8896A",
                borderRadius: 12,
                padding: "13px 16px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.95rem",
                color: "#3A1F10",
                outline: "none",
                boxShadow: "0 0 0 3px rgba(232,137,106,0.16)",
                animation: "fadeIn 0.2s ease both",
              }}
            />
          )}
        </div>
      </div>

      {/* Bouton terminer */}
      <div style={{ paddingBottom: 40, paddingTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
        <button
          onClick={handleFinish}
          disabled={!canFinish || loading}
          style={{
            width: "100%",
            background: canFinish && !loading ? "linear-gradient(135deg, #E8896A, #D4694A)" : "#EAD9C4",
            color: canFinish && !loading ? "#FFFFFF" : "#B89A88",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: "0.95rem",
            padding: "15px",
            borderRadius: 99,
            border: "none",
            cursor: canFinish && !loading ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transition: "all 0.2s",
            boxShadow: canFinish && !loading ? "0 4px 20px rgba(232,137,106,0.38)" : "none",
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
              Création du profil…
            </>
          ) : (
            <>
              <CheckCircle size={18} />
              Rejoindre ma famille
            </>
          )}
        </button>

        <button
          onClick={() => router.push("/onboarding/step-2")}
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
          Étape 3 sur 3 · Dernière étape !
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </main>
  );
}