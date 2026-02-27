/**
 * ============================================================
 * COMPOSANT — components/membre/CotisationStatusCard.tsx
 * ============================================================
 *
 * Carte principale affichée sur la page Accueil du membre.
 * Résume d'un coup d'œil son statut de cotisation actuel.
 *
 * Statuts possibles et rendu visuel :
 *   ✅ "complet"    → fond vert pâle, texte vert, icône CheckCircle
 *   ⚠️ "partiel"   → fond orange pâle, barre progression partielle
 *   ❌ "retard"    → fond rouge pâle, badge "En retard"
 *   🕐 "en_attente"→ fond beige, texte neutre
 *
 * Anatomie de la carte :
 *   ┌────────────────────────────────────────────┐
 *   │  Cotisation du mois       [Badge statut]   │
 *   │                                            │
 *   │  25 000 FCFA       sur   50 000 FCFA       │
 *   │  ████████░░░░░░░░░  50%                    │
 *   │                                            │
 *   │  Prochaine échéance : 1er avril 2024       │
 *   │  [Bouton action]                           │
 *   └────────────────────────────────────────────┘
 *
 * Props :
 *   @param montantDu       - Montant total dû (FCFA)
 *   @param montantPaye     - Montant déjà payé (FCFA)
 *   @param prochainEcheance- Date de la prochaine échéance (ISO string)
 *   @param periode         - Ex: "Mars 2024", "Q1 2024"
 *   @param onPayer         - Callback bouton "Signaler un paiement"
 * ============================================================
 */

"use client";

import {
  CheckCircle,    // Statut complet
  AlertCircle,    // Statut retard
  Clock,          // Statut en attente
  CircleAlert,    // Statut partiel
  CalendarClock,  // Icône échéance
  ArrowRight,     // Flèche bouton action
  Wallet,         // Icône montant principal
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────

type StatutCotisation = "complet" | "partiel" | "retard" | "en_attente";

interface CotisationStatusCardProps {
  montantDu:         number; // en FCFA
  montantPaye:       number; // en FCFA
  prochainEcheance?: string; // ISO date string
  periode:           string;
  onPayer?:          () => void;
}

// ── Helpers ────────────────────────────────────────────────

/**
 * Formate un nombre en FCFA avec séparateur de milliers.
 * Ex: 25000 → "25 000 FCFA"
 */
function formatCFA(montant: number): string {
  return new Intl.NumberFormat("fr-FR").format(montant) + " FCFA";
}

/**
 * Formate une date ISO en date lisible française.
 * Ex: "2024-04-01" → "1er avril 2024"
 */
function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("fr-FR", {
    day:   "numeric",
    month: "long",
    year:  "numeric",
  });
}

/**
 * Détermine le statut à partir des montants.
 */
function getStatut(paye: number, du: number): StatutCotisation {
  if (du === 0) return "en_attente";
  if (paye >= du) return "complet";
  if (paye === 0) return "retard";
  return "partiel";
}

// ── Config visuelle par statut ─────────────────────────────

const STATUT_CONFIG = {
  complet: {
    label:       "À jour",
    bgCarte:     "#F0FAF4",
    borderColor: "#2E7D52",
    couleur:     "#2E7D52",
    bgBadge:     "#E8F5EE",
    Icon:        CheckCircle,
  },
  partiel: {
    label:       "Partiel",
    bgCarte:     "#FFF8EE",
    borderColor: "#C0750A",
    couleur:     "#C0750A",
    bgBadge:     "#FEF3E2",
    Icon:        CircleAlert,
  },
  retard: {
    label:       "En retard",
    bgCarte:     "#FDF3F4",
    borderColor: "#9B2335",
    couleur:     "#9B2335",
    bgBadge:     "#FDEAEC",
    Icon:        AlertCircle,
  },
  en_attente: {
    label:       "En attente",
    bgCarte:     "#FBF7F2",
    borderColor: "#EAD9C4",
    couleur:     "#8B6A58",
    bgBadge:     "#F5EDE0",
    Icon:        Clock,
  },
} as const;

// ── Composant ──────────────────────────────────────────────

