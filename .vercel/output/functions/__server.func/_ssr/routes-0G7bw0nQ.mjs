import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as useMarket, d as FiltersBar, f as Panel, g as Stat, h as Shell, l as Empty, t as Banner, w as money } from "./shell-C9ySDqoF.mjs";
import { t as useDesk } from "./use-desk-DlKOslNj.mjs";
import { a as SentimentPie, i as RatingBars, n as PriceBars, o as TopicBars, t as MarketBars } from "./charts-BBlqExXU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-0G7bw0nQ.js
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const { project, analysis, currency } = useDesk();
	const projects = useMarket((state) => state.projects);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-3xl text-fg",
		children: "Market desk"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 max-w-3xl text-muted",
		children: "Prices, review themes, and opportunity scores from the research project you have open. Figures update when you change the filters."
	})] }), !project || !analysis ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No research open",
		body: "Start from New Research. The bundled headphones set is only an example, and it is labeled as such."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiltersBar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Competitors",
					value: String(analysis.competitors.length)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Listings",
					value: String(analysis.products.length),
					hint: `${project.products.length} before filters and exclusions`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Written reviews",
					value: String(analysis.reviews.length),
					hint: "Not the catalog review counts"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Opportunity leads",
					value: analysis.opportunityBlock ? "—" : String(analysis.opportunities.length),
					hint: analysis.opportunityBlock ? "Not enough rows to score" : "Heuristic, not a forecast"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Average price",
					value: analysis.price.avg == null ? "—" : money(analysis.price.avg, currency),
					hint: currency
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Lowest price",
					value: analysis.price.min == null ? "—" : money(analysis.price.min, currency)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Highest price",
					value: analysis.price.max == null ? "—" : money(analysis.price.max, currency)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Positive reviews",
					value: analysis.reviews.length ? `${Math.round(analysis.sentiment.positive / analysis.reviews.length * 100)}%` : "—",
					hint: `${analysis.sentiment.positive} of ${analysis.reviews.length} are 4–5 stars`
				})
			]
		}),
		analysis.unconverted > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-warn",
			role: "status",
			children: [analysis.unconverted, " listings were left out of price charts because their currency is not in the rate book."]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceBars, {
					currency,
					rows: analysis.byCompetitor.filter((row) => row.avgPrice != null).map((row) => ({
						name: row.competitor,
						price: Math.round(row.avgPrice ?? 0)
					}))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentPie, { ...analysis.sentiment }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingBars, { rows: analysis.byCompetitor.filter((row) => row.reviewAvg != null).map((row) => ({
					name: row.competitor,
					rating: Number(row.reviewAvg?.toFixed(2))
				})) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicBars, { rows: analysis.topics.slice(0, 6).map((topic) => ({
					name: topic.label,
					negative: topic.neg,
					positive: topic.pos
				})) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketBars, { rows: analysis.byMarket.filter((row) => row.avgPrice != null).map((row) => ({
					name: row.market,
					price: Math.round(row.avgPrice ?? 0)
				})) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Leads in this view",
					note: "Each lead cites loaded rows. Open Market Opportunities for the full card.",
					children: analysis.opportunityBlock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: analysis.opportunityBlock
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-3",
						children: analysis.opportunities.slice(0, 3).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-b border-border pb-3 last:border-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									"Score ",
									item.score,
									" · ",
									item.confidenceLabel
								]
							})]
						}, item.id))
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Saved projects",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: projects.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-baseline justify-between gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: [
							item.dataMode === "demonstration" ? "Demonstration" : item.dataMode === "web_research" ? "Web research" : "Imported",
							" ",
							"· ",
							item.createdAt.slice(0, 10)
						]
					})]
				}, item.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/research",
				className: "mt-3 inline-flex min-h-11 items-center text-sm font-medium text-primary",
				children: "Run another research pass"
			})]
		})
	] })] });
}
//#endregion
export { Dashboard as component };
