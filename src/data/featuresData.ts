import { SITE, SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

export const SUBDOMAIN_URL_MAP = {
  [stripProtocol(SITE_LINK.landingUrl)]: SITE_LINK.landingUrl,
  [stripProtocol(SITE_LINK.docsUrl)]: SITE_LINK.docsUrl,
  [stripProtocol(SITE_LINK.aiUrl)]: SITE_LINK.aiUrl,
  [stripProtocol(SITE_LINK.arcadeUrl)]: SITE_LINK.arcadeUrl,
  [stripProtocol(SITE_LINK.shortUrl)]: SITE_LINK.shortUrl,
  [stripProtocol(SITE_LINK.studentUrl)]: SITE_LINK.studentUrl,
  [stripProtocol(SITE_LINK.instructorUrl)]: SITE_LINK.instructorUrl,
} as const;

export type FeatureStatus = "under-consideration" | "in-progress" | "in-beta" | "completed";

export type FeatureCategory =
  | "Impression & PAO"
  | "Formations"
  | "IA & Outils"
  | "Gamification"
  | "Infrastructure";

export const CATEGORIES: FeatureCategory[] = [
  "Impression & PAO",
  "Formations",
  "IA & Outils",
  "Gamification",
  "Infrastructure",
];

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

export interface Milestone {
  id: string;
  title: string;
  date: string;
  subdomain: Subdomain;
  type: "beta" | "release" | "workshop";
}

export const milestones: Milestone[] = [
  {
    id: "ms-1",
    title: "Ouverture bêta - Assistant prépresse IA",
    date: "2026-02-02",
    subdomain: stripProtocol(SITE_LINK.aiUrl),
    type: "beta",
  },
  {
    id: "ms-2",
    title: "Atelier live - Colorimétrie CMJN",
    date: "2026-03-11",
    subdomain: stripProtocol(SITE_LINK.instructorUrl),
    type: "workshop",
  },
  {
    id: "ms-3",
    title: "Release majeure v2.0 écosystème",
    date: "2026-05-20",
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    type: "release",
  },
  {
    id: "ms-4",
    title: "Bêta publique - Espace client",
    date: "2026-06-15",
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    type: "beta",
  },
  {
    id: "ms-5",
    title: "Atelier live - Grands formats & bâches",
    date: "2026-09-24",
    subdomain: stripProtocol(SITE_LINK.studentUrl),
    type: "workshop",
  },
  {
    id: "ms-6",
    title: "Release v2.5 - API partenaires",
    date: "2026-11-30",
    subdomain: stripProtocol(SITE_LINK.docsUrl),
    type: "release",
  },
];

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  items: { type: "new" | "improved" | "fixed"; text: string }[];
}

export const changelog: ChangelogEntry[] = [
  {
    version: "v2.0",
    date: "2026-01-28",
    title: "Refonte de l'écosystème",
    items: [
      { type: "new", text: "Nouvelle documentation technique avec recherche instantanée." },
      { type: "new", text: `Raccourcisseur de liens ${stripProtocol(SITE_LINK.shortUrl)} avec QR codes.` },
      { type: "improved", text: "Navigation unifiée entre tous les sous-domaines." },
      { type: "fixed", text: "Correction des exports PDF en profil CMJN sur Safari." },
    ],
  },
  {
    version: "v1.6",
    date: "2025-12-10",
    title: "Arcade & gamification",
    items: [
      { type: "new", text: `Classements hebdomadaires sur ${stripProtocol(SITE_LINK.arcadeUrl)}.` },
      { type: "improved", text: "Temps de chargement des mini-jeux réduit de 40%." },
      { type: "fixed", text: "Scores non enregistrés lors d'une déconnexion réseau." },
    ],
  },
  {
    version: "v1.2",
    date: "2025-10-02",
    title: "Espace apprenant",
    items: [
      { type: "new", text: "Suivi de progression par module pour les apprenants." },
      { type: "improved", text: "Lecteur vidéo avec reprise automatique." },
      { type: "fixed", text: "Attestations générées avec une date erronée." },
    ],
  },
  {
    version: "v1.0",
    date: "2025-07-15",
    title: "Lancement de la plateforme",
    items: [
      { type: "new", text: `Mise en ligne du site vitrine ${SITE.name}.` },
      { type: "new", text: "Catalogue des services d'impression et de formation." },
    ],
  },
];

