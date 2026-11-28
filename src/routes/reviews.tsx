import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SentimentPie, TopicBars } from "@/components/market/charts";
import { Banner, Empty, FiltersBar, Panel, Stat, controlClass } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { useDesk } from "@/lib/market/use-desk";

export const Route = createFileRoute("/reviews")({ component: ReviewsPage });

function ReviewsPage() {
  const { project, analysis } = useDesk();
  const [sentiment, setSentiment] = useState("all");
  const [topic, setTopic] = useState("all");
  const reviews = useMemo(() => {
    if (!analysis) return [];
    return analysis.reviews.filter((review) => {
      if (sentiment !== "all" && review.sentiment !== sentiment) return false;
      if (topic !== "all" && !review.topics.includes(topic)) return false;
      return true;
    });
  }, [analysis, sentiment, topic]);
  if (!project || !analysis) {
    return (
      <Shell>
        <Empty title="No reviews loaded" body="Start a research project that includes written reviews." />
      </Shell>
    );
  }
  const total = analysis.reviews.length || 1;
  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Review insights</h1>
        <p className="mt-1 max-w-3xl text-muted">
          Stars on the stored text decide positive, neutral, and negative. Theme tags come from words in that text. This is not a claim about reviews that were not loaded.
        </p>
      </header>
      <Banner mode={project.dataMode} text={project.provenance} />
      <FiltersBar />
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Positive" value={`${Math.round((analysis.sentiment.positive / total) * 100)}%`} hint={`${analysis.sentiment.positive} reviews`} />
        <Stat label="Neutral" value={`${Math.round((analysis.sentiment.neutral / total) * 100)}%`} hint={`${analysis.sentiment.neutral} reviews`} />
        <Stat label="Negative" value={`${Math.round((analysis.sentiment.negative / total) * 100)}%`} hint={`${analysis.sentiment.negative} reviews`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SentimentPie {...analysis.sentiment} />
        <TopicBars rows={analysis.topics.map((item) => ({ name: item.label, negative: item.neg, positive: item.pos }))} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Complaints that repeat">
          <ul className="flex flex-col gap-2 text-sm">
            {analysis.topics.filter((item) => item.neg > 0).slice(0, 5).map((item) => (
              <li key={item.id}>
                <span className="font-medium">{item.label}</span>
                <span className="text-muted"> — {item.neg} negative mentions</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Praise that repeats">
          <ul className="flex flex-col gap-2 text-sm">
            {[...analysis.topics].sort((a, b) => b.pos - a.pos).filter((item) => item.pos > 0).slice(0, 5).map((item) => (
              <li key={item.id}>
                <span className="font-medium">{item.label}</span>
                <span className="text-muted"> — {item.pos} positive mentions</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="flex flex-wrap gap-3">
        <label className="text-sm">
          Sentiment
          <select className={`${controlClass} ml-2`} value={sentiment} onChange={(event) => setSentiment(event.target.value)}>
            <option value="all">All</option>
            <option value="positive">Positive</option>
            <option value="neutral">Neutral</option>
            <option value="negative">Negative</option>
          </select>
        </label>
        <label className="text-sm">
          Theme
          <select className={`${controlClass} ml-2`} value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option value="all">All</option>
            {analysis.topics.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </label>
      </div>
      <Panel title="Review evidence" note="The quote is the stored text. The sentiment label is the star rating. The theme is a keyword match.">
        <ul className="flex max-h-[32rem] flex-col gap-3 overflow-auto">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-md border border-border px-3 py-2 text-sm">
              <p className="text-muted">
                {review.competitor} · {review.productName} · {review.market} · {review.rating}★ · {review.sentiment}
                {review.topics.length ? ` · ${review.topics.join(", ")}` : ""}
              </p>
              <p className="mt-1">{review.text}</p>
              {project.dataMode === "web_research" && review.sourceUrl ? (
                <a className="mt-2 inline-flex min-h-11 items-center text-primary underline" href={review.sourceUrl} target="_blank" rel="noreferrer">
                  Open review source
                </a>
              ) : null}
            </li>
          ))}
          {!reviews.length ? <li className="text-sm text-muted">No stored review matches these filters.</li> : null}
        </ul>
      </Panel>
    </Shell>
  );
}
