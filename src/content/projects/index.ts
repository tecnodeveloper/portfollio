import type { Project } from "../types";
import { multiTurnChatbot } from "./multi-turn-chatbot";
import { omnifood } from "./omnifood";

/**
 * Every project, newest first. This array is the only place a project is
 * registered: adding one means writing its content file and adding it here.
 *
 * The homepage renders `featuredProjects`, the index renders all of them, and
 * each gets its own statically generated page at /projects/<slug>. Nothing
 * else needs to change — which is the point. The previous arrangement put
 * every case study on the homepage in full, and would have become unreadable
 * somewhere around the fourth one.
 */
export const projects: readonly Project[] = [multiTurnChatbot, omnifood];

/** What the homepage gallery shows — a selection, not the list. */
export const featuredProjects = projects.filter((p) => p.featured);

export const projectSlugs = projects.map((p) => p.slug);

export function getProject(slug: string): Project | undefined {
	return projects.find((p) => p.slug === slug);
}

/** The previous and next entries, for the footer of a case study. */
export function getProjectNeighbours(slug: string) {
	const i = projects.findIndex((p) => p.slug === slug);
	return {
		previous: i > 0 ? projects[i - 1] : undefined,
		next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
	};
}

/**
 * Projects bucketed by discipline, in the order the disciplines first appear.
 *
 * The index page groups by this rather than offering filter controls. A
 * filter is only a control worth having once there is enough to filter;
 * grouping reads correctly at any number, and this is the same field a
 * filter would key on when one is worth adding.
 */
export function groupByDiscipline(): readonly {
	discipline: string;
	items: readonly Project[];
}[] {
	const order: string[] = [];
	const buckets = new Map<string, Project[]>();

	for (const project of projects) {
		if (!buckets.has(project.discipline)) {
			order.push(project.discipline);
			buckets.set(project.discipline, []);
		}
		buckets.get(project.discipline)!.push(project);
	}

	return order.map((discipline) => ({
		discipline,
		items: buckets.get(discipline)!,
	}));
}

/** Position in the printed numbering — "01", "02", … — shared by every view. */
export function projectIndex(slug: string): string {
	const i = projects.findIndex((p) => p.slug === slug);
	return String(i + 1).padStart(2, "0");
}
