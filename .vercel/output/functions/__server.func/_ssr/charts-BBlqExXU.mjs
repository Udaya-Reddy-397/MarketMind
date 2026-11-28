import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as ChartFrame } from "./shell-C9ySDqoF.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Scatter, r as BarChart, s as CartesianGrid, t as ScatterChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/charts-BBlqExXU.js
var import_jsx_runtime = require_jsx_runtime();
var SERIES = [
	"#3D7EC4",
	"#1AA39A",
	"#D0923E",
	"#8D78C8",
	"#E07A72",
	"#6FBF8A"
];
var tip = { contentStyle: {
	background: "var(--mm-surface)",
	border: "1px solid var(--mm-border)",
	borderRadius: 8,
	color: "var(--mm-fg)"
} };
function PriceBars({ rows, currency }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartFrame, {
		title: "Average converted price",
		note: `Grouped by competitor. Currency: ${currency}. Listings without a rate are omitted.`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data: rows,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--mm-border)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						tick: {
							fill: "var(--mm-muted)",
							fontSize: 12
						},
						interval: 0,
						angle: -20,
						height: 60,
						textAnchor: "end"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: {
						fill: "var(--mm-muted)",
						fontSize: 12
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "price",
						radius: [
							4,
							4,
							0,
							0
						],
						children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: SERIES[index % SERIES.length] }, row.name))
					})
				]
			})
		})
	});
}
function SentimentPie({ positive, neutral, negative }) {
	const data = [
		{
			name: "Positive (4–5★)",
			value: positive,
			fill: "#1AA39A"
		},
		{
			name: "Neutral (3★)",
			value: neutral,
			fill: "#D0923E"
		},
		{
			name: "Negative (1–2★)",
			value: negative,
			fill: "#E07A72"
		}
	].filter((item) => item.value > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartFrame, {
		title: "Sentiment of loaded reviews",
		note: "Sentiment is the star rating on each stored review, not a guess about uncollected reviews.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
				data,
				dataKey: "value",
				nameKey: "name",
				innerRadius: 48,
				outerRadius: 80,
				children: data.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: item.fill }, item.name))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip })] })
		})
	});
}
function TopicBars({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartFrame, {
		title: "Review themes",
		note: "A review can count in more than one theme when the text mentions more than one.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data: rows,
				layout: "vertical",
				margin: { left: 16 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--mm-border)",
						horizontal: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						type: "number",
						tick: {
							fill: "var(--mm-muted)",
							fontSize: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						type: "category",
						dataKey: "name",
						width: 110,
						tick: {
							fill: "var(--mm-muted)",
							fontSize: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "negative",
						fill: "#E07A72",
						name: "Negative"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "positive",
						fill: "#1AA39A",
						name: "Positive"
					})
				]
			})
		})
	});
}
function RatingBars({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartFrame, {
		title: "Loaded review average",
		note: "Average of written reviews in this project, not the catalog rating.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data: rows,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--mm-border)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						tick: {
							fill: "var(--mm-muted)",
							fontSize: 12
						},
						interval: 0,
						angle: -20,
						height: 60,
						textAnchor: "end"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						domain: [0, 5],
						tick: {
							fill: "var(--mm-muted)",
							fontSize: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "rating",
						fill: "#8D78C8",
						radius: [
							4,
							4,
							0,
							0
						]
					})
				]
			})
		})
	});
}
function PriceRatingScatter({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartFrame, {
		title: "Price versus loaded rating",
		note: "Each dot is one listing that has both a converted price and at least one written review.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScatterChart, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { stroke: "var(--mm-border)" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "price",
					name: "Price",
					tick: {
						fill: "var(--mm-muted)",
						fontSize: 12
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					dataKey: "rating",
					name: "Rating",
					domain: [1, 5],
					tick: {
						fill: "var(--mm-muted)",
						fontSize: 12
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scatter, {
					data: rows,
					fill: "#3D7EC4"
				})
			] })
		})
	});
}
function MarketBars({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartFrame, {
		title: "Average price by market",
		note: "Same comparison currency. A higher bar is not evidence of higher demand.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data: rows,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						stroke: "var(--mm-border)",
						vertical: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "name",
						tick: {
							fill: "var(--mm-muted)",
							fontSize: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: {
						fill: "var(--mm-muted)",
						fontSize: 12
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "price",
						fill: "#1AA39A",
						radius: [
							4,
							4,
							0,
							0
						]
					})
				]
			})
		})
	});
}
//#endregion
export { SentimentPie as a, RatingBars as i, PriceBars as n, TopicBars as o, PriceRatingScatter as r, MarketBars as t };
