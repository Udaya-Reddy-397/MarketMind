import { createServerFn } from "@tanstack/react-start";

const SYSTEM = `You are the research assistant inside MarketMind AI.
Use ONLY the evidence JSON and the recent chat. Do not invent prices, ratings, review counts, quotes, market sizes, search volume, or demand.
If the evidence is not enough, say exactly what is missing.
Separate what the data shows from what you are interpreting.
Never claim a country has more demand because a price is higher or a competitor list is shorter.
Never present a score as a prediction of sales.
Keep the answer under 220 words. Plain sentences. No markdown tables.`;

type Ask = { question: string; evidence: string; history: string };

function readAsk(input: unknown): Ask {
  if (!input || typeof input !== "object") throw new Error("Invalid request");
  const record = input as Record<string, unknown>;
  const question = typeof record.question === "string" ? record.question.trim() : "";
  const evidence = typeof record.evidence === "string" ? record.evidence.trim() : "";
  const history = typeof record.history === "string" ? record.history.trim() : "";
  if (question.length < 2 || question.length > 600) throw new Error("Ask a question between 2 and 600 characters.");
  if (evidence.length < 2 || evidence.length > 14000) throw new Error("Research context is missing or too large.");
  if (history.length > 4000) throw new Error("Conversation context is too long.");
  return { question, evidence, history };
}

async function complete(data: Ask): Promise<{ ok: true; text: string } | { ok: false; error: string }> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: "AI wording is unavailable right now. Answers computed from the loaded rows still work.",
    };
  }
  const body = {
    model: "grok-4.5",
    temperature: 0.2,
    max_tokens: 500,
    messages: [
      { role: "system", content: SYSTEM },
      {
        role: "user",
        content: `EVIDENCE JSON:\n${data.evidence}\n\nRECENT CHAT:\n${data.history || "(none)"}\n\nQUESTION:\n${data.question}`,
      },
    ],
  };
  let lastError = "AI request failed. No new facts were added.";
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 429 || response.status >= 500) {
        lastError = `AI request failed (${response.status}). Try again in a moment.`;
        continue;
      }
      if (!response.ok) return { ok: false, error: `AI request failed (${response.status}). Nothing was invented to fill the gap.` };
      const json = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const text = json.choices?.[0]?.message?.content?.trim() ?? "";
      if (!text) return { ok: false, error: "AI returned an empty response." };
      return { ok: true, text };
    } catch {
      lastError = "AI request could not be completed.";
    }
  }
  return { ok: false, error: lastError };
}

export const askMarketAi = createServerFn({ method: "POST" })
  .validator(readAsk)
  .handler(async ({ data }) => complete(data));

export const fetchUsdRates = createServerFn({ method: "POST" }).handler(async () => {
  try {
    const response = await fetch("https://api.frankfurter.dev/v1/latest?from=USD", {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return { ok: false as const, error: `Exchange-rate service returned ${response.status}. Previous rates were kept.` };
    }
    const json = (await response.json()) as { date?: string; rates?: Record<string, number>; base?: string };
    if (!json.rates || json.base !== "USD" || !json.date) {
      return { ok: false as const, error: "Exchange-rate response was not usable. Previous rates were kept." };
    }
    const perUsd: Record<string, number> = { USD: 1 };
    for (const [code, value] of Object.entries(json.rates)) {
      if (typeof value === "number" && value > 0) perUsd[code] = value;
    }
    return {
      ok: true as const,
      date: json.date,
      perUsd,
    };
  } catch {
    return { ok: false as const, error: "Could not reach the exchange-rate service. Previous rates were kept. No rate was invented." };
  }
});
