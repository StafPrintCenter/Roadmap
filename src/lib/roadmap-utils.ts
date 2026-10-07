import { roadmapFeatures, milestones, type RoadmapFeature, type Milestone } from "@/data";
import { SITE, SITE_LINK } from "@/data/site";
import { stripProtocol } from "@/lib/domain";

/** Une entrée est "nouvelle" si elle a été ajoutée au backlog il y a moins de 30 jours. */
export const NEW_WINDOW_DAYS = 30;

export function isNew(date?: string, windowDays = NEW_WINDOW_DAYS): boolean {
  if (!date) return false;
  const t = new Date(date).getTime();
  if (Number.isNaN(t)) return false;
  const diff = Date.now() - t;
  return diff >= 0 && diff <= windowDays * 24 * 60 * 60 * 1000;
}

export function isNewFeature(f: RoadmapFeature): boolean {
  return isNew(f.addedAt);
}

/* ---------------------------------- ICS ---------------------------------- */

const pad = (n: number) => String(n).padStart(2, "0");
const icsDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
};
const nextDay = (iso: string) => {
  const d = new Date(iso);
  d.setDate(d.getDate() + 1);
  return icsDate(d.toISOString());
};
const escapeICS = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

const fold = (line: string) => {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = " " + rest.slice(74);
  }
  out.push(rest);
  return out.join("\r\n");
};

export function buildICS(
  items: RoadmapFeature[],
  marks: Milestone[] = [],
  calendarName = "SPC Roadmap",
): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//STAF PRINT CENTER//SPC Roadmap//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeICS(calendarName)}`,
  ];

  const push = (uid: string, date: string, title: string, description: string) => {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${uid}@${stripProtocol(SITE_LINK.roadmapUrl)}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(date)}`,
      `DTEND;VALUE=DATE:${nextDay(date)}`,
      fold(`SUMMARY:${escapeICS(title)}`),
      fold(`DESCRIPTION:${escapeICS(description)}`),
      "END:VEVENT",
    );
  };

  items.forEach((f) =>
    push(
      f.id,
      f.targetReleaseDate,
      `🚀 ${f.title}`,
      `${f.subdomain} - ${f.category}\n${f.description}\nhttps://roadmap.stafprint.com/features/${f.id}`,
    ),
  );
  marks.forEach((m) => push(m.id, m.date, `📌 ${m.title}`, m.subdomain));

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadICS(filename: string, content: string) {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ------------------------------ Comparatif ------------------------------- */

export interface SubdomainStats {
  subdomain: string;
  total: number;
  byStatus: Record<RoadmapFeature["status"], number>;
  avgProgress: number;
  upvotes: number;
  milestones: number;
  nextRelease: string | null;
  newCount: number;
  topFeature: RoadmapFeature | null;
}

export function statsForSubdomain(subdomain: string): SubdomainStats {
  const items = roadmapFeatures.filter((f) => f.subdomain === subdomain);
  const byStatus = {
    "under-consideration": 0,
    "in-progress": 0,
    "in-beta": 0,
    completed: 0,
  } as Record<RoadmapFeature["status"], number>;
  items.forEach((f) => {
    byStatus[f.status] += 1;
  });
  const sortedByDate = [...items].sort(
    (a, b) => +new Date(a.targetReleaseDate) - +new Date(b.targetReleaseDate),
  );
  const upcoming = sortedByDate.find((f) => f.status !== "completed") ?? sortedByDate[0] ?? null;
  const top = [...items].sort((a, b) => b.upvotes - a.upvotes)[0] ?? null;

  return {
    subdomain,
    total: items.length,
    byStatus,
    avgProgress: items.length
      ? Math.round(items.reduce((s, f) => s + f.progressPercentage, 0) / items.length)
      : 0,
    upvotes: items.reduce((s, f) => s + f.upvotes, 0),
    milestones: milestones.filter((m) => m.subdomain === subdomain).length,
    nextRelease: upcoming ? upcoming.targetReleaseDate : null,
    newCount: items.filter(isNewFeature).length,
    topFeature: top,
  };
}
