import type { Milestone } from "./types";
import { SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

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
