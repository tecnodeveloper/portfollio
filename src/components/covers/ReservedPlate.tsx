/**
 * The cover of a reserved slot.
 *
 * A printer's holding plate: crop marks at the corners, a registration target
 * in the middle, and a line saying what is missing. Every element is one a
 * real plate carries, which is the point — it has to read as something put
 * there on purpose rather than as a card that failed to load.
 *
 * Nothing here suggests what the project will be. There is no faint diagram
 * under the surface, no blurred screenshot, no shimmer: a placeholder that
 * hints at content is just a smaller lie.
 */

const W = 320;
const H = 200;
const INSET = 14;
const ARM = 16;

function CropMark({ x, y, dx, dy }: { x: number; y: number; dx: number; dy: number }) {
	return (
		<g stroke="var(--color-border-hover)" strokeWidth="1">
			<line x1={x} y1={y} x2={x + dx * ARM} y2={y} />
			<line x1={x} y1={y} x2={x} y2={y + dy * ARM} />
		</g>
	);
}

export function ReservedPlate() {
	const cx = W / 2;
	const cy = H / 2 - 8;

	return (
		<svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="presentation" focusable="false">
			<CropMark x={INSET} y={INSET} dx={1} dy={1} />
			<CropMark x={W - INSET} y={INSET} dx={-1} dy={1} />
			<CropMark x={INSET} y={H - INSET} dx={1} dy={-1} />
			<CropMark x={W - INSET} y={H - INSET} dx={-1} dy={-1} />

			{/* Registration target. */}
			<g stroke="var(--color-accent-dim)" strokeWidth="1" fill="none">
				<circle cx={cx} cy={cy} r={17} />
				<circle cx={cx} cy={cy} r={6} />
				<line x1={cx - 27} y1={cy} x2={cx - 10} y2={cy} />
				<line x1={cx + 10} y1={cy} x2={cx + 27} y2={cy} />
				<line x1={cx} y1={cy - 27} x2={cx} y2={cy - 10} />
				<line x1={cx} y1={cy + 10} x2={cx} y2={cy + 27} />
			</g>

			<text
				x={cx}
				y={cy + 54}
				textAnchor="middle"
				fill="var(--color-subtle)"
				fontSize="10"
				fontFamily="var(--font-mono)"
				letterSpacing="1.8"
			>
				PLATE RESERVED
			</text>
		</svg>
	);
}
