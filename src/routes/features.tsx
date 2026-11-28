import { createFileRoute } from "@tanstack/react-router";
import { Banner, Empty, FiltersBar, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { useDesk } from "@/lib/market/use-desk";

export const Route = createFileRoute("/features")({ component: FeaturesPage });

function FeaturesPage() {
  const { project, analysis } = useDesk();
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="No feature lists" body="Load a project with product feature fields." />
      </Shell>
    );
  }
  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Feature analysis</h1>
        <p className="mt-1 max-w-3xl text-muted">
          “Not listed” means the feature was not in the collected list for that competitor’s products in this view. It is not proof the product lacks the feature.
        </p>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
      <FiltersBar />
      <Panel title="Feature matrix">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-2 pr-3 font-medium">Feature</th>
                {analysis.competitors.map((competitor) => (
                  <th key={competitor} className="py-2 pr-3 font-medium">{competitor}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {analysis.featureRows.map((row) => (
                <tr key={row.feature} className="border-t border-border">
                  <td className="py-2 pr-3">{row.feature}</td>
                  {analysis.competitors.map((competitor) => {
                    const listed = row.byCompetitor[competitor] === "Listed";
                    return (
                      <td key={competitor} className={listed ? "py-2 pr-3 text-good" : "py-2 pr-3 text-muted"}>
                        {listed ? "Listed" : "Not listed"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Listed by fewer competitors">
          <ul className="flex flex-col gap-2 text-sm">
            {analysis.featureRows
              .map((row) => ({
                feature: row.feature,
                listed: Object.values(row.byCompetitor).filter((value) => value === "Listed").length,
              }))
              .filter((row) => row.listed > 0 && row.listed < analysis.competitors.length)
              .sort((a, b) => a.listed - b.listed)
              .map((row) => (
                <li key={row.feature}>
                  {row.feature} <span className="text-muted">— listed for {row.listed} of {analysis.competitors.length}</span>
                </li>
              ))}
          </ul>
        </Panel>
        <Panel title="What reviewers mention" note="Praise and complaints are keyword counts, shown beside the matrix so a missing flag is not confused with a quote.">
          <ul className="flex flex-col gap-2 text-sm">
            {analysis.topics.slice(0, 6).map((topic) => (
              <li key={topic.id}>
                {topic.label}: {topic.pos} positive, {topic.neg} negative
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Shell>
  );
}
