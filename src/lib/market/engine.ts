import { convertToUsd, fromUsd } from "./rates.ts";
import type {
  Analysis,
  Filters,
  Opportunity,
  PricedProduct,
  Product,
  RateBook,
  Review,
  ScoreParts,
  ScoredReview,
  Sentiment,
  TopicStat,
  Weights,
} from "./types.ts";

export const DEFAULT_WEIGHTS: Weights = {
  dissatisfaction: 0.4,
  featureGap: 0.25,
  pricing: 0.2,
  competitiveGap: 0.15,
};

const BASE_TOPICS: { id: string; label: string; keys: string[] }[] = [
  { id: "battery", label: "Battery and power", keys: ["battery", "charging", "charge", "power", "runtime", "hours"] },
  { id: "comfort", label: "Comfort and fit", keys: ["comfort", "comfortable", "uncomfortable", "fit", "wear", "strap", "band", "heavy", "weight"] },
  { id: "connectivity", label: "Connectivity and syncing", keys: ["connectivity", "bluetooth", "wifi", "wi-fi", "disconnect", "pairing", "sync"] },
  { id: "noise", label: "Noise reduction", keys: ["noise cancellation", "noise cancelling", "noise cancel", "anc", "isolation"] },
  { id: "audio", label: "Audio quality", keys: ["sound", "audio", "bass", "bassy", "hi-res"] },
  { id: "calls", label: "Call quality", keys: ["microphone", "mic", "call", "calls", "voice pickup"] },
  { id: "price", label: "Price and value", keys: ["price", "expensive", "overpriced", "cheaper", "money", "value", "cost"] },
  { id: "durability", label: "Durability and reliability", keys: ["durability", "durable", "break", "broke", "broken", "crack", "failure", "failed", "reliable"] },
  { id: "performance", label: "Performance and accuracy", keys: ["performance", "accuracy", "accurate", "slow", "lag", "speed", "responsive"] },
  { id: "software", label: "Software and usability", keys: ["software", "app", "application", "interface", "update", "crash", "bug", "settings"] },
  { id: "design", label: "Design and display", keys: ["design", "style", "appearance", "screen", "display", "button"] },
  { id: "quality", label: "Build and quality", keys: ["quality", "cheap", "premium", "build", "material", "defect", "flimsy", "sturdy"] },
  { id: "support", label: "Customer support", keys: ["support", "warranty", "service", "return", "refund", "help"] },
];

const LIMITATIONS =
  "This is a heuristic on the loaded listings and written reviews only. It is not a forecast of sales, demand, or market size. A feature marked “Not listed” was absent from the collected feature list, which is not proof the product lacks it. Star ratings were not re-read by a second analyst.";

function clamp(n: number) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function sentimentOf(rating: number): Sentiment {
  if (rating >= 4) return "positive";
  if (rating <= 2) return "negative";
  return "neutral";
}

function median(values: number[]): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function avg(values: number[]): number | null {
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function normalizeWeights(weights: Weights): Weights {
  const sum = weights.dissatisfaction + weights.featureGap + weights.pricing + weights.competitiveGap;
  if (sum <= 0) return { ...DEFAULT_WEIGHTS };
  return {
    dissatisfaction: weights.dissatisfaction / sum,
    featureGap: weights.featureGap / sum,
    pricing: weights.pricing / sum,
    competitiveGap: weights.competitiveGap / sum,
  };
}

export function scoreOf(parts: ScoreParts, weights: Weights): number {
  const w = normalizeWeights(weights);
  return clamp(
    parts.dissatisfaction * w.dissatisfaction +
      parts.featureGap * w.featureGap +
      parts.pricing * w.pricing +
      parts.competitiveGap * w.competitiveGap,
  );
}

export function money(value: number, currency: string): string {
  const code = currency.toUpperCase();
  const digits = code === "JPY" || code === "INR" ? 0 : 2;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      maximumFractionDigits: digits,
    }).format(value);
  } catch {
    return `${value.toFixed(digits)} ${code}`;
  }
}

export function normalizeName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function cleanImport(products: Product[], reviews: Review[]) {
  const notes: string[] = [];
  const seen = new Set<string>();
  const cleaned: Product[] = [];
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
      features: [...new Set(product.features.map((feature) => feature.trim()).filter(Boolean))],
    });
  }
  const ids = new Set(cleaned.map((product) => product.id));
  const keptReviews = reviews.filter((review) => {
    if (!review.text.trim()) {
      notes.push("Dropped an empty review.");
      return false;
    }
    if (!ids.has(review.productId)) {
      notes.push("Dropped a review that did not match a listing.");
      return false;
    }
    return true;
  });
  return { products: cleaned, reviews: keptReviews, notes };
}

