import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as controlClass, d as FiltersBar, f as Panel, g as Stat, h as Shell, l as Empty, t as Banner } from "./shell-C9ySDqoF.mjs";
import { t as useDesk } from "./use-desk-DlKOslNj.mjs";
import { a as SentimentPie, o as TopicBars } from "./charts-BBlqExXU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reviews-ClDlRkkG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReviewsPage() {
	const { project, analysis } = useDesk();
	const [sentiment, setSentiment] = (0, import_react.useState)("all");
	const [topic, setTopic] = (0, import_react.useState)("all");
	const reviews = (0, import_react.useMemo)(() => {
		if (!analysis) return [];
		return analysis.reviews.filter((review) => {
			if (sentiment !== "all" && review.sentiment !== sentiment) return false;
			if (topic !== "all" && !review.topics.includes(topic)) return false;
			return true;
		});
	}, [
		analysis,
		sentiment,
		topic
	]);
	if (!project || !analysis) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No reviews loaded",
		body: "Start a research project that includes written reviews."
	}) });
	const total = analysis.reviews.length || 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "Review insights"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: "Stars on the stored text decide positive, neutral, and negative. Theme tags come from words in that text. This is not a claim about reviews that were not loaded."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiltersBar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Positive",
					value: `${Math.round(analysis.sentiment.positive / total * 100)}%`,
					hint: `${analysis.sentiment.positive} reviews`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Neutral",
					value: `${Math.round(analysis.sentiment.neutral / total * 100)}%`,
					hint: `${analysis.sentiment.neutral} reviews`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Negative",
					value: `${Math.round(analysis.sentiment.negative / total * 100)}%`,
					hint: `${analysis.sentiment.negative} reviews`
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentPie, { ...analysis.sentiment }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicBars, { rows: analysis.topics.map((item) => ({
				name: item.label,
				negative: item.neg,
				positive: item.pos
			})) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Complaints that repeat",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2 text-sm",
					children: analysis.topics.filter((item) => item.neg > 0).slice(0, 5).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: [
							" — ",
							item.neg,
							" negative mentions"
						]
					})] }, item.id))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Praise that repeats",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2 text-sm",
					children: [...analysis.topics].sort((a, b) => b.pos - a.pos).filter((item) => item.pos > 0).slice(0, 5).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: [
							" — ",
							item.pos,
							" positive mentions"
						]
					})] }, item.id))
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm",
				children: ["Sentiment", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: `${controlClass} ml-2`,
					value: sentiment,
					onChange: (event) => setSentiment(event.target.value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "All"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "positive",
							children: "Positive"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "neutral",
							children: "Neutral"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "negative",
							children: "Negative"
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm",
				children: ["Theme", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: `${controlClass} ml-2`,
					value: topic,
					onChange: (event) => setTopic(event.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "all",
						children: "All"
					}), analysis.topics.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.id,
						children: item.label
					}, item.id))]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Review evidence",
			note: "The quote is the stored text. The sentiment label is the star rating. The theme is a keyword match.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "flex max-h-[32rem] flex-col gap-3 overflow-auto",
				children: [reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-md border border-border px-3 py-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted",
							children: [
								review.competitor,
								" · ",
								review.productName,
								" · ",
								review.market,
								" · ",
								review.rating,
								"★ ·",
								" ",
								review.sentiment,
								review.topics.length ? ` · ${review.topics.join(", ")}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: review.text
						}),
						project.dataMode === "web_research" && review.sourceUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "mt-2 inline-flex min-h-11 items-center text-primary underline",
							href: review.sourceUrl,
							target: "_blank",
							rel: "noreferrer",
							children: "Open review source"
						}) : null
					]
				}, review.id)), !reviews.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: "No stored review matches these filters."
				}) : null]
			})
		})
	] });
}
//#endregion
export { ReviewsPage as component };
