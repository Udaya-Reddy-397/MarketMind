import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as FiltersBar, f as Panel, h as Shell, l as Empty, t as Banner } from "./shell-CQWZ6bos.mjs";
import { t as useDesk } from "./use-desk-CGRTwOzY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/features-62wQ0nAV.js
var import_jsx_runtime = require_jsx_runtime();
function FeaturesPage() {
	const { project, analysis } = useDesk();
	if (!project || !analysis) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No feature lists",
		body: "Load a project with product feature fields."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "Feature analysis"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: "“Not listed” means the feature was not in the collected list for that competitor’s products in this view. It is not proof the product lacks the feature."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiltersBar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Feature matrix",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[640px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 font-medium",
							children: "Feature"
						}), analysis.competitors.map((competitor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "py-2 pr-3 font-medium",
							children: competitor
						}, competitor))]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: analysis.featureRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "py-2 pr-3",
							children: row.feature
						}), analysis.competitors.map((competitor) => {
							const listed = row.byCompetitor[competitor] === "Listed";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: listed ? "py-2 pr-3 text-good" : "py-2 pr-3 text-muted",
								children: listed ? "Listed" : "Not listed"
							}, competitor);
						})]
					}, row.feature)) })]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Listed by fewer competitors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2 text-sm",
					children: analysis.featureRows.map((row) => ({
						feature: row.feature,
						listed: Object.values(row.byCompetitor).filter((value) => value === "Listed").length
					})).filter((row) => row.listed > 0 && row.listed < analysis.competitors.length).sort((a, b) => a.listed - b.listed).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						row.feature,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [
								"— listed for ",
								row.listed,
								" of ",
								analysis.competitors.length
							]
						})
					] }, row.feature))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "What reviewers mention",
				note: "Praise and complaints are keyword counts, shown beside the matrix so a missing flag is not confused with a quote.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2 text-sm",
					children: analysis.topics.slice(0, 6).map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						topic.label,
						": ",
						topic.pos,
						" positive, ",
						topic.neg,
						" negative"
					] }, topic.id))
				})
			})]
		})
	] });
}
//#endregion
export { FeaturesPage as component };
