import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ReservedCard } from "@/components/projects/ReservedCard";
import { Chapter } from "@/components/ui/Chapter";
import { Reveal } from "@/components/ui/Reveal";
import {
	featuredProjects,
	projectIndex,
	reserved,
	reservedIndex,
} from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * The homepage gallery.
 *
 * Every case study used to be printed here in full, which read well at two
 * projects and would have been unreadable at six. What stays is the part that
 * does the work on a first visit — the cover, the problem, the stack — and
 * the depth moves to /projects/<slug>, where someone who wants it has asked.
 *
 * Adding a project never touches this file. It renders whatever is marked
 * `featured`, followed by whatever slots are reserved, and takes its column
 * count from how many entries that comes to.
 */

/**
 * Whole class strings, never interpolated fragments: Tailwind scans the source
 * for literals, so a class name built at runtime never reaches the stylesheet.
 *
 * Four entries go two-up rather than three-up, because three columns would
 * leave the fourth alone on a row of its own.
 */
function gridClass(entries: number): string {
	if (entries === 1) return "max-w-xl";
	if (entries === 2 || entries === 4) return "sm:grid-cols-2";
	return "sm:grid-cols-2 lg:grid-cols-3";
}

export function Engineering() {
	const entries = featuredProjects.length + reserved.length;

	return (
		<Chapter
			id="engineering"
			index="01"
			label="Engineering"
			title="Things I've built, and what I'd say about them under questioning"
			lede="Each one leads with the problem it solves. Open a case study for how it actually works, the decision I'd argue for, and the one I didn't get right."
			divider={false}
		>
			<div className={cn("grid gap-6 sm:gap-7", gridClass(entries))}>
				{featuredProjects.map((project, i) => (
					<Reveal key={project.slug} delay={i * 0.06} className="h-full">
						<ProjectCard project={project} index={projectIndex(project.slug)} />
					</Reveal>
				))}

				{reserved.map((slot, i) => (
					<Reveal
						key={slot.id}
						delay={(featuredProjects.length + i) * 0.06}
						className="h-full"
					>
						<ReservedCard slot={slot} index={reservedIndex(slot.id)} />
					</Reveal>
				))}
			</div>

			{/* The way through to everything else. No counts and no empty slot:
			    the gallery is a selection, and announcing how many entries exist
			    tells a reader about the shelf rather than the work. */}
			<Reveal delay={0.2}>
				<div className="mt-7 flex flex-col gap-5 rounded-xl border border-border px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<p className="font-mono text-[0.6875rem] tracking-[0.18em] text-accent uppercase">
							The full index
						</p>
						<p className="mt-2 max-w-md text-sm text-muted">
							Everything I&rsquo;ve written up, including the builds that
							aren&rsquo;t featured here.
						</p>
					</div>

					<Link
						href="/projects"
						className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm text-fg transition-all duration-150 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
					>
						All projects
						<ArrowRight
							className="size-4 transition-transform duration-200 group-hover:translate-x-1"
							aria-hidden="true"
						/>
					</Link>
				</div>
			</Reveal>
		</Chapter>
	);
}
