import { cn } from "@/lib/utils";

/**
 * The Z@in mark.
 *
 * One stroke system, three parts:
 *
 *   the ring   an @ enclosure, left open on the right where a real @'s tail
 *              exits. Drawn as a single arc, not a circle, so the opening is
 *              structural rather than something painted over.
 *   the Z      geometric, fitted inside the counter. It is the @'s inner
 *              glyph — the position a real @ gives to its `a` — which is the
 *              whole conceit: Z in the place of a, so the mark reads Z@.
 *   the tittle the i, reduced to its dot, sitting in the ring's opening where
 *              the tail would have curled. The only brass in the mark, so one
 *              warm point carries the accent and everything else stays off-
 *              white.
 *
 * Built for the small end first. At 16 px the ring is about eleven pixels
 * across and the Z inside it is six, so the two carry different weights:
 * `weight` lets the favicon run heavier than the header without becoming a
 * second drawing to keep in sync.
 */
export function ZainMark({
	className,
	weight = 3.2,
	title,
}: {
	className?: string;
	/** Stroke width in the 40-unit grid. Heavier reads better below ~24 px. */
	weight?: number;
	/** Set only where the mark stands alone as a link's whole content. */
	title?: string;
}) {
	return (
		<svg
			viewBox="0 0 40 40"
			className={cn("block", className)}
			role={title ? "img" : "presentation"}
			aria-label={title}
			focusable="false"
		>
			<g
				fill="none"
				stroke="currentColor"
				strokeWidth={weight}
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				{/* The @ enclosure. The opening is 56° at 3 o'clock — wide enough
				    to read as an aperture, tight enough not to read as a C. */}
				<path d="M32.4 13.4A14 14 0 1 0 32.4 26.6" />
				{/* The Z, in the counter where an @ keeps its a. */}
				<path d="M12.8 14.6h13.6L13.6 25.6h13.6" />
			</g>
			{/* The i, reduced to its tittle. Seated on the ring's own radius, in
			    the mouth of the aperture, so it closes the silhouette instead of
			    floating beside it. */}
			<circle cx="33.6" cy="20" r={weight * 0.78} fill="var(--color-accent)" />
		</svg>
	);
}
