import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent, type ReactNode } from "react";
import { Banner, controlClass, Empty, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { askMarketAi, researchProductsOnWeb } from "@/lib/market/ai";
import { answerLocally, evidencePacket } from "@/lib/market/engine";
import { useMarket } from "@/lib/market/store";
import { useDesk } from "@/lib/market/use-desk";

export const Route = createFileRoute("/assistant")({ component: AssistantPage });

const PROMPTS = [
  "Which competitor has the lowest price?",
  "Which competitor has the highest rating?",
  "What are the most common customer complaints?",
  "What do customers like most?",
  "What product improvements should we consider?",
  "What is the price difference between competitors?",
  "Which product has the most negative feedback?",
  "Summarize this competitor research.",
  "Which market looks largest?",
];

function renderCitedAnswer(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const citationPattern = /\[\[(\d+)\]\]\((https?:\/\/[^)\s]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = citationPattern.exec(text))) {
    parts.push(text.slice(lastIndex, match.index));
    let href = "";
    try {
      const url = new URL(match[2]);
      if (url.protocol === "http:" || url.protocol === "https:") href = url.toString();
    } catch {
      href = "";
    }
    parts.push(
      href ? (
        <a key={key} className="text-primary underline" href={href} target="_blank" rel="noreferrer">
          [{match[1]}]
        </a>
      ) : (
        `[${match[1]}]`
      ),
    );
    key += 1;
    lastIndex = citationPattern.lastIndex;
  }
  parts.push(text.slice(lastIndex));
  return parts;
}

function AssistantPage() {
  const { project, analysis, currency, rates } = useDesk();
  const threads = useMarket((state) => state.threads);
  const pushMessage = useMarket((state) => state.pushMessage);
  const clearThread = useMarket((state) => state.clearThread);
  const ask = useServerFn(askMarketAi);
  const searchWeb = useServerFn(researchProductsOnWeb);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [webCategory, setWebCategory] = useState(project?.category ?? "");
  const [webQuestion, setWebQuestion] = useState("Find current leading brands, products, prices, key features, and common pros and cons. Cite sources.");
  const [webPending, setWebPending] = useState(false);
  const [webError, setWebError] = useState("");
  const [webResult, setWebResult] = useState<{ text: string; sources: string[] } | null>(null);
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="No research to ask about" body="Open a project. The assistant answers from that project only." />
      </Shell>
    );
  }
  const messages = threads[project.id] ?? [];

  async function submitWebResearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (webPending) return;
    setWebError("");
    setWebResult(null);
    setWebPending(true);
    try {
      const result = await searchWeb({ data: { category: webCategory, question: webQuestion } });
      if (!result.ok) {
        setWebError(result.error);
      } else {
        setWebResult({ text: result.text, sources: result.sources });
      }
    } catch (caught) {
      setWebError(caught instanceof Error ? caught.message : "Live web research failed.");
    } finally {
      setWebPending(false);
    }
  }

  async function submit(question: string) {
    if (!project || !analysis) return;
    const text = question.trim();
    if (!text || pending) return;
    setError("");
    setDraft("");
    pushMessage({ role: "user", text });
    const local = answerLocally(text, analysis, currency);
    if (local.matched) {
      pushMessage({ role: "assistant", text: local.text, evidence: local.evidence });
      return;
    }
    setPending(true);
    try {
      const history = [...messages, { role: "user" as const, text }].slice(-6).map((message) => `${message.role}: ${message.text}`).join("\n");
      const result = await ask({
        data: {
          question: text,
          evidence: evidencePacket(analysis, currency, rates, project.provenance),
          history,
        },
      });
      if (!result.ok) {
        setError(result.error);
        pushMessage({
          role: "assistant",
          text: "I couldn't answer that from the loaded rows, and AI wording did not return an answer. Use Live web research above for current, source-backed information.",
        });
      } else {
        pushMessage({ role: "assistant", text: result.text, evidence: ["AI wording grounded in the evidence packet. It is an interpretation, not a new source."] });
      }
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "AI request failed.";
      setError(message);
    } finally {
      setPending(false);
    }
  }

  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Research assistant</h1>
        <p className="mt-1 max-w-3xl text-muted">
          Ask about the open project’s data, or search current web sources for any product category.
        </p>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
      <Panel title="Live web research" note="Requires TAVILY_API_KEY and GEMINI_API_KEY. Uses their free tiers, subject to limits; searches run only when requested and do not change your saved project.">
        <form className="flex flex-col gap-3" onSubmit={(event) => void submitWebResearch(event)}>
          <label className="flex flex-col gap-1 text-sm">
            Product category
            <input className={controlClass} value={webCategory} onChange={(event) => setWebCategory(event.target.value)} maxLength={100} required />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            What should I find?
            <input className={controlClass} value={webQuestion} onChange={(event) => setWebQuestion(event.target.value)} maxLength={500} required />
          </label>
          <div>
            <button type="submit" disabled={webPending} className="min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60">
              {webPending ? "Searching…" : "Search web and summarize"}
            </button>
          </div>
        </form>
        {webError ? <p className="mt-3 text-sm text-bad" role="alert">{webError}</p> : null}
        {webResult ? (
          <div className="mt-4 border-t border-border pt-4" aria-live="polite">
            <p className="whitespace-pre-wrap text-sm">{renderCitedAnswer(webResult.text)}</p>
            {webResult.sources.length ? (
              <div className="mt-4">
                <h2 className="text-sm font-medium">Sources</h2>
                <ul className="mt-2 flex flex-col gap-1 text-sm">
                  {webResult.sources.map((source, index) => (
                    <li key={source}>
                      <span>{index + 1}. </span>
                      <a className="break-all text-primary underline" href={source} target="_blank" rel="noreferrer">
                        {new URL(source).hostname}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-3 text-sm text-warn">No source links were returned. Verify the claims before relying on them.</p>
            )}
          </div>
        ) : null}
      </Panel>
      <div className="flex flex-wrap gap-2">
        {PROMPTS.map((prompt) => (
          <button key={prompt} type="button" className="min-h-11 rounded-full border border-border px-3 text-left text-sm" onClick={() => void submit(prompt)}>
            {prompt}
          </button>
        ))}
      </div>
      <Panel>
        <ul className="flex min-h-48 flex-col gap-3">
          {messages.map((message, index) => (
            <li key={`${message.role}-${index}`} className={message.role === "user" ? "text-sm" : "rounded-md bg-surface-2 px-3 py-2 text-sm"}>
              <p className="text-xs tracking-wide text-muted uppercase">{message.role === "user" ? "You" : "Desk"}</p>
              <p className="mt-1 whitespace-pre-wrap">{message.text}</p>
              {message.evidence?.length ? (
                <ul className="mt-2 list-disc pl-4 text-muted">
                  {message.evidence.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
          {!messages.length ? <li className="text-sm text-muted">Ask about the open project. Answers stay with that project.</li> : null}
        </ul>
        {error ? <p className="mt-3 text-sm text-bad" role="alert">{error}</p> : null}
        <form
          className="mt-4 flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            void submit(draft);
          }}
        >
          <input className={`${controlClass} flex-1`} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about this project" />
          <button type="submit" disabled={pending} className="min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60">
            {pending ? "Checking…" : "Ask"}
          </button>
          <button type="button" className="min-h-11 rounded-md border border-border px-3 text-sm" onClick={clearThread}>
            Clear chat
          </button>
        </form>
      </Panel>
    </Shell>
  );
}
