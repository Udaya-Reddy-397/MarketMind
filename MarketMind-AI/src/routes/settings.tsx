import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { controlClass, Field, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { fetchUsdRates } from "@/lib/market/ai";
import { DEFAULT_WEIGHTS, normalizeWeights } from "@/lib/market/engine";
import { SNAPSHOT_RATES } from "@/lib/market/rates";
import { useMarket } from "@/lib/market/store";
import type { Weights } from "@/lib/market/types";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

const CURRENCIES = ["USD", "EUR", "GBP", "INR", "JPY"];

function SettingsPage() {
  const weights = useMarket((state) => state.weights);
  const setWeights = useMarket((state) => state.setWeights);
  const rates = useMarket((state) => state.rates);
  const setRates = useMarket((state) => state.setRates);
  const currency = useMarket((state) => state.comparisonCurrency);
  const setCurrency = useMarket((state) => state.setCurrency);
  const loadRates = useServerFn(fetchUsdRates);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const used = normalizeWeights(weights);

  function edit(key: keyof Weights, value: number) {
    setWeights({ ...weights, [key]: value });
  }

  async function refresh() {
    setPending(true);
    setMessage("");
    try {
      const result = await loadRates();
      if (!result.ok) setMessage(result.error);
      else {
        setRates({
          base: "USD",
          date: result.date,
          perUsd: result.perUsd,
          source: "live",
          note: `Live ECB reference rates via Frankfurter for ${result.date}. Foreign currency units per 1 USD.`,
        });
        setMessage(`Rates updated for ${result.date}.`);
      }
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Rate refresh failed. Previous rates were kept.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Settings</h1>
        <p className="mt-1 max-w-3xl text-muted">Comparison currency, the rate book, and the opportunity weights. Nothing here calls a model by itself.</p>
      </header>
      <Panel title="Comparison currency">
        <Field label="Show converted prices in">
          <select className={controlClass} value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {CURRENCIES.filter((code) => rates.perUsd[code]).map((code) => (
              <option key={code}>{code}</option>
            ))}
          </select>
        </Field>
        <p className="mt-3 text-sm text-muted">{rates.note}</p>
        <p className="mt-2 text-sm">Source: {rates.source}. Date: {rates.date}.</p>
        <ul className="mt-2 text-sm text-muted">
          {Object.entries(rates.perUsd)
            .filter(([code]) => CURRENCIES.includes(code))
            .map(([code, value]) => (
              <li key={code}>1 USD = {value} {code}</li>
            ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" disabled={pending} className="min-h-11 rounded-md bg-primary px-3 text-sm font-semibold text-primary-fg disabled:opacity-60" onClick={() => void refresh()}>
            {pending ? "Fetching…" : "Refresh live rates"}
          </button>
          <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm" onClick={() => { setRates(SNAPSHOT_RATES); setMessage("Restored the 2026-11-26 reference snapshot."); }}>
            Use the labeled snapshot
          </button>
        </div>
        {message ? <p className="mt-2 text-sm" role="status">{message}</p> : null}
      </Panel>
      <Panel title="Opportunity weights" note="They are rescaled to sum to 1 when the score is calculated. Change them if you care more about complaints than price.">
        {(
          [
            ["dissatisfaction", "Customer dissatisfaction"],
            ["featureGap", "Feature gap"],
            ["pricing", "Pricing opportunity"],
            ["competitiveGap", "Competitive gap"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="mt-3 block text-sm">
            <span className="flex justify-between">
              {label}
              <span className="tabular-nums">{weights[key].toFixed(2)} → used {used[key].toFixed(2)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={weights[key]}
              onChange={(event) => edit(key, Number(event.target.value))}
              className="mt-1 w-full"
            />
          </label>
        ))}
        <button type="button" className="mt-3 min-h-11 rounded-md border border-border px-3 text-sm" onClick={() => setWeights(DEFAULT_WEIGHTS)}>
          Reset to 0.40 / 0.25 / 0.20 / 0.15
        </button>
      </Panel>
      <Panel title="What this desk will not do">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
          <li>It does not scrape shops, skip CAPTCHAs, or pretend a CSV is a live crawl.</li>
          <li>It does not invent exchange rates. If a refresh fails, the previous book stays.</li>
          <li>It does not draw a price trend unless you import more than one date. The sample has one date.</li>
          <li>Scores are a weighted heuristic on the loaded rows. They are not a scientific model and they do not predict revenue.</li>
          <li>A higher price in one country is not treated as proof of demand.</li>
          <li>Research is stored in this browser only. There is no shared account database in this build.</li>
        </ul>
      </Panel>
    </Shell>
  );
}
