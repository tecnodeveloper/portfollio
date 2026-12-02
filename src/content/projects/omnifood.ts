import type { Project } from "../types";

/**
 * Breakpoints and file sizes read from tecnodeveloper/omnifood_webui on
 * 2026-12-02: css/general.css, css/style.css and css/queries.css.
 *
 * The cover and the phone capture are screenshots of the live Netlify
 * deployment, taken at 1280 and 390 CSS pixels wide. They are the product,
 * not a drawing of it.
 */
export const omnifood: Project = {
	slug: "omnifood",
	title: "Omnifood",
	discipline: "Front-end engineering",
	category: "Client build · TechInnSolutions",
	year: "2025",
	role: "Front-end build — markup, responsive CSS system, deployment",
	pain: "A site that only holds together on the designer's laptop loses the customers who arrive on a phone.",
	constraint:
		"A static site with no framework and no build step. Every responsive decision had to be made in hand-written CSS that stayed readable months later.",
	description:
		"A food delivery and recipe recommendation site, built as a static front end and deployed to Netlify.",
	approach: [
		"Five breakpoints, all declared in em rather than px, so the layout responds to the reader's own browser font size instead of overriding it — the one decision here I would argue for in a review.",
		"21 kB of stylesheet split three ways: general.css for primitives and reset, style.css for components, and queries.css holding every media query in the project. Changing a breakpoint means opening one file, not hunting through component styles.",
		"A web app manifest, so it installs to a phone home screen.",
	],
	defend:
		"Using em for every breakpoint. A reader who has set a larger default font size in their browser is telling you something, and px breakpoints quietly ignore it. Em breakpoints let the layout reflow with their preference rather than against it.",
	unsolved:
		"The JavaScript is the weakest part of this build, and I have left it honest rather than tidied it up for display. Smooth scrolling is still commented out in the source with a note to myself to come back and understand it properly. It does what it needs to — the mobile nav and the footer year — and no more.",
	diagram: "omnifood-stylesheet",
	figureLabel: "The stylesheet",
	cover: {
		kind: "image",
		frame: "browser",
		image: {
			src: "/projects/omnifood/cover.webp",
			alt: "The Omnifood home page: the wordmark and navigation above a headline reading “A healthy meal delivered to your door, every single day”, beside a collage of meal photography.",
			width: 754,
			height: 471,
		},
	},
	screenshots: [
		{
			src: "/projects/omnifood/phone.webp",
			alt: "The same home page at 390 pixels wide: the navigation collapses to a menu button, the headline rewraps to four lines, and the two buttons stack.",
			width: 390,
			height: 760,
			caption:
				"The same page at 390 px. Nothing is hidden to make it fit — the type, the buttons and the collage all reflow.",
		},
	],
	tags: ["HTML", "CSS", "JavaScript", "Netlify"],
	featured: true,
	live: "https://omnifood-recluzedev.netlify.app/",
	github: "https://github.com/tecnodeveloper/omnifood_webui",
};
