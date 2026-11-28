export type Availability = "In stock" | "Limited" | "Out of stock" | "Unknown";

export type Product = {
  id: string;
  name: string;
  competitor: string;
  category: string;
  description: string;
  market: string;
  country: string;
  price: number;
  currency: string;
  listedRating: number;
  listedReviewCount: number;
  availability: Availability;
  features: string[];
  url: string;
  collectedAt: string;
};

export type Review = {
  id: string;
  productId: string;
  text: string;
  rating: number;
  market: string;
  date: string;
  sourceUrl?: string;
};

export type DataMode = "demonstration" | "imported" | "web_research";

export type RateBook = {
  base: "USD";
  date: string;
  perUsd: Record<string, number>;
  source: "snapshot" | "live";
  note: string;
};

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  countries: string[];
  competitors: string[];
  keywords: string;
  researchTypes: string[];
  createdAt: string;
  dataMode: DataMode;
  provenance: string;
  products: Product[];
  reviews: Review[];
  excludedIds: string[];
  aiStrategy?: string;
  aiStrategyAt?: string;
};

export type Weights = {
  dissatisfaction: number;
  featureGap: number;
  pricing: number;
  competitiveGap: number;
};

export type Filters = {
  market: string;
  competitor: string;
};

export type Sentiment = "positive" | "negative" | "neutral";

export type ScoredReview = Review & {
  productName: string;
  competitor: string;
  sentiment: Sentiment;
  topics: string[];
};

export type TopicStat = {
  id: string;
  label: string;
  pos: number;
  neg: number;
  neu: number;
  quotes: { text: string; rating: number; productName: string; competitor: string }[];
};

export type PricedProduct = Product & {
  priceUsd: number | null;
  priceCmp: number | null;
  reviewAvg: number | null;
  loadedReviews: number;
};

export type ScoreParts = {
  dissatisfaction: number;
  featureGap: number;
  pricing: number;
  competitiveGap: number;
};

export type Opportunity = {
  id: string;
  title: string;
  description: string;
  evidence: string[];
  competitors: string[];
  complaints: string[];
  improvement: string;
  positioning: string;
  pricingNote: string;
  confidenceLabel: string;
  limitations: string;
  validation: string[];
  parts: ScoreParts;
  score: number | null;
  scoreNote: string;
};

export type Analysis = {
  products: PricedProduct[];
  reviews: ScoredReview[];
  unconverted: number;
  price: {
    min: number | null;
    max: number | null;
    avg: number | null;
    median: number | null;
  };
  byCompetitor: {
    competitor: string;
    listings: number;
    avgPrice: number | null;
    avgListedRating: number | null;
    reviewAvg: number | null;
    reviews: number;
  }[];
  byMarket: { market: string; avgPrice: number | null; listings: number; reviewAvg: number | null }[];
  sentiment: { positive: number; negative: number; neutral: number };
  topics: TopicStat[];
  opportunities: Opportunity[];
  opportunityBlock: string | null;
  featureRows: { feature: string; byCompetitor: Record<string, "Listed" | "Not listed"> }[];
  competitors: string[];
  matches: { name: string; markets: string[]; ids: string[] }[];
};
