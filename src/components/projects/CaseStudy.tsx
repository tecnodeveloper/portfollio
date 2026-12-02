import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";

import { ChatbotArchitecture } from "@/components/diagrams/ChatbotArchitecture";
import { OmnifoodStylesheet } from "@/components/diagrams/OmnifoodStylesheet";
import { Callout } from "@/components/ui/Callout";
import { ChapterLabel, RailDivider } from "@/components/ui/Chapter";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { getProjectNeighbours, projectIndex } from "@/content/projects";
import type { FigureKind, Project, ProjectImage } from "@/content/types";

/** Every figure a project can name. Case-study pages only — never a cover. */
const figures: Record<FigureKind, () => React.JSX.Element> = {
	"chatbot-architecture": ChatbotArchitecture,
	"omnifood-stylesheet": OmnifoodStylesheet,
};

function OutLink({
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

function Figure({ kind }: { kind: FigureKind }) {
	const Drawing = figures[kind];
	return (
		<Reveal>
			<div className="mx-auto max-w-[440px] rounded-xl border border-border bg-surface p-5 sm:p-7">
				<Drawing />
			</div>
		</Reveal>
	);
}

function Shots({ images }: { images: readonly ProjectImage[] }) {
	return (
		<ul className="flex flex-wrap items-start justify-center gap-8">
			{images.map((image, i) => {
				const portrait = image.height > image.width;
				return (
					<Reveal key={image.src} as="li" delay={i * 0.06}>
						<figure className={portrait ? "max-w-[260px]" : "max-w-[560px]"}>
							<div className="overflow-hidden rounded-xl border border-border bg-surface">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={image.src}
									alt={image.alt}
									width={image.width}
									height={image.height}
									loading="lazy"
									decoding="async"
									className="h-auto w-full"
								/>
							</div>
							{image.caption && (
								<figcaption className="mt-4 text-sm text-muted">
									{image.caption}
								</figcaption>
							)}
						</figure>
					</Reveal>
				);
			})}
		</ul>
	);
}

/**
 * The whole technical story of one project, on its own page.
 *
 * Sections are assembled from what the project actually has rather than
 * printed from a fixed template, so a project with no diagram or no
 * screenshots gets a shorter page instead of an empty heading — and the
 * printed letters stay contiguous either way.
 */
export function CaseStudy({ project }: { project: Project }) {
	const index = projectIndex(project.slug);
	const { previous, next } = getProjectNeighbours(project.slug);

	const sections: { label: string; body: React.ReactNode }[] = [];

	if (project.diagram) {
		sections.push({
			// Named by the project, because not every build has an architecture.
			// Omnifood has no request path to draw; what it has is a stylesheet,
			// and calling that "Architecture" would be forcing a shape onto it.
			label: project.figureLabel ?? "Architecture",
			body: <Figure kind={project.diagram} />,
		});
	}

	for (const kind of project.illustrations ?? []) {
		sections.push({ label: "In detail", body: <Figure kind={kind} /> });
	}

	if (project.screenshots?.length) {
		sections.push({
			label: "In the browser",
			body: <Shots images={project.screenshots} />,
		});
	}

	sections.push({
		label: "How it works",
		body: (
			<div className="max-w-3xl">
				{project.constraint && (
					<Reveal>
						<p className="text-base text-muted">
							<span className="font-mono text-xs tracking-[0.15em] text-subtle uppercase">
								The constraint —{" "}
							</span>
							{project.constraint}
						</p>
					</Reveal>
				)}

				<Reveal delay={0.06}>
					<p className="mt-6 text-base text-fg sm:text-[1.0625rem]">
						{project.description}
					</p>
				</Reveal>

				{project.approach && (
					<Reveal delay={0.1}>
						<ul className="mt-8 space-y-5">
							{project.approach.map((point, i) => (
								<li
									key={i}
									className="relative pl-7 text-base text-muted before:absolute before:top-[0.8125rem] before:left-0 before:h-px before:w-4 before:bg-accent-dim"
								>
									{point}
								</li>
							))}
						</ul>
					</Reveal>
				)}
			</div>
		),
	});

	if (project.defend || project.unsolved) {
		sections.push({
			label: "Under questioning",
			body: (
				<Reveal>
					<div className="grid gap-10 sm:grid-cols-2">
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
			),
		});
	}

	sections.push({
		label: "Stack",
		body: (
			<Reveal>
				<ul className="flex flex-wrap gap-2">
					{project.tags.map((tag) => (
						<li key={tag}>
							<Tag>{tag}</Tag>
						</li>
					))}
				</ul>
			</Reveal>
		),
	});

	return (
		<main id="main">
			<header className="pt-28 pb-4 sm:pt-32">
				<Container>
					<Reveal>
						{/* Two ways back — to the gallery in context, and to the index. */}
						<nav aria-label="Breadcrumb">
							<ol className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
								<li>
									<Link
										href="/#engineering"
										className="transition-colors duration-150 hover:text-accent"
									>
										Engineering
									</Link>
								</li>
								<li aria-hidden="true" className="text-border-hover">
									/
								</li>
								<li>
									<Link
										href="/projects"
										className="transition-colors duration-150 hover:text-accent"
									>
										Projects
									</Link>
								</li>
								<li aria-hidden="true" className="text-border-hover">
									/
								</li>
								<li className="text-muted" aria-current="page">
									{project.title}
								</li>
							</ol>
						</nav>

						<p className="mt-10 font-mono text-xs tracking-[0.18em] uppercase">
							<span className="text-accent">{index}</span>
							<span className="mx-3 text-border-hover">—</span>
							<span className="text-subtle">{project.discipline}</span>
						</p>

						<h1 className="mt-5 max-w-4xl text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-[-0.02em]">
							{project.title}
						</h1>

						<p className="mt-5 font-mono text-xs text-subtle">
							{project.category}
							<span className="mx-3 text-border-hover">·</span>
							{project.year}
							<span className="mx-3 text-border-hover">·</span>
							{project.role}
						</p>

						{/* The pain line gets the largest type on the page after the
						    title — more weight than the stack, because the problem is
						    the thing worth remembering an hour later. */}
						<p className="mt-10 max-w-3xl border-l-2 border-accent pl-6 font-display text-[clamp(1.25rem,2.6vw,1.75rem)] leading-snug text-accent">
							{project.pain}
						</p>

						<div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
							{project.live && (
								<OutLink href={project.live} icon={ArrowUpRight}>
									Live site
								</OutLink>
							)}
							{project.github && (
								<OutLink href={project.github} icon={Github}>
									Source code
								</OutLink>
							)}
						</div>
					</Reveal>
				</Container>
			</header>

			<Container>
				<div className="pt-10">
					<RailDivider />
				</div>
			</Container>

			{sections.map((section, i) => (
				<section key={section.label} className="py-[clamp(3rem,7vw,5rem)]">
					<Container>
						<Reveal>
							<ChapterLabel
								index={String.fromCharCode(65 + i)}
								label={section.label}
							/>
						</Reveal>
						<div className="mt-10">{section.body}</div>
					</Container>
				</section>
			))}

			<Container>
				<RailDivider />
			</Container>

			<nav aria-label="More projects" className="py-[clamp(3rem,7vw,4.5rem)]">
				<Container>
					<div className="grid gap-6 sm:grid-cols-2">
						{previous ? (
							<Link
								href={`/projects/${previous.slug}`}
								className="group rounded-xl border border-border p-6 transition-colors duration-200 hover:border-border-hover"
							>
								<span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-subtle uppercase">
									<ArrowLeft
										className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1"
										aria-hidden="true"
									/>
									Previous
								</span>
								<span className="mt-3 block text-lg font-semibold transition-colors duration-200 group-hover:text-accent-soft">
									{previous.title}
								</span>
							</Link>
						) : (
							<div aria-hidden="true" />
						)}

						{next && (
							<Link
								href={`/projects/${next.slug}`}
								className="group rounded-xl border border-border p-6 text-right transition-colors duration-200 hover:border-border-hover sm:col-start-2"
							>
								<span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-subtle uppercase">
									Next
									<ArrowRight
										className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
										aria-hidden="true"
									/>
								</span>
								<span className="mt-3 block text-lg font-semibold transition-colors duration-200 group-hover:text-accent-soft">
									{next.title}
								</span>
							</Link>
						)}
					</div>

					<div className="mt-10">
						<Link
							href="/projects"
							className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.15em] text-link uppercase transition-colors duration-150 hover:text-fg"
						>
							<ArrowLeft className="size-3.5" aria-hidden="true" />
							All projects
						</Link>
					</div>
				</Container>
			</nav>
		</main>
	);
}
