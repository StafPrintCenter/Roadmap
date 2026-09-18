import type { FeatureStatus, FeatureCategory, Quarter, Subdomain } from "./types";
import { SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

const SUBDOMAIN_URL_MAP = {
  [stripProtocol(SITE_LINK.landingUrl)]: SITE_LINK.landingUrl,
  [stripProtocol(SITE_LINK.docsUrl)]: SITE_LINK.docsUrl,
  [stripProtocol(SITE_LINK.aiUrl)]: SITE_LINK.aiUrl,
  [stripProtocol(SITE_LINK.arcadeUrl)]: SITE_LINK.arcadeUrl,
  [stripProtocol(SITE_LINK.shortUrl)]: SITE_LINK.shortUrl,
  [stripProtocol(SITE_LINK.studentUrl)]: SITE_LINK.studentUrl,
  [stripProtocol(SITE_LINK.instructorUrl)]: SITE_LINK.instructorUrl,
} as const;

export const SUBDOMAINS: Subdomain[] = Object.keys(SUBDOMAIN_URL_MAP);

export const CATEGORIES: FeatureCategory[] = [
  "Impression & PAO",
  "Formations",
  "IA & Outils",
  "Gamification",
  "Infrastructure",
];

export const STATUS_ORDER: FeatureStatus[] = [
  "under-consideration",
  "in-progress",
  "in-beta",
  "completed",
];

export const QUARTERS: Quarter[] = [
  "Q1 2026",
  "Q2 2026",
  "Q3 2026",
  "Q4 2026"
];

export const STATUS_META: Record<
  FeatureStatus,
  { label: string; emoji: string; color: string; soft: string; text: string }
> = {
  "under-consideration": {
    label: "Sous Étude", emoji: "💡",
    color: "bg-study", soft: "bg-study-soft", text: "text-study",
  },
  "in-progress": {
    label: "En Développement", emoji: "🛠️",
    color: "bg-dev", soft: "bg-dev-soft", text: "text-dev",
  },
  "in-beta": {
    label: "En Phase Bêta", emoji: "🧪",
    color: "bg-beta", soft: "bg-beta-soft", text: "text-beta",
  },
  completed: {
    label: "Déployé", emoji: "✅",
    color: "bg-done", soft: "bg-done-soft", text: "text-done",
  },
};

export const updatesTimeline = [
  { date: "2026-02-09", text: "Périmètre validé avec l'équipe atelier." },
  { date: "2026-01-27", text: "Maquettes UI finalisées et revues." },
  { date: "2026-01-12", text: "Étude de faisabilité technique terminée." },
];
