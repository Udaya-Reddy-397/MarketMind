import { i as __toESM } from "../_runtime.mjs";
import { X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as useMarket, _ as analyze } from "./shell-CQWZ6bos.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-desk-CGRTwOzY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useDesk() {
	const projects = useMarket((state) => state.projects);
	const activeId = useMarket((state) => state.activeId);
	const filters = useMarket((state) => state.filters);
	const weights = useMarket((state) => state.weights);
	const rates = useMarket((state) => state.rates);
	const currency = useMarket((state) => state.comparisonCurrency);
	const project = projects.find((item) => item.id === activeId) ?? null;
	return {
		project,
		analysis: (0, import_react.useMemo)(() => {
			if (!project) return null;
			const products = project.products.filter((item) => !project.excludedIds.includes(item.id));
			return analyze(products, project.reviews, rates, currency, weights, filters);
		}, [
			project,
			filters,
			weights,
			rates,
			currency
		]),
		currency,
		rates,
		filters
	};
}
//#endregion
export { useDesk as t };
