/**
 * The page's chapters, shared by the navbar, the chapter rail and the footer
 * so the three can't drift apart. `index` is the printed chapter number.
 */
export const chapters = [
	{ id: "opening", index: "00", label: "Opening" },
	{ id: "engineering", index: "01", label: "Engineering" },
	{ id: "journey", index: "02", label: "Journey" },
	{ id: "toolkit", index: "03", label: "Toolkit" },
	{ id: "contact", index: "04", label: "Contact" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

/** Chapters offered as navigation targets (the opening is the top of the page). */
export const navLinks = chapters.filter((c) => c.id !== "opening");
