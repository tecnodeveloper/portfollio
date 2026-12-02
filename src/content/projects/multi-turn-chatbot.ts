import type { Project } from "../types";

/**
 * Every claim below was re-checked against tecnodeveloper/mtChatbot on
 * 2026-12-02: the route handlers, lib/ai-providers.ts, app/api/chat/route.ts,
 * proxy.ts and all twelve Supabase migrations. Every figure was counted in the
 * source.
 */
export const multiTurnChatbot: Project = {
	slug: "multi-turn-chatbot",
	title: "Multi-Turn AI Chatbot",
	discipline: "AI engineering · Full stack",
	category: "Final Year Project",
	year: "2026",
	role: "Solo build — interface, route handlers, data model, analytics",
	pain: "You can't trust a quality dashboard where the model grades its own answers.",
	constraint:
		"A university project with no budget for a hosted model and no real users to test against. Quality had to be measurable from the first day, by hand, or the analytics would be decoration.",
	description:
		"A context-aware chatbot that holds a conversation across many turns, and refuses to move on until a human has judged the reply it just gave.",
	approach: [
		"Inference runs through the Vercel AI SDK's streamText, and the two providers are reached by different adapters on purpose: Gemini through @ai-sdk/google, and a locally served Llama 3 through @ai-sdk/openai pointed at Ollama's OpenAI-compatible endpoint on 127.0.0.1:11434. Switching is a field on the request, not a branch in the code, so the same conversation can be run against both and compared.",
		"When a reply finishes, the composer locks and an evaluation panel takes over: correctness (correct / partial / incorrect), length (short / to the point / lengthy) and a 1–4 rating. A session carrying requires_feedback will not finalise.",
		"Each turn is classified into one of five domains — machine learning, deep learning, healthcare AI, power systems, e-commerce AI — plus an explicit Other, which is what makes the analytics sliceable rather than one average over everything.",
		"Late in the project a migration turned correctness and length from free text into database constraints. They had accepted any string, so three analytics screens were each guessing differently about what an invalid row meant; now an unrated turn is NULL and reports as unrated instead of counting as correct.",
		"Auth is refreshed at the edge. A proxy runs the Supabase SSR client on every request and rewrites the session cookies, including the chunked ones Supabase issues when a token is too large for a single cookie.",
		"Twelve migrations build a ten-table Postgres schema under twenty-one row-level security policies, so one account can never read another's turns.",
	],
	defend:
		"The forced rating. It makes the product measurably worse to use, on purpose, and it is the only reason the dashboard means anything — every figure in it comes from a human judgement rather than a model scoring its own output. LLM-as-judge is cheap and I did not trust it.",
	unsolved:
		"Document context is naive and I have not fixed it. When a file is attached, its whole extracted text is concatenated into one system message — no chunking, no retrieval, no ranking, and nothing that measures whether the model used the relevant part or just the part that fitted. It works on a short document and would fall over on a long one, and the evaluation panel cannot tell me which of those two I am looking at.",
	diagram: "chatbot-architecture",
	cover: {
		kind: "art",
		art: "chatbot-rating-gate",
		alt: "The evaluation panel that opens over the composer once a reply finishes: correctness, length and a one-to-four rating, with the message box locked until a verdict is submitted.",
	},
	tags: [
		"Next.js",
		"TypeScript",
		"Vercel AI SDK",
		"Supabase",
		"PostgreSQL",
		"Row-level security",
		"Gemini",
		"Ollama",
		"Google OAuth",
	],
	featured: true,
	// The Vercel deployment is paused and returns 503 DEPLOYMENT_PAUSED
	// (checked 2026-12-02), so the link is held back rather than shipped
	// broken. Resume the deployment and uncomment.
	// live: "https://multiturn-chatbot.vercel.app",
	github: "https://github.com/tecnodeveloper/mtChatbot",
};
