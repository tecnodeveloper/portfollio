import { cn } from "@/lib/utils";

/**
 * Used for the two blocks that close every case study: what I'd defend, and
 * what I didn't solve.
 *
 * They are deliberately styled identically. Giving the admission the same
 * weight as the argument is the whole point — a portfolio that only ever
 * shows wins reads as marketing, and an interviewer discounts it accordingly.
 */
export function Callout({
	label,
	tone = "defend",
	children,
}: {
	label: string;
	tone?: "defend" | "unsolved";
	children: React.ReactNode;
}) {
	return (
		<div
			className={cn(
				"border-l-2 pl-5",
				tone === "defend" ? "border-accent" : "border-border-hover",
			)}
		>
			<p
				className={cn(
					"font-mono text-[0.6875rem] font-medium tracking-[0.18em] uppercase",
					tone === "defend" ? "text-accent" : "text-subtle",
				)}
			>
				{label}
			</p>
			<p className="mt-3 text-base text-muted">{children}</p>
		</div>
	);
}
