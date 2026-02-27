"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log l'erreur (plus tard → Sentry ou Firebase Crashlytics)
    console.error("[FANYI ERROR]", error);
  }, [error]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#FBF7F2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 24px",
        textAlign: "center",
      }}
    >
      {/* Icône */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 24,
          background: "#F5E8EA",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
          marginBottom: 24,
          border: "2px solid #6B1F2A22",
        }}
      >
        😔
      </div>

      {/* Titre */}
      <h2
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1.6rem",
          fontWeight: 700,
          color: "#4A2C1A",
          marginBottom: 10,
        }}
      >
        Quelque chose s'est passé
      </h2>

      {/* Message */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.9rem",
          color: "#8B6A58",
          marginBottom: 8,
          maxWidth: 280,
          lineHeight: 1.6,
        }}
      >
        Une erreur inattendue s'est produite. Réessaye ou reviens à l'accueil.
      </p>

      {/* Code erreur discret */}
      {error.digest && (
        <code
          style={{
            fontSize: "0.72rem",
            color: "#B89A88",
            background: "#EAD9C4",
            padding: "3px 10px",
            borderRadius: 99,
            marginBottom: 28,
            display: "block",
          }}
        >
          {error.digest}
        </code>
      )}

      {/* Actions */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "100%",
          maxWidth: 280,
          marginTop: 16,
        }}
      >
        <button
          onClick={reset}
          className="btn-primary"
          style={{ fontSize: "0.95rem" }}
        >
          🔄 Réessayer
        </button>

        <Link href="/" style={{ width: "100%" }}>
          <button className="btn-secondary" style={{ fontSize: "0.95rem" }}>
            ← Retour à l'accueil
          </button>
        </Link>
      </div>
    </main>
  );
}