function normalizedText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function topicsForProducts(products: Product[]): { id: string; label: string; keys: string[] }[] {
  const features = [...new Set(products.flatMap((product) => product.features.map((feature) => feature.trim()).filter(Boolean)))];
  const featureTopics = features
    .filter((feature) => {
      const normalizedFeature = normalizedText(feature);
      return (
        Boolean(normalizedFeature) &&
        !BASE_TOPICS.some((topic) =>
          topic.keys.some((key) => normalizedFeature.includes(normalizedText(key)) || normalizedText(key).includes(normalizedFeature)),
        )
      );
    })
    .map((feature) => {
      const words = normalizedText(feature).split(" ").filter(Boolean);
      const keys = [words.join(" "), ...words.slice(0, -1).map((word, index) => `${word} ${words[index + 1]}`)];
      return { id: `feature-${normalizeName(feature).replace(/\s+/g, "-")}`, label: feature, keys };
    });
  return [...BASE_TOPICS, ...featureTopics];
}

function topicsIn(text: string, topics: { id: string; keys: string[] }[]): string[] {
  const hay = normalizedText(text);
  return topics
    .filter((topic) => topic.keys.some((key) => hay.includes(normalizedText(key))))
    .map((topic) => topic.id);
}

function featureRequestPattern(feature: string): RegExp {
  const escaped = normalizedText(feature)
    .split(" ")
    .filter(Boolean)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s+");
  if (!escaped) return /$^/;
  return new RegExp(
    `\\b(?:wish(?:\\s+it\\s+had)?|want|need|would like|could use|should have|hope for)\\s+(?:(?:a|an|the|more|better|some)\\s+)*${escaped}\\b|\\b(?:missing|lacks?|without)\\s+(?:(?:a|an|the)\\s+)?${escaped}\\b`,
    "i",
  );
}

function hasFeature(product: Product, feature: string): boolean {
  const target = normalizedText(feature);
  return product.features.some((item) => normalizedText(item) === target);
}

function ratingGap(best: number | null, worst: number | null): number {
  if (best == null || worst == null) return 0;
  return clamp(((best - worst - 0.3) / 1.7) * 100);
}

