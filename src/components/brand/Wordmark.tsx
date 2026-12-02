import { cn } from "@/lib/utils";
import { ZainMark } from "./ZainMark";

/**
 * The mark plus the Z@in wordmark, as used in the header and the footer.
 *
 * The wordmark is set rather than drawn: the mark carries the identity, and a
 * second bespoke drawing of the same four characters would be two things to
 * keep in sync for no gain. Mono, because `@` is a character people read in
 * handles and addresses — in a serif it reads as an ornament.
 *
 * Two brass points, both small and adjacent: the mark's tittle and the
 * wordmark's @. They rhyme at a glance and nothing else in the lockup is
 * warm, which is the whole of the accent's job here.
 */
export function Wordmark({
	className,
	markClassName,
	textClassName,
}: {
	className?: string;
	markClassName?: string;
	textClassName?: string;
}) {
	return (
		<span className={cn("inline-flex items-center gap-2.5", className)}>
			<ZainMark className={cn("size-5 shrink-0 text-fg", markClassName)} />
			<span
				className={cn(
					"font-mono text-sm font-semibold tracking-[-0.01em] text-fg",
					textClassName,
				)}
			>
				Z<span className="text-accent">@</span>in
			</span>
		</span>
	);
}
