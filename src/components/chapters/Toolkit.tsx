import Link from "next/link";

import { site } from "@/content/site";
import { Chapter } from "@/components/ui/Chapter";
import { Reveal } from "@/components/ui/Reveal";

/**
 * A typographic index rather than a grid of logos — and emphatically not
 * proficiency bars, which assert a number nobody can verify.
 *
 * Anything used in a case study links to that case study, so a claim here is
 * one click from its evidence. Items with no link are honest about that: used, but not
 * demonstrated on this page.
 */
export function Toolkit() {
	return (
		<Chapter
			id="toolkit"
			index="03"
			label="Toolkit"
			title="What I reach for"
			lede="Underlined entries link to the case study where you can see them working. The rest I've used in paid work, but haven't shown here."
		>
			<dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
				{site.skillGroups.map((group, i) => (
					<Reveal key={group.title} delay={i * 0.04}>
						<div className="border-t border-border pt-5">
							<dt className="font-mono text-xs font-medium tracking-[0.18em] text-subtle uppercase">
								{group.title}
							</dt>
							<dd className="mt-4">
								<ul className="space-y-2.5">
									{group.items.map((item) => (
										<li key={item.name}>
											{item.project ? (
												<Link
													href={`/projects/${item.project}`}
													className="text-base text-fg underline decoration-accent-dim decoration-1 underline-offset-[5px] transition-colors duration-150 hover:text-accent hover:decoration-accent"
												>
													{item.name}
												</Link>
											) : (
												<span className="text-base text-muted">
													{item.name}
												</span>
											)}
										</li>
									))}
								</ul>
							</dd>
						</div>
					</Reveal>
				))}
			</dl>
		</Chapter>
	);
}
