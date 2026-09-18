import { SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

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
