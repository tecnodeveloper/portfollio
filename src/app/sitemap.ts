import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();

	return [
		{
			url: site.siteUrl,
			lastModified,
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${site.siteUrl}/projects`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		...projects.map((project) => ({
			url: `${site.siteUrl}/projects/${project.slug}`,
			lastModified,
			changeFrequency: "yearly" as const,
			priority: 0.7,
		})),
	];
}
