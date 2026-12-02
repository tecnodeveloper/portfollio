<div align="center">

# [Portfolio](https://portfollio-git-field-notes-redesign-zain-alis-projects-c81d61de.vercel.app/#opening)

A statically rendered personal portfolio structured as an engineering logbook: each build
leads with the problem it solves, shows how it actually works through a hand-drawn
architecture diagram, and closes with the decision worth defending — and the one that
was never solved.

**[Portfollio](https://portfollio-git-field-notes-redesign-zain-alis-projects-c81d61de.vercel.app/#opening) — Zain Ali**

<img alt="Next.js" src="https://img.shields.io/badge/Next.js_15-000000?style=flat-square" />
<img alt="React" src="https://img.shields.io/badge/React_19-087EA4?style=flat-square" />
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square" />
<img alt="Tailwind" src="https://img.shields.io/badge/Tailwind_4-38BDF8?style=flat-square" />
<img alt="First Load JS" src="https://img.shields.io/badge/First_Load_JS-116_kB-1A7F37?style=flat-square" />

</div>

---

## Index

<div align="center">

**[Overview](#overview)** &nbsp;|&nbsp; **[Design Direction](#design-direction)** &nbsp;|&nbsp; **[Architecture](#architecture)** &nbsp;|&nbsp; **[Tech Stack](#tech-stack)**
**[Repository Layout](#repository-layout)** &nbsp;|&nbsp; **[Chapters](#chapters)** &nbsp;|&nbsp; **[Project Architecture](#project-architecture)**
**[Content Model](#content-model)** &nbsp;|&nbsp; **[Design Tokens](#design-tokens)** &nbsp;|&nbsp; **[Diagrams](#diagrams)** &nbsp;|&nbsp; **[Motion](#motion)**
**[Prerequisites](#prerequisites)** &nbsp;|&nbsp; **[Installation](#installation)** &nbsp;|&nbsp; **[Running the Project](#running-the-project)** &nbsp;|&nbsp; **[Scripts](#scripts)**
**[Routes](#routes)** &nbsp;|&nbsp; **[Accessibility](#accessibility)** &nbsp;|&nbsp; **[Performance](#performance)**
**[For AI Agents](#for-ai-agents)** &nbsp;|&nbsp; **[Credits](#credits)**

</div>

---

<div align="center"><img alt="Overview" src="https://img.shields.io/badge/Overview-0E1116?style=for-the-badge" /></div>

## Overview

This is a single-page, statically prerendered portfolio built with the Next.js App Router.
It has no database, no API routes, no environment variables and no runtime data fetching.
Every route is HTML generated at build time.

The site exists to solve three specific problems:

- **A GitHub profile does not explain itself.** Repository names mean nothing to a
  recruiter, and READMEs rarely lead with the problem being solved. This site is the
  translation layer between the code and a reader who will not open a repository.
- **A CV, a GitHub URL and a LinkedIn URL are three links.** This is one.
- **Applications are filtered before any conversation happens.** The page is built to
  survive a twenty-second skim and still leave a specific claim behind.

Its success condition is **recall**, not conversion — which is why each project leads with
a one-line problem statement set larger than its technology stack, and why the design holds
one signature rather than many effects.

---

<div align="center"><img alt="Design Direction" src="https://img.shields.io/badge/Design_Direction-C9973F?style=for-the-badge" /></div>

## Design Direction

**Field Notes** — an editorial engineering logbook rather than a conventional portfolio.

| Decision | Reasoning |
|:---|:---|
| Serif display type on a dark ground | Rare among engineer portfolios, immediately distinctive, costs nothing |
| Warm charcoal rather than pure black | Pure black on an OLED screen reads as a void; `#0E1116` keeps depth |
| Aged brass for emphasis, teal for interaction | Two accents with fixed, non-overlapping jobs — never swapped |
| Case studies as the page's spine | The weakest part of the previous version was projects described rather than demonstrated |
| Problem stated before stack | A remembered problem outlasts a remembered framework list |
| `What I didn't solve` shown as prominently as `What I'd defend` | A portfolio that only shows wins reads as marketing and gets discounted |
| No photographs anywhere | Zero `<img>` elements; the only imagery is hand-authored SVG |
| Four animations, all CSS | Anything beyond that is decoration competing with a twenty-second skim |

---

<div align="center"><img alt="Architecture" src="https://img.shields.io/badge/Architecture-6E40C9?style=for-the-badge" /></div>

## Architecture

```
                        +-------------------------------+
                        |            Browser            |
                        |   Static HTML + 116 kB JS     |
                        +---------------+---------------+
                                        ^
                                        |  prerendered at build time
                                        |
   +--------------------+---------------+---------------+-------------------+
   |                    |                               |                   |
   v                    v                               v                   v
+-----------+  +------------------+          +--------------------+  +-------------+
|app/page   |  |app/projects      |          |opengraph-image.tsx |  | sitemap.ts  |
|/          |  |/projects         |          |  /                 |  | robots.ts   |
|5 chapters |  |/projects/[slug]  |          |  /projects/[slug]  |  |             |
|gallery of |  |index + case study|          |  OG cards          |  |             |
|featured   |  |generateStatic-   |          |  (ImageResponse)   |  |             |
|projects   |  |Params            |          |                    |  |             |
+-----+-----+  +--------+---------+          +---------+----------+  +------+------+
      |                 |                              |                    |
      +--------+--------+------------------------------+--------------------+
               |                               |
               v                               v
   +------------------------+     +-------------------------------+
   | src/content/projects/  |     |     src/content/site.ts       |
   |  <slug>.ts  one each   |     |  Identity, hero, about,       |
   |  index.ts   registry   |     |  skills, experience, contact  |
   +------------------------+     +-------------------------------+
```

**No server at runtime.** There is no database, no API route, no `.env` file and no
revalidation. `next build` emits static HTML for every route, and Vercel serves them.
`/projects/[slug]` sets `dynamicParams = false`, so an unknown slug is a 404 rather than a
render.

**Two client components only.** `Navbar` and `Reveal` carry `"use client"`. Every chapter,
diagram, card and UI primitive is a server component and ships no JavaScript. (`next/link`
contributes its own client runtime — that is the whole of the 113 kB → 116 kB change.)

**One observer, one listener.** `Navbar` owns the reading-progress bar, the top bar and the
chapter rail together, so three features share a single `IntersectionObserver` and a single
scroll listener. Scroll progress is written directly to the DOM node rather than held in
React state, so the navigation does not re-render on every scroll frame.

---

<div align="center"><img alt="Tech Stack" src="https://img.shields.io/badge/Tech_Stack-0E7490?style=for-the-badge" /></div>

## Tech Stack

| Layer | Technology | Notes |
|:---|:---|:---|
| Framework | Next.js 15.5 (App Router) | Static prerendering, no server runtime |
| Language | TypeScript 5.9 | `strict`, plus `noUnusedLocals` and `noUnusedParameters` |
| UI runtime | React 19.3 | Server components by default |
| Styling | Tailwind CSS 4.3 | CSS-first `@theme` tokens, no `tailwind.config` |
| Display type | Fraunces | Variable serif, optical sizing |
| Body type | DM Sans | — |
| Mono type | JetBrains Mono | Labels, metadata, chapter numbers |
| Fonts | `next/font/google` | Self-hosted at build; no third-party request at runtime |
| Icons | `lucide-react` 0.468 | Tree-shaken per icon |
| Diagrams | Hand-authored inline SVG | No image assets of any kind |
| Motion | `IntersectionObserver` + CSS | **No animation library** |
| Class merging | `clsx` + `tailwind-merge` | — |
| Hosting | Vercel | `main` is production |

**Six runtime dependencies:** `clsx`, `lucide-react`, `next`, `react`, `react-dom`,
`tailwind-merge`.

No GSAP, no Three.js, no Framer Motion, no smooth-scroll library. An animation library was
added once early on, measured at roughly 50 kB of First Load JS for a single fade-and-rise
effect, and removed — the same effect now costs nothing in CSS.

---

<div align="center"><img alt="Repository Layout" src="https://img.shields.io/badge/Repository_Layout-57606A?style=for-the-badge" /></div>

## Repository Layout

```
portfollio/
├── src/
│   ├── app/
│   │   ├── layout.tsx              Fonts, metadata, viewport, Person JSON-LD, skip link
│   │   ├── page.tsx                Composes Navbar + 4 chapters + Closing
│   │   ├── globals.css             @theme tokens, base layer, grain, rail, keyframes
│   │   ├── opengraph-image.tsx     1200x630 OG card, generated at build
│   │   ├── projects/
│   │   │   ├── page.tsx            /projects — the full index, grouped by discipline
│   │   │   └── [slug]/
│   │   │       ├── page.tsx        /projects/<slug> — one case study, SSG + JSON-LD
│   │   │       └── opengraph-image.tsx   Per-case-study OG card
│   │   ├── sitemap.ts              /sitemap.xml — homepage, index and every project
│   │   └── robots.ts               /robots.txt
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx          Progress bar + top bar + chapter rail (client)
│   │   ├── chapters/
│   │   │   ├── Opening.tsx         00 — the claim
│   │   │   ├── Engineering.tsx     01 — gallery of featured projects
│   │   │   ├── Journey.tsx         02 — timeline, education, certification
│   │   │   ├── Toolkit.tsx         03 — typographic technology index
│   │   │   └── Closing.tsx         04 — contact and footer as one block
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx     Gallery card — cover, pain, stack, one link
│   │   │   ├── ProjectCover.tsx    Screenshot or artwork; never a diagram
│   │   │   ├── ProjectRow.tsx      Index row — the same project, built to be scanned
│   │   │   └── CaseStudy.tsx       The whole technical story, case-study page only
│   │   ├── covers/
│   │   │   └── ChatbotRatingGate.tsx      Original cover art, product's own palette
│   │   ├── diagrams/
│   │   │   ├── ChatbotArchitecture.tsx    Six-layer request path (case study only)
│   │   │   └── OmnifoodStylesheet.tsx     File split + breakpoints (case study only)
│   │   └── ui/
│   │       ├── Chapter.tsx         Chapter shell, label and RailDivider
│   │       ├── Callout.tsx         "What I'd defend" / "What I didn't solve"
│   │       ├── Reveal.tsx          Scroll reveal, sets data-shown (client)
│   │       ├── Container.tsx       Max-width and gutters
│   │       ├── Button.tsx          ButtonLink, 3 variants
│   │       ├── SocialRow.tsx       Icon links, skips empty hrefs
│   │       └── Tag.tsx             Technology chip
│   ├── content/
│   │   ├── site.ts                 Identity, hero, about, skills, experience, contact
│   │   ├── projects/
│   │   │   ├── index.ts            ← the registry: add a project here and nowhere else
│   │   │   ├── multi-turn-chatbot.ts
│   │   │   └── omnifood.ts
│   │   └── types.ts                SiteContent, Project, ProjectCover, FigureKind, …
│   └── lib/
│       ├── nav.ts                  Chapter definitions, shared by nav, rail and footer
│       └── utils.ts                cn()
├── public/
│   ├── resume.pdf
│   └── projects/
│       └── omnifood/
│           ├── cover.webp          754×471 capture of the live Netlify deployment
│           └── phone.webp          390×760 capture of the same page
├── portfolio-redesign-research-and-plan.md   Research and reasoning behind the design
├── CNAME                           GitHub Pages leftover; does not control the domain
└── package.json, next.config.ts, tsconfig.json, postcss.config.mjs, eslint.config.mjs
```

---

<div align="center"><img alt="Chapters" src="https://img.shields.io/badge/Chapters-8250DF?style=for-the-badge" /></div>

## Chapters

Chapter identifiers are defined once in `src/lib/nav.ts` and consumed by the navigation bar,
the desktop chapter rail and the footer, so the three can never drift apart.

| # | `id` | Chapter | Contents |
|:---|:---|:---|:---|
| `00` | `opening` | Opening | A claim rather than a job title, name, role, availability, location, three calls to action |
| `01` | `engineering` | Engineering | Two case studies — the centre of the site |
| `02` | `journey` | Journey | Statistics strip, brass-railed career timeline, education and certification as footnotes |
| `03` | `toolkit` | Toolkit | Typographic index; entries link to the case study that proves them |
| `04` | `contact` | Closing | Oversized mailto, link columns, baseline bar — contact and footer in one |

**Deliberate omissions.** There is no standalone "About" section — its content lives in the
opening and the timeline. Skills sit *after* the evidence, not before it: a capability list
asserted ahead of proof is noise, and the same list read after two case studies is a reference.

---

<div align="center"><img alt="Project Architecture" src="https://img.shields.io/badge/Project_Architecture-BF8700?style=for-the-badge" /></div>

## Project Architecture

Projects are published at two levels. This is the structural decision the site is built
around, and it exists for one reason: **the homepage has to stay the length of an
introduction no matter how many projects there are.**

Every case study used to be printed on the homepage in full. That read well at two projects
and would have been unreadable at six.

| Level | Route | Shows | Grows by |
|:---|:---|:---|:---|
| 1 — Gallery | `/` chapter 01 | The projects marked `featured`: the cover, the pain line, four stack chips, one link in | ~300 px per project |
| 1 — Index | `/projects` | Every project as a scannable row, grouped by `discipline` | ~210 px per project |
| 2 — Case study | `/projects/<slug>` | Cover art's subject in full: the architecture, screenshots, constraint, approach, what I'd defend, what I didn't solve, stack, prev/next | Its own page |

**Nothing assumes a project count.** The gallery renders whatever is `featured`
and picks its column count from how many that is — one, two, or three-up at
`lg` from three onwards. The index prints no tally beside a discipline, and no
copy anywhere says how many projects exist. A reader should learn about the
work, not about the size of the shelf.

**Measured at 1280 × 900**, against the previous single-page build:

| | Before | After |
|:---|---:|---:|
| Homepage height | 7,186 px (8.0 screens) | 5,573 px (6.2 screens) |
| Chapter 01 height | 2,908 px | 1,257 px |
| Cost of one more project on the homepage | ~1,330 px | ~300 px |

**Case study anatomy.** `/projects/<slug>` renders in the same fixed order every time:

```
breadcrumb: Engineering / Projects / title
NN — discipline
title
category · year · role
┃ the pain line                        ← largest type on the page after the title
live · source
───────────────────────────────────────
A — Architecture      the full diagram, centred, max 520 px
B — How it works      constraint, what it does, bullets traceable to source
C — Under questioning ┌──────────────────┬──────────────────┐
                      │ What I'd defend  │ What I didn't    │  ← equal weight
                      │                  │ solve            │
                      └──────────────────┴──────────────────┘
D — Stack             every chip, not just the first four
───────────────────────────────────────
← previous project              next project →
← all projects
```

**Adding a project** touches three things and no component:

1. Write `src/content/projects/<slug>.ts` — one typed `Project` object, with
   its own `cover` and, optionally, its `diagram`, `illustrations` and
   `screenshots`.
2. Register it in `src/content/projects/index.ts`.
3. Set `featured: true` if it belongs in the homepage gallery.

The route, the static params, the sitemap entry, the OG card, the index row, the prev/next
links and the printed numbering all follow from the registry.

**On filtering.** The index groups by `discipline` rather than offering filter controls. At
two projects a filter is a control that does nothing. Grouping reads correctly now and still
reads correctly at twenty, and `discipline` is already the field a filter would key on — so
adding one later is a UI change, not a data migration.

---

<div align="center"><img alt="Content Model" src="https://img.shields.io/badge/Content_Model-1A7F37?style=for-the-badge" /></div>

## Content Model

**No user-visible string is hardcoded in a component.** Identity, hero, about, skills,
experience and contact live in `src/content/site.ts`; each project lives in its own file
under `src/content/projects/`, registered in `src/content/projects/index.ts`.

Splitting them is what keeps rule 1 workable: rewriting a case study never opens the file
that holds the career timeline, and adding the tenth project never makes `site.ts` a
thousand lines long.

| Type | Purpose |
|:---|:---|
| `SiteContent` | Identity, hero, about, skills, experience, education, certifications, contact |
| `Project` | One case study |
| `ProjectCover` | The gallery cover — `image` (a real screenshot) or `art` (original artwork). Has no variant that can name a figure |
| `FigureKind` | A technical figure: an architecture diagram or further illustration. Case-study pages only |
| `ProjectImage` | A raster asset in `/public`, sized at rest |
| `SkillGroup` / `Skill` | A toolkit category; a `Skill` may carry the `slug` of the project that proves it |
| `ExperienceEntry` | One timeline row |
| `Education`, `Certification` | Timeline footnotes |
| `Social` | A profile link; entries with an empty `href` are skipped automatically |

**`Project` fields**

| Field | Required | Purpose |
|:---|:---|:---|
| `slug`, `title`, `category`, `year` | yes | Identity and heading. `slug` is also the URL and the SVG id namespace |
| `discipline` | yes | What *kind* of engineering it was. The card kicker, and the axis `/projects` groups by |
| `role` | yes | What was personally done — never "I built the whole thing" |
| `pain` | **yes** | The one-line problem, in plain English. Also the page description and the OG card body |
| `constraint` | no | What made it hard and shaped everything after |
| `description` | yes | What it is, in two sentences |
| `approach` | no | How it works; every bullet traceable to source |
| `defend` | no | The decision worth arguing for in review |
| `unsolved` | no | What was not solved |
| `cover` | **yes** | The gallery cover. Every project has one — it is the project's identity, and it is never the diagram |
| `diagram` | no | The architecture figure, case-study page only |
| `figureLabel` | no | What to call that figure's section. Defaults to `Architecture` |
| `illustrations` | no | Any further figures, case-study page only |
| `screenshots` | no | Captures of the running thing, case-study page only |
| `featured` | no | Lifts it into the homepage gallery — a selection, not the list |
| `tags`, `live`, `github` | — | Stack chips and outbound links. The card shows the first four tags, the case study all of them |

### Three content rules

1. **Every project needs a non-empty `pain`.** If a project cannot be reduced to one
   sentence of problem, it does not belong on the site. This rule has removed projects.
2. **Every case study carries an `unsolved`,** rendered with the same weight as `defend`.
3. **Nothing is claimed that the project's repository does not support.** Every bullet in a
   case study is traceable to real source in the repository it describes.

---

<div align="center"><img alt="Design Tokens" src="https://img.shields.io/badge/Design_Tokens-C9973F?style=for-the-badge" /></div>

## Design Tokens

Declared once in `src/app/globals.css` under Tailwind v4's `@theme`. There is no
`tailwind.config` file, and no hardcoded hex value appears in any component.

| Token | Value | Role |
|:---|:---|:---|
| `--color-bg` | `#0E1116` | Page ground — warm charcoal, not pure black |
| `--color-surface` | `#161B22` | Chapter panels |
| `--color-surface-raised` | `#1C222B` | Diagram nodes |
| `--color-surface-hover` | `#212832` | Hover state |
| `--color-border` | `#262D38` | Hairlines |
| `--color-border-hover` | `#333C4A` | Hover edge |
| `--color-fg` | `#E8EDF2` | Headings and primary text |
| `--color-muted` | `#919BA7` | Body copy |
| `--color-subtle` | `#6C7681` | Labels and metadata |
| `--color-accent` | `#C9973F` | Aged brass — **emphasis only** |
| `--color-accent-soft` | `#E0B765` | Brass highlight |
| `--color-accent-dim` | `#5A4420` | Brass borders and rails |
| `--color-link` | `#4FD1C5` | Teal — **interaction only** |

**The one rule that matters:** brass carries emphasis, teal carries interaction, and the two
are never swapped. Dark only — there is no light theme and no toggle.

**Custom utilities**

| Utility | Purpose |
|:---|:---|
| `.grain` | Inline-SVG fractal-noise overlay at 3.5% opacity; the only texture on the site |
| `.rail-divider` | Brass gradient hairline that chapters the scroll |
| `.text-ghost` / `.fill-ghost` | The closing word, set just above the background |
| `.wipe-in` | Hero phrase reveal via `clip-path` |
| `.draw` | Diagram stroke animation via `stroke-dashoffset` |

---

<div align="center"><img alt="Diagrams" src="https://img.shields.io/badge/Diagrams-336791?style=for-the-badge" /></div>

## Diagrams

**A cover is not a diagram, and a diagram is never a cover.** They answer different
questions. A cover answers *what is this*, in the half-second before someone decides to
click. A diagram answers *how is this built*, which nobody has asked yet at that moment.
Shrinking the second one down to serve as the first produces a thumbnail that is illegible
and uninformative at the same time.

The rule is enforced by the type system rather than by remembering it: `ProjectCover` has no
variant that can name a `FigureKind`.

### Covers

| Project | Kind | What it is |
|:---|:---|:---|
| Omnifood | `image` | A 754×471 capture of the live Netlify deployment, in browser chrome labelled with the real host |
| Multi-Turn AI Chatbot | `art` | `ChatbotRatingGate` — the evaluation panel that opens over the composer, drawn because the deployment is paused and there is nothing to capture |

**Covers carry the product's colours, not the site's** — the one documented exception to the
token rule. A screenshot arrives full of its own palette anyway, and cover art painted in
brass and charcoal would make every project look like the same project.

**Nothing in a cover is invented.** The chatbot artwork's verdicts are the CHECK constraints
on `feedback.correctness` and `feedback.length_type`; its rating is the 1–4 range the same
migration enforces; its model name is the route handler's default; its mark is redrawn from
the project's own `multiturn-mark.svg`. The message bodies are bars rather than text,
because putting words in the model's mouth would be making something up to fill a shape.

### Figures

| Component | Where | Shows |
|:---|:---|:---|
| `ChatbotArchitecture` | `/projects/multi-turn-chatbot` | Six layers: browser → `proxy.ts` session refresh → the four route groups → AI SDK `streamText` resolving `@ai-sdk/google` or `@ai-sdk/openai`-against-Ollama → the feedback gate → Postgres under RLS |
| `OmnifoodStylesheet` | `/projects/omnifood` | The 21 kB CSS split three ways by real byte count, and the five `em` breakpoints inside `queries.css` |

**Figures are drawn from source, and the numbers are counted.** Ten tables, twelve
migrations, twenty-one `CREATE POLICY` statements, `127.0.0.1:11434/v1`, 10,541 bytes of
`style.css` — each of those was read out of the repository, not recalled. Re-verify before
changing one.

**Figures never render on the homepage.** They are the reason the single-page layout grew by
~1,330 px per project.

**The two are deliberately different in kind**, because the work was. Omnifood has no
request path to draw, so it does not get boxes and arrows — its figure is its stylesheet,
and its section is called *The stylesheet* rather than *Architecture*, via `figureLabel`.
Forcing every project into the same figure is how portfolios end up with diagrams that mean
nothing.

**Both use a tall, narrow `viewBox`.** A wide diagram scaled to a 375 px screen renders its
labels at roughly 6 px, which is unreadable. A tall layout sits in the narrative sidebar on
desktop and stays legible on a phone — one component, no duplicated markup, no breakpoint
switching.

**Strokes draw in on scroll.** `Reveal` sets `data-shown="true"` when a block enters the
viewport, and a CSS rule animates `stroke-dashoffset` on any descendant `.draw`. Under
`prefers-reduced-motion` the final state renders immediately.

**Accessibility.** Each diagram is `role="img"` with an `aria-label` that describes the whole
system in prose, so a screen reader receives the architecture rather than a list of orphaned
text nodes.

---

<div align="center"><img alt="Motion" src="https://img.shields.io/badge/Motion-A371F7?style=for-the-badge" /></div>

## Motion

Four animations exist. Each has a job; anything beyond them was cut.

| # | Motion | Job | Cost |
|:---|:---|:---|:---|
| 1 | Hero phrase wipe | One memorable moment, 620 ms | CSS |
| 2 | Scroll reveals | Pace the page; fire once, never replay | `IntersectionObserver` |
| 3 | Diagram stroke draw | Lead the eye through the architecture | CSS |
| 4 | Reading progress bar | Spatial orientation | ~15 lines |

**Explicitly rejected:** custom cursors (break touch, hurt accessibility), magnetic buttons,
page-transition loaders (an artificial wait on a site whose point is speed), parallax
(motion-sickness trigger, poor on mobile) and smooth-scroll hijacking.

**Every motion is gated behind `prefers-reduced-motion`,** which renders final states with no
transform. A `<noscript>` rule forces all revealed content visible when JavaScript is
unavailable, so the page is fully readable without it.

---

<div align="center"><img alt="Prerequisites" src="https://img.shields.io/badge/Prerequisites-9A6700?style=for-the-badge" /></div>

## Prerequisites

| Requirement | Version / Note |
|:---|:---|
| Node.js | `^18.18.0 \|\| ^19.8.0 \|\| >=20.0.0` (Next.js 15 requirement) |
| npm | Ships with Node |
| Environment variables | **None.** There is no `.env` file and none is needed |
| Database | **None** |
| API keys | **None** |

---

<div align="center"><img alt="Installation" src="https://img.shields.io/badge/Installation-0B7285?style=for-the-badge" /></div>

## Installation

```bash
git clone git@github.com:tecnodeveloper/portfollio.git
cd portfollio
npm install
```

That is the whole setup. There is nothing to configure before the first run.

---

<div align="center"><img alt="Running the Project" src="https://img.shields.io/badge/Running_the_Project-116329?style=for-the-badge" /></div>

## Running the Project

```bash
npm run dev
# http://localhost:3000
```

> **Stop the dev server before running `npm run build`.**
> Building against a live `next dev` overwrites the dev server's chunks and leaves it serving
> hashes that no longer exist — the page goes blank and the console fills with 404s. This is
> not a bug in the site; it is two processes writing the same `.next` directory.

---

<div align="center"><img alt="Scripts" src="https://img.shields.io/badge/Scripts-4C4F56?style=for-the-badge" /></div>

## Scripts

```bash
npm run dev          # Development server on :3000
npm run build        # Production build (stop `npm run dev` first)
npm run start        # Serve the production build
npm run lint         # ESLint via next lint
npm run type-check   # tsc --noEmit
```

**There is no test suite.** No `npm test`, no unit tests, no Playwright. For a static page of
this size the verification loop is `type-check` + `lint` + `build` + a real browser pass at
1440 px and 375×812. Stating this plainly rather than implying coverage that does not exist.

---

<div align="center"><img alt="Routes" src="https://img.shields.io/badge/Routes-0969DA?style=for-the-badge" /></div>

## Routes

Every route is prerendered. `○` is static content; `●` is static HTML from
`generateStaticParams`.

| Route | | Output | Source |
|:---|:---|:---|:---|
| `/` | ○ | The page — five chapters, gallery in chapter 01 | `app/page.tsx` |
| `/projects` | ○ | The full index, grouped by discipline | `app/projects/page.tsx` |
| `/projects/multi-turn-chatbot` | ● | Case study | `app/projects/[slug]/page.tsx` |
| `/projects/omnifood` | ● | Case study | `app/projects/[slug]/page.tsx` |
| `/opengraph-image` | ○ | 1200×630 PNG social card | `app/opengraph-image.tsx` |
| `/projects/<slug>/opengraph-image` | ● | Per-case-study social card | `app/projects/[slug]/opengraph-image.tsx` |
| `/sitemap.xml` | ○ | Homepage, index and every project | `app/sitemap.ts` |
| `/robots.txt` | ○ | Robots directives | `app/robots.ts` |
| `/_not-found` | ○ | 404 | Next.js default |

Adding a project adds four of these rows and requires no change here: `generateStaticParams`
and `sitemap.ts` both read the registry.

**`dynamicParams = false`.** Every slug is known at build time, so an unknown one is a 404
rather than an attempted render.

**Navigation across routes.** `Navbar` and `Closing` take a `mode` prop. Off the homepage,
`mode="sub"` rewrites every chapter link to an absolute `/#id` and skips the chapter rail and
the section observer entirely — a rail that highlights nothing, on a page with no chapters,
is worse than no rail.

**Metadata.** `app/layout.tsx` sets a title template, canonical URL, Open Graph and Twitter
cards, and emits a `Person` JSON-LD block with `jobTitle`, `alumniOf`, `knowsAbout` derived
from the toolkit, and `sameAs` pointing at every profile. Each case study overrides the
canonical URL and description — the description is the `pain` line, which is already the one
sentence that says what the thing is for — and emits a `SoftwareSourceCode` JSON-LD block
carrying `codeRepository` and the author.

---

<div align="center"><img alt="Accessibility" src="https://img.shields.io/badge/Accessibility-1F883D?style=for-the-badge" /></div>

## Accessibility

| Area | Implementation |
|:---|:---|
| Landmarks | `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>` |
| Headings | Exactly one `h1`; levels never skip |
| Focus | 2 px teal ring at 3 px offset; never removed without a replacement |
| Skip link | Visually hidden until focused, first in the tab order |
| Icons | `aria-label` on icon-only controls, `aria-hidden` on decorative glyphs |
| Diagrams | `role="img"` with a full prose `aria-label` |
| Mobile menu | Traps focus, closes on `Escape`, restores focus to the trigger |
| Motion | Everything gated behind `prefers-reduced-motion` |
| No JavaScript | `<noscript>` rule forces revealed content visible |
| Colour | Never the only signal — active navigation also changes weight |

> **Structural note.** The mobile menu panel is a **sibling** of `<header>`, not a child. The
> header's `backdrop-filter` makes it the containing block for `position: fixed` descendants,
> which once collapsed the panel to zero height — the links rendered over the page with no
> background, but only after scrolling, because that is when the blur class is applied.

---

<div align="center"><img alt="Performance" src="https://img.shields.io/badge/Performance-9A6700?style=for-the-badge" /></div>

## Performance

| Metric | Value |
|:---|:---|
| Budget | ≤ 140 kB First Load JS |
| Current | **113 kB** |
| Page-specific JS | 10 kB |
| Shared chunks | 103 kB |
| Images | **0** — no `<img>` element anywhere |
| Client components | 2 of 23 source modules |
| Runtime network requests | None — fonts self-hosted, no analytics, no third-party scripts |

**How the budget is held:** server components by default, self-hosted fonts, inline SVG
instead of image assets, no animation library, and scroll progress written to the DOM rather
than through React state.


---


<div align="center"><img alt="For AI Agents" src="https://img.shields.io/badge/For_AI_Agents-24292F?style=for-the-badge" /></div>

## For AI Agents

A compact summary for agents working on this repository.

**What this is.** A statically prerendered portfolio: Next.js 15 App Router, TypeScript
strict, Tailwind v4 CSS-first tokens, all copy in typed content modules, hand-authored SVG
covers and figures, two client components, no database, no environment variables, no tests.

**Shape.** A chaptered homepage plus a two-level project structure — a gallery of featured
projects on `/`, a full index at `/projects`, and one statically generated case study per
project at `/projects/<slug>`. Projects are registered in `src/content/projects/index.ts`;
routes, sitemap entries, OG cards and numbering all derive from that array.

**JSON summary**

```json
{
  "name": "zainali-portfolio",
  "app": { "framework": "next", "version": "15.5.29", "router": "app", "lang": "typescript", "port": 3000, "root": "." },
  "rendering": { "mode": "static", "routes": 9, "client_components": ["Navbar", "Reveal"], "server_runtime": false },
  "styling": { "framework": "tailwind", "version": 4, "config_file": null, "tokens": "src/app/globals.css", "theme": "dark-only" },
  "fonts": { "display": "Fraunces", "body": "DM Sans", "mono": "JetBrains Mono", "loader": "next/font/google" },
  "content": { "site": "src/content/site.ts", "projects": "src/content/projects/index.ts", "types": "src/content/types.ts", "hardcoded_copy": false },
  "chapters": ["opening", "engineering", "journey", "toolkit", "contact"],
  "projects": { "registry": "src/content/projects/index.ts", "one_file_each": "src/content/projects/<slug>.ts", "route": "/projects/[slug]", "index_route": "/projects", "dynamic_params": false, "count_is_not_fixed": true },
  "visuals": { "covers": ["image", "art"], "figures": ["chatbot-architecture", "omnifood-stylesheet"], "cover_may_be_a_figure": false, "figures_on_homepage": false },
  "dependencies": { "runtime": 6, "animation_library": null, "image_component": null, "image_assets": 2 },
  "budget": { "first_load_js_kb": 140, "current_kb": 116 },
  "env": [],
  "tests": null
}
```

**Commands**

```bash
npm install && npm run dev   # app on :3000
npm run type-check           # tsc --noEmit
npm run lint                 # eslint
npm run build                # stop `npm run dev` first
```

**Invariants — do not break these**

- All copy comes from `src/content/site.ts` or `src/content/projects/<slug>.ts`. Never
  hardcode a user-visible string in a component, and never duplicate content across JSX.
- A project is registered in `src/content/projects/index.ts` and nowhere else. Adding one
  must not require editing a page, a route, the sitemap or a chapter component. If it does,
  the abstraction has leaked — fix that instead of editing the extra file.
- **A diagram is never a cover.** Cards get `cover`; `diagram`, `illustrations` and
  `screenshots` render only on `/projects/<slug>`. Do not add a `ProjectCover` variant that
  can name a `FigureKind`, and do not crop, resize or recolour a figure into a thumbnail.
- **Every project gets its own cover treatment.** A deployment that can be captured gets a
  screenshot of itself; one that cannot gets artwork drawn for it. Covers that all look
  alike are the failure this field exists to prevent.
- **Nothing in a cover or a figure is invented.** Labels, counts, enum values, ports and
  model names are read out of the project's repository. If the information is not there,
  ask — do not draw a plausible architecture.
- **Never print a project count**, in the gallery, the index, a lede or a heading. The
  number of projects is not fixed and is not the reader's business. The gallery derives its
  column count from `featuredProjects.length`; nothing else may depend on it.
- `Project.pain` is required and non-empty. A project without a one-line problem statement
  does not belong on the site.
- `defend` and `unsolved` render with identical visual weight. Do not demote `unsolved`.
- Never claim a technology, metric or capability the referenced repository does not support.
  If information is missing, leave a visible placeholder and ask.
- Colours come only from `@theme` tokens. No hardcoded hex in components — with one
  documented exception: cover art carries its own product's palette (see Diagrams).
- Brass (`--color-accent`) is emphasis. Teal (`--color-link`) is interaction. Never swap them.
- Server components by default. Add `"use client"` only where interactivity requires it, and
  measure First Load JS afterwards.
- Do not add an animation library. The four animations are CSS and must stay that way.
- The mobile menu panel stays a sibling of `<header>` — see Accessibility.
- Figures keep a tall, narrow `viewBox` and an `aria-label` describing the whole system in
  prose, with full-width boxes in a single column: two columns halves the height and renders
  `127.0.0.1:11434/v1` at about eight pixels on a phone.
- SVG ids must be namespaced when a component can render more than once in a document — ids
  are document-global, and the second instance points at the first one's marker.
- `Navbar` and `Closing` take `mode="sub"` off the homepage. A new route outside `/` must
  pass it, or its chapter links point at ids that are not on the page.
- Every new motion must be gated behind `prefers-reduced-motion`.
- Chapter identifiers live in `src/lib/nav.ts` only; the navbar, rail and footer all read them.
- Stop the dev server before `npm run build`.

---

<div align="center"><img alt="Credits" src="https://img.shields.io/badge/Credits-6E40C9?style=for-the-badge" /></div>

## Credits

Designed and built by **Zain Ali** — [`tecnodeveloper`](https://github.com/tecnodeveloper) ·
[LinkedIn](https://www.linkedin.com/in/recluzedev)

Built with Next.js, React, TypeScript and Tailwind CSS. Type set in Fraunces, DM Sans and
JetBrains Mono. Icons by Lucide.