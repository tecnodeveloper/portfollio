import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/content/types";
import { ProjectCover, hostOf } from "@/components/projects/ProjectCover";
import { Tag } from "@/components/ui/Tag";

/**
 * A project at gallery scale: its cover, the problem in one line, the stack,
 * and a way in. Everything else — the constraint, the approach, the diagram,
 * the argument and the admission — is on the case-study page.
 *
 * The whole card is one link rather than a card with a link in it, so the
 * target is the size of the card on a phone and there is only one tab stop
 * per project.
 */
export function ProjectCard({
	project,
	index,
}: {
	project: Project;
	index: string;
}) {
	return (
		<article className="h-full">
			<Link
				href={`/projects/${project.slug}`}
				className="group flex h-full flex-col rounded-xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-border-hover"
			>
				<div className="rounded-t-xl border-b border-border bg-bg p-3 sm:p-4">
					<div className="aspect-16/10">
						<ProjectCover
							cover={project.cover}
							host={hostOf(project.live)}
						/>
					</div>
				</div>

				<div className="flex flex-1 flex-col p-5 sm:p-6">
					<p className="font-mono text-[0.6875rem] tracking-[0.18em] uppercase">
						<span className="text-accent">{index}</span>
						<span className="mx-2.5 text-border-hover">/</span>
						<span className="text-subtle">{project.discipline}</span>
					</p>

					<h3 className="mt-3 text-[clamp(1.25rem,2.4vw,1.625rem)] font-semibold tracking-[-0.015em] transition-colors duration-200 group-hover:text-accent-soft">
						{project.title}
					</h3>

					{/* The problem, not the pitch — the one thing worth remembering
					    an hour after the tab is closed. */}
					<p className="mt-4 border-l-2 border-accent-dim pl-4 text-sm text-muted transition-colors duration-200 group-hover:border-accent">
						{project.pain}
					</p>

					<ul className="mt-5 flex flex-wrap gap-1.5">
						{project.tags.slice(0, 4).map((tag) => (
							<li key={tag}>
								<Tag>{tag}</Tag>
							</li>
						))}
					</ul>

					<span className="mt-auto inline-flex items-center gap-2 pt-7 font-mono text-xs tracking-[0.1em] text-link uppercase">
						Read the case study
						<ArrowRight
							className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
							aria-hidden="true"
						/>
					</span>
				</div>
			</Link>
		</article>
	);
}
