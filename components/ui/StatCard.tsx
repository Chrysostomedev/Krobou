/**
 * ============================================================
 * COMPOSANT — components/ui/StatCard.tsx
 * ============================================================
 *
 * Carte statistique / KPI réutilisable sur tous les dashboards.
 * Utilisée sur :
 *   - Page Accueil membre (cotisation due, prochaine réunion…)
 *   - Dashboard admin (taux cotisation, solde caisse…)
 *   - Vue globale aîné (membres actifs, décisions en cours…)
 *
 * Variantes visuelles :
 *   - "default"  : fond blanc, bordure colorée à gauche
 *   - "filled"   : fond coloré pastel, texte bordeaux/marron
 *   - "featured" : grande carte accentuée (pour la stat principale)
 *
 * Anatomie :
 *   ┌──────────────────────────────┐
 *   │ [Icône]          [Tendance]  │
 *   │                             │
 *   │  Valeur principale          │
 *   │  Label descriptif           │
 *   │  [Sous-texte optionnel]     │
 *   └──────────────────────────────┘
 *
 * Props :
 *   @param icone      - Composant Lucide icon
 *   @param valeur     - Valeur principale (string, ex: "2.4M FCFA")
 *   @param label      - Description de la métrique
 *   @param couleur    - Couleur d'accentuation (hex)
 *   @param sousTitre  - Info complémentaire sous le label
 *   @param tendance   - Optionnel: "+12%" avec couleur verte/rouge
 *   @param variante   - "default" | "filled" | "featured"
 *   @param onClick    - Rendre la carte cliquable (→ détail)
 * ============================================================
 */

