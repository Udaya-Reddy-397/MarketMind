import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Banner, controlClass, Field, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { buildProject, buildWebResearchProject, DEMO_COMPETITORS, DEMO_MARKETS, RESEARCH_TYPES, type ResearchInput } from "@/lib/market/build";
import { CSV_TEMPLATE } from "@/lib/market/sample";
import { useMarket } from "@/lib/market/store";
import { useDesk } from "@/lib/market/use-desk";
import { downloadText } from "@/components/market/kit";
import { collectMarketResearchOnWeb } from "@/lib/market/ai";

export const Route = createFileRoute("/research")({ component: ResearchPage });

const STEPS = [
  "Validate inputs",
  "Load demonstration rows or the CSV",
  "Clean duplicates and broken rows",
  "Match identical product names across markets",
  "Check which currencies the rate book can convert",
  "Score reviews and opportunities",
  "Save the project in this browser",
];

const WEB_STEPS = [
  "Search up to six public web results",
  "Keep only listings and review excerpts supported by source text",
  "Analyze and save the research in this browser",
];

function ResearchPage() {
  const navigate = useNavigate();
  const addProject = useMarket((state) => state.addProject);
  const collectWeb = useServerFn(collectMarketResearchOnWeb);
  const { project, analysis } = useDesk();
  const [form, setForm] = useState<ResearchInput>({
    name: "Market research",
    category: "Wireless headphones",
    description: "Compare competitor products, prices, features, and customer reviews.",
    countries: [...DEMO_MARKETS],
    competitors: [...DEMO_COMPETITORS],
    keywords: "headphones",
    researchTypes: [...RESEARCH_TYPES],
    useDemo: true,
    csvText: "",
  });
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(-1);
  const [useWebResearch, setUseWebResearch] = useState(false);
  const [webMarkets, setWebMarkets] = useState("US");

  function toggle(list: string[], value: string) {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }

  async function startWebResearch() {
    setError("");
    setRunning(true);
    setStep(0);
    try {
      const result = await collectWeb({
        data: {
          category: form.category,
          question: form.description,
          markets: webMarkets.split(",").map((market) => market.trim()).filter(Boolean),
        },
      });
      if (!result.ok) {
        setError(result.error);
        setStep(-1);
        return;
      }
      setStep(1);
      const built = buildWebResearchProject(
        { ...form, useDemo: false },
        `p-${Date.now()}`,
        new Date().toISOString(),
        result,
      );
      if (!built.ok) {
        setError(built.error);
        setStep(-1);
        return;
      }
      setStep(2);
      addProject(built.project);
      await navigate({ to: "/" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Live market research failed.");
      setStep(-1);
    } finally {
      setRunning(false);
    }
  }

  async function start() {
    if (useWebResearch) {
      await startWebResearch();
      return;
    }
    setError("");
    const built = buildProject(form, `p-${Date.now()}`, new Date().toISOString());
    if (!built.ok) {
      setError(built.error);
      setStep(-1);
      return;
    }
    setRunning(true);
    for (let index = 0; index < STEPS.length; index += 1) {
      setStep(index);
      await new Promise((resolve) => setTimeout(resolve, 220));
    }
    addProject(built.project);
    setRunning(false);
    await navigate({ to: "/" });
  }

  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">New research</h1>
        <p className="mt-1 max-w-3xl text-muted">
          Research from your CSV or search a small set of public web results on request. The headphones catalog is demonstration data; web results are not exhaustive.
        </p>
      </header>
      <Panel>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Project name">
            <input className={controlClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </Field>
          <Field label="Category">
            <input
              className={controlClass}
              value={form.category}
              onChange={(event) => {
                const category = event.target.value;
                setForm({ ...form, category, useDemo: /headphone/i.test(category) && form.useDemo });
              }}
            />
          </Field>
          <Field label="What you want to learn">
            <textarea className={controlClass} rows={3} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </Field>
        </div>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Research type</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {RESEARCH_TYPES.map((type) => (
              <label key={type} className="flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm">
                <input
                  type="checkbox"
                  checked={form.researchTypes.includes(type)}
                  onChange={() => setForm({ ...form, researchTypes: toggle(form.researchTypes, type) })}
                />
                {type}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="mt-4 flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.useDemo}
            disabled={!/headphone/i.test(form.category)}
            onChange={(event) => {
              setUseWebResearch(false);
              setForm({ ...form, useDemo: event.target.checked });
            }}
          />
          Use the wireless headphones demonstration dataset (headphones only)
        </label>
        <label className="mt-2 flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={useWebResearch}
            onChange={(event) => {
              const checked = event.target.checked;
              setUseWebResearch(checked);
              if (checked) setForm((current) => ({ ...current, useDemo: false, csvText: "" }));
            }}
          />
          Search the web and build a dataset (Tavily + Gemini)
        </label>
        {useWebResearch ? (
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <Field label="Markets (comma-separated, up to 3)">
              <input
                className={controlClass}
                value={webMarkets}
                onChange={(event) => setWebMarkets(event.target.value)}
                placeholder="US, UK, DE"
                maxLength={130}
              />
            </Field>
            <p className="self-end pb-2 text-sm text-muted">
              Uses one capped web search. Only source-supported listings and exact review excerpts are saved; verify them at their links.
            </p>
          </div>
        ) : form.useDemo ? (
          <>
            <fieldset className="mt-4">
              <legend className="text-sm font-medium">Markets in the demonstration set</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEMO_MARKETS.map((market) => (
                  <label key={market} className="flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm">
                    <input
                      type="checkbox"
                      checked={form.countries.includes(market)}
                      onChange={() => setForm({ ...form, countries: toggle(form.countries, market) })}
                    />
                    {market}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-4">
              <legend className="text-sm font-medium">Competitors in the demonstration set</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEMO_COMPETITORS.map((competitor) => (
                  <label key={competitor} className="flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm">
                    <input
                      type="checkbox"
                      checked={form.competitors.includes(competitor)}
                      onChange={() => setForm({ ...form, competitors: toggle(form.competitors, competitor) })}
                    />
                    {competitor}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field label="Keywords">
              <input className={controlClass} value={form.keywords} onChange={(event) => setForm({ ...form, keywords: event.target.value })} />
            </Field>
          </>
        ) : (
          <p className="mt-3 text-sm text-muted">
            For this category, upload a CSV with product and review rows you collected. Replace the template examples with your own sourced data; no demo rows will be mixed in.
          </p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <label className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-border px-3 text-sm">
            Import CSV
            <input
              type="file"
              accept=".csv,text/csv"
              className="sr-only"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const csvText = await file.text();
                setUseWebResearch(false);
                setForm({ ...form, csvText, useDemo: false });
              }}
            />
          </label>
          <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm" onClick={() => downloadText("marketmind-template.csv", CSV_TEMPLATE)}>
            Download CSV template
          </button>
        </div>
        {form.csvText ? <p className="mt-2 text-sm text-muted">CSV loaded ({form.csvText.length} characters). Demonstration data will not be mixed in.</p> : null}
        {error ? (
          <p className="mt-3 text-sm text-bad" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          disabled={running}
          onClick={() => void start()}
          className="mt-4 min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60"
        >
          {running ? (useWebResearch ? "Searching…" : "Working…") : useWebResearch ? "Search web and analyze" : "Start market research"}
        </button>
        {step >= 0 ? (
          <ol className="mt-4 flex flex-col gap-1 text-sm" aria-live="polite">
            {(useWebResearch ? WEB_STEPS : STEPS).map((label, index) => (
              <li key={label} className={index <= step ? "text-fg" : "text-muted"}>
                {index < step ? "Done" : index === step ? "Now" : "Waiting"} — {label}
              </li>
            ))}
          </ol>
        ) : null}
      </Panel>
      {project && analysis ? (
        <Panel title="Name matching on the open project" note="Identical normalized names are treated as the same product in different markets. Similar but different names are not merged.">
          <Banner mode={project.dataMode} text={project.provenance} />
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {analysis.matches.map((match) => (
              <li key={match.name}>
                <span className="font-medium">{match.name}</span>
                <span className="text-muted"> — {match.markets.join(", ") || "one market"}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
    </Shell>
  );
}
