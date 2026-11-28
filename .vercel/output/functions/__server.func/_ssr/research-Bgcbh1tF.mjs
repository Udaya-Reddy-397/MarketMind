import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useServerFn, n as collectMarketResearchOnWeb } from "./ai-BpKtkR7A.mjs";
import { D as useMarket, S as downloadText, a as DEMO_COMPETITORS, b as controlClass, c as DEMO_REVIEWS, f as Panel, h as Shell, n as CSV_TEMPLATE, o as DEMO_MARKETS, s as DEMO_PRODUCTS, t as Banner, u as Field, y as cleanImport } from "./shell-C9ySDqoF.mjs";
import { t as useDesk } from "./use-desk-DlKOslNj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/research-Bgcbh1tF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function rowsOf(text) {
	const rows = [];
	let row = [];
	let cell = "";
	let quoted = false;
	for (let i = 0; i < text.length; i += 1) {
		const char = text[i];
		if (quoted) {
			if (char === "\"") {
				if (text[i + 1] === "\"") {
					cell += "\"";
					i += 1;
				} else quoted = false;
			} else cell += char;
		} else if (char === "\"") quoted = true;
		else if (char === ",") {
			row.push(cell);
			cell = "";
		} else if (char === "\n") {
			row.push(cell);
			rows.push(row);
			row = [];
			cell = "";
		} else if (char !== "\r") cell += char;
	}
	if (cell.length || row.length) {
		row.push(cell);
		rows.push(row);
	}
	return rows.filter((record) => record.some((value) => value.trim()));
}
function availabilityOf(value) {
	if (/out/i.test(value)) return "Out of stock";
	if (/limit/i.test(value)) return "Limited";
	if (/in[\s-]*stock|available/i.test(value)) return "In stock";
	return "Unknown";
}
function parseResearchCsv(text) {
	const errors = [];
	const table = rowsOf(text.trim());
	if (table.length < 2) return {
		products: [],
		reviews: [],
		errors: ["The CSV needs a header row and at least one data row."]
	};
	const header = table[0].map((value) => value.trim().toLowerCase());
	const idx = (name) => header.indexOf(name);
	if (idx("type") < 0 || idx("name") < 0) return {
		products: [],
		reviews: [],
		errors: ["Header must include type and name."]
	};
	const products = [];
	const pending = [];
	table.slice(1).forEach((record, index) => {
		const cell = (name) => idx(name) >= 0 ? (record[idx(name)] ?? "").trim() : "";
		const type = cell("type").toLowerCase();
		const name = cell("name");
		const market = (cell("market") || "US").toUpperCase();
		if (!name) {
			errors.push(`Row ${index + 2}: missing name.`);
			return;
		}
		if (type === "review") {
			const reviewText = cell("review_text");
			const rating = Number(cell("rating"));
			if (!reviewText || !Number.isFinite(rating)) {
				errors.push(`Row ${index + 2}: a review needs review_text and rating.`);
				return;
			}
			pending.push({
				name,
				market,
				rating,
				text: reviewText,
				date: cell("date") || "Unknown",
				sourceUrl: cell("url")
			});
			return;
		}
		if (type !== "product") {
			errors.push(`Row ${index + 2}: type must be product or review.`);
			return;
		}
		const price = Number(cell("price"));
		const currency = (cell("currency") || "USD").toUpperCase();
		if (!Number.isFinite(price)) {
			errors.push(`Row ${index + 2}: product price is not a number.`);
			return;
		}
		products.push({
			id: `csv-${index + 1}-${market}`,
			name,
			competitor: cell("competitor") || "Unknown",
			category: cell("category") || "Imported",
			description: cell("description"),
			market,
			country: market,
			price,
			currency,
			listedRating: Number(cell("rating")) || 0,
			listedReviewCount: Number(cell("review_count")) || 0,
			availability: availabilityOf(cell("availability")),
			features: cell("features").split("|").map((feature) => feature.trim()).filter(Boolean),
			url: cell("url") || "https://example.invalid/imported",
			collectedAt: cell("date") || "Unknown"
		});
	});
	const reviews = [];
	pending.forEach((item, index) => {
		const product = products.find((candidate) => candidate.name.toLowerCase() === item.name.toLowerCase() && candidate.market === item.market);
		if (!product) {
			errors.push(`Review for ${item.name} (${item.market}) did not match a product row.`);
			return;
		}
		reviews.push({
			id: `csv-r-${index + 1}`,
			productId: product.id,
			text: item.text,
			rating: Math.min(5, Math.max(1, item.rating)),
			market: item.market,
			date: item.date,
			sourceUrl: item.sourceUrl || void 0
		});
	});
	return {
		products,
		reviews,
		errors
	};
}
function buildProject(input, id, createdAt) {
	const name = input.name.trim();
	const category = input.category.trim();
	if (name.length < 2) return {
		ok: false,
		error: "Enter a product or project name."
	};
	if (category.length < 2) return {
		ok: false,
		error: "Enter a product category."
	};
	if (!input.researchTypes.length) return {
		ok: false,
		error: "Pick at least one research type."
	};
	let products = DEMO_PRODUCTS;
	let reviews = DEMO_REVIEWS;
	let dataMode = "demonstration";
	let provenance = "Demonstration catalog loaded for this project. These listings and reviews are not a live crawl and are not real retailer records. Listed review counts are catalog figures, not the count of texts analyzed.";
	if (!input.useDemo) {
		if (!input.csvText.trim()) return {
			ok: false,
			error: "Add a CSV, search the web, or turn the demonstration dataset back on."
		};
		const parsed = parseResearchCsv(input.csvText);
		if (!parsed.products.length) return {
			ok: false,
			error: parsed.errors[0] ?? "No product rows found in the CSV."
		};
		products = parsed.products.map((product) => ({
			...product,
			category: product.category === "Imported" ? category : product.category
		}));
		reviews = parsed.reviews;
		dataMode = "imported";
		provenance = `Imported from your CSV (${parsed.products.length} product rows, ${parsed.reviews.length} review rows). ${parsed.errors.slice(0, 3).join(" ")} This is not labeled as live collection.`;
	} else {
		if (!/headphone/i.test(category)) return {
			ok: false,
			error: "The built-in demo contains wireless headphones only. Turn off the demo and import a CSV with data for this category."
		};
		if (!input.countries.length || !input.competitors.length) return {
			ok: false,
			error: "Select at least one market and one competitor, or import a CSV."
		};
		products = DEMO_PRODUCTS.filter((product) => input.countries.includes(product.market) && input.competitors.includes(product.competitor));
		const ids = new Set(products.map((product) => product.id));
		reviews = DEMO_REVIEWS.filter((review) => ids.has(review.productId));
		const terms = input.keywords.toLowerCase().split(/[^a-z0-9]+/).filter((term) => term.length > 3);
		if (terms.length) {
			const narrowed = products.filter((product) => {
				const blob = `${product.name} ${product.category} ${product.description} ${product.features.join(" ")}`.toLowerCase();
				return terms.some((term) => blob.includes(term));
			});
			if (!narrowed.length) return {
				ok: false,
				error: "Those keywords do not match the demonstration headphones. No other products were invented to fill the gap."
			};
			products = narrowed;
			const keep = new Set(products.map((product) => product.id));
			reviews = reviews.filter((review) => keep.has(review.productId));
		}
	}
	const cleaned = cleanImport(products, reviews);
	if (!cleaned.products.length) return {
		ok: false,
		error: "Nothing was left after cleaning."
	};
	if (cleaned.notes.length) provenance += ` ${cleaned.notes.slice(0, 2).join(" ")}`;
	return {
		ok: true,
		project: {
			id,
			name,
			category,
			description: input.description.trim(),
			countries: input.useDemo ? input.countries : [...new Set(cleaned.products.map((product) => product.market))],
			competitors: input.useDemo ? input.competitors : [...new Set(cleaned.products.map((product) => product.competitor))],
			keywords: input.keywords.trim(),
			researchTypes: input.researchTypes,
			createdAt,
			dataMode,
			provenance,
			products: cleaned.products,
			reviews: cleaned.reviews,
			excludedIds: []
		}
	};
}
function buildWebResearchProject(input, id, createdAt, data) {
	const name = input.name.trim();
	const category = input.category.trim();
	if (name.length < 2) return {
		ok: false,
		error: "Enter a product or project name."
	};
	if (category.length < 2) return {
		ok: false,
		error: "Enter a product category."
	};
	if (!input.researchTypes.length) return {
		ok: false,
		error: "Pick at least one research type."
	};
	if (!data.products.length) return {
		ok: false,
		error: "The web search did not return usable product listings."
	};
	const cleaned = cleanImport(data.products, data.reviews);
	if (!cleaned.products.length) return {
		ok: false,
		error: "Nothing was left after validating the collected listings."
	};
	const omittedProducts = data.omittedProducts + cleaned.notes.filter((note) => note.startsWith("Skipped") || note.startsWith("Dropped a duplicate")).length;
	const provenance = [
		`Collected on demand with Tavily search and Gemini extraction at ${data.collectedAt}.`,
		`${cleaned.products.length} listings and ${cleaned.reviews.length} sourced review excerpts were retained from up to ${data.sources.length} search results.`,
		omittedProducts || data.omittedReviews ? `${omittedProducts} listings and ${data.omittedReviews} review excerpts were omitted because required source evidence was missing or invalid.` : "",
		"Search results are not exhaustive. Each listing and review links to its source; verify details before relying on them. This project is saved in this browser only.",
		cleaned.notes.slice(0, 2).join(" ")
	].filter(Boolean).join(" ");
	return {
		ok: true,
		project: {
			id,
			name,
			category,
			description: input.description.trim(),
			countries: [...new Set(cleaned.products.map((product) => product.market))],
			competitors: [...new Set(cleaned.products.map((product) => product.competitor))],
			keywords: input.keywords.trim(),
			researchTypes: input.researchTypes,
			createdAt,
			dataMode: "web_research",
			provenance,
			products: cleaned.products,
			reviews: cleaned.reviews,
			excludedIds: []
		}
	};
}
var RESEARCH_TYPES = [
	"Price comparison",
	"Customer review analysis",
	"Product feature comparison",
	"Market opportunity analysis",
	"Competitor analysis"
];
var STEPS = [
	"Validate inputs",
	"Load demonstration rows or the CSV",
	"Clean duplicates and broken rows",
	"Match identical product names across markets",
	"Check which currencies the rate book can convert",
	"Score reviews and opportunities",
	"Save the project in this browser"
];
var WEB_STEPS = [
	"Search up to six public web results",
	"Keep only listings and review excerpts supported by source text",
	"Analyze and save the research in this browser"
];
function ResearchPage() {
	const navigate = useNavigate();
	const addProject = useMarket((state) => state.addProject);
	const collectWeb = useServerFn(collectMarketResearchOnWeb);
	const { project, analysis } = useDesk();
	const [form, setForm] = (0, import_react.useState)({
		name: "Market research",
		category: "Wireless headphones",
		description: "Compare competitor products, prices, features, and customer reviews.",
		countries: [...DEMO_MARKETS],
		competitors: [...DEMO_COMPETITORS],
		keywords: "headphones",
		researchTypes: [...RESEARCH_TYPES],
		useDemo: true,
		csvText: ""
	});
	const [error, setError] = (0, import_react.useState)("");
	const [running, setRunning] = (0, import_react.useState)(false);
	const [step, setStep] = (0, import_react.useState)(-1);
	const [useWebResearch, setUseWebResearch] = (0, import_react.useState)(false);
	const [webMarkets, setWebMarkets] = (0, import_react.useState)("US");
	function toggle(list, value) {
		return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
	}
	async function startWebResearch() {
		setError("");
		setRunning(true);
		setStep(0);
		try {
			const result = await collectWeb({ data: {
				category: form.category,
				question: form.description,
				markets: webMarkets.split(",").map((market) => market.trim()).filter(Boolean)
			} });
			if (!result.ok) {
				setError(result.error);
				setStep(-1);
				return;
			}
			setStep(1);
			const built = buildWebResearchProject({
				...form,
				useDemo: false
			}, `p-${Date.now()}`, (/* @__PURE__ */ new Date()).toISOString(), result);
			if (!built.ok) {
				setError(built.error);
				setStep(-1);
				return;
			}
			setStep(2);
			addProject(built.project);
			await navigate({ to: "/" });
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "Live market research failed.");
			setStep(-1);
		} finally {
			setRunning(false);
		}
	}
	async function start() {
		if (useWebResearch) {
			await startWebResearch();
			return;
		}
		setError("");
		const built = buildProject(form, `p-${Date.now()}`, (/* @__PURE__ */ new Date()).toISOString());
		if (!built.ok) {
			setError(built.error);
			setStep(-1);
			return;
		}
		setRunning(true);
		for (let index = 0; index < STEPS.length; index += 1) {
			setStep(index);
			await new Promise((resolve) => setTimeout(resolve, 220));
		}
		addProject(built.project);
		setRunning(false);
		await navigate({ to: "/" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "New research"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: "Research from your CSV or search a small set of public web results on request. The headphones catalog is demonstration data; web results are not exhaustive."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Project name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: form.name,
							onChange: (event) => setForm({
								...form,
								name: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Category",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: controlClass,
							value: form.category,
							onChange: (event) => {
								const category = event.target.value;
								setForm({
									...form,
									category,
									useDemo: /headphone/i.test(category) && form.useDemo
								});
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "What you want to learn",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: controlClass,
							rows: 3,
							value: form.description,
							onChange: (event) => setForm({
								...form,
								description: event.target.value
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-medium",
					children: "Research type"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: RESEARCH_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.researchTypes.includes(type),
							onChange: () => setForm({
								...form,
								researchTypes: toggle(form.researchTypes, type)
							})
						}), type]
					}, type))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 flex min-h-11 items-center gap-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: form.useDemo,
					disabled: !/headphone/i.test(form.category),
					onChange: (event) => {
						setUseWebResearch(false);
						setForm({
							...form,
							useDemo: event.target.checked
						});
					}
				}), "Use the wireless headphones demonstration dataset (headphones only)"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-2 flex min-h-11 items-center gap-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: useWebResearch,
					onChange: (event) => {
						const checked = event.target.checked;
						setUseWebResearch(checked);
						if (checked) setForm((current) => ({
							...current,
							useDemo: false,
							csvText: ""
						}));
					}
				}), "Search the web and build a dataset (Tavily + Gemini)"]
			}),
			useWebResearch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Markets (comma-separated, up to 3)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: webMarkets,
						onChange: (event) => setWebMarkets(event.target.value),
						placeholder: "US, UK, DE",
						maxLength: 130
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "self-end pb-2 text-sm text-muted",
					children: "Uses one capped web search. Only source-supported listings and exact review excerpts are saved; verify them at their links."
				})]
			}) : form.useDemo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-sm font-medium",
						children: "Markets in the demonstration set"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: DEMO_MARKETS.map((market) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: form.countries.includes(market),
								onChange: () => setForm({
									...form,
									countries: toggle(form.countries, market)
								})
							}), market]
						}, market))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-sm font-medium",
						children: "Competitors in the demonstration set"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: DEMO_COMPETITORS.map((competitor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: form.competitors.includes(competitor),
								onChange: () => setForm({
									...form,
									competitors: toggle(form.competitors, competitor)
								})
							}), competitor]
						}, competitor))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Keywords",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: controlClass,
						value: form.keywords,
						onChange: (event) => setForm({
							...form,
							keywords: event.target.value
						})
					})
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "For this category, upload a CSV with product and review rows you collected. Replace the template examples with your own sourced data; no demo rows will be mixed in."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex min-h-11 cursor-pointer items-center rounded-md border border-border px-3 text-sm",
					children: ["Import CSV", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: ".csv,text/csv",
						className: "sr-only",
						onChange: async (event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							const csvText = await file.text();
							setUseWebResearch(false);
							setForm({
								...form,
								csvText,
								useDemo: false
							});
						}
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-md border border-border px-3 text-sm",
					onClick: () => downloadText("marketmind-template.csv", CSV_TEMPLATE),
					children: "Download CSV template"
				})]
			}),
			form.csvText ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					"CSV loaded (",
					form.csvText.length,
					" characters). Demonstration data will not be mixed in."
				]
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-bad",
				role: "alert",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: running,
				onClick: () => void start(),
				className: "mt-4 min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60",
				children: running ? useWebResearch ? "Searching…" : "Working…" : useWebResearch ? "Search web and analyze" : "Start market research"
			}),
			step >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-4 flex flex-col gap-1 text-sm",
				"aria-live": "polite",
				children: (useWebResearch ? WEB_STEPS : STEPS).map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: index <= step ? "text-fg" : "text-muted",
					children: [
						index < step ? "Done" : index === step ? "Now" : "Waiting",
						" — ",
						label
					]
				}, label))
			}) : null
		] }),
		project && analysis ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Name matching on the open project",
			note: "Identical normalized names are treated as the same product in different markets. Similar but different names are not merged.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
				mode: project.dataMode,
				text: project.provenance
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2 text-sm",
				children: analysis.matches.map((match) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: match.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted",
					children: [" — ", match.markets.join(", ") || "one market"]
				})] }, match.name))
			})]
		}) : null
	] });
}
//#endregion
export { ResearchPage as component };
