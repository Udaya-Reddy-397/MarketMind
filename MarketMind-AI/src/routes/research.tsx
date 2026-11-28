import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Banner, controlClass, Field, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { buildProject, DEMO_COMPETITORS, DEMO_MARKETS, RESEARCH_TYPES, type ResearchInput } from "@/lib/market/build";
import { CSV_TEMPLATE } from "@/lib/market/sample";
import { useMarket } from "@/lib/market/store";
import { useDesk } from "@/lib/market/use-desk";
import { downloadText } from "@/components/market/kit";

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

function ResearchPage() {
  const navigate = useNavigate();
  const addProject = useMarket((state) => state.addProject);
  const { project, analysis } = useDesk();
  const [form, setForm] = useState<ResearchInput>({
    name: "Wireless headphones launch check",
    category: "Wireless headphones",
    description: "Compare ANC and budget headphones before a pricing conversation.",
    countries: [...DEMO_MARKETS],
    competitors: [...DEMO_COMPETITORS],
    keywords: "headphones",
    researchTypes: [...RESEARCH_TYPES],
    useDemo: true,
    acknowledgeDemo: false,
    csvText: "",
  });
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(-1);

  function toggle(list: string[], value: string) {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }

  async function start() {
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
          Load the labeled headphones dataset or a CSV you are allowed to use. This desk does not crawl websites, skip logins, or bypass anti-bot checks.
        </p>
      </header>
      <Panel>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Project name">
            <input className={controlClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </Field>
          <Field label="Category">
            <input className={controlClass} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} />
          </Field>
          <Field label="What you want to learn">
            <textarea className={controlClass} rows={3} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </Field>
          <Field label="Keywords">
            <input className={controlClass} value={form.keywords} onChange={(event) => setForm({ ...form, keywords: event.target.value })} />
          </Field>
        </div>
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
          <legend className="text-sm font-medium">Competitors</legend>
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
          <input type="checkbox" checked={form.useDemo} onChange={(event) => setForm({ ...form, useDemo: event.target.checked })} />
          Use the wireless headphones demonstration dataset
        </label>
        {!/headphone/i.test(form.category) && form.useDemo ? (
          <label className="mt-2 flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={form.acknowledgeDemo}
              onChange={(event) => setForm({ ...form, acknowledgeDemo: event.target.checked })}
            />
            I understand the rows will still be the headphones demonstration set. Do not treat them as data about my category label.
          </label>
        ) : null}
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
          {running ? "Working…" : "Start market research"}
        </button>
        {step >= 0 ? (
          <ol className="mt-4 flex flex-col gap-1 text-sm" aria-live="polite">
            {STEPS.map((label, index) => (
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
