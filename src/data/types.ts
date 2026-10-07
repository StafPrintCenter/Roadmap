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
  addedAt?: string;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  subdomain: Subdomain;
  type: "beta" | "release" | "workshop";
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  items: { type: "new" | "improved" | "fixed"; text: string }[];
}


export interface ServiceStatus {
  subdomain: Subdomain;
  label: string;
  uptime: number;
  state: "operational" | "degraded" | "maintenance";
  responseMs: number;
  history: number[];
}
