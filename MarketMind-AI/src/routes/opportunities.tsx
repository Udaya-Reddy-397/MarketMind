import { createFileRoute } from "@tanstack/react-router";
import { Banner, Empty, FiltersBar, Panel, ScoreBits } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { normalizeWeights } from "@/lib/market/engine";
import { useMarket } from "@/lib/market/store";
import { useDesk } from "@/lib/market/use-desk";

export const Route = createFileRoute("/opportunities")({ component: OpportunitiesPage });

function OpportunitiesPage() {
  const { project, analysis } = useDesk();
  const weights = useMarket((state) => state.weights);
  const used = normalizeWeights(weights);
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="No project to score" body="Run a research pass first." />
      </Shell>
    );
  }
  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Market opportunities</h1>
        <p className="mt-1 max-w-3xl text-muted">
          Score = {used.dissatisfaction.toFixed(2)} × dissatisfaction + {used.featureGap.toFixed(2)} × feature gap + {used.pricing.toFixed(2)} × pricing + {used.competitiveGap.toFixed(2)} × competitive gap. Each input is 0–100. This is not a validated prediction of sales.
        </p>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
      <FiltersBar />
      {analysis.opportunityBlock ? (
        <Panel>
          <p role="status">{analysis.opportunityBlock}</p>
        </Panel>
      ) : (
        analysis.opportunities.map((item) => (
          <Panel key={item.id} title={`${item.title} · ${item.score}`}>
            <p className="text-sm">{item.description}</p>
            <div className="mt-3">
              <ScoreBits parts={item.parts} score={item.score} />
            </div>
            <dl className="mt-4 grid gap-3 text-sm">
              <div>
                <dt className="font-medium">Evidence</dt>
                <dd className="mt-1 text-muted">{item.evidence.join(" ") || "No quote stored."}</dd>
              </div>
              <div>
                <dt className="font-medium">Competitors in this lead</dt>
                <dd className="text-muted">{item.competitors.join(", ") || "None singled out."}</dd>
              </div>
              <div>
                <dt className="font-medium">What to change if the evidence holds</dt>
                <dd className="text-muted">{item.improvement}</dd>
              </div>
              <div>
                <dt className="font-medium">Positioning hypothesis</dt>
                <dd className="text-muted">{item.positioning}</dd>
              </div>
              <div>
                <dt className="font-medium">Pricing</dt>
                <dd className="text-muted">{item.pricingNote}</dd>
              </div>
              <div>
                <dt className="font-medium">Confidence</dt>
                <dd className="text-muted">{item.confidenceLabel}. {item.scoreNote}</dd>
              </div>
              <div>
                <dt className="font-medium">Limitations</dt>
                <dd className="text-muted">{item.limitations}</dd>
              </div>
              <div>
                <dt className="font-medium">Validate before acting</dt>
                <dd className="text-muted">{item.validation.join(" ")}</dd>
              </div>
            </dl>
          </Panel>
        ))
      )}
    </Shell>
  );
}