export interface ServiceStatus {
  subdomain: Subdomain;
  label: string;
  uptime: number;
  state: "operational" | "degraded" | "maintenance";
  responseMs: number;
  history: number[];
}

export const services: ServiceStatus[] = [
  {
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    label: "Site principal",
    uptime: 99.98,
    state: "operational",
    responseMs: 182,
    history: [100, 100, 99.9, 100, 100, 99.97, 100, 100, 100, 99.99, 100, 100, 100, 100],
  },
  {
    subdomain: stripProtocol(SITE_LINK.docsUrl),
    label: "Documentation",
    uptime: 99.95,
    state: "operational",
    responseMs: 148,
    history: [100, 99.8, 100, 100, 100, 100, 99.9, 100, 100, 100, 100, 99.95, 100, 100],
  },
  {
    subdomain: stripProtocol(SITE_LINK.aiUrl),
    label: "Outils IA",
    uptime: 99.42,
    state: "degraded",
    responseMs: 642,
    history: [100, 99.2, 98.4, 100, 99.5, 100, 100, 98.9, 99.6, 100, 99.1, 100, 99.4, 98.7],
  },
  {
    subdomain: stripProtocol(SITE_LINK.arcadeUrl),
    label: "Arcade",
    uptime: 99.87,
    state: "operational",
    responseMs: 214,
    history: [100, 100, 100, 99.6, 100, 100, 100, 99.8, 100, 100, 100, 100, 99.9, 100],
  },
  {
    subdomain: stripProtocol(SITE_LINK.shortUrl),
    label: "Liens courts",
    uptime: 100,
    state: "operational",
    responseMs: 76,
    history: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
  },
  {
    subdomain: stripProtocol(SITE_LINK.studentUrl),
    label: "Espace apprenant",
    uptime: 99.76,
    state: "operational",
    responseMs: 296,
    history: [100, 100, 99.4, 100, 100, 99.8, 100, 100, 99.9, 100, 100, 100, 99.7, 100],
  },
  {
    subdomain: stripProtocol(SITE_LINK.instructorUrl),
    label: "Espace formateur",
    uptime: 98.9,
    state: "maintenance",
    responseMs: 512,
    history: [100, 100, 100, 97.2, 98.1, 99.4, 100, 100, 98.8, 99.2, 100, 100, 99.5, 97.9],
  },
  {
    subdomain: stripProtocol(SITE_LINK.landingUrl),
    label: "Espace client",
    uptime: 99.68,
    state: "operational",
    responseMs: 331,
    history: [100, 99.5, 100, 100, 99.7, 100, 100, 100, 99.6, 100, 100, 99.8, 100, 100],
  },
];

export const comments: Record<string, { author: string; role: string; date: string; text: string }[]> = {
  default: [
    {
      author: "Aïcha K.",
      role: "Cliente pro",
      date: "2026-02-04",
      text: "Fonctionnalité très attendue de notre côté, cela nous ferait gagner un temps fou sur les allers-retours de validation.",
    },
    {
      author: "Rodrigue A.",
      role: "Formateur PAO",
      date: "2026-02-06",
      text: "Pensez à prévoir un export compatible avec nos gabarits internes, c'est le point qui bloque aujourd'hui.",
    },
    {
      author: "Équipe SPC",
      role: "Produit",
      date: "2026-02-09",
      text: "Merci pour les retours. L'export gabarit est bien inscrit au périmètre de la première itération.",
    },
  ],
};

export const updatesTimeline = [
  { date: "2026-02-09", text: "Périmètre validé avec l'équipe atelier." },
  { date: "2026-01-27", text: "Maquettes UI finalisées et revues." },
  { date: "2026-01-12", text: "Étude de faisabilité technique terminée." },
];
