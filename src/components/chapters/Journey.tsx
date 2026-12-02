import { GraduationCap, BadgeCheck } from "lucide-react";

import { site } from "@/content/site";
import { Chapter } from "@/components/ui/Chapter";
import { Reveal } from "@/components/ui/Reveal";

/** "Sep 2025 – Nov 2025", or just the end when no start is recorded. */
function formatRange(start: string, end: string) {
	return start ? `${start} – ${end}` : end;
}

export function Journey() {
	return (
		<Chapter
			id="journey"
			index="02"
			label="Journey"
			title="The route here"
			lede={site.about.paragraphs[1]}
		>
			<Reveal>
				<dl className="grid grid-cols-3 gap-6 border-y border-border py-8">
					{site.about.stats.map((stat) => (
						<div key={stat.label}>
							<dt className="sr-only">{stat.label}</dt>
							<dd>
								<span className="block font-mono text-2xl font-semibold text-accent sm:text-3xl">
									{stat.value}
								</span>
								<span
									aria-hidden="true"
									className="mt-1 block text-xs leading-snug text-subtle"
								>
									{stat.label}
								</span>
							</dd>
						</div>
					))}
				</dl>
			</Reveal>

			<ol className="relative mt-14 border-l border-accent-dim pl-8">
				{site.experience.map((entry, i) => (
					<Reveal as="li" key={`${entry.org}-${entry.role}`} delay={i * 0.05}>
						<div className="relative pb-12">
							<span
								aria-hidden="true"
								className={
									entry.current
										? "absolute top-2 -left-[2.3125rem] size-2.5 rounded-full bg-accent ring-4 ring-bg"
										: "absolute top-2 -left-[2.3125rem] size-2.5 rounded-full bg-border-hover ring-4 ring-bg"
								}
							/>

							<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<h3 className="font-sans text-lg font-medium tracking-[-0.01em]">
									{entry.role}
								</h3>
								<span className="text-accent">{entry.org}</span>
								{entry.current && (
									<span className="rounded-md border border-accent-dim px-2 py-0.5 font-mono text-[0.625rem] tracking-wider text-accent uppercase">
										Current
									</span>
								)}
							</div>

							<p className="mt-1.5 font-mono text-xs tracking-wide text-subtle">
								{formatRange(entry.start, entry.end)}
								<span className="mx-2 text-border-hover">·</span>
								{entry.mode}
							</p>

							<ul className="mt-4 space-y-2">
								{entry.points.map((point, j) => (
									<li key={j} className="text-base text-muted">
										{point}
									</li>
								))}
							</ul>
						</div>
					</Reveal>
				))}
			</ol>

			<Reveal delay={0.1}>
				<div className="grid gap-5 border-t border-border pt-8 sm:grid-cols-2">
					<div className="flex items-start gap-3">
						<GraduationCap
							className="mt-0.5 size-5 shrink-0 text-subtle"
							aria-hidden="true"
						/>
						<div>
							<p className="text-base text-fg">{site.education.degree}</p>
							<p className="text-sm text-subtle">
								{site.education.school}
								<span className="mx-2 text-border-hover">·</span>
								<span className="font-mono text-xs">
									{formatRange(site.education.start, site.education.end)}
								</span>
							</p>
						</div>
					</div>

					{site.certifications.map((cert) => (
						<div key={cert.name} className="flex items-start gap-3">
							<BadgeCheck
								className="mt-0.5 size-5 shrink-0 text-subtle"
								aria-hidden="true"
							/>
							<div>
								<p className="text-base text-fg">{cert.name}</p>
								<p className="text-sm text-subtle">
									{cert.issuer}
									<span className="mx-2 text-border-hover">·</span>
									<span className="font-mono text-xs">{cert.issued}</span>
								</p>
							</div>
						</div>
					))}
				</div>
			</Reveal>
		</Chapter>
	);
}
