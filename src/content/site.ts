import type { SiteContent } from "./types";

/**
 * Single source of truth for everything the site says about Zain himself.
 *
 * Projects live in ./projects — one file each, registered in ./projects/index
 * — so that adding a case study never means editing this file, and so the
 * homepage can import the handful of fields it shows without pulling in every
 * case study's prose.
 *
 * The one rule that governs both: nothing here is claimed unless the
 * repository or the CV supports it.
 */
export const site: SiteContent = {
	name: "Zain Ali",
	position: "Backend Engineer who ships AI features",
	location: "Lahore, Pakistan",
	available: true,
	email: "recluzedev@gmail.com",
	resumeUrl: "/resume.pdf",
	siteUrl: "https://recluzedev.me",

	socials: [
		{
			label: "GitHub",
			href: "https://github.com/tecnodeveloper",
			icon: "github",
		},
		{
			label: "LinkedIn",
			href: "https://www.linkedin.com/in/recluzedev",
			icon: "linkedin",
		},
		// No posts published yet. Entries with an empty href are skipped, so
		// blanking this href is how to hide it again.
		{ label: "Medium", href: "https://medium.com/@recluzedev", icon: "medium" },
		{
			label: "Email",
			href: "mailto:recluzedev@gmail.com",
			icon: "mail",
		},
	],

	hero: {
		eyebrow: "Available for work",
		statementLead: "I don't trust a dashboard where the",
		statementAccent: "model grades its own answers",
		statementTail: ".",
		blurb:
			"I build the server side of things — APIs, data models, auth — and lately that means putting language models behind interfaces people actually use.",
	},

	about: {
		paragraphs: [
			"I build backend systems, and lately that means putting language models behind interfaces people actually use.",
			"Before that: ten months at TechInnSolutions maintaining and extending a backend over time, which is a different skill from writing one, then three months at Nexl Tech working inside a codebase I hadn't written. I now lead a four-week Python course for students at iCodeGuru over Zoom.",
		],
		stats: [
			{ value: "13", label: "Months of professional backend work" },
			{ value: "2", label: "Companies shipped code at" },
			{ value: "2025", label: "Contributing to open source since" },
		],
	},

	skillGroups: [
		{
			title: "Languages",
			items: [
				{ name: "TypeScript", project: "multi-turn-chatbot" },
				{ name: "JavaScript", project: "omnifood" },
				{ name: "Python" },
			],
		},
		{
			title: "Frontend",
			items: [
				{ name: "Next.js", project: "multi-turn-chatbot" },
				{ name: "React", project: "multi-turn-chatbot" },
				{ name: "Tailwind CSS", project: "multi-turn-chatbot" },
				{ name: "HTML & CSS", project: "omnifood" },
			],
		},
		{
			title: "Backend",
			items: [
				{ name: "Route handlers", project: "multi-turn-chatbot" },
				{ name: "REST APIs" },
				{ name: "Node.js" },
				{ name: "Express" },
				{ name: "Flask" },
			],
		},
		{
			title: "Data",
			items: [
				{ name: "PostgreSQL", project: "multi-turn-chatbot" },
				{ name: "Supabase", project: "multi-turn-chatbot" },
				{ name: "Row-level security", project: "multi-turn-chatbot" },
				{ name: "SQLite" },
			],
		},
		{
			title: "AI & integrations",
			items: [
				{ name: "Gemini API", project: "multi-turn-chatbot" },
				{ name: "Ollama", project: "multi-turn-chatbot" },
				{ name: "Google OAuth", project: "multi-turn-chatbot" },
			],
		},
		{
			title: "Tooling",
			items: [
				{ name: "Git & GitHub" },
				{ name: "Docker" },
				{ name: "Linux" },
				{ name: "Postman" },
			],
		},
	],

	experience: [
		{
			role: "Lead Python Instructor",
			org: "iCodeGuru",
			start: "Aug 2026",
			end: "Present",
			current: true,
			mode: "Remote · Zoom",
			points: [
				"Lead a four-week Python course for students over Zoom — fundamentals through to writing scripts that do real work.",
				"Explaining code to people who are learning it is the fastest way I've found to notice what I only half understand myself.",
			],
		},
		{
			role: "Associate Software Engineer",
			org: "Nexl Tech",
			start: "Sep 2025",
			end: "Nov 2025",
			mode: "Gujranwala · On-site",
			points: [
				"Worked on the website for an EV charging station.",
				"Most of the three months went on working inside a codebase I hadn't written: tracing how the existing controllers and schema fitted together before extending them, so a change in one place didn't quietly break something elsewhere.",
			],
		},
		{
			role: "Backend Developer",
			org: "TechInnSolutions",
			start: "Dec 2024",
			end: "Sep 2025",
			mode: "Gujranwala · On-site",
			points: [
				"Ten months maintaining and extending an existing PHP and Node.js backend.",
				"My first sustained stretch of living with code over time rather than finishing a project and moving on — a different skill from writing it in the first place.",
			],
		},
		{
			role: "Contributor",
			org: "Open Source",
			start: "Jan 2025",
			end: "Present",
			current: true,
			mode: "Remote",
			points: [
				"Pull requests, bug fixes and documentation improvements across JavaScript and Python codebases.",
				"Took part in Elite Coders Winter of Code (ECWoC) alongside 5,000+ participants.",
			],
		},
	],

	education: {
		degree: "BS Computer Science",
		school: "Virtual University of Pakistan",
		start: "Jul 2022",
		end: "May 2026",
	},

	certifications: [
		{
			name: "GitHub Foundations",
			issuer: "GitHub",
			issued: "May 2025",
		},
	],

	contact: {
		eyebrow: "Hiring, or have something to build?",
		heading: "Let's talk",
		blurb:
			"I'd like to hear from people running local models or retrieval systems somewhere real — particularly about where they break.",
	},
};
