/**
 * Omnifood's stylesheet, and the five breakpoints inside it.
 *
 * Read from tecnodeveloper/omnifood_webui on 2026-12-02: the three files in
 * css/ are 10,541, 6,064 and 4,849 bytes — 21 kB of hand-written CSS — and
 * every @media rule in the project is in css/queries.css at 84em, 75em, 59em,
 * 44em and 34em.
 *
 * Deliberately not a flow. This build has no backend and no request path, so
 * a boxes-and-arrows architecture would be a picture of nothing. What it has
 * is one organisational decision and one unit decision, and those are what is
 * drawn: where the media queries live, and that they are declared in em.
 */

const W = 360;
const H = 344;

/** Byte counts, so the bars are proportional to the real files. */
const FILES = [
	{ name: "style.css", bytes: 10541, label: "components" },
	{ name: "queries.css", bytes: 6064, label: "every media query" },
	{ name: "general.css", bytes: 4849, label: "primitives, reset" },
] as const;

const MAX_BYTES = Math.max(...FILES.map((f) => f.bytes));
const FILE_TRACK = 150;

const BREAKPOINTS = [
	{ em: "84em", px: "1344px", label: "Small desktop", frac: 1 },
	{ em: "75em", px: "1200px", label: "Landscape tablet", frac: 0.893 },
	{ em: "59em", px: "944px", label: "Tablet", frac: 0.702 },
	{ em: "44em", px: "704px", label: "Small tablet", frac: 0.524 },
	{ em: "34em", px: "544px", label: "Phone", frac: 0.405 },
] as const;

const BP_X = 56;
const BP_TRACK = W - BP_X - 4;

function Band({ y, label }: { y: number; label: string }) {
	return (
		<g>
			<text
				x={0}
				y={y}
				fill="var(--color-accent)"
				fontSize="9.5"
				fontFamily="var(--font-mono)"
				letterSpacing="1.8"
			>
				{label}
			</text>
			<line
				x1={0}
				y1={y + 8}
				x2={W}
				y2={y + 8}
				stroke="var(--color-accent-dim)"
				strokeWidth="1"
			/>
		</g>
	);
}

export function OmnifoodStylesheet() {
	return (
		<figure className="not-prose">
			<svg
				viewBox={`0 0 ${W} ${H}`}
				className="h-auto w-full"
				role="img"
				aria-label="Omnifood's stylesheet in two parts. The CSS is 21 kB across three files: style.css at 10.5 kB holds the components, queries.css at 6.1 kB holds every media query in the project, and general.css at 4.8 kB holds the primitives and the reset — so changing a breakpoint means opening one file rather than hunting through component styles. Inside queries.css there are five breakpoints, each declared in em rather than pixels: 84em for small desktop, 75em for landscape tablet, 59em for tablet, 44em for small tablet and 34em for phone. Because they are set in em, a reader who has enlarged their browser's default type gets the layout reflowed with that preference instead of against it."
			>
				<Band y={10} label="21 kB OF HAND-WRITTEN CSS, IN THREE FILES" />

				{FILES.map((file, i) => {
					const y = 28 + i * 30;
					const w = (file.bytes / MAX_BYTES) * FILE_TRACK;
					return (
						<g key={file.name}>
							<text
								x={0}
								y={y + 15}
								fill="var(--color-fg)"
								fontSize="11"
								fontFamily="var(--font-mono)"
							>
								{file.name}
							</text>
							<rect
								x={92}
								y={y + 3}
								width={w}
								height={16}
								rx={3}
								fill="var(--color-surface-raised)"
								stroke="var(--color-border-hover)"
								strokeWidth="1"
							/>
							<line
								className="draw"
								x1={92}
								y1={y + 11}
								x2={92 + w}
								y2={y + 11}
								stroke="var(--color-accent-dim)"
								strokeWidth="1"
							/>
							<text
								x={92 + w + 8}
								y={y + 15}
								fill="var(--color-subtle)"
								fontSize="10"
								fontFamily="var(--font-mono)"
							>
								{(file.bytes / 1024).toFixed(1)} kB
							</text>
							<text
								x={0}
								y={y + 28}
								fill="var(--color-subtle)"
								fontSize="9.5"
								fontFamily="var(--font-sans)"
							>
								{file.label}
							</text>
						</g>
					);
				})}

				<Band y={142} label="EVERY BREAKPOINT, DECLARED IN EM" />

				{BREAKPOINTS.map((bp, i) => {
					const y = 158 + i * 30;
					const w = BP_TRACK * bp.frac;
					return (
						<g key={bp.em}>
							<text
								x={46}
								y={y + 16}
								textAnchor="end"
								fill="var(--color-accent)"
								fontSize="11.5"
								fontFamily="var(--font-mono)"
							>
								{bp.em}
							</text>
							<rect
								x={BP_X}
								y={y + 2}
								width={w}
								height={22}
								rx={4}
								fill="var(--color-surface-raised)"
								stroke="var(--color-border-hover)"
								strokeWidth="1"
							/>
							<line
								className="draw"
								x1={BP_X}
								y1={y + 13}
								x2={BP_X + w}
								y2={y + 13}
								stroke="var(--color-accent-dim)"
								strokeWidth="1"
							/>
							<text
								x={BP_X + 10}
								y={y + 17}
								fill="var(--color-muted)"
								fontSize="10.5"
								fontFamily="var(--font-sans)"
							>
								{bp.label}
							</text>
							<text
								x={BP_X + w - 8}
								y={y + 17}
								textAnchor="end"
								fill="var(--color-subtle)"
								fontSize="9.5"
								fontFamily="var(--font-mono)"
							>
								{bp.px}
							</text>
						</g>
					);
				})}

				<text
					x={0}
					y={330}
					fill="var(--color-subtle)"
					fontSize="10.5"
					fontFamily="var(--font-sans)"
				>
					px would ignore a reader who enlarged their default type.
				</text>
			</svg>
		</figure>
	);
}
