import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useServerFn, r as fetchUsdRates } from "./ai-BpKtkR7A.mjs";
import { S as useMarket, a as Field, b as normalizeWeights, c as SNAPSHOT_RATES, h as controlClass, r as DEFAULT_WEIGHTS, s as Panel, u as Shell } from "./shell-tXMKsQij.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-rl5JuPVA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CURRENCIES = [
	"USD",
	"EUR",
	"GBP",
	"INR",
	"JPY"
];
function SettingsPage() {
	const weights = useMarket((state) => state.weights);
	const setWeights = useMarket((state) => state.setWeights);
	const rates = useMarket((state) => state.rates);
	const setRates = useMarket((state) => state.setRates);
	const currency = useMarket((state) => state.comparisonCurrency);
	const setCurrency = useMarket((state) => state.setCurrency);
	const loadRates = useServerFn(fetchUsdRates);
	const [message, setMessage] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const used = normalizeWeights(weights);
	function edit(key, value) {
		setWeights({
			...weights,
			[key]: value
		});
	}
	async function refresh() {
		setPending(true);
		setMessage("");
		try {
			const result = await loadRates();
			if (!result.ok) setMessage(result.error);
			else {
				setRates({
					base: "USD",
					date: result.date,
					perUsd: result.perUsd,
					source: "live",
					note: `Live ECB reference rates via Frankfurter for ${result.date}. Foreign currency units per 1 USD.`
				});
				setMessage(`Rates updated for ${result.date}.`);
			}
		} catch (caught) {
			setMessage(caught instanceof Error ? caught.message : "Rate refresh failed. Previous rates were kept.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "Settings"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: "Comparison currency, the rate book, and the opportunity weights. Nothing here calls a model by itself."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Comparison currency",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Show converted prices in",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: controlClass,
						value: currency,
						onChange: (event) => setCurrency(event.target.value),
						children: CURRENCIES.filter((code) => rates.perUsd[code]).map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: code }, code))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: rates.note
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm",
					children: [
						"Source: ",
						rates.source,
						". Date: ",
						rates.date,
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 text-sm text-muted",
					children: Object.entries(rates.perUsd).filter(([code]) => CURRENCIES.includes(code)).map(([code, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"1 USD = ",
						value,
						" ",
						code
					] }, code))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: pending,
						className: "min-h-11 rounded-md bg-primary px-3 text-sm font-semibold text-primary-fg disabled:opacity-60",
						onClick: () => void refresh(),
						children: pending ? "Fetching…" : "Refresh live rates"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 text-sm",
						onClick: () => {
							setRates(SNAPSHOT_RATES);
							setMessage("Restored the 2026-11-26 reference snapshot.");
						},
						children: "Use the labeled snapshot"
					})]
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					role: "status",
					children: message
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Opportunity weights",
			note: "They are rescaled to sum to 1 when the score is calculated. Change them if you care more about complaints than price.",
			children: [[
				["dissatisfaction", "Customer dissatisfaction"],
				["featureGap", "Feature gap"],
				["pricing", "Pricing opportunity"],
				["competitiveGap", "Competitive gap"]
			].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex justify-between",
					children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: [
							weights[key].toFixed(2),
							" → used ",
							used[key].toFixed(2)
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 1,
					step: .05,
					value: weights[key],
					onChange: (event) => edit(key, Number(event.target.value)),
					className: "mt-1 w-full"
				})]
			}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 min-h-11 rounded-md border border-border px-3 text-sm",
				onClick: () => setWeights(DEFAULT_WEIGHTS),
				children: "Reset to 0.40 / 0.25 / 0.20 / 0.15"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "What this desk will not do",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc space-y-2 pl-5 text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It does not scrape shops, skip CAPTCHAs, or pretend a CSV is a live crawl." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It does not invent exchange rates. If a refresh fails, the previous book stays." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "It does not draw a price trend unless you import more than one date. The sample has one date." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Scores are a weighted heuristic on the loaded rows. They are not a scientific model and they do not predict revenue." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A higher price in one country is not treated as proof of demand." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Research is stored in this browser only. There is no shared account database in this build." })
				]
			})
		})
	] });
}
//#endregion
export { SettingsPage as component };
