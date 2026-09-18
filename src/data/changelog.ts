import { SITE, SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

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
