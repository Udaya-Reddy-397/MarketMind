import assert from "node:assert/strict";
import test from "node:test";
import {
  buildProductWebResearchPrompt,
  parseGeminiResearchResponse,
  parseTavilySearchResponse,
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