export function analyze(
  products: Product[],
  reviews: Review[],
  book: RateBook,
  comparisonCurrency: string,
  weights: Weights,
  filters: Filters,
): Analysis {
  const filteredProducts = products.filter((product) => {
    if (filters.market !== "All" && product.market !== filters.market) return false;
    if (filters.competitor !== "All" && product.competitor !== filters.competitor) return false;
    return true;
  });
  const features = [...new Set(products.flatMap((product) => product.features.map((feature) => feature.trim()).filter(Boolean)))];
  const reviewTopics = topicsForProducts(products);
  const productById = new Map(filteredProducts.map((product) => [product.id, product]));
  const scopedReviews = reviews.filter((review) => productById.has(review.productId));

  const reviewBuckets = new Map<string, number[]>();
  for (const review of scopedReviews) {
    const bucket = reviewBuckets.get(review.productId) ?? [];
    bucket.push(review.rating);
    reviewBuckets.set(review.productId, bucket);
  }

  let unconverted = 0;
  const priced: PricedProduct[] = filteredProducts.map((product) => {
    const priceUsd = convertToUsd(product.price, product.currency, book);
    if (priceUsd == null) unconverted += 1;
    const ratings = reviewBuckets.get(product.id) ?? [];
    return {
      ...product,
      priceUsd,
      priceCmp: priceUsd == null ? null : fromUsd(priceUsd, comparisonCurrency, book),
      reviewAvg: avg(ratings),
      loadedReviews: ratings.length,
    };
  });

  const cmpValues = priced.map((product) => product.priceCmp).filter((value): value is number => value != null);
  const scored: ScoredReview[] = scopedReviews.map((review) => {
    const product = productById.get(review.productId)!;
    return {
      ...review,
      productName: product.name,
      competitor: product.competitor,
      sentiment: sentimentOf(review.rating),
      topics: topicsIn(review.text, reviewTopics),
    };
  });

  const topicStats: TopicStat[] = reviewTopics.map((topic) => {
    const rows = scored.filter((review) => review.topics.includes(topic.id));
    const quotes = rows
      .filter((review) => review.sentiment !== "neutral")
      .slice(0, 3)
      .map((review) => ({
        text: review.text,
        rating: review.rating,
        productName: review.productName,
        competitor: review.competitor,
      }));
    return {
      id: topic.id,
      label: topic.label,
      pos: rows.filter((review) => review.sentiment === "positive").length,
      neg: rows.filter((review) => review.sentiment === "negative").length,
      neu: rows.filter((review) => review.sentiment === "neutral").length,
      quotes,
    };
  }).sort((a, b) => b.neg - a.neg || b.pos - a.pos);

  const competitors = [...new Set(priced.map((product) => product.competitor))];
  const byCompetitor = competitors
    .map((competitor) => {
      const rows = priced.filter((product) => product.competitor === competitor);
      const texts = scored.filter((review) => review.competitor === competitor);
      return {
        competitor,
        listings: rows.length,
        avgPrice: avg(rows.map((product) => product.priceCmp).filter((value): value is number => value != null)),
        avgListedRating: avg(rows.map((product) => product.listedRating).filter((value) => value > 0)),
        reviewAvg: avg(texts.map((review) => review.rating)),
        reviews: texts.length,
      };
    })
    .sort((a, b) => (a.avgPrice ?? Infinity) - (b.avgPrice ?? Infinity));

  const markets = [...new Set(priced.map((product) => product.market))];
  const byMarket = markets.map((market) => {
    const rows = priced.filter((product) => product.market === market);
    const texts = scored.filter((review) => review.market === market);
    return {
      market,
      listings: rows.length,
      avgPrice: avg(rows.map((product) => product.priceCmp).filter((value): value is number => value != null)),
      reviewAvg: avg(texts.map((review) => review.rating)),
    };
  });

  const featureRows = features.map((feature) => {
    const by = Object.fromEntries(
      competitors.map((competitor) => {
        const listed = priced.some(
          (product) => product.competitor === competitor && hasFeature(product, feature),
        );
        return [competitor, listed ? "Listed" : "Not listed"];
      }),
    ) as Record<string, "Listed" | "Not listed">;
    return { feature, byCompetitor: by };
  });

  const matchMap = new Map<string, PricedProduct[]>();
  for (const product of priced) {
    const key = normalizeName(product.name);
    matchMap.set(key, [...(matchMap.get(key) ?? []), product]);
  }
  const matches = [...matchMap.values()].map((group) => ({
    name: group[0].name,
    markets: [...new Set(group.map((product) => product.market))],
    ids: group.map((product) => product.id),
  }));

  const sentiment = {
    positive: scored.filter((review) => review.sentiment === "positive").length,
    negative: scored.filter((review) => review.sentiment === "negative").length,
    neutral: scored.filter((review) => review.sentiment === "neutral").length,
  };

  const leader = byCompetitor
    .filter((row) => row.reviews >= 3 && row.reviewAvg != null)
    .sort((a, b) => (b.reviewAvg ?? 0) - (a.reviewAvg ?? 0))[0];
  const priceSpread = (() => {
    const med = median(cmpValues);
    const min = cmpValues.length ? Math.min(...cmpValues) : null;
    const max = cmpValues.length ? Math.max(...cmpValues) : null;
    if (med == null || min == null || max == null || med === 0) return 0;
    return clamp(((max - min) / med) * 40);
  })();

  const opportunities: Opportunity[] = [];
  const enough = priced.length >= 3 && scored.length >= 12;
  let opportunityBlock: string | null = null;
  if (!enough) {
    opportunityBlock = `Need at least 3 listings and 12 written reviews before scoring. This view has ${priced.length} listings and ${scored.length} reviews.`;
  } else {
    for (const topic of topicStats) {
      const mentions = topic.pos + topic.neg + topic.neu;
      if (topic.neg < 3 || mentions < 5) continue;
      const polarity = topic.neg / mentions;
      const sample = Math.min(1, mentions / 10);
      const dissatisfaction = clamp(polarity * sample * 100);
      if (dissatisfaction < 25) continue;
      const related = scored.filter((review) => review.topics.includes(topic.id) && review.sentiment === "negative");
      const counts = new Map<string, number>();
      for (const review of related) counts.set(review.competitor, (counts.get(review.competitor) ?? 0) + 1);
      const names = [...counts.entries()]
        .filter(([, count]) => count >= 2)
        .sort((a, b) => b[1] - a[1])
        .map(([name]) => name);
      const worstName = names[0];
      const worst = byCompetitor.find((row) => row.competitor === worstName);
      const competitiveGap = ratingGap(leader?.reviewAvg ?? null, worst?.reviewAvg ?? null);
      const parts: ScoreParts = {
        dissatisfaction,
        featureGap: 0,
        pricing: topic.id === "price" ? priceSpread : 0,
        competitiveGap,
      };
      const score = scoreOf(parts, weights);
      opportunities.push({
        id: `topic-${topic.id}`,
        title: `${topic.label} keeps showing up as a complaint`,
        description: `${topic.neg} of ${mentions} loaded reviews that mention ${topic.label.toLowerCase()} are 1–2 stars. That is a reading of these texts, not a survey of every buyer.`,
        evidence: topic.quotes.map(
          (quote) => `${quote.competitor} · ${quote.productName} · ${quote.rating}★ — “${quote.text}”`,
        ),
        competitors: names.length ? names : related.map((review) => review.competitor).filter((v, i, a) => a.indexOf(v) === i),
        complaints: related.slice(0, 4).map((review) => review.text),
        improvement: `Investigate the quoted ${topic.label.toLowerCase()} feedback and validate a proposed fix before making a product claim.`,
        positioning: worstName
          ? `If this holds beyond the sample, a rival can contrast itself with ${worstName} on ${topic.label.toLowerCase()} rather than claiming a whole market.`
          : "The complaints are spread across brands, so this is not a single-competitor weakness.",
        pricingNote:
          topic.id === "price"
            ? `Loaded prices in ${comparisonCurrency} span a wide range (pricing component ${priceSpread}). That is a catalog gap to investigate, not evidence of demand.`
            : "No separate pricing claim is attached to this complaint. A higher or lower shelf price is not inferred from it.",
        confidenceLabel: mentions >= 12 ? "Moderate sample" : "Limited sample",
        limitations: LIMITATIONS,
        validation: [
          "Read the cited reviews in full before treating the theme as real.",
          "Check whether the same complaint appears in sources you are allowed to use outside this file.",
          "Do not brief a price change from this card alone.",
        ],
        parts,
        score,
        scoreNote: "Weighted heuristic. A zero component means this card did not find that kind of evidence.",
      });
    }

    for (const feature of features) {
      const requestPattern = featureRequestPattern(feature);
      const hits = scored.filter((review) => requestPattern.test(review.text));
      if (hits.length < 2) continue;
      const missing = competitors.filter((competitor) =>
        priced
          .filter((product) => product.competitor === competitor)
          .every((product) => !hasFeature(product, feature)),
      );
      if (!missing.length) continue;
      const fraction = competitors.length ? missing.length / competitors.length : 0;
      const featureGap = clamp(fraction * Math.min(1, hits.length / 4) * 100);
      if (featureGap < 20) continue;
      const parts: ScoreParts = {
        dissatisfaction: clamp((hits.filter((review) => review.sentiment === "negative").length / hits.length) * 100 * 0.7),
        featureGap,
        pricing: 0,
        competitiveGap: 0,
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
        validation: [
          "Open the current product page or manual. The feature list in this project can be stale.",
          "Count how often buyers actually return a product for this reason.",
        ],
        parts,
        score: scoreOf(parts, weights),
        scoreNote: "Feature-gap component uses how many competitors omit the feature from the collected list.",
      });
    }

    if (cmpValues.length >= 4 && priceSpread >= 25) {
      const expensive = [...byCompetitor].filter((row) => row.avgPrice != null).sort((a, b) => (b.avgPrice ?? 0) - (a.avgPrice ?? 0))[0];
      const cheaperBetter = byCompetitor.find(
        (row) =>
          row.competitor !== expensive?.competitor &&
          row.avgPrice != null &&
          expensive?.avgPrice != null &&
          row.avgPrice < expensive.avgPrice &&
          (row.reviewAvg ?? 0) > (expensive.reviewAvg ?? 0) + 0.3,
      );
      const parts: ScoreParts = {
        dissatisfaction: topicStats.find((topic) => topic.id === "price")
          ? clamp(
              ((topicStats.find((topic) => topic.id === "price")!.neg /
                Math.max(1, topicStats.find((topic) => topic.id === "price")!.pos + topicStats.find((topic) => topic.id === "price")!.neg + topicStats.find((topic) => topic.id === "price")!.neu)) *
                100),
            )
          : 0,
        featureGap: 0,
        pricing: priceSpread,
        competitiveGap: cheaperBetter ? ratingGap(cheaperBetter.reviewAvg, expensive?.reviewAvg ?? null) : 0,
      };
      const min = Math.min(...cmpValues);
      const max = Math.max(...cmpValues);
      opportunities.push({
        id: "pricing-spread",
        title: "Loaded prices leave room to investigate a position",
        description: `Converted prices run from ${money(min, comparisonCurrency)} to ${money(max, comparisonCurrency)}. ${
          cheaperBetter && expensive
            ? `${expensive.competitor} averages higher than ${cheaperBetter.competitor}, while loaded review stars favor ${cheaperBetter.competitor}.`
            : "No cheaper competitor is clearly better rated in this slice."
        } This is not a demand estimate.`,
        evidence: byCompetitor
          .filter((row) => row.avgPrice != null)
          .map(
            (row) =>
              `${row.competitor}: average ${money(row.avgPrice ?? 0, comparisonCurrency)} across ${row.listings} listings; loaded review average ${row.reviewAvg?.toFixed(2) ?? "n/a"} (${row.reviews} texts).`,
          ),
        competitors: [expensive?.competitor, cheaperBetter?.competitor].filter((name): name is string => Boolean(name)),
        complaints: topicStats.find((topic) => topic.id === "price")?.quotes.map((quote) => quote.text) ?? [],
        improvement: "Pick a tested spec, then price against the better-rated neighbor in this file. Re-check live shelves first.",
        positioning: "Position on a complaint you can fix, not on “the market wants a cheaper version.”",
        pricingNote: `Any band between the budget cluster and the premium cluster is a hypothesis. Country price gaps here are currency-normalized shelf differences, not proof that one country has more buyers.`,
        confidenceLabel: "Limited sample",
        limitations: LIMITATIONS,
        validation: [
          "Refresh exchange rates and shelf prices before using a number in a deck.",
          "Do not infer country demand from a higher converted price.",
        ],
        parts,
        score: scoreOf(parts, weights),
        scoreNote: "Pricing component scales the gap between the highest and lowest converted price against the median.",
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
      median: median(cmpValues),
    },
    byCompetitor,
    byMarket,
    sentiment,
    topics: topicStats.filter((topic) => topic.pos + topic.neg + topic.neu > 0),
    opportunities: opportunities.slice(0, 6),
    opportunityBlock,
    featureRows,
    competitors,
    matches,
  };
}

export function evidencePacket(
  analysis: Analysis,
  comparisonCurrency: string,
  book: RateBook,
  label: string,
): string {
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
      neutral: topic.neu,
    })),
    opportunities: analysis.opportunities.map((item) => ({
      title: item.title,
      score: item.score,
      parts: item.parts,
      description: item.description,
      evidence: item.evidence.slice(0, 3),
      limitations: item.limitations,
    })),
    block: analysis.opportunityBlock,
  });
}

