import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Banner, csvEscape, downloadText, Empty, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { askMarketAi } from "@/lib/market/ai";
import { evidencePacket, money, strategyDraft } from "@/lib/market/engine";
import { useMarket } from "@/lib/market/store";
import { useDesk } from "@/lib/market/use-desk";

export const Route = createFileRoute("/strategy")({ component: StrategyPage });

function StrategyPage() {
  const { project, analysis, currency, rates } = useDesk();
  const saveStrategy = useMarket((state) => state.saveStrategy);
  const ask = useServerFn(askMarketAi);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="No brief yet" body="Open a project to draft a strategy from its rows." />
      </Shell>
    );
  }
  const sections = strategyDraft(analysis, currency, project.category);

  async function refine() {
    if (!project || !analysis) return;
    setError("");
    setPending(true);
    try {
      const result = await ask({
        data: {
          question:
            "Write a short strategy memo with these sections: product idea, improvements, customer hypothesis, positioning, pricing, differentiation, feature priority, risks, validation. Every number must come from the evidence. If a section is thin, say so.",
          evidence: evidencePacket(analysis, currency, rates, project.provenance),
          history: "",
        },
      });
      if (!result.ok) setError(result.error);
      else saveStrategy(result.text);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "AI request failed.");
    } finally {
      setPending(false);
    }
  }

  function exportCsv() {
    if (!project || !analysis) return;
    const header = ["title", "score", "dissatisfaction", "feature_gap", "pricing", "competitive_gap", "description"];
    const lines = analysis.opportunities.map((item) =>
      [item.title, item.score ?? "", item.parts.dissatisfaction, item.parts.featureGap, item.parts.pricing, item.parts.competitiveGap, item.description]
        .map((value) => csvEscape(value ?? ""))
        .join(","),
    );
    downloadText(`${project.name.replace(/\s+/g, "-").toLowerCase()}-opportunities.csv`, [header.join(","), ...lines].join("\n"));
  }

  return (
    <Shell>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-fg">Strategy brief</h1>
          <p className="mt-1 max-w-3xl text-muted">The sections below are computed from the open project. AI wording is optional and does not add sources.</p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm" onClick={exportCsv}>
            Download opportunities CSV
          </button>
          <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm" onClick={() => window.print()}>
            Print / save PDF
          </button>
          <button type="button" disabled={pending} className="min-h-11 rounded-md bg-accent px-3 text-sm font-semibold text-accent-fg disabled:opacity-60" onClick={() => void refine()}>
            {pending ? "Writing…" : "Refine wording with AI"}
          </button>
        </div>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
      <p className="text-sm text-muted">
        Rates: {rates.source} · {rates.date}. {rates.note} Comparison currency {currency}.
        {analysis.price.avg != null ? ` Average converted price ${money(analysis.price.avg, currency)}.` : ""}
      </p>
      {error ? <p className="text-sm text-bad" role="alert">{error}</p> : null}
      {sections.map((section) => (
        <Panel key={section.heading} title={section.heading}>
          <p className="text-sm">{section.body}</p>
        </Panel>
      ))}
      {project.aiStrategy ? (
        <Panel title="AI wording" note={project.aiStrategyAt ? `Generated ${project.aiStrategyAt.slice(0, 16).replace("T", " ")}. Interpretation only.` : "Interpretation only."}>
          <p className="text-sm whitespace-pre-wrap">{project.aiStrategy}</p>
        </Panel>
      ) : null}
    </Shell>
  );
}
