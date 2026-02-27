/**
 * ============================================================
 * PAGE — app/(membre)/accueil/page.tsx
 * ============================================================
 *
 * Page d'accueil principale de l'espace membre.
 * Premier écran vu après connexion et onboarding.
 *
 * Sections affichées :
 *   1. TopBar         — Bonjour [prénom] + cloche
 *   2. Carte cotisation  — Statut du mois en cours
 *   3. Prochaine réunion — Aperçu compact
 *   4. Projets en cours  — 2 cartes projets village
 *   5. Annonces récentes — 3 dernières annonces
 *
 * Données : toutes statiques pour l'instant.
 * TODO : remplacer par hooks Firebase (useAuth, useCotisations,
 *        useReunions, useProjets, useAnnonces)
 *
 * Rendu : Server Component (pas de "use client")
 * Le TopBar et CotisationStatusCard sont des Client Components
 * ============================================================
 */

import TopBar              from "@/components/membre/TopBar";
import CotisationStatusCard from "@/components/membre/CotisationStatusCard";
import ReunionCard         from "@/components/membre/ReunionCard";
import SectionHeader       from "@/components/ui/SectionHeader";
import StatCard            from "@/components/ui/StatCard";
import {
  Megaphone,     // Annonces
  Building2,     // Projets construction
  PartyPopper,   // Projets cérémonies
  TrendingUp,    // Stats
  Users,         // Membres
} from "lucide-react";

// ── Metadata ───────────────────────────────────────────────
export const metadata = {
  title: "Accueil",
};

// ── Données statiques (remplacer par Firebase) ─────────────

/** TODO: remplacer par useAuth().profil */
const MEMBRE_STATIQUE = {
  prenom:       "Kouassi",
  nom:          "Jean",
  initiales:    "KJ",
};

/** TODO: remplacer par useCotisations().current */
const COTISATION_STATIQUE = {
  montantDu:          50_000,
  montantPaye:        25_000,
  periode:            "Mars 2024",
  prochainEcheance:   "2024-04-01",
};

/** TODO: remplacer par useReunions().prochaine */
const PROCHAINE_REUNION_STATIQUE = {
  id:          "reunion-001",
  titre:       "Assemblée Générale Mars",
  type:        "AG" as const,
  dateReunion: "2024-03-15T15:00:00",
  lieu:        "Village de Koungo, Salle commune",
  statut:      "planifiee" as const,
  nbPresents:  undefined,
  hasCR:       false,
};

/** TODO: remplacer par useProjets().encours */
const PROJETS_STATIQUES = [
  {
    id:           "projet-001",
    titre:        "Construction salle polyvalente",
    type:         "construction" as const,
    avancement:   65,
    budgetTotal:  5_000_000,
    budgetCollecte:3_250_000,
    couleur:      "#6B1F2A",
  },
  {
    id:           "projet-002",
    titre:        "Fête des récoltes 2024",
    type:         "ceremonie" as const,
    avancement:   30,
    budgetTotal:  800_000,
    budgetCollecte:240_000,
    couleur:      "#C0750A",
  },
];

/** TODO: remplacer par useAnnonces().recentes */
const ANNONCES_STATIQUES = [
  {
    id:      "ann-001",
    type:    "INFO" as const,
    titre:   "Réunion de préparation des récoltes",
    extrait: "La réunion se tiendra au village le 15 mars à 15h.",
    il_y_a:  "il y a 2h",
    couleur: "#1A5C8B",
  },
  {
    id:      "ann-002",
    type:    "URGENT" as const,
    titre:   "Collecte d'urgence — famille Assi",
    extrait: "Une collecte spéciale est organisée pour soutenir la famille Assi suite au décès.",
    il_y_a:  "il y a 1j",
    couleur: "#9B2335",
  },
  {
    id:      "ann-003",
    type:    "INFO" as const,
    titre:   "Mise à jour des cotisations Q1",
    extrait: "Le trésorier a finalisé les comptes du premier trimestre.",
    il_y_a:  "il y a 3j",
    couleur: "#2E7D52",
  },
];

// ── Helpers ────────────────────────────────────────────────

function formatCFA(montant: number): string {
  return new Intl.NumberFormat("fr-FR").format(montant) + " F";
}

// ── Page ───────────────────────────────────────────────────

