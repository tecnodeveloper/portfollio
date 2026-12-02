import { ReservedPlate } from "@/components/covers/ReservedPlate";
import type { ReservedSlot } from "@/content/types";

/**
 * A held slot, at gallery scale.
 *
 * Built to sit in the same grid as a real card and to be unmistakably not one:
 * recessed to the page ground rather than raised onto a surface, no cover, no
 * stack, no link, and no hover — there is nowhere to go. What it does carry is
 * its number, so the sequence stays whole, and a line saying what will be here.
 *
 * Nothing is dimmed or faded. A half-opacity card reads as broken; a quiet,
 * complete one reads as deliberate.
 */
export function ReservedCard({
	slot,
	index,
}: {
	slot: ReservedSlot;
	index: string;
}) {
	return (
		<article className="flex h-full flex-col rounded-xl border border-border bg-bg">
			<div className="border-b border-border p-3 sm:p-4">
				<div className="aspect-16/10">
					<ReservedPlate />
				</div>
			</div>

			<div className="flex flex-1 flex-col p-5 sm:p-6">
				<p className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase">
					<span className="text-accent-dim">{index}</span>
					<span className="mx-2.5 text-border">/</span>
					<span className="text-subtle">Reserved</span>
				</p>

				<h3 className="mt-3 text-[clamp(1.25rem,2.4vw,1.625rem)] font-semibold tracking-[-0.015em] text-muted">
					In development
				</h3>

				<p className="mt-4 border-l-2 border-border pl-4 text-sm text-subtle">
					{slot.note ??
						"Held for work in progress. When it lands it gets the same treatment as the rest — the problem it solves, how it actually works, and the part I didn't get right."}
				</p>

				<p className="mt-auto pt-7 font-mono text-xs tracking-[0.1em] text-border-hover uppercase">
					No case study yet
				</p>
			</div>
		</article>
	);
}
