/**
 * ============================================================
 * COMPOSANT — components/membre/TopBar.tsx
 * ============================================================
 *
 * En-tête (header) mobile affiché en haut de chaque page membre.
 *
 * Variantes :
 *   - "default"  : titre + avatar + cloche notification
 *   - "back"     : flèche retour + titre centré (sous-pages)
 *   - "plain"    : titre seul, sans action droite
 *
 * Structure visuelle (variante "default") :
 *   ┌────────────────────────────────┐
 *   │ [Avatar]  Titre   [Bell] [Av] │
 *   └────────────────────────────────┘
 *
 * Structure visuelle (variante "back") :
 *   ┌────────────────────────────────┐
 *   │ [←]      Titre      (vide)    │
 *   └────────────────────────────────┘
 *
 * Props :
 *   @param titre       - Texte principal du header
 *   @param sousTitre   - Texte secondaire (salutation, date…)
 *   @param variante    - "default" | "back" | "plain"
 *   @param backHref    - Route pour le bouton retour (variante "back")
 *   @param notifCount  - Nombre de notifs non lues (pastille cloche)
 *   @param avatarInitiales - 1-2 lettres pour l'avatar fallback
 * ============================================================
 */

"use client";

import Link            from "next/link";
import { useRouter }   from "next/navigation";
import {
  Bell,       // Icône notifications
  ArrowLeft,  // Bouton retour
  Settings,   // Bouton paramètres (variante "default" optionnel)
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────

type TopBarVariante = "default" | "back" | "plain";

interface TopBarProps {
  titre:            string;
  sousTitre?:       string;
  variante?:        TopBarVariante;
  backHref?:        string; // si non fourni avec variante "back" → router.back()
  notifCount?:      number;
  avatarInitiales?: string;
  avatarUrl?:       string;
  /** Action optionnelle sur le bouton droit en variante "back" */
  actionDroite?:    React.ReactNode;
}

// ── Composant ──────────────────────────────────────────────

export default function TopBar({
  titre,
  sousTitre,
  variante        = "default",
  backHref,
  notifCount      = 0,
  avatarInitiales = "??",
  avatarUrl,
  actionDroite,
}: TopBarProps) {
  const router = useRouter();

  // ── Handler retour ──────────────────────────────────────
  const handleBack = () => {
    if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  return (
    <header
      style={{
        /*
         * Header sticky : reste visible pendant le scroll.
         * Fond légèrement transparent + blur pour l'effet "frosted glass"
         */
        position:            "sticky",
        top:                 0,
        zIndex:              50,
        background:          "rgba(253, 247, 242, 0.96)",
        backdropFilter:      "blur(10px)",
        WebkitBackdropFilter:"blur(10px)",
        borderBottom:        "1px solid rgba(234, 217, 196, 0.6)",
        boxShadow:           "0 1px 8px rgba(74, 44, 26, 0.05)",

        /* Padding top = safe area (encoches iPhones récents) */
        paddingTop: "calc(env(safe-area-inset-top, 0px) + 0px)",
      }}
    >
      <div
        style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          padding:        "12px 20px",
          minHeight:      56,
          gap:            12,
        }}
      >

        {/* ── GAUCHE ───────────────────────────────────── */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          {variante === "back" ? (
            /*
             * Bouton retour (chevron gauche)
             * Utilisé sur les pages de détail : /reunions/[id], /projets/[id]
             */
            <button
              onClick={handleBack}
              aria-label="Retour"
              style={{
                width:        36,
                height:       36,
                borderRadius: 10,
                background:   "#FFFFFF",
                border:       "1.5px solid #EAD9C4",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                cursor:       "pointer",
                flexShrink:   0,
                boxShadow:    "0 1px 4px rgba(74,44,26,0.06)",
                transition:   "all 0.15s ease",
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.93)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
              }}
            >
              <ArrowLeft size={18} strokeWidth={2} color="#4A2C1A" />
            </button>
          ) : variante === "default" ? (
            /*
             * Avatar utilisateur (variante default = page principale)
             * Affiche la photo si disponible, sinon les initiales
             */
            <div
              style={{
                width:        38,
                height:       38,
                borderRadius: "50%",
                background:   avatarUrl
                  ? "transparent"
                  : "linear-gradient(135deg, #E8896A, #D4694A)",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                fontSize:     "0.75rem",
                fontWeight:   700,
                color:        "#FFFFFF",
                fontFamily:   "var(--font-body, sans-serif)",
                overflow:     "hidden",
                flexShrink:   0,
                boxShadow:    "0 2px 8px rgba(232,137,106,0.30)",
              }}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                avatarInitiales.toUpperCase().slice(0, 2)
              )}
            </div>
          ) : null}

          {/* Titre + sous-titre */}
          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                fontFamily:    "var(--font-display, 'Playfair Display', serif)",
                fontSize:      variante === "back" ? "1rem" : "1.05rem",
                fontWeight:    700,
                color:         "#4A2C1A",
                margin:        0,
                lineHeight:    1.2,
                /*
                 * Tronquer si trop long (cas des titres de projets longs)
                 */
                whiteSpace:    "nowrap",
                overflow:      "hidden",
                textOverflow:  "ellipsis",
              }}
            >
              {titre}
            </h1>
            {sousTitre && (
              <p
                style={{
                  fontFamily: "var(--font-body, sans-serif)",
                  fontSize:   "0.72rem",
                  color:      "#B89A88",
                  margin:     "1px 0 0",
                  lineHeight: 1.3,
                }}
              >
                {sousTitre}
              </p>
            )}
          </div>
        </div>

        {/* ── DROITE ───────────────────────────────────── */}
        {variante === "default" && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            {/*
             * Cloche notification avec pastille compteur
             * Lien vers une page /notifications (TODO)
             */}
            <Link
              href="/notifications"
              aria-label={
                notifCount > 0
                  ? `${notifCount} notifications non lues`
                  : "Notifications"
              }
              style={{
                position:       "relative",
                width:          36,
                height:         36,
                borderRadius:   10,
                background:     "#FFFFFF",
                border:         "1.5px solid #EAD9C4",
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                boxShadow:      "0 1px 4px rgba(74,44,26,0.06)",
                transition:     "all 0.15s ease",
              }}
            >
              <Bell size={18} strokeWidth={1.8} color="#7A5040" />

              {/* Pastille notif */}
              {notifCount > 0 && (
                <span
                  style={{
                    position:       "absolute",
                    top:            -4,
                    right:          -4,
                    minWidth:       17,
                    height:         17,
                    background:     "#9B2335",
                    color:          "#FFFFFF",
                    fontSize:       "0.6rem",
                    fontWeight:     700,
                    borderRadius:   99,
                    display:        "flex",
                    alignItems:     "center",
                    justifyContent: "center",
                    padding:        "0 4px",
                    border:         "2px solid var(--creme, #FBF7F2)",
                    fontFamily:     "var(--font-body, sans-serif)",
                  }}
                >
                  {notifCount > 9 ? "9+" : notifCount}
                </span>
              )}
            </Link>
          </div>
        )}

        {/* Action droite custom (ex: bouton "Partager" sur /projets/[id]) */}
        {variante === "back" && actionDroite && (
          <div style={{ flexShrink: 0 }}>
            {actionDroite}
          </div>
        )}

      </div>
    </header>
  );
}