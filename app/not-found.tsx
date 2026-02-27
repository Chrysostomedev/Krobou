import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #FDE8DF 0%, #FBF7F2 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 24px",
        textAlign: "center",
      }}
    >
      {/* Numéro 404 stylisé */}
      <div
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "6rem",
          fontWeight: 900,
          color: "#E8896A",
          lineHeight: 1,
          marginBottom: 4,
          opacity: 0.25,
          userSelect: "none",
        }}
      >
        404
      </div>

      {/* Icône */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 24,
          background: "#FDE8DF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
          marginBottom: 20,
          border: "2px solid #E8896A22",
          marginTop: -32,
        }}
      >
        🗺️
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
        Page introuvable
      </h2>

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.9rem",
          color: "#8B6A58",
          maxWidth: 270,
          lineHeight: 1.6,
          marginBottom: 32,
        }}
      >
        Cette page n'existe pas ou a été déplacée. Reviens à l'accueil.
      </p>

      {/* CTA */}
      <div style={{ width: "100%", maxWidth: 280 }}>
        <Link href="/" style={{ width: "100%" }}>
          <button className="btn-primary" style={{ fontSize: "0.95rem" }}>
             Retour à l'accueil
          </button>
        </Link>
      </div>
    </main>
  );
}