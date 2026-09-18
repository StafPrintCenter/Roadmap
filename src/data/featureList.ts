import { SITE, SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

// Dynamic Subdomain Resolution strictly derived from SITE_LINK
export const SUBDOMAIN_URL_MAP = {
  [stripProtocol(SITE_LINK.landingUrl)]: SITE_LINK.landingUrl,
  [stripProtocol(SITE_LINK.docsUrl)]: SITE_LINK.docsUrl,
  [stripProtocol(SITE_LINK.aiUrl)]: SITE_LINK.aiUrl,
  [stripProtocol(SITE_LINK.arcadeUrl)]: SITE_LINK.arcadeUrl,
  [stripProtocol(SITE_LINK.shortUrl)]: SITE_LINK.shortUrl,
  [stripProtocol(SITE_LINK.studentUrl)]: SITE_LINK.studentUrl,
  [stripProtocol(SITE_LINK.instructorUrl)]: SITE_LINK.instructorUrl,
} as const;

export type SubdomainKey = keyof typeof SUBDOMAIN_URL_MAP;

export type Subdomain = string;

export type FeatureStatus = "under-consideration" | "in-progress" | "in-beta" | "completed";

export type FeatureCategory =
  | "Impression & PAO"
  | "Formations"
  | "IA & Outils"
  | "Gamification"
  | "Infrastructure";

export type Quarter = "Q1 2026" | "Q2 2026" | "Q3 2026" | "Q4 2026";

export interface RoadmapFeature {
  id: string;
  title: string;
  description: string;
  subdomain: Subdomain;
  status: FeatureStatus;
  category: FeatureCategory;
  upvotes: number;
  progressPercentage: number;
  targetReleaseDate: string; // ISO string pour le calendrier
  quarter: Quarter;
}

export const SUBDOMAINS: Subdomain[] = Object.keys(SUBDOMAIN_URL_MAP);

export const CATEGORIES: FeatureCategory[] = [
  "Impression & PAO",
  "Formations",
  "IA & Outils",
  "Gamification",
  "Infrastructure",
];

export const QUARTERS: Quarter[] = ["Q1 2026", "Q2 2026", "Q3 2026", "Q4 2026"];

export const STATUS_META: Record<
  FeatureStatus,
  { label: string; emoji: string; color: string; soft: string; text: string }
> = {
  "under-consideration": {
    label: "Sous Étude",
    emoji: "💡",
    color: "bg-study",
    soft: "bg-study-soft",
    text: "text-study",
  },
  "in-progress": {
    label: "En Développement",
    emoji: "🛠️",
    color: "bg-dev",
    soft: "bg-dev-soft",
    text: "text-dev",
  },
  "in-beta": {
    label: "En Phase Bêta",
    emoji: "🧪",
    color: "bg-beta",
    soft: "bg-beta-soft",
    text: "text-beta",
  },
  completed: {
    label: "Déployé",
    emoji: "✅",
    color: "bg-done",
    soft: "bg-done-soft",
    text: "text-done",
  },
};

export const STATUS_ORDER: FeatureStatus[] = [
  "under-consideration",
  "in-progress",
  "in-beta",
  "completed",
];

export const features: RoadmapFeature[] = [
  {
    id: "spc-001",
    title: "Devis d'impression instantané",
    description:
      "Un moteur de calcul temps réel qui estime le coût d'un travail d'impression (format, papier, façonnage, quantité) directement depuis le site vitrine, avec export PDF du devis et envoi automatique par e-mail au client.",
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    status: "in-progress",
    category: "Impression & PAO",
    upvotes: 248,
    progressPercentage: 62,
    targetReleaseDate: "2026-02-18",
    quarter: "Q1 2026",
  },
  {
    id: "spc-002",
    title: "Assistant IA de préparation de fichiers",
    description:
      "Analyse automatique des fichiers envoyés (fonds perdus, profils colorimétriques, résolution) avec correction assistée par IA et rapport de conformité prépresse avant validation du bon à tirer.",
    subdomain: stripProtocol(SITE_LINK.aiUrl),
    status: "in-beta",
    category: "IA & Outils",
    upvotes: 412,
    progressPercentage: 85,
    targetReleaseDate: "2026-03-05",
    quarter: "Q1 2026",
  },
  {
    id: "spc-003",
    title: "Générateur de maquettes IA",
    description:
      "Génération de propositions graphiques (flyers, cartes de visite, bâches) à partir d'un brief textuel, avec déclinaisons éditables exportables vers les outils PAO de l'atelier.",
    subdomain: stripProtocol(SITE_LINK.aiUrl),
    status: "under-consideration",
    category: "IA & Outils",
    upvotes: 331,
    progressPercentage: 8,
    targetReleaseDate: "2026-07-20",
    quarter: "Q3 2026",
  },
  {
    id: "spc-004",
    title: "Parcours certifiants PAO",
    description:
      "Refonte complète des parcours de formation Illustrator / Photoshop / InDesign en modules certifiants, avec évaluations progressives et attestation vérifiable par QR code.",
    subdomain: stripProtocol(SITE_LINK.studentUrl),
    status: "in-progress",
    category: "Formations",
    upvotes: 189,
    progressPercentage: 47,
    targetReleaseDate: "2026-04-12",
    quarter: "Q2 2026",
  },
  {
    id: "spc-005",
    title: "Tableau de bord formateur",
    description:
      "Espace dédié aux instructeurs : suivi de progression des apprenants, planification des sessions, correction des rendus et statistiques d'assiduité par cohorte.",
    subdomain: stripProtocol(SITE_LINK.instructorUrl),
    status: "in-progress",
    category: "Formations",
    upvotes: 154,
    progressPercentage: 38,
    targetReleaseDate: "2026-05-08",
    quarter: "Q2 2026",
  },
  {
    id: "spc-006",
    title: "Arcade : ligue mensuelle",
    description:
      "Classements saisonniers, défis hebdomadaires et badges déblocables sur les mini-jeux de l'arcade, reliés au profil apprenant pour convertir les points en réductions atelier.",
    subdomain: stripProtocol(SITE_LINK.arcadeUrl),
    status: "in-beta",
    category: "Gamification",
    upvotes: 276,
    progressPercentage: 78,
    targetReleaseDate: "2026-03-22",
    quarter: "Q1 2026",
  },
  {
    id: "spc-007",
    title: "Documentation technique v2",
    description:
      "Nouvelle architecture de la documentation : recherche instantanée, guides pas-à-pas illustrés, versionnage des articles et mode hors-ligne pour les équipes en atelier.",
    subdomain: stripProtocol(SITE_LINK.docsUrl),
    status: "completed",
    category: "Infrastructure",
    upvotes: 143,
    progressPercentage: 100,
    targetReleaseDate: "2026-01-15",
    quarter: "Q1 2026",
  },
  {
    id: "spc-008",
    title: "Raccourcisseur de liens go.",
    description:
      "Service interne de liens courts avec statistiques de clics, QR codes personnalisés aux couleurs STAF PRINT et expiration programmée pour les campagnes imprimées.",
    subdomain: stripProtocol(SITE_LINK.shortUrl),
    status: "completed",
    category: "Infrastructure",
    upvotes: 97,
    progressPercentage: 100,
    targetReleaseDate: "2026-01-06",
    quarter: "Q1 2026",
  },
  {
    id: "spc-009",
    title: "Espace client & suivi de commande",
    description:
      "Portail client avec historique des commandes, suivi de production en temps réel (prépresse, impression, façonnage, livraison) et validation des BAT en ligne.",
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    status: "in-progress",
    category: "Impression & PAO",
    upvotes: 365,
    progressPercentage: 55,
    targetReleaseDate: "2026-06-02",
    quarter: "Q2 2026",
  },
  {
    id: "spc-010",
    title: "Paiement mobile intégré",
    description:
      "Encaissement direct via mobile money et carte bancaire depuis l'espace client, avec reçus automatiques et rapprochement comptable exportable.",
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    status: "under-consideration",
    category: "Infrastructure",
    upvotes: 421,
    progressPercentage: 4,
    targetReleaseDate: "2026-10-14",
    quarter: "Q4 2026",
  },
  {
    id: "spc-011",
    title: "Bibliothèque de gabarits imprimables",
    description:
      "Catalogue de gabarits prêts à l'emploi (formats normalisés, gabarits de découpe, chartes) téléchargeables et directement injectables dans une commande.",
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    status: "in-beta",
    category: "Impression & PAO",
    upvotes: 208,
    progressPercentage: 72,
    targetReleaseDate: "2026-04-28",
    quarter: "Q2 2026",
  },
  {
    id: "spc-012",
    title: "Mode hors-ligne apprenant",
    description:
      "Téléchargement des modules de cours pour un suivi sans connexion, avec synchronisation automatique de la progression au retour en ligne.",
    subdomain: stripProtocol(SITE_LINK.studentUrl),
    status: "under-consideration",
    category: "Formations",
    upvotes: 172,
    progressPercentage: 12,
    targetReleaseDate: "2026-09-09",
    quarter: "Q3 2026",
  },
  {
    id: "spc-013",
    title: "Ateliers live & replays",
    description:
      "Diffusion d'ateliers en direct depuis l'atelier d'impression, chat de questions, et mise à disposition des replays chapitrés dans l'espace apprenant.",
    subdomain: stripProtocol(SITE_LINK.instructorUrl),
    status: "under-consideration",
    category: "Formations",
    upvotes: 133,
    progressPercentage: 6,
    targetReleaseDate: "2026-08-18",
    quarter: "Q3 2026",
  },
  {
    id: "spc-014",
    title: "API publique écosystème",
    description:
      "API REST documentée permettant aux partenaires de créer des commandes, suivre la production et récupérer les catalogues produits de l'écosystème STAF PRINT.",
    subdomain: stripProtocol(SITE_LINK.docsUrl),
    status: "under-consideration",
    category: "Infrastructure",
    upvotes: 118,
    progressPercentage: 10,
    targetReleaseDate: "2026-11-25",
    quarter: "Q4 2026",
  },
  {
    id: "spc-015",
    title: "Quêtes d'onboarding gamifiées",
    description:
      "Un parcours de découverte de l'écosystème sous forme de quêtes : premier devis, premier fichier conforme, première formation suivie, récompensés par des points arcade.",
    subdomain: stripProtocol(SITE_LINK.arcadeUrl),
    status: "under-consideration",
    category: "Gamification",
    upvotes: 88,
    progressPercentage: 3,
    targetReleaseDate: "2026-12-08",
    quarter: "Q4 2026",
  },
  {
    id: "spc-016",
    title: "Copilote support IA multilingue",
    description:
      "Assistant conversationnel formé sur la documentation STAF PRINT, capable de répondre en français et en anglais et d'escalader vers un conseiller humain.",
    subdomain: stripProtocol(SITE_LINK.aiUrl),
    status: "in-progress",
    category: "IA & Outils",
    upvotes: 295,
    progressPercentage: 41,
    targetReleaseDate: "2026-06-24",
    quarter: "Q2 2026",
  },
];
