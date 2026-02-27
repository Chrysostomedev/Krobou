/**
 * ============================================================
 * COMPOSANT — components/membre/BottomNav.tsx
 * ============================================================
 *
 * Barre de navigation inférieure mobile (Bottom Tab Bar).
 * Inspirée des patterns iOS/Android natifs.
 *
 * Fonctionnement :
 *   - 5 onglets avec icône Lucide + label court
 *   - L'onglet actif est détecté via usePathname()
 *   - Animation subtile sur l'onglet actif (scale + couleur)
 *   - Gestion du safe-area iOS (home indicator)
 *   - Pastille notification rouge sur l'onglet Accueil
 *
 * Onglets :
 *   🏠 Accueil      → /accueil
 *   💳 Cotisation   → /ma-cotisation
 *   🔍 Transparence → /transparence
 *   📅 Réunions     → /reunions
 *   👤 Profil       → /profil
 *
 * Props : aucune (utilise usePathname en interne)
 * ============================================================
 */

"use client";

import Link      from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,        // Accueil
  CreditCard,  // Ma cotisation
  Eye,         // Transparence (tableau public)
  CalendarDays,// Réunions
  CircleUser,  // Profil
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────

interface NavItem {
  href:      string;
  label:     string;
  icon:      React.FC<{ size?: number; strokeWidth?: number; color?: string }>;
  /**
   * Nombre de notifications à afficher en pastille.
   * 0 ou undefined = pas de pastille.
   * TODO : brancher sur un store Zustand (notificationsStore)
   */
  badge?:    number;
}

// ── Configuration des onglets ──────────────────────────────

const NAV_ITEMS: NavItem[] = [
  {
    href:  "/accueil",
    label: "Accueil",
    icon:  Home,
    badge: 2, // TODO: notifications non lues depuis notificationsStore
  },
  {
    href:  "/ma-cotisation",
    label: "Cotisation",
    icon:  CreditCard,
  },
  {
    href:  "/transparence",
    label: "Caisse",
    icon:  Eye,
  },
  {
    href:  "/reunions",
    label: "Réunions",
    icon:  CalendarDays,
  },
  {
    href:  "/profil",
    label: "Profil",
    icon:  CircleUser,
  },
];

// ── Composant ──────────────────────────────────────────────

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation principale"
      style={{
        /*
         * Positionnement fixe en bas de l'écran.
         * z-index élevé pour passer au-dessus du contenu scrollable.
         */
        position:   "fixed",
        bottom:     0,
        left:       0,
        right:      0,
        zIndex:     100,

        /*
         * Fond blanc avec légère transparence + blur (effet verre)
         * Fallback : fond blanc opaque si backdrop-filter non supporté
         */
        background:    "rgba(253, 247, 242, 0.95)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",

        /* Bordure supérieure subtile */
        borderTop: "1px solid rgba(234, 217, 196, 0.8)",

        /* Ombre douce vers le bas (remontant) */
        boxShadow: "0 -4px 20px rgba(74, 44, 26, 0.08)",

        /*
         * Padding bottom = safe area iOS (home indicator)
         * Sur Android et desktop = 0
         */
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <ul
        style={{
          display:        "flex",
          alignItems:     "stretch",
          justifyContent: "space-around",
          margin:         0,
          padding:        "0 4px",
          listStyle:      "none",
          height:         64,
        }}
      >
        {NAV_ITEMS.map((item) => {
          /*
           * Détection de l'onglet actif :
           * - Exact match pour /accueil
           * - startsWith pour les routes avec sous-pages (ex: /reunions/[id])
           */
          const isActive =
            item.href === "/accueil"
              ? pathname === "/accueil"
              : pathname.startsWith(item.href);

          const IconComponent = item.icon;

          return (
            <li key={item.href} style={{ flex: 1 }}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                style={{
                  /*
                   * Bouton tab : flex colonne centré,
                   * prend toute la hauteur du nav
                   */
                  display:        "flex",
                  flexDirection:  "column",
                  alignItems:     "center",
                  justifyContent: "center",
                  gap:            3,
                  height:         "100%",
                  padding:        "4px 2px",
                  textDecoration: "none",
                  position:       "relative",

                  /* Transition douce sur l'état actif */
                  transition: "all 0.2s ease",
                }}
              >
                {/*
                 * Indicateur actif : pilule colorée derrière l'icône
                 * Visible uniquement sur l'onglet actif
                 */}
                {isActive && (
                  <span
                    aria-hidden
                    style={{
                      position:     "absolute",
                      top:          8,
                      left:         "50%",
                      transform:    "translateX(-50%)",
                      width:        40,
                      height:       28,
                      background:   "rgba(232, 137, 106, 0.12)",
                      borderRadius: 10,
                    }}
                  />
                )}

                {/* Zone icône + pastille notification */}
                <span style={{ position: "relative" }}>
                  <IconComponent
                    size={22}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    color={isActive ? "#E8896A" : "#B89A88"}
                  />

                  {/*
                   * Pastille notification (badge)
                   * Affichée seulement si badge > 0
                   */}
                  {!!item.badge && item.badge > 0 && (
                    <span
                      aria-label={`${item.badge} notifications`}
                      style={{
                        position:       "absolute",
                        top:            -5,
                        right:          -6,
                        minWidth:       16,
                        height:         16,
                        background:     "#9B2335",
                        color:          "#FFFFFF",
                        fontSize:       "0.6rem",
                        fontWeight:     700,
                        fontFamily:     "var(--font-body, sans-serif)",
                        borderRadius:   99,
                        display:        "flex",
                        alignItems:     "center",
                        justifyContent: "center",
                        padding:        "0 4px",
                        border:         "1.5px solid var(--creme, #FBF7F2)",
                      }}
                    >
                      {item.badge > 9 ? "9+" : item.badge}
                    </span>
                  )}
                </span>

                {/* Label onglet */}
                <span
                  style={{
                    fontFamily:    "var(--font-body, 'DM Sans', sans-serif)",
                    fontSize:      "0.62rem",
                    fontWeight:    isActive ? 700 : 500,
                    color:         isActive ? "#E8896A" : "#B89A88",
                    letterSpacing: isActive ? "0.1px" : "0",
                    transition:    "all 0.2s ease",
                  }}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}