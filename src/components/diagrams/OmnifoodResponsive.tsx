/**
 * Omnifood's responsive system.
 *
 * A deliberately different visual to the chatbot's request flow, because the
 * work was different: this build has no backend to diagram. What it has is
 * 21 kB of hand-written CSS whose interesting decision is that every
 * breakpoint is declared in em.
 *
 * Values read directly from css/queries.css in tecnodeveloper/omnifood_webui.
 */

const BREAKPOINTS = [
	{ em: "84em", px: "1344px", label: "Small desktop", w: 320 },
	{ em: "75em", px: "1200px", label: "Landscape tablet", w: 286 },
	{ em: "59em", px: "944px", label: "Tablet", w: 225 },
	{ em: "44em", px: "704px", label: "Small tablet", w: 168 },
	{ em: "34em", px: "544px", label: "Phone", w: 130 },
] as const;

export function OmnifoodResponsive() {
	const rowH = 46;
	const top = 56;

	return (
		<figure className="not-prose">
			<svg
				viewBox={`0 0 420 ${top + BREAKPOINTS.length * rowH + 56}`}
				className="h-auto w-full"
				role="img"
				aria-label="Five breakpoints declared in em rather than pixels: 84em for small desktop, 75em for landscape tablet, 59em for tablet, 44em for small tablet and 34em for phone. Because they are set in em, the layout reflows with the reader's own browser font size instead of overriding it."
			>
				<text
					x={0}
					y={16}
					fill="var(--color-subtle)"
					fontSize="11"
					fontFamily="var(--font-mono)"
					letterSpacing="1.6"
				>
					CSS/QUERIES.CSS
				</text>
				<text
					x={0}
					y={38}
					fill="var(--color-fg)"
					fontSize="14.5"
					fontFamily="var(--font-sans)"
					fontWeight="500"
				>
					Five breakpoints, every one in em
				</text>

				{BREAKPOINTS.map((bp, i) => {
					const y = top + i * rowH;
					return (
						<g key={bp.em}>
							<text
								x={62}
								y={y + 22}
								textAnchor="end"
								fill="var(--color-accent)"
								fontSize="12.5"
								fontFamily="var(--font-mono)"
							>
								{bp.em}
							</text>

							<rect
								x={76}
								y={y + 6}
								width={bp.w}
								height={24}
								rx={4}
								fill="var(--color-surface-raised)"
								stroke="var(--color-border-hover)"
								strokeWidth="1"
							/>
							<line
								className="draw"
								x1={76}
								y1={y + 18}
								x2={76 + bp.w}
								y2={y + 18}
								stroke="var(--color-accent-dim)"
								strokeWidth="1"
							/>

							<text
								x={88}
								y={y + 22}
								fill="var(--color-muted)"
								fontSize="11.5"
								fontFamily="var(--font-sans)"
							>
								{bp.label}
							</text>
							<text
								x={76 + bp.w - 8}
								y={y + 22}
								textAnchor="end"
								fill="var(--color-subtle)"
								fontSize="10.5"
								fontFamily="var(--font-mono)"
							>
								{bp.px}
							</text>
						</g>
					);
				})}

				<text
					x={0}
					y={top + BREAKPOINTS.length * rowH + 32}
					fill="var(--color-subtle)"
					fontSize="11.5"
					fontFamily="var(--font-sans)"
				>
					px would ignore a reader who enlarged their default type.
				</text>
			</svg>
		</figure>
	);
}
