import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useServerFn, n as collectMarketResearchOnWeb } from "./ai-BpKtkR7A.mjs";
import { S as useMarket, _ as downloadText, a as Field, h as controlClass, m as cleanImport, s as Panel, t as Banner, u as Shell } from "./shell-tXMKsQij.mjs";
import { t as useDesk } from "./use-desk-Cmu3eZMZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/research-Bx-3y79U.js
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
var DEMO_CATEGORY = "Wireless headphones";
var F = {
	anc: "Active noise cancellation",
	trans: "Transparency mode",
	multi: "Multipoint Bluetooth",
	eq: "Companion app EQ",
	usbc: "USB-C charging",
	fold: "Foldable",
	pads: "Replaceable ear pads",
	water: "Water resistance",
	low: "Low-latency mode",
	hires: "Hi-Res audio",
	spatial: "Spatial audio"
};
var COUNTRY = {
	US: "United States",
	UK: "United Kingdom",
	DE: "Germany",
	IN: "India",
	JP: "Japan"
};
function listing(partial) {
	return {
		...partial,
		category: DEMO_CATEGORY,
		country: partial.country ?? COUNTRY[partial.market] ?? partial.market,
		url: `https://example.invalid/demo/${partial.id}`,
		collectedAt: "2026-11-20"
	};
}
var DEMO_PRODUCTS = [
	listing({
		id: "sn-halo-us",
		name: "SoundNest Halo X",
		competitor: "SoundNest",
		description: "Premium over-ear ANC headphones. Catalog claims about 30 hours.",
		market: "US",
		price: 249,
		currency: "USD",
		listedRating: 4.1,
		listedReviewCount: 1840,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.eq,
			F.usbc,
			F.spatial
		]
	}),
	listing({
		id: "sn-halo-uk",
		name: "SoundNest Halo X",
		competitor: "SoundNest",
		description: "UK listing of the Halo X. Same claimed battery and ANC feature set.",
		market: "UK",
		price: 199,
		currency: "GBP",
		listedRating: 4,
		listedReviewCount: 640,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.eq,
			F.usbc,
			F.spatial
		]
	}),
	listing({
		id: "sn-halo-de",
		name: "SoundNest Halo X",
		competitor: "SoundNest",
		description: "German listing of the Halo X.",
		market: "DE",
		price: 229,
		currency: "EUR",
		listedRating: 4.2,
		listedReviewCount: 510,
		availability: "Limited",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.eq,
			F.usbc,
			F.spatial
		]
	}),
	listing({
		id: "sn-halo-in",
		name: "SoundNest Halo X",
		competitor: "SoundNest",
		description: "India listing of the Halo X.",
		market: "IN",
		price: 22990,
		currency: "INR",
		listedRating: 3.9,
		listedReviewCount: 420,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.eq,
			F.usbc,
			F.spatial
		]
	}),
	listing({
		id: "pf-arc-us",
		name: "PulseForge Arc 2",
		competitor: "PulseForge",
		description: "Mid-price ANC headphones with a 24 hour claim.",
		market: "US",
		price: 129,
		currency: "USD",
		listedRating: 4.3,
		listedReviewCount: 2210,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.usbc,
			F.eq,
			F.fold
		]
	}),
	listing({
		id: "pf-arc-uk",
		name: "PulseForge Arc 2",
		competitor: "PulseForge",
		description: "UK listing of the Arc 2.",
		market: "UK",
		price: 99,
		currency: "GBP",
		listedRating: 4.4,
		listedReviewCount: 880,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.usbc,
			F.eq,
			F.fold
		]
	}),
	listing({
		id: "pf-arc-de",
		name: "PulseForge Arc 2",
		competitor: "PulseForge",
		description: "German listing of the Arc 2.",
		market: "DE",
		price: 119,
		currency: "EUR",
		listedRating: 4.2,
		listedReviewCount: 470,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.usbc,
			F.eq,
			F.fold
		]
	}),
	listing({
		id: "pf-arc-in",
		name: "PulseForge Arc 2",
		competitor: "PulseForge",
		description: "India listing of the Arc 2.",
		market: "IN",
		price: 11490,
		currency: "INR",
		listedRating: 4,
		listedReviewCount: 960,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.usbc,
			F.eq,
			F.fold
		]
	}),
	listing({
		id: "ab-luft-de",
		name: "AeroBeat Luft",
		competitor: "AeroBeat",
		description: "Comfort-focused ANC headphones with replaceable pads.",
		market: "DE",
		price: 169,
		currency: "EUR",
		listedRating: 4.5,
		listedReviewCount: 390,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.usbc,
			F.pads
		]
	}),
	listing({
		id: "ab-luft-us",
		name: "AeroBeat Luft",
		competitor: "AeroBeat",
		description: "US listing of the Luft.",
		market: "US",
		price: 189,
		currency: "USD",
		listedRating: 4.4,
		listedReviewCount: 760,
		availability: "In stock",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.usbc,
			F.pads
		]
	}),
	listing({
		id: "ab-luft-uk",
		name: "AeroBeat Luft",
		competitor: "AeroBeat",
		description: "UK listing of the Luft.",
		market: "UK",
		price: 149,
		currency: "GBP",
		listedRating: 4.6,
		listedReviewCount: 280,
		availability: "Limited",
		features: [
			F.anc,
			F.trans,
			F.multi,
			F.usbc,
			F.pads
		]
	}),
	listing({
		id: "na-quiet-uk",
		name: "Nimbus Quiet One",
		competitor: "Nimbus Audio",
		description: "Travel ANC headphones with a 20 hour claim.",
		market: "UK",
		price: 139,
		currency: "GBP",
		listedRating: 3.6,
		listedReviewCount: 540,
		availability: "In stock",
		features: [
			F.anc,
			F.usbc,
			F.fold
		]
	}),
	listing({
		id: "na-quiet-us",
		name: "Nimbus Quiet One",
		competitor: "Nimbus Audio",
		description: "US listing of the Quiet One.",
		market: "US",
		price: 179,
		currency: "USD",
		listedRating: 3.5,
		listedReviewCount: 990,
		availability: "In stock",
		features: [
			F.anc,
			F.usbc,
			F.fold
		]
	}),
	listing({
		id: "na-quiet-de",
		name: "Nimbus Quiet One",
		competitor: "Nimbus Audio",
		description: "German listing of the Quiet One.",
		market: "DE",
		price: 159,
		currency: "EUR",
		listedRating: 3.7,
		listedReviewCount: 210,
		availability: "Out of stock",
		features: [
			F.anc,
			F.usbc,
			F.fold
		]
	}),
	listing({
		id: "le-lite-in",
		name: "Lumen Ear Lite",
		competitor: "Lumen Ear",
		description: "Budget on-ear wireless pair without ANC.",
		market: "IN",
		price: 3499,
		currency: "INR",
		listedRating: 4.1,
		listedReviewCount: 3200,
		availability: "In stock",
		features: [F.usbc, F.fold]
	}),
	listing({
		id: "le-lite-us",
		name: "Lumen Ear Lite",
		competitor: "Lumen Ear",
		description: "US listing of the Lite.",
		market: "US",
		price: 45,
		currency: "USD",
		listedRating: 4,
		listedReviewCount: 1500,
		availability: "In stock",
		features: [F.usbc, F.fold]
	}),
	listing({
		id: "le-pro-in",
		name: "Lumen Ear Pro",
		competitor: "Lumen Ear",
		description: "Budget ANC pair with a basic companion app.",
		market: "IN",
		price: 7490,
		currency: "INR",
		listedRating: 4.2,
		listedReviewCount: 870,
		availability: "In stock",
		features: [
			F.anc,
			F.usbc,
			F.eq,
			F.water
		]
	}),
	listing({
		id: "le-pro-us",
		name: "Lumen Ear Pro",
		competitor: "Lumen Ear",
		description: "US listing of the Pro.",
		market: "US",
		price: 79,
		currency: "USD",
		listedRating: 4.1,
		listedReviewCount: 640,
		availability: "Limited",
		features: [
			F.anc,
			F.usbc,
			F.eq,
			F.water
		]
	}),
	listing({
		id: "sn-mini-us",
		name: "SoundNest Halo Mini",
		competitor: "SoundNest",
		description: "Smaller SoundNest pair without ANC.",
		market: "US",
		price: 99,
		currency: "USD",
		listedRating: 3.4,
		listedReviewCount: 430,
		availability: "In stock",
		features: [F.usbc, F.fold]
	}),
	listing({
		id: "ab-studio-de",
		name: "AeroBeat Studio Ref",
		competitor: "AeroBeat",
		description: "Heavier studio-leaning wireless pair with Hi-Res playback.",
		market: "DE",
		price: 249,
		currency: "EUR",
		listedRating: 4.7,
		listedReviewCount: 160,
		availability: "In stock",
		features: [
			F.usbc,
			F.pads,
			F.hires
		]
	}),
	listing({
		id: "ab-studio-us",
		name: "AeroBeat Studio Ref",
		competitor: "AeroBeat",
		description: "US listing of the Studio Ref.",
		market: "US",
		price: 279,
		currency: "USD",
		listedRating: 4.6,
		listedReviewCount: 240,
		availability: "Limited",
		features: [
			F.usbc,
			F.pads,
			F.hires
		]
	}),
	listing({
		id: "ab-studio-jp",
		name: "AeroBeat Studio Ref",
		competitor: "AeroBeat",
		description: "Japan listing of the Studio Ref.",
		market: "JP",
		price: 42800,
		currency: "JPY",
		listedRating: 4.6,
		listedReviewCount: 90,
		availability: "In stock",
		features: [
			F.usbc,
			F.pads,
			F.hires
		]
	}),
	listing({
		id: "pf-sport-us",
		name: "PulseForge Sport Clip",
		competitor: "PulseForge",
		description: "Open-fit sport clip with low-latency mode. No ANC.",
		market: "US",
		price: 79,
		currency: "USD",
		listedRating: 4.2,
		listedReviewCount: 710,
		availability: "In stock",
		features: [
			F.usbc,
			F.water,
			F.low
		]
	}),
	listing({
		id: "pf-sport-de",
		name: "PulseForge Sport Clip",
		competitor: "PulseForge",
		description: "German listing of the Sport Clip.",
		market: "DE",
		price: 69,
		currency: "EUR",
		listedRating: 4.1,
		listedReviewCount: 120,
		availability: "In stock",
		features: [
			F.usbc,
			F.water,
			F.low
		]
	}),
	listing({
		id: "na-open-uk",
		name: "Nimbus Open Air",
		competitor: "Nimbus Audio",
		description: "Open-ear headphones. Isolation is not the design goal.",
		market: "UK",
		price: 79,
		currency: "GBP",
		listedRating: 4,
		listedReviewCount: 300,
		availability: "In stock",
		features: [F.usbc, F.trans]
	}),
	listing({
		id: "na-open-us",
		name: "Nimbus Open Air",
		competitor: "Nimbus Audio",
		description: "US listing of the Open Air.",
		market: "US",
		price: 99,
		currency: "USD",
		listedRating: 3.9,
		listedReviewCount: 410,
		availability: "In stock",
		features: [F.usbc, F.trans]
	})
];
var DEMO_REVIEWS = [
	[
		"sn-halo-us",
		2,
		"2026-09-02",
		"Battery died at 14 hours on a flight. The box says 30. ANC itself is excellent."
	],
	[
		"sn-halo-us",
		2,
		"2026-09-14",
		"Clamp force gave me a headache after an hour. Sound is rich, but I cannot wear these all day."
	],
	[
		"sn-halo-us",
		5,
		"2026-08-20",
		"Best noise cancelling I have used on a plane. Voices in the cabin mostly disappear."
	],
	[
		"sn-halo-us",
		4,
		"2026-10-01",
		"Spatial audio is fun for films. Battery is shorter than advertised."
	],
	[
		"sn-halo-us",
		3,
		"2026-10-11",
		"Premium price. Build feels solid. Pads get hot after two hours."
	],
	[
		"sn-halo-us",
		5,
		"2026-07-18",
		"Calls are clear and multipoint pairing with my laptop and phone just works."
	],
	[
		"sn-halo-us",
		2,
		"2026-11-02",
		"Overpriced if you care about battery life. Mine never gets near 30 hours."
	],
	[
		"sn-halo-us",
		4,
		"2026-08-02",
		"Transparency mode sounds natural when I am walking."
	],
	[
		"sn-halo-uk",
		2,
		"2026-09-21",
		"The UK price is higher than the US listing I saw. Battery still disappoints."
	],
	[
		"sn-halo-uk",
		4,
		"2026-10-04",
		"ANC is the reason to buy. Comfort is only average because the clamp is firm."
	],
	[
		"sn-halo-uk",
		3,
		"2026-09-28",
		"App EQ is useful. The headband is too tight for me."
	],
	[
		"sn-halo-uk",
		5,
		"2026-08-30",
		"Gorgeous sound. I wish the battery claim was honest."
	],
	[
		"sn-halo-uk",
		1,
		"2026-11-08",
		"Returned them. My ears hurt and they were expensive for that."
	],
	[
		"sn-halo-de",
		4,
		"2026-09-09",
		"Strong ANC on the train. Battery is closer to 16 hours than 30."
	],
	[
		"sn-halo-de",
		5,
		"2026-10-19",
		"Comfort got better after the pads loosened. Sound is excellent."
	],
	[
		"sn-halo-de",
		2,
		"2026-11-01",
		"Bluetooth stayed connected, but battery anxiety is real on long days."
	],
	[
		"sn-halo-de",
		4,
		"2026-08-12",
		"Worth it for noise cancelling, not for the battery marketing."
	],
	[
		"sn-halo-in",
		3,
		"2026-09-16",
		"The price is hard to justify when battery life is only average."
	],
	[
		"sn-halo-in",
		4,
		"2026-10-22",
		"ANC handles traffic well. The clamp is firm on a smaller head."
	],
	[
		"sn-halo-in",
		2,
		"2026-11-12",
		"The battery drains overnight even when I am not using them."
	],
	[
		"pf-arc-us",
		5,
		"2026-08-08",
		"Best value ANC I have tried. Battery honestly lasts a full office day."
	],
	[
		"pf-arc-us",
		2,
		"2026-09-03",
		"Bluetooth drops every morning on the train. I have to re-pair."
	],
	[
		"pf-arc-us",
		4,
		"2026-09-18",
		"Sound is fun and a bit bassy. Connectivity is the weak spot."
	],
	[
		"pf-arc-us",
		3,
		"2026-10-06",
		"Plastic hinges feel cheap. Battery is good for the price."
	],
	[
		"pf-arc-us",
		5,
		"2026-07-29",
		"For the money, noise cancelling is impressive."
	],
	[
		"pf-arc-us",
		2,
		"2026-10-28",
		"Disconnects from my laptop if I walk to the kitchen. Annoying."
	],
	[
		"pf-arc-us",
		4,
		"2026-11-04",
		"Wish it had multipoint. I hate switching between phone and computer."
	],
	[
		"pf-arc-uk",
		4,
		"2026-09-11",
		"Solid everyday headphones. Pairing drops once or twice a commute."
	],
	[
		"pf-arc-uk",
		5,
		"2026-08-22",
		"Comfortable for hours. This is the pair I recommend to friends."
	],
	[
		"pf-arc-uk",
		3,
		"2026-10-15",
		"The app crashes when I save an EQ preset."
	],
	[
		"pf-arc-de",
		4,
		"2026-09-25",
		"Good battery and average build. Bluetooth hiccups on the train."
	],
	[
		"pf-arc-de",
		2,
		"2026-11-06",
		"Keeps disconnecting. ANC is fine when it stays connected."
	],
	[
		"pf-arc-in",
		5,
		"2026-08-16",
		"Excellent price for ANC. Battery matches the claim on my unit."
	],
	[
		"pf-arc-in",
		4,
		"2026-10-09",
		"The mic is okay on calls, not great in wind."
	],
	[
		"pf-arc-in",
		3,
		"2026-11-14",
		"Would be easier if I want multipoint. The hinge also feels thin."
	],
	[
		"ab-luft-de",
		5,
		"2026-08-05",
		"Most comfortable headphones I own. Replaceable pads are a relief."
	],
	[
		"ab-luft-de",
		4,
		"2026-09-07",
		"ANC is good for engines and weaker on voices and office chatter."
	],
	[
		"ab-luft-de",
		5,
		"2026-10-02",
		"Build quality is excellent. I can wear these for a whole workday."
	],
	[
		"ab-luft-de",
		3,
		"2026-11-03",
		"ANC does not beat the cheaper PulseForge on nearby voices."
	],
	[
		"ab-luft-us",
		5,
		"2026-08-27",
		"Pads are soft. Sound is balanced, not boomy."
	],
	[
		"ab-luft-us",
		4,
		"2026-09-19",
		"I want stronger ANC in cafes. Comfort is already excellent."
	],
	[
		"ab-luft-us",
		2,
		"2026-10-21",
		"At this price I expected better noise cancelling for speech."
	],
	[
		"ab-luft-us",
		5,
		"2026-07-22",
		"Multipoint works. Comfort is the reason I kept them."
	],
	[
		"ab-luft-uk",
		4,
		"2026-09-30",
		"Lovely design. The UK price feels high versus the US listing."
	],
	[
		"ab-luft-uk",
		5,
		"2026-10-12",
		"All-day comfort. ANC is good enough for flights, not magic."
	],
	[
		"ab-luft-uk",
		3,
		"2026-11-09",
		"Office voices still leak through. Comfort and sound keep me from returning them."
	],
	[
		"na-quiet-uk",
		2,
		"2026-09-05",
		"ANC barely touches voices. Battery died before my commute home."
	],
	[
		"na-quiet-uk",
		1,
		"2026-09-13",
		"Muddy microphone. People ask me to repeat myself on every call."
	],
	[
		"na-quiet-uk",
		3,
		"2026-10-03",
		"Foldable and light, but noise cancelling is disappointing for the price."
	],
	[
		"na-quiet-uk",
		2,
		"2026-10-18",
		"Overpriced. The cheaper PulseForge cancels more noise."
	],
	[
		"na-quiet-uk",
		4,
		"2026-08-14",
		"Fine for music at a desk. Do not buy these for travel."
	],
	[
		"na-quiet-us",
		2,
		"2026-09-23",
		"Battery claim is 20 hours. I get about 11 with ANC on."
	],
	[
		"na-quiet-us",
		1,
		"2026-10-08",
		"Calls sound like I am in a tunnel. I returned them."
	],
	[
		"na-quiet-us",
		3,
		"2026-10-26",
		"Headband comfort is okay. ANC is the letdown."
	],
	[
		"na-quiet-us",
		2,
		"2026-11-11",
		"High price, weak noise cancelling, and a short battery."
	],
	[
		"na-quiet-de",
		2,
		"2026-09-17",
		"Noise cancelling is weak on the train and the battery is short."
	],
	[
		"na-quiet-de",
		3,
		"2026-10-14",
		"Looks nice. Performance does not match the price."
	],
	[
		"na-quiet-de",
		4,
		"2026-11-05",
		"Comfortable enough. I still want stronger ANC."
	],
	[
		"le-lite-in",
		4,
		"2026-08-19",
		"For the price, comfortable and light. I miss noise cancelling on the bus."
	],
	[
		"le-lite-in",
		5,
		"2026-09-06",
		"Great budget pair. Battery is honest about the hours."
	],
	[
		"le-lite-in",
		2,
		"2026-10-05",
		"Mic is poor on calls. Wish these had even basic ANC."
	],
	[
		"le-lite-in",
		3,
		"2026-11-07",
		"Plastic, but fair. I want multipoint someday, not at this exact price."
	],
	[
		"le-lite-us",
		4,
		"2026-08-25",
		"Cheap and comfortable. You can hear everything around you."
	],
	[
		"le-lite-us",
		3,
		"2026-09-29",
		"No app and no isolation. Fine for the money, not for travel."
	],
	[
		"le-lite-us",
		5,
		"2026-10-16",
		"Surprisingly listenable. Battery lasts the day I was promised."
	],
	[
		"le-pro-in",
		4,
		"2026-08-11",
		"Basic ANC is worth it over the Lite. It handles bus rumble."
	],
	[
		"le-pro-in",
		3,
		"2026-09-20",
		"App has no real EQ. Battery is acceptable."
	],
	[
		"le-pro-in",
		5,
		"2026-10-07",
		"Best cheap noise cancelling I have used. Not luxury, but smart."
	],
	[
		"le-pro-in",
		2,
		"2026-11-13",
		"ANC collapses when someone talks nearby. Still a good price."
	],
	[
		"le-pro-us",
		4,
		"2026-09-08",
		"Strong value. I wish the pads were replaceable."
	],
	[
		"le-pro-us",
		4,
		"2026-10-20",
		"Water resistance survived a run. ANC is basic but useful."
	],
	[
		"le-pro-us",
		3,
		"2026-11-15",
		"Needs multipoint. Sound is a little thin."
	],
	[
		"sn-mini-us",
		2,
		"2026-09-12",
		"Small cups hurt my ears. Battery is gone by evening."
	],
	[
		"sn-mini-us",
		3,
		"2026-10-11",
		"Okay backup pair. Not comfortable, and there is no ANC."
	],
	[
		"sn-mini-us",
		4,
		"2026-08-28",
		"Light for walking. Do not expect the Halo X experience."
	],
	[
		"ab-studio-de",
		5,
		"2026-08-07",
		"Hi-Res sound is stunning for mixing notes. Heavy on my head."
	],
	[
		"ab-studio-de",
		4,
		"2026-09-15",
		"Replaceable pads and honest sound. This is not a commuting headphone."
	],
	[
		"ab-studio-de",
		3,
		"2026-10-23",
		"Beautiful audio, tired neck after two hours."
	],
	[
		"ab-studio-us",
		5,
		"2026-09-04",
		"Best sound in the set I compared. Too heavy for a train."
	],
	[
		"ab-studio-jp",
		4,
		"2026-10-29",
		"Detail is excellent. The band weight is the compromise."
	],
	[
		"pf-sport-us",
		5,
		"2026-08-21",
		"Stays on during a run. Low latency for video is good."
	],
	[
		"pf-sport-us",
		4,
		"2026-09-27",
		"Sweat has not killed them. Isolation was never the point."
	],
	[
		"pf-sport-us",
		3,
		"2026-11-10",
		"Wish they folded smaller. Sound is fine for a workout."
	],
	[
		"pf-sport-de",
		4,
		"2026-10-17",
		"Secure fit and honest battery for short runs."
	],
	[
		"na-open-uk",
		4,
		"2026-09-01",
		"Open design is safer outside. No isolation, as expected."
	],
	[
		"na-open-uk",
		5,
		"2026-10-13",
		"Comfortable and light. I can hear traffic, which I want."
	],
	[
		"na-open-us",
		3,
		"2026-11-16",
		"Not for offices. Sound leaks, and the price is only okay."
	]
].map(([productId, rating, date, text], index) => {
	const product = DEMO_PRODUCTS.find((item) => item.id === productId);
	return {
		id: `r${index + 1}`,
		productId,
		rating,
		date,
		text,
		market: product?.market ?? ""
	};
});
var DEMO_COMPETITORS = [...new Set(DEMO_PRODUCTS.map((product) => product.competitor))];
var DEMO_MARKETS = [...new Set(DEMO_PRODUCTS.map((product) => product.market))];
var CSV_TEMPLATE = [
	"type,name,competitor,category,market,price,currency,rating,review_count,availability,features,url,review_text,date,description",
	"product,Example Watch,Example Labs,Smartwatch,US,199,USD,4.2,120,In stock,GPS|Heart-rate tracking|Sleep tracking,https://example.invalid/product,,2026-11-20,Short description",
	"review,Example Watch,Example Labs,Smartwatch,US,,,,,,,,GPS tracking was accurate and battery lasted all week.,2026-10-01,"
].join("\n");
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
