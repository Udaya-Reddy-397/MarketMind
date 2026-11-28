import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Banner, controlClass, Empty, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { askMarketAi } from "@/lib/market/ai";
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

function AssistantPage() {
  const { project, analysis, currency, rates } = useDesk();
  const threads = useMarket((state) => state.threads);
  const pushMessage = useMarket((state) => state.pushMessage);
  const clearThread = useMarket((state) => state.clearThread);
  const ask = useServerFn(askMarketAi);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="No research to ask about" body="Open a project. The assistant answers from that project only." />
      </Shell>
    );
  }
  const messages = threads[project.id] ?? [];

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
          text: "I can answer price, rating, complaint, praise, gap, and summary questions directly from the loaded rows. That question did not match those, and AI wording did not return an answer. I will not guess.",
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
          Known questions are answered from the open project with the rows cited. Other questions can be sent once to the built-in model, which is instructed not to add facts.
        </p>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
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
