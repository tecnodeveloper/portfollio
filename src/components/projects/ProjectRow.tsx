import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/content/types";
import { Tag } from "@/components/ui/Tag";

/**
 * The index form of a project: no sketch, one line of prose, built to be
 * scanned in a column of twenty rather than admired one at a time.
 *
 * The gallery on the homepage sells; this lists. Keeping them different is
 * what stops /projects reading as the homepage again with extra steps.
 *
 * Renders the link alone — the index page supplies the <li>, because the
 * reveal wrapper has to be the list item for the markup to stay valid.
 */
export function ProjectRow({
	project,
	index,
}: {
	project: Project;
	index: string;
}) {
	return (
		<Link
			href={`/projects/${project.slug}`}
			className="group grid gap-x-6 gap-y-4 border-t border-border py-8 transition-colors duration-200 hover:border-border-hover sm:grid-cols-12"
		>
			<div className="flex items-baseline gap-4 sm:col-span-2 sm:block">
				<p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
					{index}
				</p>
				<p className="font-mono text-xs text-subtle sm:mt-3">{project.year}</p>
			</div>

			<div className="sm:col-span-10">
				<h3 className="text-[clamp(1.25rem,2.6vw,1.75rem)] font-semibold tracking-[-0.015em] transition-colors duration-200 group-hover:text-accent-soft">
					{project.title}
				</h3>
				<p className="mt-1.5 font-mono text-xs text-subtle">
					{project.category}
				</p>
				<p className="mt-4 max-w-2xl text-sm text-muted">{project.pain}</p>

				<div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
					<ul className="flex flex-wrap gap-1.5">
						{project.tags.slice(0, 5).map((tag) => (
							<li key={tag}>
								<Tag>{tag}</Tag>
							</li>
						))}
					</ul>
					<span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-link uppercase">
						Case study
						<ArrowRight
							className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
							aria-hidden="true"
						/>
					</span>
				</div>
			</div>
		</Link>
	);
}