export function answerLocally(question: string, analysis: Analysis, currency: string): { matched: boolean; text: string; evidence: string[] } {
  const q = question.toLowerCase();
  const priced = analysis.products.filter((product) => product.priceCmp != null);
  const evidence: string[] = [];
  const none = "The loaded dataset does not have enough rows to answer that.";

  if (!analysis.products.length) {
    return { matched: true, text: none, evidence: [] };
  }

  const lowest = [...priced].sort((a, b) => (a.priceCmp ?? 0) - (b.priceCmp ?? 0))[0];
  const highest = [...priced].sort((a, b) => (b.priceCmp ?? 0) - (a.priceCmp ?? 0))[0];
  const bestRated = [...analysis.byCompetitor].filter((row) => row.reviewAvg != null).sort((a, b) => (b.reviewAvg ?? 0) - (a.reviewAvg ?? 0))[0];
  const worstProduct = [...analysis.products].filter((product) => product.reviewAvg != null).sort((a, b) => (a.reviewAvg ?? 5) - (b.reviewAvg ?? 5))[0];

  if (/lowest|cheapest|less expensive/.test(q)) {
    if (!lowest) return { matched: true, text: "No listing could be converted into the comparison currency.", evidence: [] };
    evidence.push(`${lowest.competitor} ${lowest.name} in ${lowest.market}: ${money(lowest.price, lowest.currency)} → ${money(lowest.priceCmp ?? 0, currency)}.`);
    return {
      matched: true,
      text: `The lowest converted price in this view is ${lowest.name} by ${lowest.competitor} (${lowest.market}) at ${money(lowest.priceCmp ?? 0, currency)}. Original price ${money(lowest.price, lowest.currency)}.`,
      evidence,
    };
  }
  if (/highest price|most expensive|price difference|compare price|prices differ/.test(q)) {
    if (!lowest || !highest) return { matched: true, text: "Not enough converted prices.", evidence: [] };
    const lines = analysis.byCompetitor
      .filter((row) => row.avgPrice != null)
      .map((row) => `${row.competitor} average ${money(row.avgPrice ?? 0, currency)}`);
    return {
      matched: true,
      text: `Converted prices run from ${money(lowest.priceCmp ?? 0, currency)} (${lowest.name}, ${lowest.market}) to ${money(highest.priceCmp ?? 0, currency)} (${highest.name}, ${highest.market}). Competitor averages: ${lines.join("; ")}.`,
      evidence: lines,
    };
  }
  if (/highest rating|best rated|who has the best/.test(q)) {
    if (!bestRated?.reviewAvg) return { matched: true, text: none, evidence: [] };
    return {
      matched: true,
      text: `Among loaded written reviews, ${bestRated.competitor} averages ${bestRated.reviewAvg.toFixed(2)} stars across ${bestRated.reviews} texts. Listed catalog ratings can differ and are shown in the comparison table.`,
      evidence: [`${bestRated.reviews} written reviews, not the full retailer review count.`],
    };
  }
  if (/complaint|dislike|negative|pain|what.*(hate|wrong)/.test(q)) {
    const top = analysis.topics.filter((topic) => topic.neg > 0).slice(0, 3);
    if (!top.length) return { matched: true, text: "No negative topic hits in this view.", evidence: [] };
    return {
      matched: true,
      text: `Most common negative themes in the loaded reviews: ${top.map((topic) => `${topic.label} (${topic.neg} negative)`).join(", ")}.`,
      evidence: top.flatMap((topic) => topic.quotes.map((quote) => `${quote.productName}: “${quote.text}”`)).slice(0, 4),
    };
  }
  if (/like most|praise|love|positive feature|what.*like/.test(q)) {
    const top = [...analysis.topics].sort((a, b) => b.pos - a.pos).filter((topic) => topic.pos > 0).slice(0, 3);
    return {
      matched: true,
      text: top.length
        ? `Most praised themes by count of 4–5 star reviews: ${top.map((topic) => `${topic.label} (${topic.pos})`).join(", ")}.`
        : "No positive topic hits in this view.",
      evidence: top.flatMap((topic) => topic.quotes.filter((quote) => quote.rating >= 4).map((quote) => `${quote.productName}: “${quote.text}”`)).slice(0, 4),
    };
  }
  if (/opportunit|gap|improv|should we|strategy|position/.test(q)) {
    if (analysis.opportunityBlock) return { matched: true, text: analysis.opportunityBlock, evidence: [] };
    const top = analysis.opportunities[0];
    if (!top) return { matched: true, text: "No opportunity cleared the evidence minimum.", evidence: [] };
    return {
      matched: true,
      text: `Strongest heuristic lead: ${top.title} (score ${top.score ?? "n/a"}). ${top.description} ${top.pricingNote}`,
      evidence: top.evidence,
    };
  }
  if (/most negative|worst feedback|lowest rating/.test(q)) {
    if (!worstProduct?.reviewAvg) return { matched: true, text: none, evidence: [] };
    return {
      matched: true,
      text: `Lowest average among listings that have written reviews loaded: ${worstProduct.name} (${worstProduct.competitor}, ${worstProduct.market}) at ${worstProduct.reviewAvg.toFixed(2)} from ${worstProduct.loadedReviews} texts.`,
      evidence: analysis.reviews
        .filter((review) => review.productId === worstProduct.id && review.sentiment === "negative")
        .slice(0, 3)
        .map((review) => review.text),
    };
  }
  if (/summar|overview|what did we find/.test(q)) {
    return {
      matched: true,
      text: `This view has ${analysis.products.length} listings and ${analysis.reviews.length} written reviews. Sentiment split is ${analysis.sentiment.positive} positive, ${analysis.sentiment.neutral} neutral, ${analysis.sentiment.negative} negative, using star ratings on the loaded texts. ${analysis.opportunities[0] ? `Top lead: ${analysis.opportunities[0].title}.` : analysis.opportunityBlock ?? ""}`,
      evidence: analysis.byCompetitor.slice(0, 5).map((row) => `${row.competitor}: ${row.listings} listings, review avg ${row.reviewAvg?.toFixed(2) ?? "n/a"}`),
    };
  }
  if (/countr|market demand|which market/.test(q)) {
    return {
      matched: true,
      text: `Country rows are shelf and review differences only. A higher converted price or fewer competitors is not evidence of demand. ${analysis.byMarket
        .map((row) => `${row.market}: ${row.listings} listings, avg ${row.avgPrice != null ? money(row.avgPrice, currency) : "n/a"}, review avg ${row.reviewAvg?.toFixed(2) ?? "n/a"}`)
        .join(". ")}.`,
      evidence: ["No market-size or search-volume field is in the dataset."],
    };
  }
  const normalizedQuestion = normalizedText(question);
  const askedTopic = analysis.topics
    .map((topic) => {
      const label = normalizedText(topic.label);
      const words = label.split(" ").filter((word) => word.length >= 3);
      const matchedWords = words.filter((word) => normalizedQuestion.split(" ").includes(word)).length;
      const exactPhrase = normalizedQuestion.includes(label);
      return { topic, score: exactPhrase ? 1000 + label.length : matchedWords * 10 + Math.max(...words.map((word) => word.length), 0) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.topic;
  if (askedTopic) {
    return {
      matched: true,
      text: `${askedTopic.label}: ${askedTopic.pos} positive, ${askedTopic.neu} neutral, ${askedTopic.neg} negative mentions in the loaded reviews.`,
      evidence: askedTopic.quotes.map((quote) => `${quote.productName} (${quote.rating}★): “${quote.text}”`),
    };
  }
  return { matched: false, text: "", evidence: [] };
}

export function strategyDraft(analysis: Analysis, currency: string, category = "product"): { heading: string; body: string }[] {
  const top = analysis.opportunities;
  const lead = top[0];
  const prices = analysis.price;
  return [
    {
      heading: "What this is",
      body: "A briefing from the loaded listings and written reviews. Interpretation is marked as such. Nothing here is a promise of commercial success.",
    },
    {
      heading: "Product idea to investigate",
      body: lead
        ? `${lead.title}. ${lead.improvement}`
        : analysis.opportunityBlock ?? "Not enough evidence to propose a product idea.",
    },
    {
      heading: "Who it might be for",
      body: `Hypothesis only: customers considering ${category.toLowerCase()} who care about the issues in the loaded reviews. This file does not contain a demographic study.`,
    },
    {
      heading: "Positioning",
      body: lead?.positioning ?? "Hold positioning until a complaint clears the evidence minimum.",
    },
    {
      heading: "Pricing hypothesis",
      body:
        prices.min != null && prices.max != null
          ? `Converted shelf prices in view run ${money(prices.min, currency)} to ${money(prices.max, currency)} (median ${prices.median != null ? money(prices.median, currency) : "n/a"}). Use that only as context. Do not treat a gap as unmet demand.`
          : "Prices could not be converted.",
    },
    {
      heading: "Differentiation versus named competitors",
      body: analysis.byCompetitor
        .map((row) => {
          const bits = `${row.competitor}: ${row.listings} listings, loaded review average ${row.reviewAvg?.toFixed(2) ?? "n/a"} (${row.reviews} texts)${row.avgPrice != null ? `, average converted price ${money(row.avgPrice, currency)}` : ""}`;
          return bits;
        })
        .join(" "),
    },
    {
      heading: "Feature priority",
      body: top.length
        ? top
            .slice(0, 3)
            .map((item) => `${item.title} — ${item.improvement}`)
            .join(" ")
        : "No priority until more reviews are loaded.",
    },
    {
      heading: "Risks",
      body: "The written reviews are a small labeled sample or an import, not the full retailer corpus. Feature lists can be incomplete. Exchange rates may be a dated snapshot. AI wording, if you request it, must not add facts beyond this brief.",
    },
    {
      heading: "Validation steps",
      body: "Review the cited feedback in full, test the most repeated issue under realistic conditions, verify current prices and specifications from permitted sources, and speak with recent buyers before making a decision.",
    },
  ];
}
