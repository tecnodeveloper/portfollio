/**
 * Cover art for the Multi-Turn AI Chatbot.
 *
 * Not the architecture. The architecture answers "how is this built", which is
 * not the question anyone is asking while scanning a gallery. This answers
 * "what is this", and for this project the answer is one screen: the moment a
 * reply finishes and the composer locks behind an evaluation the user has to
 * submit before the conversation will move on.
 *
 * The live deployment is paused, so there is nothing to screenshot. Every
 * label here is nonetheless real — the verdicts are the CHECK constraints on
 * `feedback.correctness` and `feedback.length_type`, the rating is the 1–4
 * range the same migration enforces, and the model is the route handler's
 * default. The message bodies are drawn as bars rather than invented text:
 * the meaning of this picture is in the panel, and putting words in the
 * model's mouth would be making something up to fill a shape.
 *
 * Colours are the product's own (its logo blue, #3B82F6), not this site's
 * tokens — see `ProjectCover` for why covers are the one exception.
 */

const C = {
	ink: "#0b1220",
	surface: "#151d2e",
	raised: "#1b2439",
	line: "#2b3858",
	text: "#e6ecf7",
	muted: "#8fa0bf",
	dim: "#5d6f92",
	blue: "#3b82f6",
	blueSoft: "#93b8fb",
} as const;

function Chip({
	x,
	y,
	w,
	label,
	selected = false,
}: {
	x: number;
	y: number;
	w: number;
	label: string;
	selected?: boolean;
}) {
	return (
		<g>
			<rect
				x={x}
				y={y}
				width={w}
				height={24}
				rx={12}
				fill={selected ? "rgba(59,130,246,0.18)" : "transparent"}
				stroke={selected ? C.blue : C.line}
				strokeWidth="1"
			/>
			<text
				x={x + w / 2}
				y={y + 16}
				textAnchor="middle"
				fill={selected ? C.blueSoft : C.dim}
				fontSize="11.5"
				fontFamily="var(--font-sans)"
			>
				{label}
			</text>
		</g>
	);
}

function RowLabel({ y, children }: { y: number; children: string }) {
	return (
		<text
			x={44}
			y={y}
			fill={C.muted}
			fontSize="11.5"
			fontFamily="var(--font-sans)"
		>
			{children}
		</text>
	);
}

/** A message body, drawn rather than written. */
function Line({ x, y, w }: { x: number; y: number; w: number }) {
	return <rect x={x} y={y} width={w} height={7} rx={3.5} fill={C.line} />;
}

export function ChatbotRatingGate() {
	return (
		<svg
			viewBox="0 0 640 400"
			className="h-full w-full"
			role="presentation"
			focusable="false"
		>
			<rect width="640" height="400" fill={C.ink} />

			{/* Top bar — the project's own mark, redrawn from
			    public/img/logo/multiturn-mark.svg, and the route handler's
			    default model. */}
			<g transform="translate(22, 10) scale(0.36)">
				<g
					stroke={C.blue}
					strokeWidth="4.5"
					strokeLinecap="round"
					strokeLinejoin="round"
					fill="none"
				>
					<path d="M8 36V22a7 7 0 0 1 14 0v14" />
					<path d="M22 22a7 7 0 0 1 14 0v14" />
					<path d="M48 12v24" />
					<path d="M42 30h12" />
				</g>
			</g>
			<text
				x={54}
				y={27}
				fill={C.text}
				fontSize="13"
				fontFamily="var(--font-sans)"
				fontWeight="600"
			>
				Multi-Turn
			</text>

			<rect
				x={494}
				y={12}
				width={122}
				height={22}
				rx={11}
				fill={C.surface}
				stroke={C.line}
			/>
			<circle cx={508} cy={23} r={3} fill={C.blue} />
			<text
				x={518}
				y={27}
				fill={C.muted}
				fontSize="10.5"
				fontFamily="var(--font-mono)"
			>
				gemini-1.5-flash
			</text>

			<line x1={0} y1={44} x2={640} y2={44} stroke={C.line} strokeWidth="1" />

			{/* The turn being judged. */}
			<rect x={352} y={58} width={264} height={30} rx={12} fill={C.blue} />
			<rect
				x={372}
				y={69}
				width={190}
				height={7}
				rx={3.5}
				fill="rgba(255,255,255,0.55)"
			/>

			<rect
				x={24}
				y={98}
				width={372}
				height={60}
				rx={12}
				fill={C.surface}
				stroke={C.line}
			/>
			<Line x={44} y={113} w={332} />
			<Line x={44} y={128} w={300} />
			<Line x={44} y={143} w={214} />

			{/* The gate. */}
			<rect
				x={24}
				y={172}
				width={592}
				height={154}
				rx={14}
				fill={C.raised}
				stroke={C.blue}
				strokeWidth="1.5"
			/>

			<text
				x={44}
				y={199}
				fill={C.blueSoft}
				fontSize="10.5"
				fontFamily="var(--font-mono)"
				letterSpacing="1.6"
			>
				EVALUATE THIS REPLY
			</text>

			<RowLabel y={226}>Correctness</RowLabel>
			<Chip x={150} y={210} w={76} label="Correct" selected />
			<Chip x={236} y={210} w={70} label="Partial" />
			<Chip x={316} y={210} w={86} label="Incorrect" />

			<RowLabel y={262}>Length</RowLabel>
			<Chip x={150} y={246} w={64} label="Short" />
			<Chip x={224} y={246} w={102} label="To the point" selected />
			<Chip x={336} y={246} w={78} label="Lengthy" />

			<RowLabel y={298}>Rating</RowLabel>
			{[0, 1, 2, 3].map((i) => (
				<circle
					key={i}
					cx={160 + i * 28}
					cy={294}
					r={8}
					fill={i < 3 ? C.blue : "transparent"}
					stroke={i < 3 ? C.blue : C.line}
					strokeWidth="1.25"
				/>
			))}
			<text
				x={266}
				y={298}
				fill={C.dim}
				fontSize="11"
				fontFamily="var(--font-mono)"
			>
				3 / 4
			</text>

			{/* The composer, locked behind it. */}
			<rect
				x={24}
				y={342}
				width={592}
				height={36}
				rx={10}
				fill={C.surface}
				stroke={C.line}
				strokeDasharray="4 4"
			/>
			<g transform="translate(44, 352)" stroke={C.dim} fill="none" strokeWidth="1.3">
				<rect x={0} y={6} width={13} height={10} rx={2} />
				<path d="M3 6V4a3.5 3.5 0 0 1 7 0v2" />
			</g>
			<text
				x={70}
				y={365}
				fill={C.dim}
				fontSize="11.5"
				fontFamily="var(--font-sans)"
			>
				Locked until this reply is rated
			</text>
		</svg>
	);
}
