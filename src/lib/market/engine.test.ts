import assert from "node:assert/strict";
import test from "node:test";
import { answerLocally, DEFAULT_WEIGHTS, analyze, strategyDraft } from "./engine.ts";
import { SNAPSHOT_RATES } from "./rates.ts";
import type { Product, Review } from "./types.ts";

const products: Product[] = [
  {
    id: "watch-a",
    name: "Example Watch A",
    competitor: "Alpha",
    category: "Smartwatch",
    description: "",
    market: "US",
    country: "US",
    price: 199,
    currency: "USD",
    listedRating: 4.2,
    listedReviewCount: 20,
    availability: "In stock",
    features: ["GPS tracking", "Sleep tracking"],
    url: "https://example.invalid/a",
    collectedAt: "2026-11-20",
  },
  {
    id: "watch-b",
    name: "Example Watch B",
    competitor: "Beta",
    category: "Smartwatch",
    description: "",
    market: "US",
    country: "US",
    price: 149,
    currency: "USD",
    listedRating: 4.1,
    listedReviewCount: 15,
    availability: "In stock",
    features: ["Sleep tracking", "Heart-rate monitoring"],
    url: "https://example.invalid/b",
    collectedAt: "2026-11-20",
  },
  {
    id: "watch-c",
    name: "Example Watch C",
    competitor: "Gamma",
    category: "Smartwatch",
    description: "",
    market: "US",
    country: "US",
    price: 249,
    currency: "USD",
    listedRating: 4.4,
    listedReviewCount: 18,
    availability: "In stock",
    features: ["GPS tracking", "Heart-rate monitoring"],
    url: "https://example.invalid/c",
    collectedAt: "2026-11-20",
  },
];

const reviews: Review[] = Array.from({ length: 12 }, (_, index) => ({
  id: `review-${index}`,
  productId: products[index % products.length].id,
  text: index < 4 ? "I wish it had GPS tracking." : "Sleep tracking is useful.",
  rating: index < 4 ? 2 : 4,
  market: "US",
  date: "2026-11-20",
}));

test("derives feature comparisons and review themes from imported product data", () => {
  const analysis = analyze(products, reviews, SNAPSHOT_RATES, "USD", DEFAULT_WEIGHTS, {
    market: "All",
    competitor: "All",
  });

  assert.deepEqual(analysis.featureRows.map((row) => row.feature).sort(), [
    "GPS tracking",
    "Heart-rate monitoring",
    "Sleep tracking",
  ]);
  assert.equal(analysis.topics.find((topic) => topic.label === "GPS tracking")?.neg, 4);
  assert.ok(analysis.opportunities.some((item) => item.title.includes("GPS tracking")));

  const answer = answerLocally("What do customers say about GPS tracking?", analysis, "USD");
  assert.equal(answer.matched, true);
  assert.match(answer.text, /GPS tracking/);

  const brief = strategyDraft(analysis, "USD", "Smartwatch");
  assert.match(
    brief.find((section) => section.heading === "Who it might be for")?.body ?? "",
    /smartwatch/i,
  );
  assert.doesNotMatch(brief.map((section) => section.body).join(" "), /headphones|ANC|clamp/i);
});
