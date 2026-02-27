/**
 * ============================================================
 * COMPOSANT — components/membre/ReunionCard.tsx
 * ============================================================
 *
 * Carte de prévisualisation d'une réunion.
 * Affichée dans la liste des réunions sur /reunions
 * et en aperçu sur la page Accueil (prochaine réunion).
 *
 * Statuts et rendu :
 *   📅 "planifiee"  → badge bleu "À venir"
 *   🔴 "en_cours"   → badge rouge animé "En cours"
 *   ✅ "terminee"   → badge vert + CR disponible si publié
 *   ❌ "annulee"    → grisé + badge rouge "Annulée"
 *
 * Anatomie :
 *   ┌───────────────────────────────────────────┐
 *   │ [Icône type]  Titre réunion  [Badge état]  │
 *   │               Ven. 3 mars 2024 • 15h00    │
 *   │               📍 Village de Koungo        │
 *   │               [👥 12 présents]  [CR →]    │
 *   └───────────────────────────────────────────┘
 *
 * Props :
 *   @param id           - ID de la réunion (pour le lien détail)
 *   @param titre        - Titre de la réunion
 *   @param type         - "AG" | "ORDINAIRE" | "URGENCE" | "COMITE"
 *   @param dateReunion  - ISO date string
 *   @param lieu         - Lieu textuel
 *   @param statut       - Statut de la réunion
 *   @param nbPresents   - Nombre de membres présents
 *   @param hasCR        - Compte-rendu disponible ?
 *   @param compact      - Version compacte pour la page Accueil
 * ============================================================
 */

