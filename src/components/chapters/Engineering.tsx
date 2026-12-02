import { ArrowUpRight, Github } from "lucide-react";

import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { Chapter, RailDivider } from "@/components/ui/Chapter";
import { Callout } from "@/components/ui/Callout";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ChatbotArchitecture } from "@/components/diagrams/ChatbotArchitecture";
import { OmnifoodResponsive } from "@/components/diagrams/OmnifoodResponsive";

const diagrams = {
	"chatbot-architecture": ChatbotArchitecture,
	"omnifood-responsive": OmnifoodResponsive,
} as const;

function ProjectLink({
	href,
	children,
	icon: Icon,
}: {
	href: string;
	children: React.ReactNode;
	icon: React.ComponentType<{ className?: string }>;
}) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noreferrer"
			className="inline-flex items-center gap-2 rounded-md text-sm text-link transition-colors duration-150 hover:text-fg"
		>
			<Icon className="size-4" aria-hidden="true" />
			{children}
		</a>
	);
}

function CaseStudy({ project }: { project: Project }) {
	const Diagram = project.diagram ? diagrams[project.diagram] : null;

	return (
		<article id={project.slug} className="scroll-mt-24">
			<Reveal>
				<p className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">
					<span className="text-accent">{project.year}</span>
					<span className="mx-3 text-border-hover">·</span>
					{project.category}
				</p>

				<h3 className="mt-4 text-[clamp(1.625rem,3.4vw,2.5rem)] font-semibold tracking-[-0.015em]">
					{project.title}
				</h3>

				<p className="mt-3 font-mono text-xs text-subtle">{project.role}</p>

				{/* The pain line gets the largest type in the case study — more
				    weight than the stack, because the problem is the thing worth
				    remembering an hour later. */}
				<p className="mt-8 max-w-3xl border-l-2 border-accent pl-6 font-display text-[clamp(1.125rem,2.2vw,1.5rem)] leading-snug text-accent">
					{project.pain}
				</p>
			</Reveal>

			<div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
				<Reveal delay={0.06} className="lg:col-span-7">
					{project.constraint && (
						<p className="text-base text-muted">
							<span className="font-mono text-xs tracking-[0.15em] text-subtle uppercase">
								The constraint —{" "}
							</span>
							{project.constraint}
						</p>
					)}

					<p className="mt-5 text-base text-fg sm:text-[1.0625rem]">
						{project.description}
					</p>

					{project.approach && (
						<ul className="mt-7 space-y-4">
							{project.approach.map((point, i) => (
								<li
									key={i}
									className="relative pl-7 text-base text-muted before:absolute before:top-[0.8125rem] before:left-0 before:h-px before:w-4 before:bg-accent-dim"
								>
									{point}
								</li>
							))}
						</ul>
					)}
				</Reveal>

				{Diagram && (
					<Reveal delay={0.12} className="lg:col-span-5">
						<div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
							<Diagram />
						</div>
					</Reveal>
				)}
			</div>

			<Reveal delay={0.06}>
				<div className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-2 sm:gap-10">
					{project.defend && (
						<Callout label="What I'd defend" tone="defend">
							{project.defend}
						</Callout>
					)}
					{project.unsolved && (
						<Callout label="What I didn't solve" tone="unsolved">
							{project.unsolved}
						</Callout>
					)}
				</div>
			</Reveal>

			<Reveal delay={0.06}>
				<div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
					<ul className="flex flex-wrap gap-2">
						{project.tags.map((tag) => (
							<li key={tag}>
								<Tag>{tag}</Tag>
							</li>
						))}
					</ul>

					<div className="flex shrink-0 items-center gap-6">
						{project.live && (
							<ProjectLink href={project.live} icon={ArrowUpRight}>
								Live
							</ProjectLink>
						)}
						{project.github && (
							<ProjectLink href={project.github} icon={Github}>
								Code
							</ProjectLink>
						)}
					</div>
				</div>
			</Reveal>
		</article>
	);
}

export function Engineering() {
	return (
		<Chapter
			id="engineering"
			index="01"
			label="Engineering"
			title="Two builds, and what I'd say about them under questioning"
			lede="Each one leads with the problem it solves, shows how it actually works, and ends with the part I'd argue for — and the part I didn't get right."
			divider={false}
		>
			<div className="space-y-24 sm:space-y-32">
				{site.projects.map((project, i) => (
					<div key={project.slug}>
						{i > 0 && (
							<div className="mb-24 sm:mb-32">
								<RailDivider />
							</div>
						)}
						<CaseStudy project={project} />
					</div>
				))}
			</div>
		</Chapter>
	);
}
