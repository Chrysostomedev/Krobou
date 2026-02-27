/**
 * ============================================================
 * COMPOSANT — components/ui/SectionHeader.tsx
 * ============================================================
 *
 * En-tête de section réutilisable sur toutes les pages.
 * Sépare visuellement les blocs d'une page longue.
 *
 * Anatomie :
 *   ┌────────────────────────────────────────┐
 *   │ [• point]  Titre section   [Voir tout →]│
 *   └────────────────────────────────────────┘
 *
 * Le point coloré est la signature visuelle de l'app Fanyi.
 * L'action à droite est optionnelle (lien "Voir tout", "+" etc.)
 *
 * Props :
 *   @param titre      - Titre de la section
 *   @param actionLabel- Texte du lien action droite (ex: "Voir tout")
 *   @param actionHref - URL du lien action
 *   @param onAction   - Callback si pas de href (ex: ouvrir un modal)
 *   @param couleur    - Couleur du point accent (défaut: saumon)
 *   @param icone      - Icône Lucide optionnelle devant le titre
 * ============================================================
 */

import Link from "next/link";
import { ChevronRight } from "lucide-react";

// ── Types ──────────────────────────────────────────────────

interface SectionHeaderProps {
  titre:        string;
  actionLabel?: string;
  actionHref?:  string;
  onAction?:    () => void;
  couleur?:     string;
  icone?:       React.FC<{ size?: number; strokeWidth?: number; color?: string }>;
}

// ── Composant ──────────────────────────────────────────────

export default function SectionHeader({
  titre,
  actionLabel,
  actionHref,
  onAction,
  couleur = "#E8896A", // saumon par défaut
  icone:  IconComponent,
}: SectionHeaderProps) {
  return (
    <div
      style={{
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        marginBottom:   14,
      }}
    >
      {/* ── Gauche : point déco + icône + titre ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/*
         * Point coloré signature — identitaire Fanyi.
         * Remplace les puces ou traits que l'on voit trop souvent.
         */}
        <span
          aria-hidden
          style={{
            width:        7,
            height:       7,
            borderRadius: "50%",
            background:   couleur,
            flexShrink:   0,
            boxShadow:    `0 0 0 2px ${couleur}30`,
          }}
        />

        {/* Icône optionnelle */}
        {IconComponent && (
          <IconComponent size={15} strokeWidth={2} color={couleur} />
        )}

        {/* Titre de section */}
        <h2
          style={{
            fontFamily:    "var(--font-body, 'DM Sans', sans-serif)",
            fontSize:      "0.88rem",
            fontWeight:    700,
            color:         "#4A2C1A",
            margin:        0,
            letterSpacing: "0.1px",
          }}
        >
          {titre}
        </h2>
      </div>

      {/* ── Droite : action "Voir tout" ─────── */}
      {actionLabel && (
        <>
          {actionHref ? (
            /*
             * Si actionHref fourni → lien Next.js
             * Ex: "Voir tout" → /ma-cotisation
             */
            <Link
              href={actionHref}
              style={{
                display:     "flex",
                alignItems:  "center",
                gap:         2,
                fontFamily:  "var(--font-body, sans-serif)",
                fontSize:    "0.75rem",
                fontWeight:  600,
                color:       couleur,
                textDecoration: "none",
                transition:  "opacity 0.15s",
              }}
            >
              {actionLabel}
              <ChevronRight size={13} strokeWidth={2.5} />
            </Link>
          ) : onAction ? (
            /*
             * Si pas de href mais onAction → bouton (ouvre modal, etc.)
             */
            <button
              onClick={onAction}
              style={{
                display:     "flex",
                alignItems:  "center",
                gap:         2,
                fontFamily:  "var(--font-body, sans-serif)",
                fontSize:    "0.75rem",
                fontWeight:  600,
                color:       couleur,
                background:  "none",
                border:      "none",
                cursor:      "pointer",
                padding:     0,
              }}
            >
              {actionLabel}
              <ChevronRight size={13} strokeWidth={2.5} />
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}