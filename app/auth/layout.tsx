import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion — Fanyi App",
  description: "Connecte-toi à Fanyi avec ton numéro de téléphone",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(170deg, #FDE8DF 0%, #F5EDE0 50%, #FBF7F2 100%)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Cercle déco haut-droite */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(232,137,106,0.18), transparent 65%)",
          pointerEvents: "none",
        }}
      />
      {/* Cercle déco bas-gauche */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(107,31,42,0.10), transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {children}
    </div>
  );
}