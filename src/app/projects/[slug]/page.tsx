import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Closing } from "@/components/chapters/Closing";
import { Navbar } from "@/components/layout/Navbar";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import type { Project } from "@/content/types";

/** Every slug is known at build time, so anything else is a 404, not a render. */
export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map((project) => ({ slug: project.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) return {};

	// The pain line doubles as the description: it is already the one sentence
	// that says what the thing is for, which is what a search result needs.
	const description = project.pain;
	const title = `${project.title} — ${project.discipline}`;

	return {
		title: project.title,
		description,
		alternates: { canonical: `/projects/${slug}` },
		openGraph: {
			type: "article",
			title,
			description,
			url: `${site.siteUrl}/projects/${slug}`,
			tags: [...project.tags],
		},
		twitter: { card: "summary_large_image", title, description },
	};
}

function ProjectJsonLd({ project }: { project: Project }) {
	const json = {
		"@context": "https://schema.org",
		"@type": "SoftwareSourceCode",
		name: project.title,
		description: project.pain,
		url: `${site.siteUrl}/projects/${project.slug}`,
		...(project.github ? { codeRepository: project.github } : {}),
		programmingLanguage: [...project.tags],
		author: { "@type": "Person", name: site.name, url: site.siteUrl },
	};

	return (
		<script
			type="application/ld+json"
			// Built from local content, not user input.
			dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
		/>
	);
}

export default async function ProjectPage({ params }: Params) {
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) notFound();

	return (
		<>
			<Navbar mode="sub" />
			<CaseStudy project={project} />
			<Closing mode="sub" />
			<ProjectJsonLd project={project} />
		</>
	);
}
