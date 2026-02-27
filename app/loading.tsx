export default function Loading() {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#FBF7F2",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {/* Logo animé */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: "linear-gradient(135deg, #E8896A, #D4694A)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            boxShadow: "0 8px 24px rgba(232,137,106,0.30)",
            animation: "pulse-soft 1.4s ease-in-out infinite",
          }}
        >
          🦁
        </div>
  
        {/* Barre de chargement */}
        <div
          style={{
            width: 120,
            height: 4,
            background: "#EAD9C4",
            borderRadius: 99,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #E8896A, #F4B49A, #E8896A)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.2s infinite",
              borderRadius: 99,
            }}
          />
        </div>
  
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.82rem",
            color: "#B89A88",
            letterSpacing: "0.5px",
          }}
        >
          Chargement…
        </p>
      </div>
    );
  }