export default function CotisationStatusCard({
  montantDu,
  montantPaye,
  prochainEcheance,
  periode,
  onPayer,
}: CotisationStatusCardProps) {

  // ── Calculs ────────────────────────────────────────────
  const statut     = getStatut(montantPaye, montantDu);
  const config     = STATUT_CONFIG[statut];
  const pourcentage= montantDu > 0
    ? Math.min(Math.round((montantPaye / montantDu) * 100), 100)
    : 0;
  const soldeRestant = Math.max(montantDu - montantPaye, 0);

  const { Icon } = config;

  return (
    <div
      style={{
        background:   config.bgCarte,
        borderRadius: 20,
        padding:      "20px 18px",
        border:       `1.5px solid ${config.borderColor}30`,
        boxShadow:    `0 4px 20px ${config.borderColor}12`,
        position:     "relative",
        overflow:     "hidden",
      }}
    >
      {/* Cercle déco arrière-plan */}
      <div
        aria-hidden
        style={{
          position:     "absolute",
          top:          -40,
          right:        -40,
          width:        120,
          height:       120,
          borderRadius: "50%",
          background:   `${config.borderColor}08`,
          pointerEvents:"none",
        }}
      />

      {/* ── Ligne 1 : titre + badge statut ───── */}
      <div
        style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          marginBottom:   16,
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.72rem",
              fontWeight: 600,
              color:      "#8B6A58",
              margin:     0,
              letterSpacing: "0.3px",
              textTransform: "uppercase",
            }}
          >
            Cotisation
          </p>
          <p
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.88rem",
              fontWeight: 700,
              color:      "#4A2C1A",
              margin:     "2px 0 0",
            }}
          >
            {periode}
          </p>
        </div>

        {/* Badge statut avec icône Lucide */}
        <div
          style={{
            display:      "flex",
            alignItems:   "center",
            gap:          5,
            background:   config.bgBadge,
            padding:      "5px 10px",
            borderRadius: 99,
            border:       `1px solid ${config.borderColor}25`,
          }}
        >
          <Icon size={13} strokeWidth={2.2} color={config.couleur} />
          <span
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.72rem",
              fontWeight: 700,
              color:      config.couleur,
            }}
          >
            {config.label}
          </span>
        </div>
      </div>

      {/* ── Montants ──────────────────────────── */}
      <div style={{ marginBottom: 14 }}>
        {/* Montant payé */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <Wallet size={16} strokeWidth={1.8} color={config.couleur} />
          <span
            style={{
              fontFamily:    "var(--font-display, 'Playfair Display', serif)",
              fontSize:      "1.6rem",
              fontWeight:    900,
              color:         config.couleur,
              letterSpacing: "-0.5px",
            }}
          >
            {formatCFA(montantPaye)}
          </span>
        </div>

        {/* Montant total dû */}
        <p
          style={{
            fontFamily: "var(--font-body, sans-serif)",
            fontSize:   "0.75rem",
            color:      "#8B6A58",
            margin:     "2px 0 0 22px",
          }}
        >
          sur {formatCFA(montantDu)} attendus
        </p>
      </div>

      {/* ── Barre de progression ──────────────── */}
      <div style={{ marginBottom: 14 }}>
        {/* Conteneur barre */}
        <div
          style={{
            height:       8,
            background:   `${config.borderColor}18`,
            borderRadius: 99,
            overflow:     "hidden",
          }}
        >
          {/*
           * Barre remplie — largeur = pourcentage payé.
           * Transition douce quand la valeur change.
           */}
          <div
            style={{
              height:     "100%",
              width:      `${pourcentage}%`,
              background: statut === "complet"
                ? "linear-gradient(90deg, #2E7D52, #52A87A)"
                : statut === "retard"
                ? "linear-gradient(90deg, #9B2335, #C04A5A)"
                : `linear-gradient(90deg, ${config.couleur}, ${config.couleur}99)`,
              borderRadius: 99,
              transition:  "width 0.6s ease",
            }}
          />
        </div>

        {/* Pourcentage + solde restant */}
        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            marginTop:      5,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.7rem",
              fontWeight: 600,
              color:      config.couleur,
            }}
          >
            {pourcentage}% réglé
          </span>
          {soldeRestant > 0 && (
            <span
              style={{
                fontFamily: "var(--font-body, sans-serif)",
                fontSize:   "0.7rem",
                color:      "#B89A88",
              }}
            >
              Reste : {formatCFA(soldeRestant)}
            </span>
          )}
        </div>
      </div>

      {/* ── Prochaine échéance ────────────────── */}
      {prochainEcheance && statut !== "complet" && (
        <div
          style={{
            display:      "flex",
            alignItems:   "center",
            gap:          6,
            background:   "rgba(255,255,255,0.6)",
            padding:      "8px 12px",
            borderRadius: 10,
            marginBottom: 14,
            border:       "1px solid rgba(234,217,196,0.5)",
          }}
        >
          <CalendarClock size={14} strokeWidth={1.8} color="#8B6A58" />
          <span
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.75rem",
              color:      "#6B4A38",
            }}
          >
            Échéance :{" "}
            <strong>{formatDate(prochainEcheance)}</strong>
          </span>
        </div>
      )}

      {/* ── Bouton action ─────────────────────── */}
      {onPayer && statut !== "complet" && (
        <button
          onClick={onPayer}
          style={{
            /*
             * CTA discret : "Signaler un paiement" ouvre un modal
             * permettant au membre d'indiquer qu'il a payé (en cash).
             * La validation finale reste côté trésorier.
             */
            width:          "100%",
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            gap:            6,
            padding:        "11px",
            background:     config.couleur,
            color:          "#FFFFFF",
            fontFamily:     "var(--font-body, sans-serif)",
            fontWeight:     700,
            fontSize:       "0.82rem",
            borderRadius:   12,
            border:         "none",
            cursor:         "pointer",
            transition:     "all 0.2s ease",
            boxShadow:      `0 3px 12px ${config.borderColor}25`,
          }}
          onMouseDown={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.97)";
          }}
          onMouseUp={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          }}
        >
          Signaler un paiement
          <ArrowRight size={15} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}