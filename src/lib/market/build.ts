import { cleanImport } from "./engine.ts";
import { parseResearchCsv } from "./csv.ts";
import { DEMO_COMPETITORS, DEMO_MARKETS, DEMO_PRODUCTS, DEMO_REVIEWS } from "./sample.ts";
import type { Project } from "./types.ts";
import type { ProductWebDatasetResult } from "./web-research.ts";

export type ResearchInput = {
  name: string;
  category: string;
  description: string;
  countries: string[];
  competitors: string[];
  keywords: string;
  researchTypes: string[];
  useDemo: boolean;
  csvText: string;
};

export function buildProject(input: ResearchInput, id: string, createdAt: string): { ok: true; project: Project } | { ok: false; error: string } {
  const name = input.name.trim();
  const category = input.category.trim();
  if (name.length < 2) return { ok: false, error: "Enter a product or project name." };
  if (category.length < 2) return { ok: false, error: "Enter a product category." };
  if (!input.researchTypes.length) return { ok: false, error: "Pick at least one research type." };

  let products = DEMO_PRODUCTS;
  let reviews = DEMO_REVIEWS;
  let dataMode: Project["dataMode"] = "demonstration";
  let provenance =
    "Demonstration catalog loaded for this project. These listings and reviews are not a live crawl and are not real retailer records. Listed review counts are catalog figures, not the count of texts analyzed.";

  if (!input.useDemo) {
    if (!input.csvText.trim()) {
      return { ok: false, error: "Add a CSV, search the web, or turn the demonstration dataset back on." };
    }
    const parsed = parseResearchCsv(input.csvText);
    if (!parsed.products.length) {
      return { ok: false, error: parsed.errors[0] ?? "No product rows found in the CSV." };
    }
    products = parsed.products.map((product) => ({
      ...product,
      category: product.category === "Imported" ? category : product.category,
    }));
    reviews = parsed.reviews;
    dataMode = "imported";
    provenance = `Imported from your CSV (${parsed.products.length} product rows, ${parsed.reviews.length} review rows). ${parsed.errors.slice(0, 3).join(" ")} This is not labeled as live collection.`;
  } else {
    if (!/headphone/i.test(category)) {
      return {
        ok: false,
        error: "The built-in demo contains wireless headphones only. Turn off the demo and import a CSV with data for this category.",
      };
    }
    if (!input.countries.length || !input.competitors.length) {
      return { ok: false, error: "Select at least one market and one competitor, or import a CSV." };
    }
    products = DEMO_PRODUCTS.filter(
      (product) => input.countries.includes(product.market) && input.competitors.includes(product.competitor),
    );
    const ids = new Set(products.map((product) => product.id));
    reviews = DEMO_REVIEWS.filter((review) => ids.has(review.productId));
    const terms = input.keywords
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((term) => term.length > 3);
    if (terms.length) {
      const narrowed = products.filter((product) => {
        const blob = `${product.name} ${product.category} ${product.description} ${product.features.join(" ")}`.toLowerCase();
        return terms.some((term) => blob.includes(term));
      });
      if (!narrowed.length) {
        return {
          ok: false,
          error: "Those keywords do not match the demonstration headphones. No other products were invented to fill the gap.",
        };
      }
      products = narrowed;
      const keep = new Set(products.map((product) => product.id));
      reviews = reviews.filter((review) => keep.has(review.productId));
    }
  }

  const cleaned = cleanImport(products, reviews);
  if (!cleaned.products.length) return { ok: false, error: "Nothing was left after cleaning." };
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
      excludedIds: [],
    },
  };
}

export function buildWebResearchProject(
  input: ResearchInput,
  id: string,
  createdAt: string,
  data: ProductWebDatasetResult,
): { ok: true; project: Project } | { ok: false; error: string } {
  const name = input.name.trim();
  const category = input.category.trim();
  if (name.length < 2) return { ok: false, error: "Enter a product or project name." };
  if (category.length < 2) return { ok: false, error: "Enter a product category." };
  if (!input.researchTypes.length) return { ok: false, error: "Pick at least one research type." };
  if (!data.products.length) return { ok: false, error: "The web search did not return usable product listings." };

  const cleaned = cleanImport(data.products, data.reviews);
  if (!cleaned.products.length) return { ok: false, error: "Nothing was left after validating the collected listings." };
  const omittedProducts = data.omittedProducts + cleaned.notes.filter((note) => note.startsWith("Skipped") || note.startsWith("Dropped a duplicate")).length;
  const provenance = [
    `Collected on demand with Tavily search and Gemini extraction at ${data.collectedAt}.`,
    `${cleaned.products.length} listings and ${cleaned.reviews.length} sourced review excerpts were retained from up to ${data.sources.length} search results.`,
    omittedProducts || data.omittedReviews
      ? `${omittedProducts} listings and ${data.omittedReviews} review excerpts were omitted because required source evidence was missing or invalid.`
      : "",
    "Search results are not exhaustive. Each listing and review links to its source; verify details before relying on them. This project is saved in this browser only.",
    cleaned.notes.slice(0, 2).join(" "),
  ]
    .filter(Boolean)
    .join(" ");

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
      excludedIds: [],
    },
  };
}

export const RESEARCH_TYPES = [
  "Price comparison",
  "Customer review analysis",
  "Product feature comparison",
  "Market opportunity analysis",
  "Competitor analysis",
];

export { DEMO_COMPETITORS, DEMO_MARKETS };
