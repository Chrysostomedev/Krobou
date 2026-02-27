/**
 * ============================================================
 * LAYOUT — app/(membre)/layout.tsx
 * ============================================================
 *
 * Layout racine pour tous les membres lambda.
 * Responsabilités :
 *   - Afficher la Bottom Navigation mobile (5 onglets)
 *   - Réserver l'espace bas pour la nav (padding-bottom)
 *   - Gérer le safe-area iOS (notch + home indicator)
 *   - Metadata spécifique à l'espace membre
 *
 * Structure visuelle :
 *   ┌─────────────────────┐
 *   │  {children} (page)  │
 *   │                     │
 *   │                     │
 *   ├─────────────────────┤
 *   │   Bottom Nav (5)    │  ← fixe en bas
 *   └─────────────────────┘
 *
 * NB : Sur desktop (>1024px), la BottomNav est masquée
 *      et un mini sidebar gauche prend le relais (TODO v2)
 * ============================================================
 */

import type { Metadata } from "next";
import BottomNav from "@/components/membre/BottomNav";

// ── Metadata pour l'espace membre ──────────────────────────
export const metadata: Metadata = {
  title: {
    template: "%s — Fanyi",
    default:  "Fanyi — Mon espace",
  },
  description: "Suivi de tes cotisations, réunions et actualités de la famille",
};

// ── Layout ─────────────────────────────────────────────────
export default function MembreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        /*
         * Conteneur principal : full height, flex colonne
         * pour empiler le contenu + la nav en bas
         */
        minHeight: "100vh",
        display:   "flex",
        flexDirection: "column",
        background: "var(--creme)",
        position:  "relative",
      }}
    >
      {/*
       * Zone de contenu scrollable.
       * Le paddingBottom réserve l'espace pour la BottomNav
       * (hauteur nav ~64px + safe-area iOS ~34px = ~100px)
       */}
      <main
        style={{
          flex:          1,
          overflowY:     "auto",
          overflowX:     "hidden",
          paddingBottom: "calc(80px + env(safe-area-inset-bottom, 0px))",
          WebkitOverflowScrolling: "touch", // momentum scroll iOS
        }}
      >
        {children}
      </main>

      {/*
       * Bottom Navigation fixe en bas de l'écran.
       * Composant client (usePathname pour l'état actif)
       */}
      <BottomNav />
    </div>
  );
}