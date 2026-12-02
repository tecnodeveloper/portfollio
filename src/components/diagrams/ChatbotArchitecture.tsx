/**
 * Request path through the Multi-Turn AI Chatbot.
 *
 * Every box is a thing that exists in tecnodeveloper/mtChatbot, and the
 * figures were counted rather than remembered (re-verified 2026-12-02):
 *
 *   proxy.ts                  Supabase SSR client, runs on every request
 *   app/api/*                 the four route groups named below
 *   app/api/chat/route.ts     streamText, with the provider chosen per request
 *   lib/ai-providers.ts       Gemini and Ollama, and nothing else
 *   supabase/migrations/      12 files, 10 tables, 21 CREATE POLICY statements
 *   20261202…_feedback…sql    the CHECK constraints the gate enforces
 *
 * The decision the drawing exists to make visible is the inference band: the
 * local model is not a second code path, it is the same OpenAI-compatible
 * client pointed at a different base URL. That is why switching providers is
 * a field on the request.
 *
 * Laid out on a tall, narrow viewBox with every box full width. A two-column
 * arrangement halves the height but renders `127.0.0.1:11434/v1` at about
 * eight pixels on a phone, and an architecture nobody can read is decoration.
 */

const W = 360;
const H = 756;

/** Left edge of every box; boxes run the full content width. */
const X = 0;
const BOX_W = W;
const SPINE = W / 2;

function Band({ y, label }: { y: number; label: string }) {
	return (
		<g>
			<text
				x={X}
				y={y}
				fill="var(--color-accent)"
				fontSize="9.5"
				fontFamily="var(--font-mono)"
				letterSpacing="1.8"
			>
				{label}
			</text>
			<line
				x1={X}
				y1={y + 8}
				x2={W}
				y2={y + 8}
				stroke="var(--color-accent-dim)"
				strokeWidth="1"
			/>
		</g>
	);
}

function Box({
	y,
	h,
	title,
	sub,
	accent = false,
}: {
	y: number;
	h: number;
	title?: string;
	sub?: string;
	accent?: boolean;
}) {
	return (
		<g>
			<rect
				x={X}
				y={y}
				width={BOX_W}
				height={h}
				rx={8}
				fill="var(--color-surface-raised)"
				stroke={accent ? "var(--color-accent)" : "var(--color-border-hover)"}
				strokeWidth={accent ? 1.5 : 1}
			/>
			{title && (
				<text
					x={SPINE}
					y={sub ? y + 23 : y + h / 2 + 5}
					textAnchor="middle"
					fill={accent ? "var(--color-accent-soft)" : "var(--color-fg)"}
					fontSize="13"
					fontFamily="var(--font-sans)"
					fontWeight="500"
				>
					{title}
				</text>
			)}
			{sub && (
				<text
					x={SPINE}
					y={y + 40}
					textAnchor="middle"
					fill="var(--color-subtle)"
					fontSize="11"
					fontFamily="var(--font-mono)"
				>
					{sub}
				</text>
			)}
		</g>
	);
}

function Arrow({ from, to, label }: { from: number; to: number; label?: string }) {
	return (
		<g>
			<line
				className="draw"
				x1={SPINE}
				y1={from}
				x2={SPINE}
				y2={to}
				stroke="var(--color-border-hover)"
				strokeWidth="1.5"
				markerEnd="url(#mt-arrow)"
			/>
			{label && (
				<text
					x={SPINE + 9}
					y={(from + to) / 2 + 4}
					fill="var(--color-subtle)"
					fontSize="10"
					fontFamily="var(--font-mono)"
				>
					{label}
				</text>
			)}
		</g>
	);
}

/** One mono line inside a box. */
function Mono({
	x,
	y,
	children,
	anchor = "middle",
	fill = "var(--color-muted)",
	size = 11,
}: {
	x: number;
	y: number;
	children: string;
	anchor?: "start" | "middle" | "end";
	fill?: string;
	size?: number;
}) {
	return (
		<text
			x={x}
			y={y}
			textAnchor={anchor}
			fill={fill}
			fontSize={size}
			fontFamily="var(--font-mono)"
		>
			{children}
		</text>
	);
}

