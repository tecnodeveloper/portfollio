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

/**
 * A technical figure: an architecture diagram or a further illustration, drawn
 * by hand for one project and rendered only on that project's case-study page.
 *
 * Each one is built from that project's own source — the components it really
 * has, the technologies it really uses, the relationships that really exist.
 * A figure that cannot be traced back to source does not get drawn.
 */
export type FigureKind = "chatbot-architecture" | "omnifood-stylesheet";

/** Original cover artwork, drawn per project. Never a diagram. */
export type CoverArtKind = "chatbot-rating-gate";

/** A raster asset shipped from /public, sized at rest so nothing reflows. */
export interface ProjectImage {
	src: string;
	alt: string;
	width: number;
	height: number;
	caption?: string;
}

/**
 * The project's cover — its visual identity in the gallery.
 *
 * Deliberately a different type from `FigureKind`, with no variant that can
 * name a figure. An architecture diagram is documentation: it answers "how is
 * this built", which nobody has asked yet at the moment they are scanning a
 * gallery. A cover answers "what is this". They are not the same picture at
 * two sizes, and the diagram must never be used as the thumbnail.
 *
 *   image  the product itself — a real screenshot of a real deployment.
 *   art    original artwork, for a project with nothing capturable: the one
 *          moment that defines the product, drawn rather than documented.
 *
 * Covers carry their own project's colours, not this site's tokens. A
 * screenshot arrives full of them anyway, and cover art that adopted the
 * portfolio's palette would make every project look like the same project —
 * which is the failure this field exists to prevent.
 */
export type ProjectCover =
	| {
			kind: "image";
			image: ProjectImage;
			/** Browser chrome around the shot, so it reads as a capture. */
			frame?: "browser";
	  }
	| { kind: "art"; art: CoverArtKind; alt: string };

export interface Project {
	slug: string;
	title: string;
	/**
	 * What kind of engineering this was. Distinct from `category`, which says
	 * what the project was: this says what the work was. The index groups by
	 * it, so it is also the axis a filter would use once there are enough
	 * projects to need one.
	 */
	discipline: string;
	category: string;
	year: string;
	/** What Zain himself did — stated plainly, never "I built the whole thing". */
	role: string;
	/**
	 * The one-line problem this project exists to solve, in plain English.
	 * Required, and never empty: a project that cannot be reduced to a single
	 * sentence of pain does not belong on this site. It is also the card's
	 * only prose, and the page description search engines show.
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
	/** Gallery cover. Required — every project has an identity. */
	cover: ProjectCover;
	/** Case study only: the architecture, where there is one worth drawing. */
	diagram?: FigureKind;
	/** What to call that figure's section. Defaults to "Architecture". */
	figureLabel?: string;
	/** Case study only: any further technical figures. */
	illustrations?: readonly FigureKind[];
	/** Case study only: evidence of the running thing. */
	screenshots?: readonly ProjectImage[];
	tags: readonly string[];
	/** Lifts the project into the homepage gallery. A selection, not the list. */
	featured?: boolean;
	live?: string;
	github?: string;
}

/**
 * A slot held open for work that is not finished.
 *
 * Deliberately its own type rather than a `Project` with empty strings. A
 * reserved slot has no title, no problem statement, no stack and no page, and
 * modelling it as a half-filled project would mean every consumer — the
 * routes, the sitemap, the index, the OG cards — learning to skip the ones
 * that are secretly blank. Kept in its own array, none of them can see it.
 *
 * It exists so the gallery can be laid out against the number of entries
 * there will be, not the number there are today.
 *
 * To promote one to a real project: write its content file, add it to
 * `projects`, and delete the slot. Nothing else changes.
 */
export interface ReservedSlot {
	/** A stable key for rendering. Never a route — a slot has no page. */
	id: string;
	/**
	 * One true line about the work, if there is one yet. Leave it out
	 * otherwise: an empty slot is honest, an invented one is not.
	 */
	note?: string;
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
	experience: readonly ExperienceEntry[];
	education: Education;
	certifications: readonly Certification[];
	contact: {
		eyebrow: string;
		heading: string;
		blurb: string;
	};
}