import Link from "next/link";
import {
  Users,           // Type AG / nombre présents
  Megaphone,       // Type urgence
  ClipboardList,   // Type comité
  Calendar,        // Date
  MapPin,          // Lieu
  FileText,        // Compte-rendu
  ChevronRight,    // Flèche lien
  Radio,           // En cours (live)
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────

type TypeReunion   = "AG" | "ORDINAIRE" | "URGENCE" | "COMITE";
type StatutReunion = "planifiee" | "en_cours" | "terminee" | "annulee";

interface ReunionCardProps {
  id:           string;
  titre:        string;
  type:         TypeReunion;
  dateReunion:  string; // ISO datetime string
  lieu:         string;
  statut:       StatutReunion;
  nbPresents?:  number;
  hasCR?:       boolean;
  compact?:     boolean;
}

// ── Helpers ────────────────────────────────────────────────

/**
 * Formate une date ISO en format lisible.
 * Ex: "2024-03-15T15:00:00" → "Ven. 15 mars · 15h00"
 */
function formatDateReunion(iso: string): string {
  const date = new Date(iso);
  const jour = date.toLocaleDateString("fr-FR", {
    weekday: "short",
    day:     "numeric",
    month:   "long",
  });
  const heure = date.toLocaleTimeString("fr-FR", {
    hour:   "2-digit",
    minute: "2-digit",
  });
  return `${jour} · ${heure}`;
}

// ── Config par type de réunion ─────────────────────────────

const TYPE_CONFIG: Record<TypeReunion, {
  label:  string;
  Icon:   typeof Users;
  couleur:string;
}> = {
  AG: {
    label:   "Assemblée Générale",
    Icon:    Users,
    couleur: "#6B1F2A",
  },
  ORDINAIRE: {
    label:   "Réunion ordinaire",
    Icon:    Calendar,
    couleur: "#1A5C8B",
  },
  URGENCE: {
    label:   "Urgence",
    Icon:    Megaphone,
    couleur: "#9B2335",
  },
  COMITE: {
    label:   "Comité restreint",
    Icon:    ClipboardList,
    couleur: "#5A3A7A",
  },
};

// ── Config par statut ─────────────────────────────────────

const STATUT_CONFIG: Record<StatutReunion, {
  label:  string;
  bg:     string;
  color:  string;
}> = {
  planifiee: { label: "À venir",  bg: "#E8F2FA", color: "#1A5C8B" },
  en_cours:  { label: "En cours", bg: "#FDEAEC", color: "#9B2335" },
  terminee:  { label: "Terminée", bg: "#E8F5EE", color: "#2E7D52" },
  annulee:   { label: "Annulée",  bg: "#F0EAE2", color: "#8B6A58" },
};

// ── Composant ──────────────────────────────────────────────

export default function ReunionCard({
  id,
  titre,
  type,
  dateReunion,
  lieu,
  statut,
  nbPresents,
  hasCR,
  compact = false,
}: ReunionCardProps) {
  const typeConf   = TYPE_CONFIG[type];
  const statutConf = STATUT_CONFIG[statut];
  const TypeIcon   = typeConf.Icon;
  const isAnnulee  = statut === "annulee";

  return (
    <Link
      href={`/reunions/${id}`}
      style={{
        display:        "block",
        textDecoration: "none",
        background:     isAnnulee ? "#F5F0EB" : "#FFFFFF",
        borderRadius:   compact ? 14 : 16,
        border:         `1px solid ${isAnnulee ? "#EAD9C4" : "rgba(234, 217, 196, 0.8)"}`,
        padding:        compact ? "12px 14px" : "16px",
        boxShadow:      isAnnulee ? "none" : "0 2px 10px rgba(74,44,26,0.06)",
        transition:     "all 0.2s ease",
        opacity:        isAnnulee ? 0.65 : 1,
      }}
      onMouseEnter={(e) => {
        if (!isAnnulee) {
          (e.currentTarget as HTMLAnchorElement).style.boxShadow =
            "0 6px 20px rgba(74,44,26,0.12)";
          (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow =
          "0 2px 10px rgba(74,44,26,0.06)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
      }}
    >
      {/* ── Ligne 1 : icône type + titre + badge statut ── */}
      <div
        style={{
          display:        "flex",
          alignItems:     "flex-start",
          justifyContent: "space-between",
          gap:            10,
          marginBottom:   compact ? 6 : 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, flex: 1, minWidth: 0 }}>
          {/* Icône type de réunion */}
          <div
            style={{
              width:          compact ? 34 : 38,
              height:         compact ? 34 : 38,
              borderRadius:   compact ? 10 : 12,
              background:     `${typeConf.couleur}12`,
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              flexShrink:     0,
            }}
          >
            <TypeIcon
              size={compact ? 16 : 18}
              strokeWidth={1.8}
              color={typeConf.couleur}
            />
          </div>

          {/* Titre + type */}
          <div style={{ minWidth: 0 }}>
            <p
              style={{
                fontFamily:   "var(--font-body, sans-serif)",
                fontSize:     compact ? "0.82rem" : "0.9rem",
                fontWeight:   700,
                color:        "#3A1F10",
                margin:       0,
                lineHeight:   1.3,
                overflow:     "hidden",
                textOverflow: "ellipsis",
                whiteSpace:   "nowrap",
              }}
            >
              {titre}
            </p>
            {!compact && (
              <p
                style={{
                  fontFamily: "var(--font-body, sans-serif)",
                  fontSize:   "0.72rem",
                  color:      typeConf.couleur,
                  fontWeight: 600,
                  margin:     "2px 0 0",
                }}
              >
                {typeConf.label}
              </p>
            )}
          </div>
        </div>

        {/* Badge statut */}
        <div
          style={{
            display:      "flex",
            alignItems:   "center",
            gap:          4,
            background:   statutConf.bg,
            padding:      "4px 8px",
            borderRadius: 99,
            flexShrink:   0,
          }}
        >
          {/*
           * Pastille animée pour "en_cours" — indique une réunion live
           */}
          {statut === "en_cours" && (
            <span
              style={{
                width:        6,
                height:       6,
                borderRadius: "50%",
                background:   "#9B2335",
                animation:    "pulse 1.5s ease-in-out infinite",
                flexShrink:   0,
              }}
            />
          )}
          <span
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.65rem",
              fontWeight: 700,
              color:      statutConf.color,
            }}
          >
            {statutConf.label}
          </span>
        </div>
      </div>

      {/* ── Infos date + lieu ─────────────────────── */}
      <div
        style={{
          display:       "flex",
          flexDirection: "column",
          gap:           4,
          paddingLeft:   compact ? 0 : 48, // aligner sous le titre
        }}
      >
        {/* Date */}
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Calendar size={12} strokeWidth={1.8} color="#B89A88" />
          <span
            style={{
              fontFamily: "var(--font-body, sans-serif)",
              fontSize:   "0.75rem",
              color:      "#8B6A58",
            }}
          >
            {formatDateReunion(dateReunion)}
          </span>
        </div>

        {/* Lieu */}
        {!compact && (
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <MapPin size={12} strokeWidth={1.8} color="#B89A88" />
            <span
              style={{
                fontFamily: "var(--font-body, sans-serif)",
                fontSize:   "0.75rem",
                color:      "#8B6A58",
              }}
            >
              {lieu}
            </span>
          </div>
        )}
      </div>

      {/* ── Pied de carte : présents + CR ─────────── */}
      {!compact && (nbPresents !== undefined || hasCR) && (
        <div
          style={{
            display:        "flex",
            alignItems:     "center",
            justifyContent: "space-between",
            marginTop:      12,
            paddingTop:     10,
            borderTop:      "1px solid rgba(234,217,196,0.6)",
          }}
        >
          {/* Nombre de présents */}
          {nbPresents !== undefined && (
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <Users size={13} strokeWidth={1.8} color="#B89A88" />
              <span
                style={{
                  fontFamily: "var(--font-body, sans-serif)",
                  fontSize:   "0.75rem",
                  color:      "#8B6A58",
                }}
              >
                {nbPresents} présent{nbPresents > 1 ? "s" : ""}
              </span>
            </div>
          )}

          {/* Lien CR disponible */}
          {hasCR && (
            <div
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        4,
                color:      "#E8896A",
              }}
            >
              <FileText size={13} strokeWidth={1.8} />
              <span
                style={{
                  fontFamily: "var(--font-body, sans-serif)",
                  fontSize:   "0.72rem",
                  fontWeight: 600,
                }}
              >
                Compte-rendu
              </span>
              <ChevronRight size={12} strokeWidth={2.5} />
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.85); }
        }
      `}</style>
    </Link>
  );
}