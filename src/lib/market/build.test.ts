import assert from "node:assert/strict";
import test from "node:test";
import { buildProject } from "./build.ts";
import { CSV_TEMPLATE } from "./sample.ts";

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
