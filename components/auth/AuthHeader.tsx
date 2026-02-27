import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface AuthHeaderProps {
  titre: string;
  sousTitre?: string;
  backHref?: string;
  showLogo?: boolean;
}

export default function AuthHeader({
  titre,
  sousTitre,
  backHref,
  showLogo = true,
}: AuthHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "0 8px",
        gap: 0,
        position: "relative",
      }}
    >
      {/* Bouton retour */}
      {backHref && (
        <Link
          href={backHref}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 40,
            height: 40,
            borderRadius: 12,
            background: "rgba(255,255,255,0.8)",
            border: "1.5px solid #EAD9C4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(8px)",
            transition: "all 0.2s",
          }}
        >
          <ArrowLeft size={18} color="#4A2C1A" strokeWidth={2} />
        </Link>
      )}

      {/* Logo */}
      {showLogo && (
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 20,
            background: "linear-gradient(135deg, #E8896A, #D4694A)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            marginBottom: 20,
            boxShadow: "0 6px 24px rgba(232,137,106,0.35)",
          }}
        >
          🦁
        </div>
      )}

      {/* Titre */}
      <h1
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1.75rem",
          fontWeight: 900,
          color: "#4A2C1A",
          marginBottom: sousTitre ? 8 : 0,
          letterSpacing: "-0.3px",
        }}
      >
        {titre}
      </h1>

      {/* Sous-titre */}
      {sousTitre && (
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.88rem",
            color: "#8B6A58",
            lineHeight: 1.6,
            maxWidth: 280,
          }}
        >
          {sousTitre}
        </p>
      )}
    </div>
  );
}