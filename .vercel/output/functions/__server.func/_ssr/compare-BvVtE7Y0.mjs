import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as useMarket, d as FiltersBar, f as Panel, h as Shell, l as Empty, t as Banner, w as money } from "./shell-C9ySDqoF.mjs";
import { t as useDesk } from "./use-desk-DlKOslNj.mjs";
import { i as RatingBars, n as PriceBars, r as PriceRatingScatter, t as MarketBars } from "./charts-BBlqExXU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/compare-BvVtE7Y0.js
var import_jsx_runtime = require_jsx_runtime();
function ComparePage() {
	const { project, analysis, currency, filters } = useDesk();
	const toggleExclude = useMarket((state) => state.toggleExclude);
	if (!project || !analysis) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Nothing to compare",
		body: "Open a saved project or start research first."
	}) });
	const ranked = [...analysis.products].filter((product) => product.priceCmp != null).sort((a, b) => (a.priceCmp ?? 0) - (b.priceCmp ?? 0));
	const rows = project.products.filter((product) => {
		if (filters.market !== "All" && product.market !== filters.market) return false;
		if (filters.competitor !== "All" && product.competitor !== filters.competitor) return false;
		return true;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "Competitor comparison"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: "Original prices stay visible. Charts use the comparison currency from Settings."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiltersBar, {}),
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingBars, { rows: analysis.byCompetitor.filter((row) => row.reviewAvg != null).map((row) => ({
					name: row.competitor,
					rating: Number(row.reviewAvg?.toFixed(2))
				})) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketBars, { rows: analysis.byMarket.filter((row) => row.avgPrice != null).map((row) => ({
					name: row.market,
					price: Math.round(row.avgPrice ?? 0)
				})) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceRatingScatter, { rows: analysis.products.filter((product) => product.priceCmp != null && product.reviewAvg != null).map((product) => ({
					name: product.name,
					price: Math.round(product.priceCmp ?? 0),
					rating: Number(product.reviewAvg?.toFixed(2))
				})) })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "No price-history chart. Each listing has one collection date, so a trend line would be made up."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Listings",
			note: "Uncheck a row to drop it from scores. Catalog stars are the stored listing figure. Loaded stars average only the written reviews in this project.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[760px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Use"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Product"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Market"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Original"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Converted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Catalog ★"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-3 font-medium",
								children: "Loaded ★"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "Stock"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((product) => {
						const live = analysis.products.find((item) => item.id === product.id);
						const excluded = project.excludedIds.includes(product.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-border",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "size-4",
										checked: !excluded,
										onChange: () => toggleExclude(product.id),
										"aria-label": `Include ${product.name} ${product.market}`
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2 pr-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium",
										children: project.dataMode === "web_research" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "underline decoration-border underline-offset-2",
											href: product.url,
											target: "_blank",
											rel: "noreferrer",
											children: product.name
										}) : product.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted",
										children: product.competitor
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3",
									children: product.market
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 tabular-nums",
									children: money(product.price, product.currency)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 tabular-nums",
									children: excluded || live?.priceCmp == null ? excluded ? "Excluded" : "No rate" : money(live.priceCmp, currency)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 tabular-nums",
									children: product.listedRating || "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 pr-3 tabular-nums",
									children: live?.reviewAvg?.toFixed(2) ?? "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: product.availability
								})
							]
						}, product.id);
					}) })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					"Cheapest converted listing in view:",
					" ",
					ranked[0] ? `${ranked[0].name} (${ranked[0].market}) ${money(ranked[0].priceCmp ?? 0, currency)}` : "none",
					"."
				]
			})]
		})
	] });
}
//#endregion
export { ComparePage as component };
