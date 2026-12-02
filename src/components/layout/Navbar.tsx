"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";

import { site } from "@/content/site";
import { chapters, navLinks } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { ZainMark } from "@/components/brand/ZainMark";
import { Container } from "@/components/ui/Container";

/**
 * The only navigation client component on the site. It owns three things that
 * all need the same scroll state, so they share one listener and one observer
 * rather than three: the reading-progress bar, the top bar, and the chapter
 * rail that appears on wide screens.
 *
 * `mode` is how it behaves off the homepage. A case study has no chapters, so
 * the rail and the section observer are skipped entirely there and every
 * chapter link becomes an absolute one back to the homepage — the alternative
 * is a rail that highlights nothing and links that go nowhere.
 */
export function Navbar({ mode = "home" }: { mode?: "home" | "sub" }) {
	const sub = mode === "sub";
	const href = (id: string) => (sub ? `/#${id}` : `#${id}`);

	const [scrolled, setScrolled] = useState(false);
	const [active, setActive] = useState<string>("opening");
	const [open, setOpen] = useState(false);

	const triggerRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const progressRef = useRef<HTMLDivElement>(null);

	// Progress is written straight to the node. Putting it in state would
	// re-render the whole nav on every scroll frame for a width change.
	useEffect(() => {
		const onScroll = () => {
			const scrollable =
				document.documentElement.scrollHeight - window.innerHeight;
			const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

			if (progressRef.current) {
				progressRef.current.style.width = `${pct}%`;
			}

			// Returning the previous value lets React bail out of the render.
			setScrolled((prev) => {
				const next = window.scrollY > 20;
				return prev === next ? prev : next;
			});
		};

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (sub) return;

		const sections = chapters
			.map((c) => document.getElementById(c.id))
			.filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((e) => e.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
				if (visible) setActive(visible.target.id);
			},
			{ rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] },
		);

		sections.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [sub]);

	const close = useCallback(() => {
		setOpen(false);
		triggerRef.current?.focus();
	}, []);

	useEffect(() => {
		if (!open) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				close();
				return;
			}

			if (event.key !== "Tab" || !panelRef.current) return;

			const focusable = panelRef.current.querySelectorAll<HTMLElement>(
				"a[href], button:not([disabled])",
			);
			if (focusable.length === 0) return;

			const first = focusable[0];
			const last = focusable[focusable.length - 1];

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", onKeyDown);
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [open, close]);

	return (
		<>
			<div
				aria-hidden="true"
				className="fixed inset-x-0 top-0 z-60 h-0.5 bg-transparent"
			>
				<div
					ref={progressRef}
					className="h-full bg-accent transition-[width] duration-75 ease-out"
					style={{ width: "0%" }}
				/>
			</div>

			<header
				className={cn(
					"fixed inset-x-0 top-0 z-50 transition-all duration-200",
					scrolled
						? "border-b border-border bg-bg/90 backdrop-blur-md"
						: "border-b border-transparent",
				)}
			>
				<Container>
					<nav
						aria-label="Main"
						className="flex h-16 items-center justify-between"
					>
						{/* The mark alone. It already contains the Z, the @ and the
						    i's tittle, so setting "Z@in" beside it printed the name
						    twice. The link carries the real name for screen readers. */}
						<a
							href={sub ? "/" : "#opening"}
							aria-label={`${site.name} — home`}
							className="rounded-md transition-opacity duration-150 hover:opacity-75"
						>
							<ZainMark className="size-7 text-fg" />
						</a>

						<ul className="hidden items-center gap-1 md:flex">
							{navLinks.map((link) => {
								const isActive = active === link.id;
								return (
									<li key={link.id}>
										<a
											href={href(link.id)}
											aria-current={isActive ? "true" : undefined}
											className={cn(
												"rounded-md px-3 py-2 text-sm transition-colors duration-150",
												isActive
													? "font-medium text-accent"
													: "text-muted hover:text-fg",
											)}
										>
											{link.label}
										</a>
									</li>
								);
							})}
							<li className="ml-2">
								<a
									href={site.resumeUrl}
									download
									className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-fg transition-all duration-150 hover:border-accent hover:text-accent"
								>
									<Download className="size-3.5" aria-hidden="true" />
									Résumé
								</a>
							</li>
						</ul>

						<button
							ref={triggerRef}
							type="button"
							onClick={() => setOpen((v) => !v)}
							aria-expanded={open}
							aria-controls="mobile-menu"
							aria-label={open ? "Close menu" : "Open menu"}
							className="rounded-md p-2 text-fg md:hidden"
						>
							{open ? (
								<X className="size-5" aria-hidden="true" />
							) : (
								<Menu className="size-5" aria-hidden="true" />
							)}
						</button>
					</nav>
				</Container>
			</header>

			{/* Deliberately a sibling of <header>, not a child: the header's
			    backdrop-filter makes it the containing block for fixed descendants,
			    which collapsed this panel to zero height once the page was scrolled. */}
			{open && (
				<div
					id="mobile-menu"
					ref={panelRef}
					className="fixed inset-0 top-16 z-40 bg-bg md:hidden"
				>
					<nav aria-label="Chapters">
						<Container>
							<ul className="flex flex-col gap-1 py-6">
								{navLinks.map((link) => (
									<li key={link.id}>
										<a
											href={href(link.id)}
											onClick={close}
											className={cn(
												"flex items-baseline gap-4 rounded-lg px-3 py-3 text-lg transition-colors",
												active === link.id
													? "font-medium text-accent"
													: "text-muted",
											)}
										>
											<span className="font-mono text-xs text-subtle">
												{link.index}
											</span>
											{link.label}
										</a>
									</li>
								))}
								<li className="mt-4">
									<a
										href={site.resumeUrl}
										download
										onClick={close}
										className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-fg"
									>
										<Download className="size-4" aria-hidden="true" />
										Download résumé
									</a>
								</li>
							</ul>
						</Container>
					</nav>
				</div>
			)}

			{/* Chapter rail — wide screens only, where there is margin to spare. */}
			{!sub && (
				<nav
					aria-label="Chapter progress"
					className="fixed top-1/2 left-8 z-40 hidden -translate-y-1/2 xl:block"
				>
					<ol className="space-y-4">
						{chapters.map((chapter) => {
							const isActive = active === chapter.id;
							return (
								<li key={chapter.id}>
									<a
										href={`#${chapter.id}`}
										aria-current={isActive ? "true" : undefined}
										className="group flex items-center gap-3"
									>
										<span
											className={cn(
												"font-mono text-[10px] tracking-widest transition-colors duration-200",
												isActive
													? "text-accent"
													: "text-subtle group-hover:text-muted",
											)}
										>
											{chapter.index}
										</span>
										<span
											className={cn(
												"h-px transition-all duration-200",
												isActive
													? "w-8 bg-accent"
													: "w-4 bg-border group-hover:w-6 group-hover:bg-border-hover",
											)}
										/>
										<span
											className={cn(
												"font-mono text-[10px] tracking-[0.15em] uppercase transition-opacity duration-200",
												isActive
													? "text-accent opacity-100"
													: "text-muted opacity-0 group-hover:opacity-100",
											)}
										>
											{chapter.label}
										</span>
									</a>
								</li>
							);
						})}
					</ol>
				</nav>
			)}
		</>
	);
}
