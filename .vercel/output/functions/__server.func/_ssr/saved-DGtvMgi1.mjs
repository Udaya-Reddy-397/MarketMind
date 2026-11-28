import { C as require_jsx_runtime, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as useMarket, i as Empty, s as Panel, u as Shell } from "./shell-tXMKsQij.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saved-DGtvMgi1.js
var import_jsx_runtime = require_jsx_runtime();
function SavedPage() {
	const projects = useMarket((state) => state.projects);
	const setActive = useMarket((state) => state.setActive);
	const removeProject = useMarket((state) => state.removeProject);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-3xl text-fg",
		children: "Saved research"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-1 max-w-3xl text-muted",
		children: "Projects stay in this browser. They are not in a shared database."
	})] }), !projects.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Nothing saved",
		body: "Run a research pass from New Research. Projects are stored in this browser only."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-col gap-3",
		children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: project.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						project.dataMode === "web_research" ? "Web research" : project.dataMode === "imported" ? "Imported" : "Sample data",
						" · ",
						project.category,
						" · ",
						project.products.length,
						" listings · ",
						project.reviews.length,
						" reviews · ",
						project.createdAt.slice(0, 10)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm",
					children: project.description || project.provenance
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md bg-primary px-3 text-sm font-semibold text-primary-fg",
					onClick: () => {
						setActive(project.id);
						navigate({ to: "/" });
					},
					children: "Open"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 text-sm",
					onClick: () => removeProject(project.id),
					children: "Delete"
				})]
			})]
		}) }) }, project.id))
	})] });
}
//#endregion
export { SavedPage as component };
