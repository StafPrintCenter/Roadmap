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
