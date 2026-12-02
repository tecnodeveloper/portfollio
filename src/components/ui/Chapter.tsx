import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

/**
 * The brass band between chapters. Borrowed in spirit from Boot.dev, which
 * uses an ornamental rail to turn a long scroll into something chaptered —
 * the single most useful device on that site.
 */
export function RailDivider() {
	return (
		<div className="relative py-2" aria-hidden="true">
			<div className="rail-divider" />
		</div>
	);
}

export function ChapterLabel({
	index,
	label,
	className,
}: {
	index: string;
	label: string;
	className?: string;
}) {
	return (
		<p
			className={cn(
				"font-mono text-xs font-medium tracking-[0.2em] uppercase",
				className,
			)}
		>
			<span className="text-accent">{index}</span>
			<span className="mx-3 text-border-hover">—</span>
			<span className="text-subtle">{label}</span>
		</p>
	);
}

export function Chapter({
	id,
	index,
	label,
	title,
	lede,
	children,
	divider = true,
}: {
	id: string;
	index: string;
	label: string;
	title: string;
	lede?: string;
	children: React.ReactNode;
	divider?: boolean;
}) {
	const headingId = `${id}-heading`;

	return (
		<>
			{divider && (
				<Container>
					<RailDivider />
				</Container>
			)}

			<section
				id={id}
				aria-labelledby={headingId}
				className="scroll-mt-20 py-[clamp(4.5rem,10vw,8rem)]"
			>
				<Container>
					<Reveal>
						<ChapterLabel index={index} label={label} />
						<h2
							id={headingId}
							className="mt-5 max-w-3xl text-[clamp(1.875rem,4.2vw,3rem)] font-semibold tracking-[-0.015em]"
						>
							{title}
						</h2>
						{lede && (
							<p className="mt-5 max-w-2xl text-base text-muted sm:text-[1.0625rem]">
								{lede}
							</p>
						)}
					</Reveal>
					<div className="mt-14">{children}</div>
				</Container>
			</section>
		</>
	);
}
