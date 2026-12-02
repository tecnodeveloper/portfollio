import { ImageResponse } from "next/og";

import { MARK_DATA_URI } from "@/components/brand/mark-data-uri";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const alt = `Case study — ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
	return projects.map((project) => ({ slug: project.slug }));
}

/**
 * One card per case study, generated at build time.
 *
 * It carries the same thing the page leads with — the problem, not the title
 * — because a shared link is read in a feed, where "Multi-Turn AI Chatbot"
 * says nothing and the pain line says everything.
 */
export default async function Image({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const project = getProject(slug);

	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					background: "#0e1116",
					padding: "80px",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "20px",
						fontSize: 22,
						color: "#c9973f",
						letterSpacing: "0.2em",
						textTransform: "uppercase",
					}}
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={MARK_DATA_URI} width={44} height={44} alt="" />
					{project?.discipline ?? "Case study"}
				</div>

				<div
					style={{
						marginTop: 32,
						fontSize: 58,
						fontWeight: 600,
						color: "#e8edf2",
						letterSpacing: "-0.02em",
						lineHeight: 1.15,
						display: "flex",
						maxWidth: 1000,
					}}
				>
					{project?.title ?? site.name}
				</div>

				<div
					style={{
						marginTop: 36,
						height: 1,
						width: 240,
						background: "#5a4420",
					}}
				/>

				<div
					style={{
						marginTop: 28,
						fontSize: 28,
						color: "#919ba7",
						lineHeight: 1.4,
						display: "flex",
						maxWidth: 950,
					}}
				>
					{project?.pain ?? site.position}
				</div>

				<div
					style={{
						marginTop: "auto",
						display: "flex",
						justifyContent: "space-between",
						fontSize: 22,
						color: "#6c7681",
					}}
				>
					<span>{site.name}</span>
					<span>{site.siteUrl.replace("https://", "")}/projects</span>
				</div>
			</div>
		),
		size,
	);
}
