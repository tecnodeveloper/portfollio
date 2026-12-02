# recluzedev.me — Field Notes

Personal portfolio for **Zain Ali** — Backend Engineer who ships AI features.

Not a list of skills and projects. The page is structured as an engineering
logbook: each build leads with the problem it solves, shows how it actually
works, and closes with the decision worth arguing for — and the one that didn't
get solved.

Design brief, research and the reasoning behind every decision:
[`portfolio-redesign-research-and-plan.md`](./portfolio-redesign-research-and-plan.md).

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router), TypeScript strict |
| Styling | Tailwind CSS v4, CSS-first `@theme` tokens |
| Type | Fraunces (display) · DM Sans (body) · JetBrains Mono (labels) via `next/font` |
| Icons | `lucide-react` |
| Motion | `IntersectionObserver` + CSS transitions — **no animation library** |
| Diagrams | Hand-authored inline SVG — no image assets |
| Hosting | Vercel |

All three typefaces are self-hosted through `next/font/google`, so the page
makes no third-party font request at runtime.

**Six runtime dependencies** — `clsx`, `lucide-react`, `next`, `react`,
`react-dom`, `tailwind-merge`. No GSAP, no Three.js, no Framer Motion, no
smooth-scroll library. The four animations on the page are a hero wipe, scroll
reveals, SVG line-drawing and a progress bar — all CSS, because a library for
them cost ~50 kB of First Load JS and was measured and removed once already.

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build       # production build
npm run start       # serve the production build
npm run type-check  # tsc --noEmit
npm run lint        # eslint
```

**Stop the dev server before running `npm run build`.** Building against a live
`next dev` overwrites the dev server's chunks and leaves it serving hashes that
no longer exist.

## The chapters

| | | |
|---|---|---|
| `00` | Opening | A claim, not a job title. The claim is what chapter 01 then spends its length justifying. |
| `01` | Engineering | Two case studies. The centre of the site. |
| `02` | Journey | Career timeline on a brass rail, education and certification as footnotes. |
| `03` | Toolkit | Typographic index. Entries link to the case study that proves them. |
| `04` | Closing | Contact and footer as one block. |

## Editing the content

**Everything the site says lives in [`src/content/site.ts`](./src/content/site.ts).**
No copy is hardcoded in components. Types in `src/content/types.ts`.

Three rules hold the content honest, and they matter more than the styling:

1. **Every project needs a `pain`** — the one-line problem it solves, in plain
   English, rendered larger than the tech stack. No pain line, no case study.
2. **Every case study carries an `unsolved`.** It renders with the same visual
   weight as `defend`. A portfolio that only shows wins reads as marketing; an
   interviewer discounts it accordingly.
3. **Nothing is claimed that the repository doesn't support.** Every bullet in a
   case study is traceable to source in the project it describes.

To swap the résumé, replace `public/resume.pdf`.

**The site carries no photographs** — zero `<img>` elements. The only imagery is
hand-authored SVG.

## Structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, Person JSON-LD
│   ├── page.tsx              # composes the chapters
│   ├── globals.css           # @theme tokens, grain, rail, keyframes
│   ├── opengraph-image.tsx   # OG card, generated at build
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/Navbar.tsx     # progress bar + top bar + chapter rail (1 client component)
│   ├── chapters/             # Opening · Engineering · Journey · Toolkit · Closing
│   ├── diagrams/             # ChatbotArchitecture · OmnifoodResponsive
│   └── ui/                   # Container · Chapter · Callout · Reveal · Tag · Button · SocialRow
├── content/                  # site.ts ← all copy · types.ts
└── lib/                      # utils.ts (cn) · nav.ts (chapters, shared by nav/rail/footer)
```

Only **two client components** on the page: `Navbar` and `Reveal`. Everything
else is a server component.

## Design tokens

Defined once in `src/app/globals.css`. No hardcoded hex in components.

| Token | Value | |
|---|---|---|
| `--color-bg` | `#0E1116` | warm charcoal, not pure black |
| `--color-surface` | `#161B22` | chapter panels |
| `--color-surface-raised` | `#1C222B` | diagram nodes |
| `--color-border` | `#262D38` | hairlines |
| `--color-fg` | `#E8EDF2` | headings |
| `--color-muted` | `#919BA7` | body |
| `--color-subtle` | `#6C7681` | labels |
| `--color-accent` | `#C9973F` | aged brass — emphasis |
| `--color-link` | `#4FD1C5` | interaction only |

Brass carries emphasis, teal carries interaction. They are never swapped. Dark
only — there is no light theme and no toggle.

## Diagrams

Each case study gets a visual drawn from what its repository actually contains,
and the two deliberately differ because the work differed:

- **`ChatbotArchitecture`** — the request path: chat interface → route handler →
  provider adapter → Gemini or Ollama → the rating gate that blocks the session
  → Postgres under row-level security → analytics.
- **`OmnifoodResponsive`** — the five `em` breakpoints read straight from that
  project's `css/queries.css`. There is no backend to diagram; what's worth
  showing is the responsive system.

Both are laid out on a narrow vertical `viewBox` so they sit in the narrative
sidebar on desktop and still render legible type at 375px, where a wide diagram
would shrink its labels to nothing. Strokes draw in on scroll via
`stroke-dashoffset`, hung off the `data-shown` attribute that `Reveal` sets.

## Accessibility

Semantic landmarks, one `h1`, visible focus rings, `aria-label` on icon-only
controls, `role="img"` with a full text description on every diagram, a skip
link, and a mobile menu that traps focus and closes on `Escape`. All motion is
gated behind `prefers-reduced-motion`, and the reveal animation is forced off
entirely when JavaScript is unavailable.

The mobile menu panel is a **sibling** of `<header>`, not a child — the header's
`backdrop-filter` makes it the containing block for `fixed` descendants, which
once collapsed the panel to zero height after scrolling.

## Performance

| | |
|---|---|
| Budget | ≤ 140 kB First Load JS |
| Current | **113 kB** |

## Deploying

Vercel, `main` is production, custom domain `recluzedev.me` (the `CNAME` file is
a GitHub Pages leftover and does not control the domain). No environment
variables required.
