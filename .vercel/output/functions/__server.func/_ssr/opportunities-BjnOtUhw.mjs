import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as useMarket, T as normalizeWeights, d as FiltersBar, f as Panel, h as Shell, l as Empty, m as ScoreBits, t as Banner } from "./shell-C9ySDqoF.mjs";
import { t as useDesk } from "./use-desk-DlKOslNj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/opportunities-BjnOtUhw.js
var import_jsx_runtime = require_jsx_runtime();
function OpportunitiesPage() {
	const { project, analysis } = useDesk();
	const weights = useMarket((state) => state.weights);
	const used = normalizeWeights(weights);
	if (!project || !analysis) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No project to score",
		body: "Run a research pass first."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "Market opportunities"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: [
				"Score = ",
				used.dissatisfaction.toFixed(2),
				" × dissatisfaction + ",
				used.featureGap.toFixed(2),
				" × feature gap + ",
				used.pricing.toFixed(2),
				" × pricing + ",
				used.competitiveGap.toFixed(2),
				" × competitive gap. Each input is 0–100. This is not a validated prediction of sales."
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiltersBar, {}),
		analysis.opportunityBlock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "status",
			children: analysis.opportunityBlock
		}) }) : analysis.opportunities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: `${item.title} · ${item.score}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm",
					children: item.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBits, {
						parts: item.parts,
						score: item.score
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid gap-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Evidence"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-muted",
							children: item.evidence.join(" ") || "No quote stored."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Competitors in this lead"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: item.competitors.join(", ") || "None singled out."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "What to change if the evidence holds"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: item.improvement
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Positioning hypothesis"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: item.positioning
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Pricing"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: item.pricingNote
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Confidence"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "text-muted",
							children: [
								item.confidenceLabel,
								". ",
								item.scoreNote
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Limitations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: item.limitations
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-medium",
							children: "Validate before acting"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: item.validation.join(" ")
						})] })
					]
				})
			]
		}, item.id))
	] });
}
//#endregion
export { OpportunitiesPage as component };
