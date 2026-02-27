import Link from "next/link";

export default function SplashPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #FDE8DF 0%, #F5EDE0 40%, #FBF7F2 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Cercles décoratifs en arrière-plan */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "radial-gradient(circle, #E8896A22, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 80,
          left: -60,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle, #6B1F2A15, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Zone haute — Branding */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 32px 32px",
          textAlign: "center",
          animation: "fadeInUp 0.6s ease both",
        }}
      >
        {/* Logo */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 28,
            background: "linear-gradient(135deg, #E8896A, #D4694A)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 48,
            marginBottom: 28,
            boxShadow: "0 8px 32px rgba(232,137,106,0.40)",
          }}
        >
          🦁
        </div>

        {/* Nom de l'app */}
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "2.6rem",
            fontWeight: 900,
            color: "#4A2C1A",
            marginBottom: 8,
            letterSpacing: "-0.5px",
          }}
        >
          Fanyi
        </h1>

        {/* Sous-titre */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            color: "#8B6A58",
            marginBottom: 4,
            fontWeight: 400,
          }}
        >
          La famille, unie et organisée
        </p>

        {/* Tag langue locale */}
        <span
          style={{
            display: "inline-block",
            background: "#FDE8DF",
            color: "#D4694A",
            fontSize: "0.75rem",
            fontWeight: 600,
            padding: "4px 14px",
            borderRadius: 99,
            border: "1px solid #F4B49A",
            marginTop: 8,
          }}
        >
          🌍 Famille · Village · Diaspora
        </span>
      </div>

      {/* Illustration centrale */}
      <div
        style={{
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          animation: "fadeIn 0.7s ease 0.15s both",
        }}
      >
        {/* 3 cartes feature */}
        {[
          {
            icon: "💰",
            titre: "Cotisations transparentes",
            desc: "Chaque franc tracé, visible par tous",
            couleur: "#E8896A",
            bg: "#FDE8DF",
          },
          {
            icon: "📋",
            titre: "Réunions organisées",
            desc: "Comptes-rendus et décisions suivis",
            couleur: "#6B1F2A",
            bg: "#F5E8EA",
          },
          {
            icon: "🏗️",
            titre: "Projets au village",
            desc: "Avancement en photos et en temps réel",
            couleur: "#2E7D52",
            bg: "#E8F5EE",
          },
        ].map((f, i) => (
          <div
            key={i}
            style={{
              background: f.bg,
              borderRadius: 16,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              border: `1px solid ${f.couleur}30`,
              animationDelay: `${0.2 + i * 0.08}s`,
            }}
            className="animate-fade-in"
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: f.couleur + "22",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                flexShrink: 0,
              }}
            >
              {f.icon}
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "#3A1F10",
                }}
              >
                {f.titre}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.78rem",
                  color: "#8B6A58",
                  marginTop: 2,
                }}
              >
                {f.desc}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Zone basse — CTA */}
      <div
        style={{
          width: "100%",
          padding: "32px 24px 48px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          animation: "slideInBottom 0.5s ease 0.3s both",
        }}
      >
        <Link href="/auth/login" style={{ width: "100%" }}>
          <button className="btn-primary" style={{ fontSize: "1rem", fontWeight: 700 }}>
            Commencer →
          </button>
        </Link>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.75rem",
            color: "#B89A88",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Connexion par numéro de téléphone · Gratuit
        </p>
      </div>
    </main>
  );
}