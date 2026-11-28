import { createFileRoute } from "@tanstack/react-router";
import { MarketBars, PriceBars, PriceRatingScatter, RatingBars } from "@/components/market/charts";
import { Banner, Empty, FiltersBar, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { money } from "@/lib/market/engine";
import { useMarket } from "@/lib/market/store";
import { useDesk } from "@/lib/market/use-desk";

export const Route = createFileRoute("/compare")({ component: ComparePage });

function ComparePage() {
  const { project, analysis, currency, filters } = useDesk();
  const toggleExclude = useMarket((state) => state.toggleExclude);
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="Nothing to compare" body="Open a saved project or start research first." />
      </Shell>
    );
  }
  const ranked = [...analysis.products].filter((product) => product.priceCmp != null).sort((a, b) => (a.priceCmp ?? 0) - (b.priceCmp ?? 0));
  const rows = project.products.filter((product) => {
    if (filters.market !== "All" && product.market !== filters.market) return false;
    if (filters.competitor !== "All" && product.competitor !== filters.competitor) return false;
    return true;
  });
  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Competitor comparison</h1>
        <p className="mt-1 max-w-3xl text-muted">Original prices stay visible. Charts use the comparison currency from Settings.</p>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
      <FiltersBar />
      <div className="grid gap-4 lg:grid-cols-2">
        <PriceBars
          currency={currency}
          rows={analysis.byCompetitor.filter((row) => row.avgPrice != null).map((row) => ({ name: row.competitor, price: Math.round(row.avgPrice ?? 0) }))}
        />
        <RatingBars
          rows={analysis.byCompetitor.filter((row) => row.reviewAvg != null).map((row) => ({ name: row.competitor, rating: Number(row.reviewAvg?.toFixed(2)) }))}
        />
        <MarketBars
          rows={analysis.byMarket.filter((row) => row.avgPrice != null).map((row) => ({ name: row.market, price: Math.round(row.avgPrice ?? 0) }))}
        />
        <PriceRatingScatter
          rows={analysis.products
            .filter((product) => product.priceCmp != null && product.reviewAvg != null)
            .map((product) => ({ name: product.name, price: Math.round(product.priceCmp ?? 0), rating: Number(product.reviewAvg?.toFixed(2)) }))}
        />
      </div>
      <p className="text-sm text-muted">No price-history chart. Each listing has one collection date, so a trend line would be made up.</p>
      <Panel title="Listings" note="Uncheck a row to drop it from scores. Catalog stars are the stored listing figure. Loaded stars average only the written reviews in this project.">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2 pr-3 font-medium">Use</th>
                <th className="py-2 pr-3 font-medium">Product</th>
                <th className="py-2 pr-3 font-medium">Market</th>
                <th className="py-2 pr-3 font-medium">Original</th>
                <th className="py-2 pr-3 font-medium">Converted</th>
                <th className="py-2 pr-3 font-medium">Catalog ★</th>
                <th className="py-2 pr-3 font-medium">Loaded ★</th>
                <th className="py-2 font-medium">Stock</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((product) => {
                const live = analysis.products.find((item) => item.id === product.id);
                const excluded = project.excludedIds.includes(product.id);
                return (
                  <tr key={product.id} className="border-t border-border">
                    <td className="py-2 pr-3">
                      <input
                        type="checkbox"
                        className="size-4"
                        checked={!excluded}
                        onChange={() => toggleExclude(product.id)}
                        aria-label={`Include ${product.name} ${product.market}`}
                      />
                    </td>
                    <td className="py-2 pr-3">
                      <div className="font-medium">
                        {project.dataMode === "web_research" ? (
                          <a className="underline decoration-border underline-offset-2" href={product.url} target="_blank" rel="noreferrer">
                            {product.name}
                          </a>
                        ) : (
                          product.name
                        )}
                      </div>
                      <div className="text-muted">{product.competitor}</div>
                    </td>
                    <td className="py-2 pr-3">{product.market}</td>
                    <td className="py-2 pr-3 tabular-nums">{money(product.price, product.currency)}</td>
                    <td className="py-2 pr-3 tabular-nums">{excluded || live?.priceCmp == null ? (excluded ? "Excluded" : "No rate") : money(live.priceCmp, currency)}</td>
                    <td className="py-2 pr-3 tabular-nums">{product.listedRating || "—"}</td>
                    <td className="py-2 pr-3 tabular-nums">{live?.reviewAvg?.toFixed(2) ?? "—"}</td>
                    <td className="py-2">{product.availability}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          Cheapest converted listing in view: {ranked[0] ? `${ranked[0].name} (${ranked[0].market}) ${money(ranked[0].priceCmp ?? 0, currency)}` : "none"}.
        </p>
      </Panel>
    </Shell>
  );
}
