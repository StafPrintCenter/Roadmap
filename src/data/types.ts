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
  targetReleaseDate: string;
  quarter: Quarter;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  subdomain: Subdomain;
  type: "beta" | "release" | "workshop";
}

