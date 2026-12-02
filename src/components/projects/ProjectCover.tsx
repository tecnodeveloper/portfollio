import { ChatbotRatingGate } from "@/components/covers/ChatbotRatingGate";
import type { ProjectCover as Cover } from "@/content/types";

const artwork = {
	"chatbot-rating-gate": ChatbotRatingGate,
} as const;

/**
 * A project's cover, at gallery scale.
 *
 * Two kinds, and which one a project gets is decided by what actually exists:
 * a deployment that can be captured gets a screenshot of itself, and a project
 * with nothing to capture gets artwork drawn for it. Neither kind can be an
 * architecture diagram — `ProjectCover` in the content types has no variant
 * that names a figure, so the rule is enforced by the compiler rather than by
 * remembering it.
 *
 * Screenshots render through a plain `<img>`, sized at rest. `next/image`
 * would earn its client runtime if these were arbitrary user uploads at
 * unknown dimensions; they are two committed files cropped to the slot they
 * sit in, so it would cost First Load JS to re-solve a solved problem.
 */
export function ProjectCover({
	cover,
	host,
}: {
	cover: Cover;
	/** Shown in the browser chrome, so the capture names its own source. */
	host?: string;
}) {
	if (cover.kind === "art") {
		const Art = artwork[cover.art];
		return (
			<div
				role="img"
				aria-label={cover.alt}
				className="h-full w-full overflow-hidden rounded-lg border border-border"
			>
				<Art />
			</div>
		);
	}

	const { image, frame } = cover;

	return (
		<figure className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-surface-raised">
			{frame === "browser" && (
				<div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-border px-3">
					{[0, 1, 2].map((i) => (
						<span
							key={i}
							aria-hidden="true"
							className="size-1.5 rounded-full bg-border-hover"
						/>
					))}
					{host && (
						<span className="ml-2 truncate font-mono text-[10px] text-subtle">
							{host}
						</span>
					)}
				</div>
			)}

			<div className="min-h-0 flex-1">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src={image.src}
					alt={image.alt}
					width={image.width}
					height={image.height}
					loading="lazy"
					decoding="async"
					className="h-full w-full object-cover object-top"
				/>
			</div>
		</figure>
	);
}

/** The host a live URL points at, for the browser chrome. */
export function hostOf(url?: string): string | undefined {
	if (!url) return undefined;
	try {
		return new URL(url).host;
	} catch {
		return undefined;
	}
}
