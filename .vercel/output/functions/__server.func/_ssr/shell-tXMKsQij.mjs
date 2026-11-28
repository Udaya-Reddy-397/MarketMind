import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Sparkles, c as Plus, d as Menu, f as LayoutDashboard, h as Bot, i as Sun, l as Moon, m as Compass, o as Settings, p as FolderOpen, r as Table2, s as Scale, t as X, u as MessageSquareText } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-tXMKsQij.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Foreign currency units per 1 USD. ECB reference rates via Frankfurter, 2026-11-26. */
var SNAPSHOT_RATES = {
	base: "USD",
	date: "2026-11-26",
	perUsd: {
		USD: 1,
		EUR: .91116,
		GBP: .76314,
		INR: 92.45,
		JPY: 159.26
	},
	source: "snapshot",
	note: "Reference snapshot of ECB rates via Frankfurter for 2026-11-26 (foreign units per 1 USD). This is not a live quote until you refresh rates."
};
function convertToUsd(price, currency, book) {
	const code = currency.toUpperCase();
	const perUsd = book.perUsd[code];
	if (!perUsd || perUsd <= 0 || !Number.isFinite(price)) return null;
	return price / perUsd;
}
function fromUsd(usd, target, book) {
	const code = target.toUpperCase();
	const perUsd = book.perUsd[code];
	if (!perUsd || perUsd <= 0 || !Number.isFinite(usd)) return null;
	return usd * perUsd;
}
var DEFAULT_WEIGHTS = {
	dissatisfaction: .4,
	featureGap: .25,
	pricing: .2,
	competitiveGap: .15
};
var BASE_TOPICS = [
	{
		id: "battery",
		label: "Battery and power",
		keys: [
			"battery",
			"charging",
			"charge",
			"power",
			"runtime",
			"hours"
		]
	},
	{
		id: "comfort",
		label: "Comfort and fit",
		keys: [
			"comfort",
			"comfortable",
			"uncomfortable",
			"fit",
			"wear",
			"strap",
			"band",
			"heavy",
			"weight"
		]
	},
	{
		id: "connectivity",
		label: "Connectivity and syncing",
		keys: [
			"connectivity",
			"bluetooth",
			"wifi",
			"wi-fi",
			"disconnect",
			"pairing",
			"sync"
		]
	},
	{
		id: "noise",
		label: "Noise reduction",
		keys: [
			"noise cancellation",
			"noise cancelling",
			"noise cancel",
			"anc",
			"isolation"
		]
	},
	{
		id: "audio",
		label: "Audio quality",
		keys: [
			"sound",
			"audio",
			"bass",
			"bassy",
			"hi-res"
		]
	},
	{
		id: "calls",
		label: "Call quality",
		keys: [
			"microphone",
			"mic",
			"call",
			"calls",
			"voice pickup"
		]
	},
	{
		id: "price",
		label: "Price and value",
		keys: [
			"price",
			"expensive",
			"overpriced",
			"cheaper",
			"money",
			"value",
			"cost"
		]
	},
	{
		id: "durability",
		label: "Durability and reliability",
		keys: [
			"durability",
			"durable",
			"break",
			"broke",
			"broken",
			"crack",
			"failure",
			"failed",
			"reliable"
		]
	},
	{
		id: "performance",
		label: "Performance and accuracy",
		keys: [
			"performance",
			"accuracy",
			"accurate",
			"slow",
			"lag",
			"speed",
			"responsive"
		]
	},
	{
		id: "software",
		label: "Software and usability",
		keys: [
			"software",
			"app",
			"application",
			"interface",
			"update",
			"crash",
			"bug",
			"settings"
		]
	},
	{
		id: "design",
		label: "Design and display",
		keys: [
			"design",
			"style",
			"appearance",
			"screen",
			"display",
			"button"
		]
	},
	{
		id: "quality",
		label: "Build and quality",
		keys: [
			"quality",
			"cheap",
			"premium",
			"build",
			"material",
			"defect",
			"flimsy",
			"sturdy"
		]
	},
	{
		id: "support",
		label: "Customer support",
		keys: [
			"support",
			"warranty",
			"service",
			"return",
			"refund",
			"help"
		]
	}
];
var LIMITATIONS = "This is a heuristic on the loaded listings and written reviews only. It is not a forecast of sales, demand, or market size. A feature marked “Not listed” was absent from the collected feature list, which is not proof the product lacks it. Star ratings were not re-read by a second analyst.";
function clamp(n) {
	if (!Number.isFinite(n)) return 0;
	return Math.max(0, Math.min(100, Math.round(n)));
}
function sentimentOf(rating) {
	if (rating >= 4) return "positive";
	if (rating <= 2) return "negative";
	return "neutral";
}
function median(values) {
	if (!values.length) return null;
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
function avg(values) {
	if (!values.length) return null;
	return values.reduce((sum, value) => sum + value, 0) / values.length;
}
function normalizeWeights(weights) {
	const sum = weights.dissatisfaction + weights.featureGap + weights.pricing + weights.competitiveGap;
	if (sum <= 0) return { ...DEFAULT_WEIGHTS };
	return {
		dissatisfaction: weights.dissatisfaction / sum,
		featureGap: weights.featureGap / sum,
		pricing: weights.pricing / sum,
		competitiveGap: weights.competitiveGap / sum
	};
}
function scoreOf(parts, weights) {
	const w = normalizeWeights(weights);
	return clamp(parts.dissatisfaction * w.dissatisfaction + parts.featureGap * w.featureGap + parts.pricing * w.pricing + parts.competitiveGap * w.competitiveGap);
}
function money(value, currency) {
	const code = currency.toUpperCase();
	const digits = code === "JPY" || code === "INR" ? 0 : 2;
	try {
		return new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: code,
			maximumFractionDigits: digits
		}).format(value);
	} catch {
		return `${value.toFixed(digits)} ${code}`;
	}
}
function normalizeName(name) {
	return name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function cleanImport(products, reviews) {
	const notes = [];
	const seen = /* @__PURE__ */ new Set();
	const cleaned = [];
	for (const product of products) {
		const name = product.name.trim().replace(/\s+/g, " ");
		const competitor = product.competitor.trim();
		if (!name || !competitor || !Number.isFinite(product.price) || product.price < 0) {
			notes.push(`Skipped a listing with a missing name, competitor, or price.`);
			continue;
		}
		const key = `${normalizeName(name)}|${competitor.toLowerCase()}|${product.market}`;
		if (seen.has(key)) {
			notes.push(`Dropped a duplicate listing for ${name} in ${product.market}.`);
			continue;
		}
		seen.add(key);
		cleaned.push({
			...product,
			name,
			competitor,
			currency: product.currency.toUpperCase(),
			listedRating: Math.min(5, Math.max(0, product.listedRating || 0)),
			features: [...new Set(product.features.map((feature) => feature.trim()).filter(Boolean))]
		});
	}
	const ids = new Set(cleaned.map((product) => product.id));
	return {
		products: cleaned,
		reviews: reviews.filter((review) => {
			if (!review.text.trim()) {
				notes.push("Dropped an empty review.");
				return false;
			}
			if (!ids.has(review.productId)) {
				notes.push("Dropped a review that did not match a listing.");
				return false;
			}
			return true;
		}),
		notes
	};
}
function normalizedText(text) {
	return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function topicsForProducts(products) {
	const featureTopics = [...new Set(products.flatMap((product) => product.features.map((feature) => feature.trim()).filter(Boolean)))].filter((feature) => {
		const normalizedFeature = normalizedText(feature);
		return Boolean(normalizedFeature) && !BASE_TOPICS.some((topic) => topic.keys.some((key) => normalizedFeature.includes(normalizedText(key)) || normalizedText(key).includes(normalizedFeature)));
	}).map((feature) => {
		const words = normalizedText(feature).split(" ").filter(Boolean);
		const keys = [words.join(" "), ...words.slice(0, -1).map((word, index) => `${word} ${words[index + 1]}`)];
		return {
			id: `feature-${normalizeName(feature).replace(/\s+/g, "-")}`,
			label: feature,
			keys
		};
	});
	return [...BASE_TOPICS, ...featureTopics];
}
function topicsIn(text, topics) {
	const hay = normalizedText(text);
	return topics.filter((topic) => topic.keys.some((key) => hay.includes(normalizedText(key)))).map((topic) => topic.id);
}
function featureRequestPattern(feature) {
	const escaped = normalizedText(feature).split(" ").filter(Boolean).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+");
	if (!escaped) return /$^/;
	return new RegExp(`\\b(?:wish(?:\\s+it\\s+had)?|want|need|would like|could use|should have|hope for)\\s+(?:(?:a|an|the|more|better|some)\\s+)*${escaped}\\b|\\b(?:missing|lacks?|without)\\s+(?:(?:a|an|the)\\s+)?${escaped}\\b`, "i");
}
function hasFeature(product, feature) {
	const target = normalizedText(feature);
	return product.features.some((item) => normalizedText(item) === target);
}
function ratingGap(best, worst) {
	if (best == null || worst == null) return 0;
	return clamp((best - worst - .3) / 1.7 * 100);
}
function analyze(products, reviews, book, comparisonCurrency, weights, filters) {
	const filteredProducts = products.filter((product) => {
		if (filters.market !== "All" && product.market !== filters.market) return false;
		if (filters.competitor !== "All" && product.competitor !== filters.competitor) return false;
		return true;
	});
	const features = [...new Set(products.flatMap((product) => product.features.map((feature) => feature.trim()).filter(Boolean)))];
	const reviewTopics = topicsForProducts(products);
	const productById = new Map(filteredProducts.map((product) => [product.id, product]));
	const scopedReviews = reviews.filter((review) => productById.has(review.productId));
	const reviewBuckets = /* @__PURE__ */ new Map();
	for (const review of scopedReviews) {
		const bucket = reviewBuckets.get(review.productId) ?? [];
		bucket.push(review.rating);
		reviewBuckets.set(review.productId, bucket);
	}
	let unconverted = 0;
	const priced = filteredProducts.map((product) => {
		const priceUsd = convertToUsd(product.price, product.currency, book);
		if (priceUsd == null) unconverted += 1;
		const ratings = reviewBuckets.get(product.id) ?? [];
		return {
			...product,
			priceUsd,
			priceCmp: priceUsd == null ? null : fromUsd(priceUsd, comparisonCurrency, book),
			reviewAvg: avg(ratings),
			loadedReviews: ratings.length
		};
	});
	const cmpValues = priced.map((product) => product.priceCmp).filter((value) => value != null);
	const scored = scopedReviews.map((review) => {
		const product = productById.get(review.productId);
		return {
			...review,
			productName: product.name,
			competitor: product.competitor,
			sentiment: sentimentOf(review.rating),
			topics: topicsIn(review.text, reviewTopics)
		};
	});
	const topicStats = reviewTopics.map((topic) => {
		const rows = scored.filter((review) => review.topics.includes(topic.id));
		const quotes = rows.filter((review) => review.sentiment !== "neutral").slice(0, 3).map((review) => ({
			text: review.text,
			rating: review.rating,
			productName: review.productName,
			competitor: review.competitor
		}));
		return {
			id: topic.id,
			label: topic.label,
			pos: rows.filter((review) => review.sentiment === "positive").length,
			neg: rows.filter((review) => review.sentiment === "negative").length,
			neu: rows.filter((review) => review.sentiment === "neutral").length,
			quotes
		};
	}).sort((a, b) => b.neg - a.neg || b.pos - a.pos);
	const competitors = [...new Set(priced.map((product) => product.competitor))];
	const byCompetitor = competitors.map((competitor) => {
		const rows = priced.filter((product) => product.competitor === competitor);
		const texts = scored.filter((review) => review.competitor === competitor);
		return {
			competitor,
			listings: rows.length,
			avgPrice: avg(rows.map((product) => product.priceCmp).filter((value) => value != null)),
			avgListedRating: avg(rows.map((product) => product.listedRating).filter((value) => value > 0)),
			reviewAvg: avg(texts.map((review) => review.rating)),
			reviews: texts.length
		};
	}).sort((a, b) => (a.avgPrice ?? Infinity) - (b.avgPrice ?? Infinity));
	const byMarket = [...new Set(priced.map((product) => product.market))].map((market) => {
		const rows = priced.filter((product) => product.market === market);
		const texts = scored.filter((review) => review.market === market);
		return {
			market,
			listings: rows.length,
			avgPrice: avg(rows.map((product) => product.priceCmp).filter((value) => value != null)),
			reviewAvg: avg(texts.map((review) => review.rating))
		};
	});
	const featureRows = features.map((feature) => {
		return {
			feature,
			byCompetitor: Object.fromEntries(competitors.map((competitor) => {
				return [competitor, priced.some((product) => product.competitor === competitor && hasFeature(product, feature)) ? "Listed" : "Not listed"];
			}))
		};
	});
	const matchMap = /* @__PURE__ */ new Map();
	for (const product of priced) {
		const key = normalizeName(product.name);
		matchMap.set(key, [...matchMap.get(key) ?? [], product]);
	}
	const matches = [...matchMap.values()].map((group) => ({
		name: group[0].name,
		markets: [...new Set(group.map((product) => product.market))],
		ids: group.map((product) => product.id)
	}));
	const sentiment = {
		positive: scored.filter((review) => review.sentiment === "positive").length,
		negative: scored.filter((review) => review.sentiment === "negative").length,
		neutral: scored.filter((review) => review.sentiment === "neutral").length
	};
	const leader = byCompetitor.filter((row) => row.reviews >= 3 && row.reviewAvg != null).sort((a, b) => (b.reviewAvg ?? 0) - (a.reviewAvg ?? 0))[0];
	const priceSpread = (() => {
		const med = median(cmpValues);
		const min = cmpValues.length ? Math.min(...cmpValues) : null;
		const max = cmpValues.length ? Math.max(...cmpValues) : null;
		if (med == null || min == null || max == null || med === 0) return 0;
		return clamp((max - min) / med * 40);
	})();
	const opportunities = [];
	const enough = priced.length >= 3 && scored.length >= 12;
	let opportunityBlock = null;
	if (!enough) opportunityBlock = `Need at least 3 listings and 12 written reviews before scoring. This view has ${priced.length} listings and ${scored.length} reviews.`;
	else {
		for (const topic of topicStats) {
			const mentions = topic.pos + topic.neg + topic.neu;
			if (topic.neg < 3 || mentions < 5) continue;
			const dissatisfaction = clamp(topic.neg / mentions * Math.min(1, mentions / 10) * 100);
			if (dissatisfaction < 25) continue;
			const related = scored.filter((review) => review.topics.includes(topic.id) && review.sentiment === "negative");
			const counts = /* @__PURE__ */ new Map();
			for (const review of related) counts.set(review.competitor, (counts.get(review.competitor) ?? 0) + 1);
			const names = [...counts.entries()].filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]).map(([name]) => name);
			const worstName = names[0];
			const worst = byCompetitor.find((row) => row.competitor === worstName);
			const competitiveGap = ratingGap(leader?.reviewAvg ?? null, worst?.reviewAvg ?? null);
			const parts = {
				dissatisfaction,
				featureGap: 0,
				pricing: topic.id === "price" ? priceSpread : 0,
				competitiveGap
			};
			const score = scoreOf(parts, weights);
			opportunities.push({
				id: `topic-${topic.id}`,
				title: `${topic.label} keeps showing up as a complaint`,
				description: `${topic.neg} of ${mentions} loaded reviews that mention ${topic.label.toLowerCase()} are 1–2 stars. That is a reading of these texts, not a survey of every buyer.`,
				evidence: topic.quotes.map((quote) => `${quote.competitor} · ${quote.productName} · ${quote.rating}★ — “${quote.text}”`),
				competitors: names.length ? names : related.map((review) => review.competitor).filter((v, i, a) => a.indexOf(v) === i),
				complaints: related.slice(0, 4).map((review) => review.text),
				improvement: `Investigate the quoted ${topic.label.toLowerCase()} feedback and validate a proposed fix before making a product claim.`,
				positioning: worstName ? `If this holds beyond the sample, a rival can contrast itself with ${worstName} on ${topic.label.toLowerCase()} rather than claiming a whole market.` : "The complaints are spread across brands, so this is not a single-competitor weakness.",
				pricingNote: topic.id === "price" ? `Loaded prices in ${comparisonCurrency} span a wide range (pricing component ${priceSpread}). That is a catalog gap to investigate, not evidence of demand.` : "No separate pricing claim is attached to this complaint. A higher or lower shelf price is not inferred from it.",
				confidenceLabel: mentions >= 12 ? "Moderate sample" : "Limited sample",
				limitations: LIMITATIONS,
				validation: [
					"Read the cited reviews in full before treating the theme as real.",
					"Check whether the same complaint appears in sources you are allowed to use outside this file.",
					"Do not brief a price change from this card alone."
				],
				parts,
				score,
				scoreNote: "Weighted heuristic. A zero component means this card did not find that kind of evidence."
			});
		}
		for (const feature of features) {
			const requestPattern = featureRequestPattern(feature);
			const hits = scored.filter((review) => requestPattern.test(review.text));
			if (hits.length < 2) continue;
			const missing = competitors.filter((competitor) => priced.filter((product) => product.competitor === competitor).every((product) => !hasFeature(product, feature)));
			if (!missing.length) continue;
			const featureGap = clamp((competitors.length ? missing.length / competitors.length : 0) * Math.min(1, hits.length / 4) * 100);
			if (featureGap < 20) continue;
			const parts = {
				dissatisfaction: clamp(hits.filter((review) => review.sentiment === "negative").length / hits.length * 100 * .7),
				featureGap,
				pricing: 0,
				competitiveGap: 0
			};
			opportunities.push({
				id: `gap-${normalizeName(feature).replace(/\s+/g, "-")}`,
				title: `${feature} is requested and not listed everywhere`,
				description: `${hits.length} loaded reviews use request language about this feature. It is not listed for ${missing.length} of ${competitors.length} competitors in view. Not listed is not the same as confirmed absent.`,
				evidence: hits.slice(0, 3).map((review) => `${review.competitor} · ${review.productName} · ${review.rating}★ — “${review.text}”`),
				competitors: missing,
				complaints: hits.map((review) => review.text),
				improvement: `Decide whether ${feature} belongs in the offer. Confirm current product information before claiming a competitor lacks it.`,
				positioning: `A clear, verifiable ${feature} specification could answer a request appearing in the loaded reviews.`,
				pricingNote: "No price recommendation is derived from a missing feature flag.",
				confidenceLabel: "Limited sample",
				limitations: LIMITATIONS,
				validation: ["Open the current product page or manual. The feature list in this project can be stale.", "Count how often buyers actually return a product for this reason."],
				parts,
				score: scoreOf(parts, weights),
				scoreNote: "Feature-gap component uses how many competitors omit the feature from the collected list."
			});
		}
		if (cmpValues.length >= 4 && priceSpread >= 25) {
			const expensive = [...byCompetitor].filter((row) => row.avgPrice != null).sort((a, b) => (b.avgPrice ?? 0) - (a.avgPrice ?? 0))[0];
			const cheaperBetter = byCompetitor.find((row) => row.competitor !== expensive?.competitor && row.avgPrice != null && expensive?.avgPrice != null && row.avgPrice < expensive.avgPrice && (row.reviewAvg ?? 0) > (expensive.reviewAvg ?? 0) + .3);
			const parts = {
				dissatisfaction: topicStats.find((topic) => topic.id === "price") ? clamp(topicStats.find((topic) => topic.id === "price").neg / Math.max(1, topicStats.find((topic) => topic.id === "price").pos + topicStats.find((topic) => topic.id === "price").neg + topicStats.find((topic) => topic.id === "price").neu) * 100) : 0,
				featureGap: 0,
				pricing: priceSpread,
				competitiveGap: cheaperBetter ? ratingGap(cheaperBetter.reviewAvg, expensive?.reviewAvg ?? null) : 0
			};
			const min = Math.min(...cmpValues);
			const max = Math.max(...cmpValues);
			opportunities.push({
				id: "pricing-spread",
				title: "Loaded prices leave room to investigate a position",
				description: `Converted prices run from ${money(min, comparisonCurrency)} to ${money(max, comparisonCurrency)}. ${cheaperBetter && expensive ? `${expensive.competitor} averages higher than ${cheaperBetter.competitor}, while loaded review stars favor ${cheaperBetter.competitor}.` : "No cheaper competitor is clearly better rated in this slice."} This is not a demand estimate.`,
				evidence: byCompetitor.filter((row) => row.avgPrice != null).map((row) => `${row.competitor}: average ${money(row.avgPrice ?? 0, comparisonCurrency)} across ${row.listings} listings; loaded review average ${row.reviewAvg?.toFixed(2) ?? "n/a"} (${row.reviews} texts).`),
				competitors: [expensive?.competitor, cheaperBetter?.competitor].filter((name) => Boolean(name)),
				complaints: topicStats.find((topic) => topic.id === "price")?.quotes.map((quote) => quote.text) ?? [],
				improvement: "Pick a tested spec, then price against the better-rated neighbor in this file. Re-check live shelves first.",
				positioning: "Position on a complaint you can fix, not on “the market wants a cheaper version.”",
				pricingNote: `Any band between the budget cluster and the premium cluster is a hypothesis. Country price gaps here are currency-normalized shelf differences, not proof that one country has more buyers.`,
				confidenceLabel: "Limited sample",
				limitations: LIMITATIONS,
				validation: ["Refresh exchange rates and shelf prices before using a number in a deck.", "Do not infer country demand from a higher converted price."],
				parts,
				score: scoreOf(parts, weights),
				scoreNote: "Pricing component scales the gap between the highest and lowest converted price against the median."
			});
		}
	}
	opportunities.sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
	return {
		products: priced,
		reviews: scored,
		unconverted,
		price: {
			min: cmpValues.length ? Math.min(...cmpValues) : null,
			max: cmpValues.length ? Math.max(...cmpValues) : null,
			avg: avg(cmpValues),
			median: median(cmpValues)
		},
		byCompetitor,
		byMarket,
		sentiment,
		topics: topicStats.filter((topic) => topic.pos + topic.neg + topic.neu > 0),
		opportunities: opportunities.slice(0, 6),
		opportunityBlock,
		featureRows,
		competitors,
		matches
	};
}
function evidencePacket(analysis, comparisonCurrency, book, label) {
	return JSON.stringify({
		dataLabel: label,
		rateSource: book.source,
		rateDate: book.date,
		rateNote: book.note,
		comparisonCurrency,
		listings: analysis.products.length,
		writtenReviews: analysis.reviews.length,
		unconvertedListings: analysis.unconverted,
		price: analysis.price,
		competitors: analysis.byCompetitor,
		markets: analysis.byMarket,
		sentiment: analysis.sentiment,
		topics: analysis.topics.map((topic) => ({
			topic: topic.label,
			positive: topic.pos,
			negative: topic.neg,
			neutral: topic.neu
		})),
		opportunities: analysis.opportunities.map((item) => ({
			title: item.title,
			score: item.score,
			parts: item.parts,
			description: item.description,
			evidence: item.evidence.slice(0, 3),
			limitations: item.limitations
		})),
		block: analysis.opportunityBlock
	});
}
function answerLocally(question, analysis, currency) {
	const q = question.toLowerCase();
	const priced = analysis.products.filter((product) => product.priceCmp != null);
	const evidence = [];
	const none = "The loaded dataset does not have enough rows to answer that.";
	if (!analysis.products.length) return {
		matched: true,
		text: none,
		evidence: []
	};
	const lowest = [...priced].sort((a, b) => (a.priceCmp ?? 0) - (b.priceCmp ?? 0))[0];
	const highest = [...priced].sort((a, b) => (b.priceCmp ?? 0) - (a.priceCmp ?? 0))[0];
	const bestRated = [...analysis.byCompetitor].filter((row) => row.reviewAvg != null).sort((a, b) => (b.reviewAvg ?? 0) - (a.reviewAvg ?? 0))[0];
	const worstProduct = [...analysis.products].filter((product) => product.reviewAvg != null).sort((a, b) => (a.reviewAvg ?? 5) - (b.reviewAvg ?? 5))[0];
	if (/lowest|cheapest|less expensive/.test(q)) {
		if (!lowest) return {
			matched: true,
			text: "No listing could be converted into the comparison currency.",
			evidence: []
		};
		evidence.push(`${lowest.competitor} ${lowest.name} in ${lowest.market}: ${money(lowest.price, lowest.currency)} → ${money(lowest.priceCmp ?? 0, currency)}.`);
		return {
			matched: true,
			text: `The lowest converted price in this view is ${lowest.name} by ${lowest.competitor} (${lowest.market}) at ${money(lowest.priceCmp ?? 0, currency)}. Original price ${money(lowest.price, lowest.currency)}.`,
			evidence
		};
	}
	if (/highest price|most expensive|price difference|compare price|prices differ/.test(q)) {
		if (!lowest || !highest) return {
			matched: true,
			text: "Not enough converted prices.",
			evidence: []
		};
		const lines = analysis.byCompetitor.filter((row) => row.avgPrice != null).map((row) => `${row.competitor} average ${money(row.avgPrice ?? 0, currency)}`);
		return {
			matched: true,
			text: `Converted prices run from ${money(lowest.priceCmp ?? 0, currency)} (${lowest.name}, ${lowest.market}) to ${money(highest.priceCmp ?? 0, currency)} (${highest.name}, ${highest.market}). Competitor averages: ${lines.join("; ")}.`,
			evidence: lines
		};
	}
	if (/highest rating|best rated|who has the best/.test(q)) {
		if (!bestRated?.reviewAvg) return {
			matched: true,
			text: none,
			evidence: []
		};
		return {
			matched: true,
			text: `Among loaded written reviews, ${bestRated.competitor} averages ${bestRated.reviewAvg.toFixed(2)} stars across ${bestRated.reviews} texts. Listed catalog ratings can differ and are shown in the comparison table.`,
			evidence: [`${bestRated.reviews} written reviews, not the full retailer review count.`]
		};
	}
	if (/complaint|dislike|negative|pain|what.*(hate|wrong)/.test(q)) {
		const top = analysis.topics.filter((topic) => topic.neg > 0).slice(0, 3);
		if (!top.length) return {
			matched: true,
			text: "No negative topic hits in this view.",
			evidence: []
		};
		return {
			matched: true,
			text: `Most common negative themes in the loaded reviews: ${top.map((topic) => `${topic.label} (${topic.neg} negative)`).join(", ")}.`,
			evidence: top.flatMap((topic) => topic.quotes.map((quote) => `${quote.productName}: “${quote.text}”`)).slice(0, 4)
		};
	}
	if (/like most|praise|love|positive feature|what.*like/.test(q)) {
		const top = [...analysis.topics].sort((a, b) => b.pos - a.pos).filter((topic) => topic.pos > 0).slice(0, 3);
		return {
			matched: true,
			text: top.length ? `Most praised themes by count of 4–5 star reviews: ${top.map((topic) => `${topic.label} (${topic.pos})`).join(", ")}.` : "No positive topic hits in this view.",
			evidence: top.flatMap((topic) => topic.quotes.filter((quote) => quote.rating >= 4).map((quote) => `${quote.productName}: “${quote.text}”`)).slice(0, 4)
		};
	}
	if (/opportunit|gap|improv|should we|strategy|position/.test(q)) {
		if (analysis.opportunityBlock) return {
			matched: true,
			text: analysis.opportunityBlock,
			evidence: []
		};
		const top = analysis.opportunities[0];
		if (!top) return {
			matched: true,
			text: "No opportunity cleared the evidence minimum.",
			evidence: []
		};
		return {
			matched: true,
			text: `Strongest heuristic lead: ${top.title} (score ${top.score ?? "n/a"}). ${top.description} ${top.pricingNote}`,
			evidence: top.evidence
		};
	}
	if (/most negative|worst feedback|lowest rating/.test(q)) {
		if (!worstProduct?.reviewAvg) return {
			matched: true,
			text: none,
			evidence: []
		};
		return {
			matched: true,
			text: `Lowest average among listings that have written reviews loaded: ${worstProduct.name} (${worstProduct.competitor}, ${worstProduct.market}) at ${worstProduct.reviewAvg.toFixed(2)} from ${worstProduct.loadedReviews} texts.`,
			evidence: analysis.reviews.filter((review) => review.productId === worstProduct.id && review.sentiment === "negative").slice(0, 3).map((review) => review.text)
		};
	}
	if (/summar|overview|what did we find/.test(q)) return {
		matched: true,
		text: `This view has ${analysis.products.length} listings and ${analysis.reviews.length} written reviews. Sentiment split is ${analysis.sentiment.positive} positive, ${analysis.sentiment.neutral} neutral, ${analysis.sentiment.negative} negative, using star ratings on the loaded texts. ${analysis.opportunities[0] ? `Top lead: ${analysis.opportunities[0].title}.` : analysis.opportunityBlock ?? ""}`,
		evidence: analysis.byCompetitor.slice(0, 5).map((row) => `${row.competitor}: ${row.listings} listings, review avg ${row.reviewAvg?.toFixed(2) ?? "n/a"}`)
	};
	if (/countr|market demand|which market/.test(q)) return {
		matched: true,
		text: `Country rows are shelf and review differences only. A higher converted price or fewer competitors is not evidence of demand. ${analysis.byMarket.map((row) => `${row.market}: ${row.listings} listings, avg ${row.avgPrice != null ? money(row.avgPrice, currency) : "n/a"}, review avg ${row.reviewAvg?.toFixed(2) ?? "n/a"}`).join(". ")}.`,
		evidence: ["No market-size or search-volume field is in the dataset."]
	};
	const normalizedQuestion = normalizedText(question);
	const askedTopic = analysis.topics.map((topic) => {
		const label = normalizedText(topic.label);
		const words = label.split(" ").filter((word) => word.length >= 3);
		const matchedWords = words.filter((word) => normalizedQuestion.split(" ").includes(word)).length;
		return {
			topic,
			score: normalizedQuestion.includes(label) ? 1e3 + label.length : matchedWords * 10 + Math.max(...words.map((word) => word.length), 0)
		};
	}).filter((item) => item.score > 0).sort((a, b) => b.score - a.score)[0]?.topic;
	if (askedTopic) return {
		matched: true,
		text: `${askedTopic.label}: ${askedTopic.pos} positive, ${askedTopic.neu} neutral, ${askedTopic.neg} negative mentions in the loaded reviews.`,
		evidence: askedTopic.quotes.map((quote) => `${quote.productName} (${quote.rating}★): “${quote.text}”`)
	};
	return {
		matched: false,
		text: "",
		evidence: []
	};
}
function strategyDraft(analysis, currency, category = "product") {
	const top = analysis.opportunities;
	const lead = top[0];
	const prices = analysis.price;
	return [
		{
			heading: "What this is",
			body: "A briefing from the loaded listings and written reviews. Interpretation is marked as such. Nothing here is a promise of commercial success."
		},
		{
			heading: "Product idea to investigate",
			body: lead ? `${lead.title}. ${lead.improvement}` : analysis.opportunityBlock ?? "Not enough evidence to propose a product idea."
		},
		{
			heading: "Who it might be for",
			body: `Hypothesis only: customers considering ${category.toLowerCase()} who care about the issues in the loaded reviews. This file does not contain a demographic study.`
		},
		{
			heading: "Positioning",
			body: lead?.positioning ?? "Hold positioning until a complaint clears the evidence minimum."
		},
		{
			heading: "Pricing hypothesis",
			body: prices.min != null && prices.max != null ? `Converted shelf prices in view run ${money(prices.min, currency)} to ${money(prices.max, currency)} (median ${prices.median != null ? money(prices.median, currency) : "n/a"}). Use that only as context. Do not treat a gap as unmet demand.` : "Prices could not be converted."
		},
		{
			heading: "Differentiation versus named competitors",
			body: analysis.byCompetitor.map((row) => {
				return `${row.competitor}: ${row.listings} listings, loaded review average ${row.reviewAvg?.toFixed(2) ?? "n/a"} (${row.reviews} texts)${row.avgPrice != null ? `, average converted price ${money(row.avgPrice, currency)}` : ""}`;
			}).join(" ")
		},
		{
			heading: "Feature priority",
			body: top.length ? top.slice(0, 3).map((item) => `${item.title} — ${item.improvement}`).join(" ") : "No priority until more reviews are loaded."
		},
		{
			heading: "Risks",
			body: "The written reviews are a small labeled sample or an import, not the full retailer corpus. Feature lists can be incomplete. Exchange rates may be a dated snapshot. AI wording, if you request it, must not add facts beyond this brief."
		},
		{
			heading: "Validation steps",
			body: "Review the cited feedback in full, test the most repeated issue under realistic conditions, verify current prices and specifications from permitted sources, and speak with recent buyers before making a decision."
		}
	];
}
var useMarket = create((set) => ({
	projects: [],
	activeId: "",
	filters: {
		market: "All",
		competitor: "All"
	},
	weights: DEFAULT_WEIGHTS,
	rates: SNAPSHOT_RATES,
	comparisonCurrency: "USD",
	theme: "dark",
	threads: {},
	setActive: (id) => set({
		activeId: id,
		filters: {
			market: "All",
			competitor: "All"
		}
	}),
	setFilters: (filters) => set((state) => ({ filters: {
		...state.filters,
		...filters
	} })),
	setWeights: (weights) => set({ weights }),
	setRates: (rates) => set({ rates }),
	setCurrency: (comparisonCurrency) => set({ comparisonCurrency }),
	setTheme: (theme) => set({ theme }),
	addProject: (project) => set((state) => ({
		projects: [project, ...state.projects],
		activeId: project.id,
		filters: {
			market: "All",
			competitor: "All"
		}
	})),
	removeProject: (id) => set((state) => {
		const projects = state.projects.filter((project) => project.id !== id);
		const threads = { ...state.threads };
		delete threads[id];
		return {
			projects,
			threads,
			activeId: state.activeId === id ? projects[0]?.id ?? "" : state.activeId
		};
	}),
	toggleExclude: (productId) => set((state) => ({ projects: state.projects.map((project) => {
		if (project.id !== state.activeId) return project;
		const excludedIds = project.excludedIds.includes(productId) ? project.excludedIds.filter((item) => item !== productId) : [...project.excludedIds, productId];
		return {
			...project,
			excludedIds
		};
	}) })),
	saveStrategy: (text) => set((state) => ({ projects: state.projects.map((project) => project.id === state.activeId ? {
		...project,
		aiStrategy: text,
		aiStrategyAt: (/* @__PURE__ */ new Date()).toISOString()
	} : project) })),
	pushMessage: (message) => set((state) => {
		const prior = state.threads[state.activeId] ?? [];
		return { threads: {
			...state.threads,
			[state.activeId]: [...prior, message].slice(-30)
		} };
	}),
	clearThread: () => set((state) => ({ threads: {
		...state.threads,
		[state.activeId]: []
	} })),
	hydrate: (partial) => set((state) => ({
		...state,
		...partial,
		projects: partial.projects?.length ? partial.projects : state.projects,
		activeId: partial.activeId && (partial.projects ?? state.projects).some((project) => project.id === partial.activeId) ? partial.activeId : partial.projects?.[0]?.id ?? state.activeId
	}))
}));
var STORAGE_KEY = "marketmind-v1";
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Panel({ title, note, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-lg border border-border bg-surface p-4", className),
		children: [
			title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl text-fg",
				children: title
			}) : null,
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: title || note ? "mt-3" : void 0,
				children
			})
		]
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-surface px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-2xl tabular-nums text-fg",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted",
				children: hint
			}) : null
		]
	});
}
function Banner({ mode, text }) {
	if (mode === "demonstration") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex w-fit items-center rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted",
		role: "note",
		children: "Demo data"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "rounded-lg border border-warn bg-warn-bg px-3 py-2 text-sm text-fg",
		role: "note",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-semibold",
			children: mode === "web_research" ? "Web research. " : "Imported file. "
		}), text]
	});
}
function Empty({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-display text-2xl text-fg",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 max-w-xl text-muted",
		children: body
	})] });
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1 text-sm font-medium text-fg",
		children: [label, children]
	});
}
var controlClass = "min-h-11 rounded-md border border-border bg-bg px-3 text-sm font-normal text-fg outline-none";
function ChartFrame({ title, note, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title,
		note,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64 w-full",
			children
		})
	});
}
function FiltersBar() {
	const { project } = useDeskSafe();
	const filters = useMarket((state) => state.filters);
	const setFilters = useMarket((state) => state.setFilters);
	if (!project) return null;
	const markets = [...new Set(project.products.map((product) => product.market))];
	const competitors = [...new Set(project.products.map((product) => product.competitor))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "no-print flex flex-wrap gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Market",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: controlClass,
				value: filters.market,
				onChange: (event) => setFilters({ market: event.target.value }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All" }), markets.map((market) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: market }, market))]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Competitor",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				className: controlClass,
				value: filters.competitor,
				onChange: (event) => setFilters({ competitor: event.target.value }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All" }), competitors.map((competitor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: competitor }, competitor))]
			})
		})]
	});
}
function useDeskSafe() {
	const projects = useMarket((state) => state.projects);
	const activeId = useMarket((state) => state.activeId);
	return { project: projects.find((item) => item.id === activeId) ?? null };
}
function ScoreBits({ parts, score }) {
	const rows = [
		["Dissatisfaction", parts.dissatisfaction],
		["Feature gap", parts.featureGap],
		["Pricing", parts.pricing],
		["Competitive gap", parts.competitiveGap]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-2 sm:grid-cols-2",
		children: [rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-xs text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums",
				children: value
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-primary",
				style: { width: `${value}%` }
			})
		})] }, label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted sm:col-span-2",
			children: [
				"Overall ",
				score ?? "not scored",
				". Weights are in Settings. A zero means that component had no supporting slice, not that the market is fine."
			]
		})]
	});
}
function downloadText(filename, text, mime = "text/csv") {
	const blob = new Blob([text], { type: mime });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}
