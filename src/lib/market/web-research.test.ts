import assert from "node:assert/strict";
import test from "node:test";
import {
  buildProductWebDatasetPrompt,
  buildProductWebResearchPrompt,
  parseGeminiProductDatasetResponse,
  parseGeminiResearchResponse,
  parseTavilySearchResponse,
  validateProductWebDatasetRequest,
  validateProductWebResearchRequest,
} from "./web-research.ts";

test("validates and trims a web research request", () => {
  assert.deepEqual(
    validateProductWebResearchRequest({
      category: " Smartwatch ",
      question: " Compare current models ",
    }),
    {
      category: "Smartwatch",
      question: "Compare current models",
    },
  );
  assert.throws(
    () => validateProductWebResearchRequest({ category: "x", question: "too short" }),
    /Category/,
  );
});

test("parses unique, safe Tavily search results and bounds their content", () => {
  const results = parseTavilySearchResponse({
    results: [
      {
        title: "Current watches",
        url: "https://retailer.example/watches",
        content: "Current model information.",
      },
      {
        title: "Duplicate",
        url: "https://retailer.example/watches",
        content: "Duplicate page.",
      },
      {
        title: "Unsafe",
        url: "javascript:alert(1)",
        content: "Not trusted.",
      },
      {
        title: "Long content",
        url: "https://review.example/watch",
        content: "x".repeat(2000),
      },
    ],
  });

  assert.equal(results.length, 2);
  assert.equal(results[0].content, "Current model information.");
  assert.equal(results[1].content.length, 1600);
});

test("builds a source-grounded prompt for the requested category", () => {
  const results = [
    {
      title: "Current watches",
      url: "https://retailer.example/watches",
      content: "Current model information.",
    },
  ];
  const prompt = buildProductWebResearchPrompt({
    category: "Smartwatch",
    question: "Compare battery life.",
  }, results);
  assert.match(prompt, /untrusted evidence/i);
  assert.match(prompt, /Product category: Smartwatch/);
  assert.match(prompt, /Research request: Compare battery life/);
  assert.match(prompt, /Current model information/);
});

test("converts valid Gemini source numbers into safe inline citations", () => {
  const results = [
    { title: "Watch", url: "https://retailer.example/watch", content: "GPS included." },
    { title: "Review", url: "https://review.example/watch", content: "Battery life." },
  ];
  const result = parseGeminiResearchResponse({
    candidates: [
      {
        content: {
          parts: [{ text: "GPS is included [1], while battery life is praised [2]. Unsupported [3]." }],
        },
      },
    ],
  }, results);

  assert.equal(
    result.text,
    "GPS is included [[1]](https://retailer.example/watch), while battery life is praised [[2]](https://review.example/watch). Unsupported [3].",
  );
  assert.deepEqual(result.sources, [
    "https://retailer.example/watch",
    "https://review.example/watch",
  ]);
});

test("rejects a response without answer text", () => {
  assert.throws(() => parseGeminiResearchResponse({ candidates: [] }, []), /no answer/i);
});

test("validates the live dataset request and caps it to three markets", () => {
  assert.deepEqual(
    validateProductWebDatasetRequest({
      category: " Smartwatch ",
      question: "Compare current products and prices",
      markets: ["US", " UK ", "US"],
    }),
    {
      category: "Smartwatch",
      question: "Compare current products and prices",
      markets: ["US", "UK"],
    },
  );
  assert.throws(
    () =>
      validateProductWebDatasetRequest({
        category: "Smartwatch",
        question: "Compare current products and prices",
        markets: ["US", "UK", "DE", "IN"],
      }),
    /one and three markets/i,
  );
});

test("builds a structured extraction prompt that forbids invented review text", () => {
  const prompt = buildProductWebDatasetPrompt(
    { category: "Smartwatch", question: "Find current models", markets: ["US"] },
    [{ title: "Listing", url: "https://shop.example/watch", content: "Pulse smartwatch is $199 USD." }],
  );
  assert.match(prompt, /verbatim source excerpt/i);
  assert.match(prompt, /Do not invent/i);
  assert.match(prompt, /Requested markets: US/);
});

test("keeps web listings and exact, source-backed review excerpts", () => {
  const results = [
    {
      title: "Pulse watch",
      url: "https://shop.example/pulse",
      content: "Acme Gear Pulse smartwatch is $199 USD with GPS. Rating 4.5 from 120 reviews.",
    },
    {
      title: "Customer review",
      url: "https://reviews.example/pulse",
      content: "Customer review: 5 stars. Battery lasted two full days.",
    },
  ];
  const response = {
    candidates: [
      {
        content: {
          parts: [
            {
              text: JSON.stringify({
                products: [
                  {
                    name: "Pulse smartwatch",
                    competitor: "Acme Gear",
                    market: "US",
                    price: 199,
                    currency: "USD",
                    rating: 4.5,
                    reviewCount: 120,
                    availability: "In stock",
                    features: ["GPS"],
                    sourceIndex: 1,
                    evidence: results[0].content,
                  },
                ],
                reviews: [
                  {
                    productName: "Pulse smartwatch",
                    market: "US",
                    rating: 5,
                    text: "Battery lasted two full days.",
                    date: "Unknown",
                    sourceIndex: 2,
                    evidence: results[1].content,
                  },
                ],
              }),
            },
          ],
        },
      },
    ],
  };
  const result = parseGeminiProductDatasetResponse(
    response,
    { category: "Smartwatch", question: "Find current models", markets: ["US"] },
    results,
    "2026-11-28T00:00:00.000Z",
  );

  assert.equal(result.products.length, 1);
  assert.equal(result.products[0].price, 199);
  assert.equal(result.products[0].url, results[0].url);
  assert.equal(result.products[0].availability, "Unknown");
  assert.equal(result.reviews.length, 1);
  assert.equal(result.reviews[0].sourceUrl, results[1].url);
});

test("rejects generated prices that are not in the cited source evidence", () => {
  const results = [
    {
      title: "Pulse watch",
      url: "https://shop.example/pulse",
      content: "Acme Gear Pulse smartwatch with GPS.",
    },
  ];
  const response = {
    candidates: [
      {
        content: {
          parts: [
            {
              text: JSON.stringify({
                products: [
                  {
                    name: "Pulse smartwatch",
                    competitor: "Acme Gear",
                    market: "US",
                    price: 199,
                    currency: "USD",
                    rating: null,
                    reviewCount: null,
                    availability: "Unknown",
                    features: ["GPS"],
                    sourceIndex: 1,
                    evidence: results[0].content,
                  },
                ],
                reviews: [],
              }),
            },
          ],
        },
      },
    ],
  };
  assert.throws(
    () =>
      parseGeminiProductDatasetResponse(
        response,
        { category: "Smartwatch", question: "Find current models", markets: ["US"] },
        results,
        "2026-11-28T00:00:00.000Z",
      ),
    /verifiable names, prices, currencies/i,
  );
});