export function ChatbotArchitecture() {
	return (
		<figure className="not-prose">
			<svg
				viewBox={`0 0 ${W} ${H}`}
				className="h-auto w-full"
				role="img"
				aria-label="Request path in six layers. Browser: the chat interface and the analytics dashboard, Next.js 16 App Router with Recharts. Edge: proxy.ts runs the Supabase SSR client on every request and refreshes the session cookies. Route handlers: /api/chat, /api/chat/topic, /api/analytics and /api/auth. Inference: the Vercel AI SDK's streamText resolves one of two adapters — @ai-sdk/google for Gemini 1.5 Flash in the cloud, or @ai-sdk/openai pointed at Ollama's OpenAI-compatible endpoint on 127.0.0.1 port 11434 for a local Llama 3, which is why switching providers is a field on the request rather than a second code path. Evaluation gate: the reply cannot be committed until a human submits correctness, length and a one-to-four rating, and a session carrying requires_feedback will not finalise. Data: Supabase Postgres, ten tables built by twelve migrations under twenty-one row-level security policies."
			>
				<defs>
					<marker
						id="mt-arrow"
						markerWidth="7"
						markerHeight="7"
						refX="6"
						refY="3.5"
						orient="auto"
					>
						<polygon points="0 0, 7 3.5, 0 7" fill="var(--color-border-hover)" />
					</marker>
				</defs>

				<Band y={10} label="BROWSER" />
				<Box
					y={26}
					h={46}
					title="Chat interface · Analytics"
					sub="Next.js 16 · App Router · Recharts"
				/>
				<Arrow from={72} to={94} />

				<Band y={110} label="EDGE" />
				<Box
					y={126}
					h={46}
					title="proxy.ts"
					sub="Supabase session, every request"
				/>
				<Arrow from={172} to={194} />

				<Band y={210} label="ROUTE HANDLERS" />
				<rect
					x={X}
					y={226}
					width={BOX_W}
					height={56}
					rx={8}
					fill="var(--color-surface-raised)"
					stroke="var(--color-border-hover)"
					strokeWidth="1"
				/>
				<Mono x={94} y={249} anchor="middle">
					/api/chat
				</Mono>
				<Mono x={252} y={249} anchor="middle">
					/api/chat/topic
				</Mono>
				<Mono x={94} y={269} anchor="middle">
					/api/analytics
				</Mono>
				<Mono x={252} y={269} anchor="middle">
					/api/auth
				</Mono>
				<Arrow from={282} to={304} label="POST" />

				<Band y={320} label="INFERENCE" />
				<Box y={336} h={40} title="Vercel AI SDK — streamText" accent />
				<Arrow from={376} to={394} />

				{/* One client, two base URLs. The whole point of the band. */}
				<rect
					x={X}
					y={394}
					width={BOX_W}
					height={88}
					rx={8}
					fill="var(--color-surface-raised)"
					stroke="var(--color-border-hover)"
					strokeWidth="1"
				/>
				<Mono x={14} y={414} anchor="start" fill="var(--color-accent)" size={10.5}>
					@ai-sdk/google
				</Mono>
				<text
					x={W - 14}
					y={414}
					textAnchor="end"
					fill="var(--color-fg)"
					fontSize="11.5"
					fontFamily="var(--font-sans)"
				>
					Gemini 1.5 Flash · cloud
				</text>

				<line
					x1={14}
					y1={428}
					x2={W - 14}
					y2={428}
					stroke="var(--color-border)"
					strokeWidth="1"
				/>

				<Mono x={14} y={448} anchor="start" fill="var(--color-accent)" size={10.5}>
					@ai-sdk/openai
				</Mono>
				<text
					x={W - 14}
					y={448}
					textAnchor="end"
					fill="var(--color-fg)"
					fontSize="11.5"
					fontFamily="var(--font-sans)"
				>
					Ollama · Llama 3 · local
				</text>
				<Mono x={W - 14} y={468} anchor="end" fill="var(--color-subtle)" size={10}>
					127.0.0.1:11434/v1 — OpenAI-compatible
				</Mono>

				<Arrow from={482} to={504} label="streamed" />

				<Band y={520} label="EVALUATION GATE" />
				{/* Drawn out rather than passed to <Box>: this one carries a title
				    and two lines, and Box centres a title that has no sub. */}
				<rect
					x={X}
					y={536}
					width={BOX_W}
					height={80}
					rx={8}
					fill="var(--color-surface-raised)"
					stroke="var(--color-accent)"
					strokeWidth="1.5"
				/>
				<text
					x={SPINE}
					y={560}
					textAnchor="middle"
					fill="var(--color-accent-soft)"
					fontSize="13"
					fontFamily="var(--font-sans)"
					fontWeight="500"
				>
					A human rates the reply
				</text>
				<Mono x={SPINE} y={582} fill="var(--color-muted)" size={10.5}>
					correct · partial · incorrect
				</Mono>
				<Mono x={SPINE} y={600} fill="var(--color-muted)" size={10.5}>
					short · to the point · lengthy — rating 1–4
				</Mono>
				<Mono x={SPINE} y={634} fill="var(--color-accent)" size={10}>
					requires_feedback — the session will not finalise
				</Mono>

				<Arrow from={644} to={666} />

				<Band y={682} label="DATA" />
				<Box
					y={698}
					h={50}
					title="Supabase Postgres"
					sub="10 tables · 12 migrations · 21 RLS policies"
				/>
			</svg>
		</figure>
	);
}
