import type { SiteContent } from "./types";

/**
 * Single source of truth for everything the site says.
 *
 * Rules, in order of importance:
 *  1. Nothing here is claimed unless the repository or the CV supports it.
 *  2. Every project needs a one-line `pain`. No pain line, no case study.
 *  3. Every case study carries an `unsolved`. A portfolio that admits a limit
 *     is more believable than one that doesn't.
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

	projects: [
		{
			slug: "multi-turn-chatbot",
			title: "Multi-Turn AI Chatbot",
			category: "Final Year Project",
			year: "2026",
			role: "Solo build — interface, route handlers, data model, analytics",
			pain: "You can't trust a quality dashboard where the model grades its own answers.",
			constraint:
				"A university project with no budget for a hosted model and no real users to test against. Quality had to be measurable from the first day, by hand, or the analytics would be decoration.",
			description:
				"A context-aware chatbot that holds a conversation across many turns, and refuses to move on until a human has judged the reply it just gave.",
			approach: [
				"Inference sits behind a single adapter, so Gemini in the cloud and a locally served Ollama model are a config value rather than a code path — which makes it possible to compare latency and answer quality on identical conversations.",
				"When a reply finishes, the composer locks and an evaluation panel takes over: correctness, length, overall quality. The turn is not committed and the session does not advance until the rating is submitted.",
				"Each turn is classified into one of five domains, which is what makes the analytics sliceable rather than a single average.",
				"Sessions are phase-tracked, and a dedicated endpoint finalises stale ones instead of leaving them open forever.",
				"Thirteen migrations build a Postgres schema under row-level security, so one account can never read another's turns.",
			],
			defend:
				"The forced rating. It makes the product measurably worse to use, on purpose, and it is the only reason the dashboard means anything — every figure in it comes from a human judgement rather than a model scoring its own output. LLM-as-judge is cheap and I did not trust it.",
			unsolved:
				"Retrieval evaluation. I can report that a passage was returned at a given similarity score. I cannot show it was the relevant passage rather than a lexically close one. Similarity is not relevance, and I have no labelled query–passage set and no recall@k against ground truth to separate the two.",
			diagram: "chatbot-architecture",
			tags: [
				"Next.js",
				"TypeScript",
				"Supabase",
				"PostgreSQL",
				"Row-level security",
				"Gemini",
				"Ollama",
				"Google OAuth",
			],
			live: "https://multiturn-chatbot.vercel.app",
			github: "https://github.com/tecnodeveloper/mtChatbot",
		},
		{
			slug: "omnifood",
			title: "Omnifood",
			category: "Front-end build · TechInnSolutions",
			year: "2025",
			role: "Front-end build — markup, responsive CSS system, deployment",
			pain: "A site that only holds together on the designer's laptop loses the customers who arrive on a phone.",
			constraint:
				"A static site with no framework and no build step. Every responsive decision had to be made in hand-written CSS that stayed readable months later.",
			description:
				"A food delivery and recipe recommendation site, built as a static front end and deployed to Netlify.",
			approach: [
				"Five breakpoints, all declared in em rather than px, so the layout responds to the reader's own browser font size instead of overriding it — the one decision here I would argue for in a review.",
				"The stylesheet is split three ways: primitives and reset, components, and every media query gathered in one file, so changing a breakpoint never means hunting through component styles.",
				"A web app manifest, so it installs to a phone home screen.",
			],
			defend:
				"Using em for every breakpoint. A reader who has set a larger default font size in their browser is telling you something, and px breakpoints quietly ignore it. Em breakpoints let the layout reflow with their preference rather than against it.",
			unsolved:
				"The JavaScript is the weakest part of this build, and I have left it honest rather than tidied it up for display. Smooth scrolling is still commented out in the source with a note to myself to come back and understand it properly. It does what it needs to — the mobile nav and the footer year — and no more.",
			diagram: "omnifood-responsive",
			tags: ["HTML", "CSS", "JavaScript", "Netlify"],
			live: "https://omnifood-recluzedev.netlify.app/",
			github: "https://github.com/tecnodeveloper/omnifood_webui",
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