export default function AccueilPage() {
  return (
    <>
      {/* ── Top Bar ─────────────────────────────────────── */}
      <TopBar
        titre={`Bonjour, ${MEMBRE_STATIQUE.prenom}`}
        sousTitre="Voici l'état de ta famille aujourd'hui"
        variante="default"
        avatarInitiales={MEMBRE_STATIQUE.initiales}
        notifCount={2}
      />

      {/* ── Contenu principal ───────────────────────────── */}
      <div
        style={{
          padding: "20px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {/* ── SECTION 1 : Cotisation du mois ────────────── */}
        <section>
          <SectionHeader
            titre="Ma cotisation"
            actionLabel="Historique"
            actionHref="/ma-cotisation"
            couleur="#E8896A"
          />

          {/*
           * Carte principale cotisation.
           * onPayer sera branché sur un modal ou lien /ma-cotisation
           * TODO: brancher useRouter + modal de signalement paiement
           */}
          <CotisationStatusCard
            montantDu={COTISATION_STATIQUE.montantDu}
            montantPaye={COTISATION_STATIQUE.montantPaye}
            periode={COTISATION_STATIQUE.periode}
            prochainEcheance={COTISATION_STATIQUE.prochainEcheance}
          />
        </section>

        {/* ── SECTION 2 : Prochaine réunion ─────────────── */}
        <section>
          <SectionHeader
            titre="Prochaine réunion"
            actionLabel="Toutes"
            actionHref="/reunions"
            couleur="#6B1F2A"
          />

          <ReunionCard
            {...PROCHAINE_REUNION_STATIQUE}
            compact={false}
          />
        </section>

        {/* ── SECTION 3 : Projets village en cours ──────── */}
        <section>
          <SectionHeader
            titre="Projets au village"
            actionLabel="Voir tout"
            actionHref="/projets"
            couleur="#C0750A"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PROJETS_STATIQUES.map((projet) => (
              <div
                key={projet.id}
                style={{
                  background:   "#FFFFFF",
                  borderRadius: 16,
                  padding:      "14px 16px",
                  border:       "1px solid rgba(234,217,196,0.8)",
                  boxShadow:    "0 1px 6px rgba(74,44,26,0.05)",
                }}
              >
                {/* En-tête projet */}
                <div
                  style={{
                    display:        "flex",
                    alignItems:     "flex-start",
                    justifyContent: "space-between",
                    marginBottom:   10,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {/* Icône selon type */}
                    <div
                      style={{
                        width:          36,
                        height:         36,
                        borderRadius:   10,
                        background:     `${projet.couleur}12`,
                        display:        "flex",
                        alignItems:     "center",
                        justifyContent: "center",
                      }}
                    >
                      {projet.type === "construction" ? (
                        <Building2 size={18} strokeWidth={1.8} color={projet.couleur} />
                      ) : (
                        <PartyPopper size={18} strokeWidth={1.8} color={projet.couleur} />
                      )}
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-body, sans-serif)",
                          fontSize:   "0.85rem",
                          fontWeight: 700,
                          color:      "#3A1F10",
                          margin:     0,
                        }}
                      >
                        {projet.titre}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-body, sans-serif)",
                          fontSize:   "0.7rem",
                          color:      "#B89A88",
                          margin:     "2px 0 0",
                        }}
                      >
                        {formatCFA(projet.budgetCollecte)} collectés sur{" "}
                        {formatCFA(projet.budgetTotal)}
                      </p>
                    </div>
                  </div>

                  {/* Pourcentage */}
                  <span
                    style={{
                      fontFamily:  "var(--font-body, sans-serif)",
                      fontSize:    "0.78rem",
                      fontWeight:  700,
                      color:       projet.couleur,
                      background:  `${projet.couleur}12`,
                      padding:     "3px 8px",
                      borderRadius:99,
                    }}
                  >
                    {projet.avancement}%
                  </span>
                </div>

                {/* Barre avancement */}
                <div
                  style={{
                    height:       6,
                    background:   `${projet.couleur}15`,
                    borderRadius: 99,
                    overflow:     "hidden",
                  }}
                >
                  <div
                    style={{
                      height:       "100%",
                      width:        `${projet.avancement}%`,
                      background:   projet.couleur,
                      borderRadius: 99,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION 4 : Annonces récentes ─────────────── */}
        <section>
          <SectionHeader
            titre="Annonces"
            actionLabel="Toutes"
            actionHref="/annonces"
            couleur="#1A5C8B"
            icone={Megaphone}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ANNONCES_STATIQUES.map((annonce) => (
              <div
                key={annonce.id}
                style={{
                  background:   "#FFFFFF",
                  borderRadius: 14,
                  padding:      "12px 14px",
                  border:       "1px solid rgba(234,217,196,0.7)",
                  borderLeft:   `3px solid ${annonce.couleur}`,
                  boxShadow:    "0 1px 6px rgba(74,44,26,0.04)",
                }}
              >
                <div
                  style={{
                    display:        "flex",
                    justifyContent: "space-between",
                    alignItems:     "flex-start",
                    gap:            8,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-body, sans-serif)",
                      fontSize:   "0.83rem",
                      fontWeight: 700,
                      color:      "#3A1F10",
                      margin:     0,
                      flex:       1,
                      lineHeight: 1.3,
                    }}
                  >
                    {annonce.titre}
                  </p>
                  <span
                    style={{
                      fontFamily: "var(--font-body, sans-serif)",
                      fontSize:   "0.65rem",
                      color:      "#C8B8A8",
                      flexShrink: 0,
                      marginTop:  2,
                    }}
                  >
                    {annonce.il_y_a}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily:   "var(--font-body, sans-serif)",
                    fontSize:     "0.75rem",
                    color:        "#8B6A58",
                    margin:       "5px 0 0",
                    lineHeight:   1.5,
                    display:      "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow:     "hidden",
                  }}
                >
                  {annonce.extrait}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/*
         * Espace bas supplémentaire pour que le dernier élément
         * ne soit pas caché par la BottomNav
         */}
        <div style={{ height: 8 }} aria-hidden />
      </div>
    </>
  );
}