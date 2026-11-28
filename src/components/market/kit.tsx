import { type ReactNode } from "react";
import { useMarket } from "@/lib/market/store";
import type { DataMode } from "@/lib/market/types";
import { cn } from "@/lib/utils";

export function Panel({
  title,
  note,
  children,
  className,
}: {
  title?: string;
  note?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-lg border border-border bg-surface p-4", className)}>
      {title ? <h2 className="font-display text-xl text-fg">{title}</h2> : null}
      {note ? <p className="mt-1 text-sm text-muted">{note}</p> : null}
      <div className={title || note ? "mt-3" : undefined}>{children}</div>
    </section>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-4 py-3">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl tabular-nums text-fg">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

export function Banner({ mode, text }: { mode: DataMode; text: string }) {
  if (mode === "demonstration") {
    return (
      <span
        className="inline-flex w-fit items-center rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted"
        role="note"
      >
        Demo data
      </span>
    );
  }

  const label =
    mode === "web_research" ? "Web research. " : "Imported file. ";
  return (
    <p className="rounded-lg border border-warn bg-warn-bg px-3 py-2 text-sm text-fg" role="note">
      <strong className="font-semibold">{label}</strong>
      {text}
    </p>
  );
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <Panel>
      <h2 className="font-display text-2xl text-fg">{title}</h2>
      <p className="mt-2 max-w-xl text-muted">{body}</p>
    </Panel>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-fg">
      {label}
      {children}
    </label>
  );
}

export const controlClass =
  "min-h-11 rounded-md border border-border bg-bg px-3 text-sm font-normal text-fg outline-none";

export function ChartFrame({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <Panel title={title} note={note}>
      <div className="h-64 w-full">{children}</div>
    </Panel>
  );
}

export function FiltersBar() {
  const { project } = useDeskSafe();
  const filters = useMarket((state) => state.filters);
  const setFilters = useMarket((state) => state.setFilters);
  if (!project) return null;
  const markets = [...new Set(project.products.map((product) => product.market))];
  const competitors = [...new Set(project.products.map((product) => product.competitor))];
  return (
    <div className="no-print flex flex-wrap gap-3">
      <Field label="Market">
        <select
          className={controlClass}
          value={filters.market}
          onChange={(event) => setFilters({ market: event.target.value })}
        >
          <option>All</option>
          {markets.map((market) => (
            <option key={market}>{market}</option>
          ))}
        </select>
      </Field>
      <Field label="Competitor">
        <select
          className={controlClass}
          value={filters.competitor}
          onChange={(event) => setFilters({ competitor: event.target.value })}
        >
          <option>All</option>
          {competitors.map((competitor) => (
            <option key={competitor}>{competitor}</option>
          ))}
        </select>
      </Field>
    </div>
  );
}

function useDeskSafe() {
  const projects = useMarket((state) => state.projects);
  const activeId = useMarket((state) => state.activeId);
  return { project: projects.find((item) => item.id === activeId) ?? null };
}

export function ScoreBits({
  parts,
  score,
}: {
  parts: { dissatisfaction: number; featureGap: number; pricing: number; competitiveGap: number };
  score: number | null;
}) {
  const rows = [
    ["Dissatisfaction", parts.dissatisfaction],
    ["Feature gap", parts.featureGap],
    ["Pricing", parts.pricing],
    ["Competitive gap", parts.competitiveGap],
  ] as const;
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label}>
          <div className="flex justify-between text-xs text-muted">
            <span>{label}</span>
            <span className="tabular-nums">{value}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full bg-primary" style={{ width: `${value}%` }} />
          </div>
        </div>
      ))}
      <p className="text-sm text-muted sm:col-span-2">
        Overall {score ?? "not scored"}. Weights are in Settings. A zero means that component had no supporting slice, not that the market is fine.
      </p>
    </div>
  );
}

export function downloadText(filename: string, text: string, mime = "text/csv") {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function csvEscape(value: string | number) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}
