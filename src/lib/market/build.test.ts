import assert from "node:assert/strict";
import test from "node:test";
import { buildProject, buildWebResearchProject } from "./build.ts";
import { CSV_TEMPLATE } from "./sample.ts";
import type { ProductWebDatasetResult } from "./web-research.ts";

test("builds a non-demo project from category-specific CSV data", () => {
  const result = buildProject(
    {
      name: "Smartwatch research",
      category: "Smartwatch",
      description: "",
      countries: [],
      competitors: [],
      keywords: "",
      researchTypes: ["Price comparison"],
      useDemo: false,
      csvText: CSV_TEMPLATE,
    },
    "smartwatch-project",
    "2026-11-27T00:00:00.000Z",
  );

  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.project.category, "Smartwatch");
  assert.equal(result.project.dataMode, "imported");
  assert.equal(result.project.products[0].category, "Smartwatch");
  assert.equal(result.project.reviews.length, 1);
});

test("does not allow the headphones demo to masquerade as another category", () => {
  const result = buildProject(
    {
      name: "Smartwatch research",
      category: "Smartwatch",
      description: "",
      countries: ["US"],
      competitors: ["SoundNest"],
      keywords: "",
      researchTypes: ["Price comparison"],
      useDemo: true,
      csvText: "",
    },
    "misleading-demo",
    "2026-11-27T00:00:00.000Z",
  );

  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.match(result.error, /headphones only/i);
});

test("builds a source-attributed web research project for the selected category", () => {
  const data: ProductWebDatasetResult = {
    products: [
      {
        id: "web-1-us",
        name: "Pulse smartwatch",
        competitor: "Acme Gear",
        category: "Smartwatch",
        description: "",
        market: "US",
        country: "US",
        price: 199,
        currency: "USD",
        listedRating: 4.5,
        listedReviewCount: 120,
        availability: "Unknown",
        features: ["GPS"],
        url: "https://shop.example/pulse",
        collectedAt: "2026-11-28T00:00:00.000Z",
      },
    ],
    reviews: [
      {
        id: "web-review-1-us",
        productId: "web-1-us",
        text: "Battery lasted two full days.",
        rating: 5,
        market: "US",
        date: "Unknown",
        sourceUrl: "https://reviews.example/pulse",
      },
    ],
    sources: ["https://shop.example/pulse", "https://reviews.example/pulse"],
    collectedAt: "2026-11-28T00:00:00.000Z",
    omittedProducts: 0,
    omittedReviews: 0,
  };
  const result = buildWebResearchProject(
    {
      name: "Smartwatch research",
      category: "Smartwatch",
      description: "Compare products.",
      countries: [],
      competitors: [],
      keywords: "",
      researchTypes: ["Price comparison"],
      useDemo: false,
      csvText: "",
    },
    "smartwatch-web",
    "2026-11-28T00:00:00.000Z",
    data,
  );

  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.project.dataMode, "web_research");
  assert.equal(result.project.products[0].url, "https://shop.example/pulse");
  assert.equal(result.project.reviews[0].sourceUrl, "https://reviews.example/pulse");
  assert.match(result.project.provenance, /not exhaustive/i);
});