function csvEscape(value) {
	const text = String(value ?? "");
	return /[",\n]/.test(text) ? `"${text.replaceAll("\"", "\"\"")}"` : text;
}
var NAV = [
	{
		to: "/",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/research",
		label: "New Research",
		icon: Plus
	},
	{
		to: "/compare",
		label: "Competitor Comparison",
		icon: Scale
	},
	{
		to: "/reviews",
		label: "Review Insights",
		icon: MessageSquareText
	},
	{
		to: "/features",
		label: "Product Feature Analysis",
		icon: Table2
	},
	{
		to: "/opportunities",
		label: "Market Opportunities",
		icon: Compass
	},
	{
		to: "/strategy",
		label: "AI Strategy Generator",
		icon: Sparkles
	},
	{
		to: "/assistant",
		label: "AI Research Assistant",
		icon: Bot
	},
	{
		to: "/saved",
		label: "Saved Research",
		icon: FolderOpen
	},
	{
		to: "/settings",
		label: "Settings",
		icon: Settings
	}
];
function Shell({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const theme = useMarket((state) => state.theme);
	const setTheme = useMarket((state) => state.setTheme);
	const projects = useMarket((state) => state.projects);
	const activeId = useMarket((state) => state.activeId);
	const setActive = useMarket((state) => state.setActive);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const data = JSON.parse(raw);
				if (Array.isArray(data.projects) && data.projects.every((project) => project && Array.isArray(project.products) && Array.isArray(project.reviews) && typeof project.id === "string")) useMarket.getState().hydrate(data);
			}
		} catch {}
		return useMarket.subscribe((state) => {
			const payload = {
				projects: state.projects,
				activeId: state.activeId,
				filters: state.filters,
				weights: state.weights,
				rates: state.rates,
				comparisonCurrency: state.comparisonCurrency,
				theme: state.theme,
				threads: state.threads
			};
			localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
		});
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
	}, [theme]);
	const active = projects.find((project) => project.id === activeId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-bg text-fg",
		children: [
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "no-print fixed inset-0 z-30 bg-fg/40 lg:hidden",
				"aria-label": "Close menu",
				onClick: () => setOpen(false)
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("no-print fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-surface transition-transform lg:static lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "block",
						onClick: () => setOpen(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-xl text-fg",
							children: "MarketMind"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-xs tracking-wide text-muted uppercase",
							children: "AI research desk"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "grid size-11 place-items-center lg:hidden",
						onClick: () => setOpen(false),
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex flex-1 flex-col gap-1 overflow-y-auto px-2 pb-4",
					children: NAV.map((item) => {
						const Icon = item.icon;
						const on = pathname === item.to;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							onClick: () => setOpen(false),
							className: cn("flex min-h-11 items-center gap-2 rounded-md px-3 text-sm", on ? "bg-primary text-primary-fg" : "text-fg hover:bg-surface-2"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4 shrink-0",
								"aria-hidden": true
							}), item.label]
						}, item.to);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "no-print sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-border bg-bg/95 px-4 py-3 backdrop-blur",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center lg:hidden",
							onClick: () => setOpen(true),
							"aria-label": "Open menu",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: active ? active.name : "No research open"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted",
								children: active ? active.dataMode === "web_research" ? "Web research" : active.dataMode === "imported" ? "Imported CSV" : "" : "Start a research project"
							})]
						}),
						projects.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "min-h-11 max-w-full rounded-md border border-border bg-surface px-2 text-sm",
							value: activeId,
							onChange: (event) => setActive(event.target.value),
							"aria-label": "Open research project",
							children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: project.id,
								children: project.name
							}, project.id))
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "grid size-11 place-items-center rounded-md border border-border bg-surface",
							onClick: () => setTheme(theme === "dark" ? "light" : "dark"),
							"aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
							children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-5 sm:px-6",
					children
				})]
			})
		]
	});
}
//#endregion
export { useMarket as S, downloadText as _, Field as a, normalizeWeights as b, SNAPSHOT_RATES as c, Stat as d, analyze as f, csvEscape as g, controlClass as h, Empty as i, ScoreBits as l, cleanImport as m, ChartFrame as n, FiltersBar as o, answerLocally as p, DEFAULT_WEIGHTS as r, Panel as s, Banner as t, Shell as u, evidencePacket as v, strategyDraft as x, money as y };
