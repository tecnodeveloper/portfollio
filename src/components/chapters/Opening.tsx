import { ArrowDown, Download, Mail } from "lucide-react";

import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SocialRow } from "@/components/ui/SocialRow";

/**
 * The opening leads with a position, not a job title.
 *
 * A recruiter skimming for ten seconds gets the name first, the claim second
 * and the role third. The claim is the same sentence the chatbot case study
 * then spends a chapter justifying, so the page opens an argument it closes.
 */
export function Opening() {
	const { hero } = site;

	return (
		<section
			id="opening"
			aria-labelledby="opening-heading"
			className="grain relative flex min-h-svh items-center pt-28 pb-20"
		>
			<Container className="relative">
				<Reveal>
					<p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.22em] uppercase">
						<span className="text-accent">{site.name}</span>
						<span className="text-border-hover">/</span>
						<span className="flex items-center gap-2 text-subtle">
							{site.available && (
								<span className="relative flex size-1.5">
									<span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
									<span className="relative inline-flex size-1.5 rounded-full bg-accent" />
								</span>
							)}
							{hero.eyebrow}
						</span>
						<span className="text-border-hover">/</span>
						<span className="text-subtle">{site.location}</span>
					</p>
				</Reveal>

				<Reveal delay={0.08}>
					<h1
						id="opening-heading"
						className="mt-9 max-w-[22ch] text-[clamp(2.25rem,5.4vw,4.25rem)] font-semibold tracking-[-0.02em]"
					>
						{hero.statementLead}{" "}
						<span className="wipe-in inline-block text-accent">
							{hero.statementAccent}
						</span>
						{hero.statementTail}
					</h1>
				</Reveal>

				<Reveal delay={0.14}>
					<p className="mt-8 text-lg text-fg sm:text-xl">{site.position}</p>
				</Reveal>

				<Reveal delay={0.2}>
					<p className="mt-4 max-w-xl text-base text-muted sm:text-[1.0625rem]">
						{hero.blurb}
					</p>
				</Reveal>

				<Reveal delay={0.26}>
					<div className="mt-10 flex flex-wrap items-center gap-3">
						<ButtonLink href="#engineering">
							Read the engineering
							<ArrowDown className="size-4" aria-hidden="true" />
						</ButtonLink>
						<ButtonLink href={`mailto:${site.email}`} variant="secondary">
							<Mail className="size-4" aria-hidden="true" />
							Get in touch
						</ButtonLink>
						<ButtonLink href={site.resumeUrl} variant="ghost" download>
							<Download className="size-4" aria-hidden="true" />
							Résumé
						</ButtonLink>
					</div>
				</Reveal>

				<Reveal delay={0.32}>
					<SocialRow className="mt-12" size="sm" />
				</Reveal>
			</Container>
		</section>
	);
}
