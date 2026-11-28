import { useMemo } from "react";
import { analyze } from "./engine";
import { useMarket } from "./store";

export function useDesk() {
  const projects = useMarket((state) => state.projects);
  const activeId = useMarket((state) => state.activeId);
  const filters = useMarket((state) => state.filters);
  const weights = useMarket((state) => state.weights);
  const rates = useMarket((state) => state.rates);
  const currency = useMarket((state) => state.comparisonCurrency);
  const project = projects.find((item) => item.id === activeId) ?? null;
  const analysis = useMemo(() => {
    if (!project) return null;
    const products = project.products.filter((item) => !project.excludedIds.includes(item.id));
    return analyze(products, project.reviews, rates, currency, weights, filters);
  }, [project, filters, weights, rates, currency]);
  return { project, analysis, currency, rates, filters };
}
