import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useServerFn, r as researchProductsOnWeb, t as askMarketAi } from "./ai-8tEOLsx9.mjs";
import { C as evidencePacket, D as useMarket, b as controlClass, f as Panel, h as Shell, l as Empty, t as Banner, v as answerLocally } from "./shell-CQWZ6bos.mjs";
import { t as useDesk } from "./use-desk-CGRTwOzY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistant-BEzu_MFE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PROMPTS = [
	"Which competitor has the lowest price?",
	"Which competitor has the highest rating?",
	"What are the most common customer complaints?",
	"What do customers like most?",
	"What product improvements should we consider?",
	"What is the price difference between competitors?",
	"Which product has the most negative feedback?",
	"Summarize this competitor research.",
	"Which market looks largest?"
];
function renderCitedAnswer(text) {
	const parts = [];
	const citationPattern = /\[\[(\d+)\]\]\((https?:\/\/[^)\s]+)\)/g;
	let lastIndex = 0;
	let match;
	let key = 0;
	while (match = citationPattern.exec(text)) {
		parts.push(text.slice(lastIndex, match.index));
		let href = "";
		try {
			const url = new URL(match[2]);
			if (url.protocol === "http:" || url.protocol === "https:") href = url.toString();
		} catch {
			href = "";
		}
		parts.push(href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			className: "text-primary underline",
			href,
			target: "_blank",
			rel: "noreferrer",
			children: [
				"[",
				match[1],
				"]"
			]
		}, key) : `[${match[1]}]`);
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
	const [draft, setDraft] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [webCategory, setWebCategory] = (0, import_react.useState)(project?.category ?? "");
	const [webQuestion, setWebQuestion] = (0, import_react.useState)("Find current leading brands, products, prices, key features, and common pros and cons. Cite sources.");
	const [webPending, setWebPending] = (0, import_react.useState)(false);
	const [webError, setWebError] = (0, import_react.useState)("");
	const [webResult, setWebResult] = (0, import_react.useState)(null);
	if (!project || !analysis) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "No research to ask about",
		body: "Open a project. The assistant answers from that project only."
	}) });
	const messages = threads[project.id] ?? [];
	async function submitWebResearch(event) {
		event.preventDefault();
		if (webPending) return;
		setWebError("");
		setWebResult(null);
		setWebPending(true);
		try {
			const result = await searchWeb({ data: {
				category: webCategory,
				question: webQuestion
			} });
			if (!result.ok) setWebError(result.error);
			else setWebResult({
				text: result.text,
				sources: result.sources
			});
		} catch (caught) {
			setWebError(caught instanceof Error ? caught.message : "Live web research failed.");
		} finally {
			setWebPending(false);
		}
	}
	async function submit(question) {
		if (!project || !analysis) return;
		const text = question.trim();
		if (!text || pending) return;
		setError("");
		setDraft("");
		pushMessage({
			role: "user",
			text
		});
		const local = answerLocally(text, analysis, currency);
		if (local.matched) {
			pushMessage({
				role: "assistant",
				text: local.text,
				evidence: local.evidence
			});
			return;
		}
		setPending(true);
		try {
			const history = [...messages, {
				role: "user",
				text
			}].slice(-6).map((message) => `${message.role}: ${message.text}`).join("\n");
			const result = await ask({ data: {
				question: text,
				evidence: evidencePacket(analysis, currency, rates, project.provenance),
				history
			} });
			if (!result.ok) {
				setError(result.error);
				pushMessage({
					role: "assistant",
					text: "I couldn't answer that from the loaded rows, and AI wording did not return an answer. Use Live web research above for current, source-backed information."
				});
			} else pushMessage({
				role: "assistant",
				text: result.text,
				evidence: ["AI wording grounded in the evidence packet. It is an interpretation, not a new source."]
			});
		} catch (caught) {
			const message = caught instanceof Error ? caught.message : "AI request failed.";
			setError(message);
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-fg",
			children: "Research assistant"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-3xl text-muted",
			children: "Ask about the open project’s data, or search current web sources for any product category."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banner, {
			mode: project.dataMode,
			text: project.provenance
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Live web research",
			note: "Requires TAVILY_API_KEY and GEMINI_API_KEY. Uses their free tiers, subject to limits; searches run only when requested and do not change your saved project.",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex flex-col gap-3",
					onSubmit: (event) => void submitWebResearch(event),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-1 text-sm",
							children: ["Product category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: controlClass,
								value: webCategory,
								onChange: (event) => setWebCategory(event.target.value),
								maxLength: 100,
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-1 text-sm",
							children: ["What should I find?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: controlClass,
								value: webQuestion,
								onChange: (event) => setWebQuestion(event.target.value),
								maxLength: 500,
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: webPending,
							className: "min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60",
							children: webPending ? "Searching…" : "Search web and summarize"
						}) })
					]
				}),
				webError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-bad",
					role: "alert",
					children: webError
				}) : null,
				webResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 border-t border-border pt-4",
					"aria-live": "polite",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "whitespace-pre-wrap text-sm",
						children: renderCitedAnswer(webResult.text)
					}), webResult.sources.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Sources"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 flex flex-col gap-1 text-sm",
							children: webResult.sources.map((source, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [index + 1, ". "] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "break-all text-primary underline",
								href: source,
								target: "_blank",
								rel: "noreferrer",
								children: new URL(source).hostname
							})] }, source))
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-warn",
						children: "No source links were returned. Verify the claims before relying on them."
					})]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: PROMPTS.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-full border border-border px-3 text-left text-sm",
				onClick: () => void submit(prompt),
				children: prompt
			}, prompt))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "flex min-h-48 flex-col gap-3",
				children: [messages.map((message, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: message.role === "user" ? "text-sm" : "rounded-md bg-surface-2 px-3 py-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted uppercase",
							children: message.role === "user" ? "You" : "Desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 whitespace-pre-wrap",
							children: message.text
						}),
						message.evidence?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 list-disc pl-4 text-muted",
							children: message.evidence.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
						}) : null
					]
				}, `${message.role}-${index}`)), !messages.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: "Ask about the open project. Answers stay with that project."
				}) : null]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-bad",
				role: "alert",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-4 flex flex-col gap-2 sm:flex-row",
				onSubmit: (event) => {
					event.preventDefault();
					submit(draft);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: `${controlClass} flex-1`,
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						placeholder: "Ask about this project"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: pending,
						className: "min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg disabled:opacity-60",
						children: pending ? "Checking…" : "Ask"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-md border border-border px-3 text-sm",
						onClick: clearThread,
						children: "Clear chat"
					})
				]
			})
		] })
	] });
}
//#endregion
export { AssistantPage as component };
