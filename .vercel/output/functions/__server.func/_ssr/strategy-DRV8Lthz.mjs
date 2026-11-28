import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useServerFn, t as askMarketAi } from "./ai-BpKtkR7A.mjs";
import { S as useMarket, _ as downloadText, g as csvEscape, i as Empty, s as Panel, t as Banner, u as Shell, v as evidencePacket, x as strategyDraft, y as money } from "./shell-tXMKsQij.mjs";
import { t as useDesk } from "./use-desk-Cmu3eZMZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/strategy-DRV8Lthz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StrategyPage() {
	const { project, analysis, currency, rates } = useDesk();
	const saveStrategy = useMarket((state) => state.saveStrategy);
	const ask = useServerFn(askMarketAi);
	const [error, setError] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	if (!project || !analysis) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No brief yet",
		body: "Open a project to draft a strategy from its rows."
	}) });
	const sections = strategyDraft(analysis, currency, project.category);
	async function refine() {
		if (!project || !analysis) return;
		setError("");
		setPending(true);
		try {
			const result = await ask({ data: {
				question: "Write a short strategy memo with these sections: product idea, improvements, customer hypothesis, positioning, pricing, differentiation, feature priority, risks, validation. Every number must come from the evidence. If a section is thin, say so.",
				evidence: evidencePacket(analysis, currency, rates, project.provenance),
				history: ""
			} });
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
		const header = [
			"title",
			"score",
			"dissatisfaction",
			"feature_gap",
			"pricing",
			"competitive_gap",
			"description"
		];
		const lines = analysis.opportunities.map((item) => [
			item.title,
			item.score ?? "",
			item.parts.dissatisfaction,
			item.parts.featureGap,
			item.parts.pricing,
			item.parts.competitiveGap,
			item.description
		].map((value) => csvEscape(value ?? "")).join(","));
		downloadText(`${project.name.replace(/\s+/g, "-").toLowerCase()}-opportunities.csv`, [header.join(","), ...lines].join("\n"));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl text-fg",
				children: "Strategy brief"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-3xl text-muted",
				children: "The sections below are computed from the open project. AI wording is optional and does not add sources."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 text-sm",
						onClick: exportCsv,
						children: "Download opportunities CSV"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 text-sm",
						onClick: () => window.print(),
						children: "Print / save PDF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: pending,
						className: "min-h-11 rounded-md bg-accent px-3 text-sm font-semibold text-accent-fg disabled:opacity-60",
						onClick: () => void refine(),
						children: pending ? "Writing…" : "Refine wording with AI"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				"Rates: ",
				rates.source,
				" · ",
				rates.date,
				". ",
				rates.note,
				" Comparison currency ",
				currency,
				".",
				analysis.price.avg != null ? ` Average converted price ${money(analysis.price.avg, currency)}.` : ""
			]
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-bad",
			role: "alert",
			children: error
		}) : null,
		sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: section.heading,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm",
				children: section.body
			})
		}, section.heading)),
		project.aiStrategy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "AI wording",
			note: project.aiStrategyAt ? `Generated ${project.aiStrategyAt.slice(0, 16).replace("T", " ")}. Interpretation only.` : "Interpretation only.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm whitespace-pre-wrap",
				children: project.aiStrategy
			})
		}) : null
	] });
}
//#endregion
export { StrategyPage as component };
