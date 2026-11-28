import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketBars, PriceBars, RatingBars, SentimentPie, TopicBars } from "@/components/market/charts";
import { Banner, Empty, FiltersBar, Panel, Stat } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { money } from "@/lib/market/engine";
import { useDesk } from "@/lib/market/use-desk";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/")({ component: Dashboard });

function Dashboard() {
  const { project, analysis, currency } = useDesk();
  const projects = useMarket((state) => state.projects);
  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Market desk</h1>
        <p className="mt-1 max-w-3xl text-muted">
          Prices, review themes, and opportunity scores from the research project you have open. Figures update when you change the filters.
        </p>
      </header>
      {!project || !analysis ? (
        <Empty title="No research open" body="Start from New Research. The bundled headphones set is only an example, and it is labeled as such." />
      ) : (
        <>
          <Banner mode={project.dataMode} text={project.provenance} />
          <FiltersBar />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Competitors" value={String(analysis.competitors.length)} />
            <Stat label="Listings" value={String(analysis.products.length)} hint={`${project.products.length} before filters and exclusions`} />
            <Stat label="Written reviews" value={String(analysis.reviews.length)} hint="Not the catalog review counts" />
            <Stat
              label="Opportunity leads"
              value={analysis.opportunityBlock ? "—" : String(analysis.opportunities.length)}
              hint={analysis.opportunityBlock ? "Not enough rows to score" : "Heuristic, not a forecast"}
            />
            <Stat label="Average price" value={analysis.price.avg == null ? "—" : money(analysis.price.avg, currency)} hint={currency} />
            <Stat label="Lowest price" value={analysis.price.min == null ? "—" : money(analysis.price.min, currency)} />
            <Stat label="Highest price" value={analysis.price.max == null ? "—" : money(analysis.price.max, currency)} />
            <Stat
              label="Positive reviews"
              value={
                analysis.reviews.length
                  ? `${Math.round((analysis.sentiment.positive / analysis.reviews.length) * 100)}%`
                  : "—"
              }
              hint={`${analysis.sentiment.positive} of ${analysis.reviews.length} are 4–5 stars`}
            />
          </div>
          {analysis.unconverted > 0 ? (
            <p className="text-sm text-warn" role="status">
              {analysis.unconverted} listings were left out of price charts because their currency is not in the rate book.
            </p>
          ) : null}
          <div className="grid gap-4 lg:grid-cols-2">
            <PriceBars
              currency={currency}
              rows={analysis.byCompetitor
                .filter((row) => row.avgPrice != null)
                .map((row) => ({ name: row.competitor, price: Math.round(row.avgPrice ?? 0) }))}
            />
            <SentimentPie {...analysis.sentiment} />
            <RatingBars
              rows={analysis.byCompetitor
                .filter((row) => row.reviewAvg != null)
                .map((row) => ({ name: row.competitor, rating: Number(row.reviewAvg?.toFixed(2)) }))}
            />
            <TopicBars
              rows={analysis.topics.slice(0, 6).map((topic) => ({
                name: topic.label,
                negative: topic.neg,
                positive: topic.pos,
              }))}
            />
            <MarketBars
              rows={analysis.byMarket
                .filter((row) => row.avgPrice != null)
                .map((row) => ({ name: row.market, price: Math.round(row.avgPrice ?? 0) }))}
            />
            <Panel title="Leads in this view" note="Each lead cites loaded rows. Open Market Opportunities for the full card.">
              {analysis.opportunityBlock ? (
                <p className="text-sm text-muted">{analysis.opportunityBlock}</p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {analysis.opportunities.slice(0, 3).map((item) => (
                    <li key={item.id} className="border-b border-border pb-3 last:border-0">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted">Score {item.score} · {item.confidenceLabel}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>
          <Panel title="Saved projects">
            <ul className="flex flex-col gap-2">
              {projects.map((item) => (
                <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span>{item.name}</span>
                  <span className="text-muted">
                    {item.dataMode === "demonstration" ? "Demonstration" : item.dataMode === "web_research" ? "Web research" : "Imported"} · {item.createdAt.slice(0, 10)}
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/research" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-primary">
              Run another research pass
            </Link>
          </Panel>
        </>
      )}
    </Shell>
  );
}
