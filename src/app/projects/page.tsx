import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Closing } from "@/components/chapters/Closing";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { RailDivider } from "@/components/ui/Chapter";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { groupByDiscipline, projectIndex } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
	title: "Projects",
	description: `Every build ${site.name} has written up, each one starting from the problem it solves.`,
	alternates: { canonical: "/projects" },
	openGraph: {
		title: `Projects — ${site.name}`,
		description: `Every build ${site.name} has written up, each one starting from the problem it solves.`,
		url: `${site.siteUrl}/projects`,
	},
};

/**
 * The full index.
 *
 * Grouped by discipline rather than filtered. At two projects a filter is a
 * control that does nothing; grouping reads correctly now and still reads
 * correctly at twenty, by which point `discipline` is already the field a
 * filter would key on — so adding one later is a UI change, not a data one.
 */
export default function ProjectsPage() {
	const groups = groupByDiscipline();

	return (
		<>
			<Navbar mode="sub" />

			<main id="main">
				<header className="pt-28 pb-4 sm:pt-32">
					<Container>
						<Reveal>
							<Link
								href="/#engineering"
								className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-subtle uppercase transition-colors duration-150 hover:text-accent"
							>
								<ArrowLeft className="size-3.5" aria-hidden="true" />
								Field notes
							</Link>

							<h1 className="mt-10 max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-[-0.02em]">
								Everything I&rsquo;ve written up
							</h1>

							<p className="mt-5 max-w-2xl text-base text-muted sm:text-[1.0625rem]">
								Newest first, grouped by the kind of work. Each one opens with
								the problem it solves and closes with the part I didn&rsquo;t
								get right.
							</p>
						</Reveal>
					</Container>
				</header>

				<Container>
					<div className="pt-10">
						<RailDivider />
					</div>
				</Container>

				<div className="py-[clamp(3rem,7vw,5rem)]">
					<Container>
						<div className="space-y-16 sm:space-y-20">
							{groups.map((group) => (
								<section key={group.discipline}>
									<Reveal>
										{/* No count beside the heading: how many entries a
										    bucket happens to hold is not information a reader
										    wants, and printing it turns an index into a tally. */}
										<h2 className="font-mono text-xs font-medium tracking-[0.2em] text-subtle uppercase">
											{group.discipline}
										</h2>
									</Reveal>
									<ul className="mt-6">
										{group.items.map((project, i) => (
											<Reveal key={project.slug} as="li" delay={i * 0.05}>
												<ProjectRow
													project={project}
													index={projectIndex(project.slug)}
												/>
											</Reveal>
										))}
									</ul>
								</section>
							))}
						</div>
					</Container>
				</div>
			</main>

			<Closing mode="sub" />
		</>
	);
}
