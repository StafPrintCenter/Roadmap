import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { RoadmapShell } from "@/components/RoadmapShell";
import { ProgressBar, StatusBadge, SubdomainTag } from "@/components/roadmap/FeatureBits";
import { STATUS_META, STATUS_ORDER, SUBDOMAINS } from "@/data/featuresData";
import { statsForSubdomain } from "@/lib/roadmap-utils";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site";

const PAGE_TITLE = `Comparatif des plateformes - ${SITE.tool} | ${SITE.name}`;
const PAGE_DESC = `Comparez côte à côte l'avancement, les votes et les échéances des plateformes de l'écosystème ${SITE.name}.`;

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Comparatif des plateformes — SPC Roadmap" },
      {
        name: "description",
        content:
          "Comparez côte à côte l'avancement, les votes et les échéances des plateformes de l'écosystème STAF PRINT CENTER.",
      },
      { property: "og:title", content: "Comparatif des plateformes — SPC Roadmap" },
      {
        property: "og:description",
        content:
          "Avancement, backlog, votes et prochaines livraisons comparés par sous-domaine STAF PRINT CENTER.",
      },
    ],
  }),
  component: ComparePage,
});

const fmt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "—";

function ComparePage() {
  const [selected, setSelected] = useState<string[]>(SUBDOMAINS.slice(0, 3));

  const toggle = (s: string) =>
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : prev.length >= 4 ? prev : [...prev, s],
    );

  const stats = useMemo(() => selected.map(statsForSubdomain), [selected]);
  const maxUpvotes = Math.max(1, ...stats.map((s) => s.upvotes));

  return (
    <RoadmapShell>
      <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <h2 className="font-display text-sm font-bold">Sélectionnez jusqu'à 4 plateformes</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUBDOMAINS.map((s) => {
            const on = selected.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggle(s)}
                aria-pressed={on}
                className={cn(
                  "rounded-xl border px-3 py-2 font-mono text-[11px] transition-colors",
                  on
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </section>

      {stats.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          Choisissez au moins une plateforme pour lancer la comparaison.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[42rem] border-collapse text-sm">
            <thead>
              <tr className="bg-surface/70">
                <th className="w-40 px-4 py-3 text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Critère
                </th>
                {stats.map((s) => (
                  <th key={s.subdomain} className="px-4 py-3 text-left">
                    <SubdomainTag value={s.subdomain} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="Fonctionnalités">
                {stats.map((s) => (
                  <Cell key={s.subdomain}>
                    <span className="font-display text-xl font-bold">{s.total}</span>
                    {s.newCount > 0 && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-md bg-primary/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-primary">
                        <Sparkles className="size-2.5" /> {s.newCount} nouveau
                      </span>
                    )}
                  </Cell>
                ))}
              </Row>

              <Row label="Avancement moyen">
                {stats.map((s) => (
                  <Cell key={s.subdomain}>
                    <div className="flex items-center gap-2">
                      <span className="w-10 font-mono text-xs">{s.avgProgress}%</span>
                      <div className="min-w-24 flex-1">
                        <ProgressBar value={s.avgProgress} status="in-progress" />
                      </div>
                    </div>
                  </Cell>
                ))}
              </Row>

              <Row label="Votes cumulés">
                {stats.map((s) => (
                  <Cell key={s.subdomain}>
                    <span className="font-mono text-xs font-semibold">{s.upvotes}</span>
                    <div className="mt-1.5 h-1.5 w-full max-w-40 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${(s.upvotes / maxUpvotes) * 100}%` }}
                      />
                    </div>
                  </Cell>
                ))}
              </Row>

              {STATUS_ORDER.map((st) => (
                <Row key={st} label={`${STATUS_META[st].emoji} ${STATUS_META[st].label}`}>
                  {stats.map((s) => (
                    <Cell key={s.subdomain}>
                      <span className="font-mono text-xs">{s.byStatus[st]}</span>
                    </Cell>
                  ))}
                </Row>
              ))}

              <Row label="Jalons planifiés">
                {stats.map((s) => (
                  <Cell key={s.subdomain}>
                    <span className="font-mono text-xs">{s.milestones}</span>
                  </Cell>
                ))}
              </Row>

              <Row label="Prochaine livraison">
                {stats.map((s) => (
                  <Cell key={s.subdomain}>
                    <span className="font-mono text-xs">{fmt(s.nextRelease)}</span>
                  </Cell>
                ))}
              </Row>

              <Row label="Plus demandée">
                {stats.map((s) => (
                  <Cell key={s.subdomain}>
                    {s.topFeature ? (
                      <Link
                        to="/features/$featureId"
                        params={{ featureId: s.topFeature.id }}
                        className="group inline-flex max-w-56 items-start gap-1 text-left"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold leading-snug group-hover:text-primary">
                            {s.topFeature.title}
                          </span>
                          <StatusBadge status={s.topFeature.status} className="mt-1" />
                        </span>
                        <ArrowUpRight className="mt-0.5 size-3 shrink-0 text-muted-foreground" />
                      </Link>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </Cell>
                ))}
              </Row>
            </tbody>
          </table>
        </div>
      )}
    </RoadmapShell>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr className="border-t border-border">
      <th className="bg-surface/40 px-4 py-3 text-left align-top text-xs font-semibold text-muted-foreground">
        {label}
      </th>
      {children}
    </tr>
  );
}

function Cell({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-3 align-top">{children}</td>;
}
