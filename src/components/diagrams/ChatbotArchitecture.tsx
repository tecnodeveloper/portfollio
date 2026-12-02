/**
 * Request path through the Multi-Turn AI Chatbot.
 *
 * Drawn from what tecnodeveloper/mtChatbot actually contains — the provider
 * adapter, the chat and topic route handlers, the stale-session finaliser and
 * thirteen Supabase migrations under row-level security. Nothing here is
 * inferred from the CV.
 *
 * Laid out vertically on a narrow viewBox so it sits in the narrative sidebar
 * on desktop and still renders legible type at 375px, where a wide diagram
 * would shrink its labels to nothing.
 */

const BOX = {
	w: 300,
	x: 60,
	rx: 8,
} as const;

function Node({
	y,
	title,
	sub,
	accent = false,
	w = BOX.w,
	x = BOX.x,
	h = 54,
}: {
	y: number;
	title: string;
	sub?: string;
	accent?: boolean;
	w?: number;
	x?: number;
	h?: number;
}) {
	return (
		<g>
			<rect
				x={x}
				y={y}
				width={w}
				height={h}
				rx={BOX.rx}
				fill="var(--color-surface-raised)"
				stroke={accent ? "var(--color-accent)" : "var(--color-border-hover)"}
				strokeWidth={accent ? 1.5 : 1}
			/>
			<text
				x={x + w / 2}
				y={sub ? y + 22 : y + h / 2 + 5}
				textAnchor="middle"
				fill="var(--color-fg)"
				fontSize="14"
				fontFamily="var(--font-sans)"
				fontWeight="500"
			>
				{title}
			</text>
			{sub && (
				<text
					x={x + w / 2}
					y={y + 40}
					textAnchor="middle"
					fill="var(--color-subtle)"
					fontSize="11.5"
					fontFamily="var(--font-mono)"
				>
					{sub}
				</text>
			)}
		</g>
	);
}

function Arrow({
	from,
	to,
	label,
	x = 210,
}: {
	from: number;
	to: number;
	label?: string;
	x?: number;
}) {
	return (
		<g>
			<line
				className="draw"
				x1={x}
				y1={from}
				x2={x}
				y2={to}
				stroke="var(--color-border-hover)"
				strokeWidth="1.5"
				markerEnd="url(#arrowhead)"
			/>
			{label && (
				<text
					x={x + 10}
					y={(from + to) / 2 + 4}
					fill="var(--color-subtle)"
					fontSize="10.5"
					fontFamily="var(--font-mono)"
				>
					{label}
				</text>
			)}
		</g>
	);
}

export function ChatbotArchitecture() {
	return (
		<figure className="not-prose">
			<svg
				viewBox="0 0 420 690"
				className="h-auto w-full"
				role="img"
				aria-label="Request path: the chat interface posts to a route handler, which resolves either Gemini in the cloud or a local Ollama model through one provider adapter. The streamed reply is held at a mandatory rating gate before the turn is written to Postgres under row-level security, where the analytics module reads it."
			>
				<defs>
					<marker
						id="arrowhead"
						markerWidth="7"
						markerHeight="7"
						refX="6"
						refY="3.5"
						orient="auto"
					>
						<polygon points="0 0, 7 3.5, 0 7" fill="var(--color-border-hover)" />
					</marker>
				</defs>

				<Node y={8} title="Chat interface" sub="Next.js · App Router" />
				<Arrow from={62} to={92} label="POST /api/chat" />

				<Node y={100} title="Route handler" sub="auth · validation" />
				<Arrow from={154} to={184} />

				<Node y={192} title="Provider adapter" sub="one interface" accent />
				<Arrow from={246} to={282} x={135} />
				<Arrow from={246} to={282} x={285} />

				<Node y={290} title="Gemini" sub="cloud" x={60} w={140} h={48} />
				<Node y={290} title="Ollama" sub="local" x={220} w={140} h={48} />

				<line
					className="draw"
					x1={130}
					y1={338}
					x2={130}
					y2={360}
					stroke="var(--color-border-hover)"
					strokeWidth="1.5"
				/>
				<line
					className="draw"
					x1={290}
					y1={338}
					x2={290}
					y2={360}
					stroke="var(--color-border-hover)"
					strokeWidth="1.5"
				/>
				<line
					className="draw"
					x1={130}
					y1={360}
					x2={290}
					y2={360}
					stroke="var(--color-border-hover)"
					strokeWidth="1.5"
				/>
				<Arrow from={360} to={392} label="streamed reply" />

				<Node
					y={400}
					title="Rating gate"
					sub="correctness · length · quality"
					accent
				/>
				<text
					x={210}
					y={474}
					textAnchor="middle"
					fill="var(--color-accent)"
					fontSize="10.5"
					fontFamily="var(--font-mono)"
				>
					session blocked until submitted
				</text>
				<Arrow from={482} to={508} />

				<Node y={516} title="Postgres" sub="row-level security" />
				<Arrow from={570} to={600} label="aggregates" />

				<Node y={608} title="Analytics" sub="per user · per domain" />
			</svg>
		</figure>
	);
}