import {
    TrendingUp,   // Tendance positive
    TrendingDown, // Tendance négative
    Minus,        // Tendance neutre
  } from "lucide-react";
  
  // ── Types ──────────────────────────────────────────────────
  
  type StatVariante = "default" | "filled" | "featured";
  
  interface TendanceInfo {
    valeur:    string;  // ex: "+12%", "-3%"
    direction: "up" | "down" | "neutral";
  }
  
  interface StatCardProps {
    icone:      React.FC<{ size?: number; strokeWidth?: number; color?: string }>;
    valeur:     string;
    label:      string;
    couleur:    string;
    sousTitre?: string;
    tendance?:  TendanceInfo;
    variante?:  StatVariante;
    onClick?:   () => void;
  }
  
  // ── Helpers couleurs ────────────────────────────────────────
  
  /**
   * Génère une version très claire (background pastel) d'une couleur hex.
   * On utilise simplement la couleur avec une opacité faible.
   */
  function couleurPale(hex: string, opacite = 0.12): string {
    // Convertit un hex 6 chars en rgba
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacite})`;
  }
  
  // ── Composant ──────────────────────────────────────────────
  
  export default function StatCard({
    icone:    IconComponent,
    valeur,
    label,
    couleur,
    sousTitre,
    tendance,
    variante  = "default",
    onClick,
  }: StatCardProps) {
  
    // ── Couleurs selon tendance ────────────────────────────
    const tendanceCouleur = tendance
      ? tendance.direction === "up"
        ? "#2E7D52"
        : tendance.direction === "down"
        ? "#9B2335"
        : "#8B6A58"
      : undefined;
  
    const TendanceIcon = tendance
      ? tendance.direction === "up"
        ? TrendingUp
        : tendance.direction === "down"
        ? TrendingDown
        : Minus
      : null;
  
    // ── Styles selon variante ─────────────────────────────
    const cardStyle: React.CSSProperties = {
      background:   variante === "filled" ? couleurPale(couleur, 0.08) : "#FFFFFF",
      borderRadius: variante === "featured" ? 20 : 16,
      padding:      variante === "featured" ? "20px 18px" : "16px 14px",
      border:       variante === "filled"
                      ? `1.5px solid ${couleurPale(couleur, 0.25)}`
                      : `1px solid rgba(234, 217, 196, 0.8)`,
      /*
       * Bordure gauche colorée sur variante "default" :
       * signature visuelle des cartes KPI
       */
      borderLeft:   variante === "default"
                      ? `3px solid ${couleur}`
                      : variante === "filled"
                      ? `1.5px solid ${couleurPale(couleur, 0.25)}`
                      : `2px solid ${couleur}`,
      boxShadow:    variante === "featured"
                      ? `0 6px 24px ${couleurPale(couleur, 0.20)}`
                      : "0 1px 6px rgba(74, 44, 26, 0.06)",
      cursor:       onClick ? "pointer" : "default",
      transition:   "all 0.2s ease",
      position:     "relative",
      overflow:     "hidden",
    };
  
    return (
      <div
        style={cardStyle}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
        onMouseEnter={onClick ? (e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(-1px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            `0 8px 28px ${couleurPale(couleur, 0.22)}`;
        } : undefined}
        onMouseLeave={onClick ? (e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            variante === "featured"
              ? `0 6px 24px ${couleurPale(couleur, 0.20)}`
              : "0 1px 6px rgba(74, 44, 26, 0.06)";
        } : undefined}
      >
        {/*
         * Cercle décoratif en arrière-plan (variante featured)
         * Donne de la profondeur à la carte principale
         */}
        {variante === "featured" && (
          <div
            aria-hidden
            style={{
              position:     "absolute",
              top:          -30,
              right:        -30,
              width:        100,
              height:       100,
              borderRadius: "50%",
              background:   couleurPale(couleur, 0.15),
              pointerEvents:"none",
            }}
          />
        )}
  
        {/* ── Ligne haute : icône + tendance ──── */}
        <div
          style={{
            display:        "flex",
            alignItems:     "flex-start",
            justifyContent: "space-between",
            marginBottom:   10,
          }}
        >
          {/*
           * Container icône avec fond coloré pastel.
           * La taille varie selon la variante.
           */}
          <div
            style={{
              width:          variante === "featured" ? 44 : 36,
              height:         variante === "featured" ? 44 : 36,
              borderRadius:   variante === "featured" ? 14 : 10,
              background:     couleurPale(couleur, 0.15),
              display:        "flex",
              alignItems:     "center",
              justifyContent: "center",
              flexShrink:     0,
            }}
          >
            <IconComponent
              size={variante === "featured" ? 22 : 18}
              strokeWidth={1.8}
              color={couleur}
            />
          </div>
  
          {/* Badge tendance (optionnel) */}
          {tendance && TendanceIcon && (
            <div
              style={{
                display:      "flex",
                alignItems:   "center",
                gap:          3,
                background:   `${tendanceCouleur}15`,
                padding:      "3px 8px",
                borderRadius: 99,
              }}
            >
              <TendanceIcon size={11} color={tendanceCouleur!} strokeWidth={2.5} />
              <span
                style={{
                  fontFamily: "var(--font-body, sans-serif)",
                  fontSize:   "0.65rem",
                  fontWeight: 700,
                  color:      tendanceCouleur,
                }}
              >
                {tendance.valeur}
              </span>
            </div>
          )}
        </div>
  
        {/* ── Valeur principale ──────────────── */}
        <p
          style={{
            fontFamily:    "var(--font-display, 'Playfair Display', serif)",
            fontSize:      variante === "featured" ? "1.6rem" : "1.3rem",
            fontWeight:    900,
            color:         variante === "filled" ? couleur : "#3A1F10",
            margin:        0,
            lineHeight:    1.1,
            letterSpacing: "-0.3px",
          }}
        >
          {valeur}
        </p>
  
        {/* ── Label ──────────────────────────── */}
        <p
          style={{
            fontFamily: "var(--font-body, sans-serif)",
            fontSize:   "0.75rem",
            color:      "#8B6A58",
            margin:     "4px 0 0",
            lineHeight: 1.3,
          }}
        >
          {label}
        </p>
  
        {/* ── Sous-titre optionnel ───────────── */}
        {sousTitre && (
          <p
            style={{
              fontFamily:  "var(--font-body, sans-serif)",
              fontSize:    "0.68rem",
              color:       "#B89A88",
              margin:      "4px 0 0",
              lineHeight:  1.4,
              fontStyle:   "italic",
            }}
          >
            {sousTitre}
          </p>
        )}
      </div>
    );
  }