export type SocialIcon = "github" | "linkedin" | "medium" | "mail";

export interface Social {
	label: string;
	href: string;
	icon: SocialIcon;
}

/** A technology, optionally tied to the case study that proves it. */
export interface Skill {
	name: string;
	/** Slug of the project where this was actually used. */
	project?: string;
}

export interface SkillGroup {
	title: string;
	items: readonly Skill[];
}

/** Each case study gets its own visual, drawn from what the repo actually shows. */
export type DiagramKind = "chatbot-architecture" | "omnifood-responsive";

export interface Project {
	slug: string;
	title: string;
	category: string;
	year: string;
	/** What Zain himself did — stated plainly, never "I built the whole thing". */
	role: string;
	/**
	 * The one-line problem this project exists to solve, in plain English.
	 * Required, and never empty: a project that cannot be reduced to a single
	 * sentence of pain does not belong on this site.
	 */
	pain: string;
	/** What made it hard — the thing that shaped every decision after it. */
	constraint?: string;
	description: string;
	/** How it works, grounded in the repository. */
	approach?: readonly string[];
	/** The decision worth arguing for in a code review. */
	defend?: string;
	/**
	 * What was NOT solved. Deliberately given the same visual weight as
	 * `defend`: admitting a limit is the strongest credibility signal a
	 * junior portfolio can carry, and almost none of them do it.
	 */
	unsolved?: string;
	diagram?: DiagramKind;
	tags: readonly string[];
	live?: string;
	github?: string;
}

export interface ExperienceEntry {
	role: string;
	org: string;
	start: string;
	end: string;
	current?: boolean;
	mode: string;
	points: readonly string[];
}

export interface Education {
	degree: string;
	school: string;
	start: string;
	end: string;
	note?: string;
}

export interface Certification {
	name: string;
	issuer: string;
	issued: string;
	href?: string;
}

export interface SiteContent {
	name: string;
	position: string;
	location: string;
	available: boolean;
	email: string;
	resumeUrl: string;
	siteUrl: string;
	socials: readonly Social[];
	hero: {
		eyebrow: string;
		/** The statement, split so one phrase can be emphasised. */
		statementLead: string;
		statementAccent: string;
		statementTail: string;
		blurb: string;
	};
	about: {
		paragraphs: readonly string[];
		stats: readonly { label: string; value: string }[];
	};
	skillGroups: readonly SkillGroup[];
	projects: readonly Project[];
	experience: readonly ExperienceEntry[];
	education: Education;
	certifications: readonly Certification[];
	contact: {
		eyebrow: string;
		heading: string;
		blurb: string;
	};
}
