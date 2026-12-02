# Portfolio Redesign — Research, Creative Direction & Implementation Blueprint

**Project:** recluzedev.me — Zain Ali's developer portfolio
**Prepared:** 2026-12-02
**Status:** Research and planning only. **No source files were modified.**
**Current commit:** `4d270c8` (main, clean tree)

---

## 0. Read this first

Three things in this report matter more than the rest. If you read nothing else:

1. **The brief's premise is partly wrong about your site.** It describes "gradient background, generic cards, and the usual Hero → About → Skills → Projects layout". Your site has no gradients and no generic cards — those were deliberately excluded. The information architecture criticism *is* fair and is the strongest reason to redesign. §4 separates the valid criticism from the inaccurate.

2. **The redesign goal conflicts with the goal this site was built for.** It was built for recall under a 20-second recruiter skim, at 112 kB, with everything defensible in an interview. "Interactive digital world" is a different brief with real costs. §5 lays out the conflict so you can decide it deliberately rather than discover it in phase 7.

3. **Your domain is still dead.** `recluzedev.me` has not resolved for at least eight days — no DNS records at all. Independent research in §3.3 keeps naming a memorable custom domain as a top factor in whether a portfolio gets remembered. **Fixing that is worth more than any redesign in this document**, and it costs an afternoon rather than three weeks.

---

## 1. Scope, method and limitations

### What I did

- Audited the live codebase at commit `4d270c8` (file inventory, dependencies, architecture).
- Opened **codedex.io** and **boot.dev** in a real browser, took screenshots, and read their computed styles directly (fonts, background colours, heading sizes). Observations in §3 are from that inspection, not recollection.
- Ran web research for award-winning portfolios and for evidence on what recruiters respond to.
- Re-checked DNS for `recluzedev.me`.

### What I did not do

- **No files were modified, deleted or refactored. No dependencies installed. No commits.** The only file created is this report, after confirming no file of that name existed.
- **No image generation.** I have no image-generation capability in this session, so this report contains no synthetic mockups. §12 gives written visual blueprints instead. See §16 for a better alternative: I can build the three directions as real, throwaway HTML pages you can open and compare — far more useful than pictures of a website.

### Honest limitations

- I inspected the reference sites' **public marketing pages only**. Their logged-in product experiences — where most of Boot.dev's actual gamification lives — are behind authentication, so my notes on that are inference from their marketing copy and are flagged as such.
- Awwwards search returned **listing pages rather than curated articles**, so I have winner names and dates but no editorial commentary. I have not independently opened each winner.
- Several "best portfolio" articles found are published by website builders with a commercial interest. Treated as opinion and labelled as such.

---

## 2. Existing portfolio audit

### 2.1 Stack as built

| Aspect | Current state |
|---|---|
| Framework | Next.js 15.5, **App Router** |
| Language | TypeScript, `strict` + `noUnusedLocals` + `noUnusedParameters` |
| Styling | Tailwind CSS v4, CSS-first `@theme` tokens in `globals.css` |
| Fonts | Geist Sans + Geist Mono, self-hosted via `next/font` |
| Icons | `lucide-react` |
| Motion | Hand-rolled `IntersectionObserver` + CSS transitions. **No animation library.** |
| Runtime deps | 7 total: `clsx`, `geist`, `lucide-react`, `next`, `react`, `react-dom`, `tailwind-merge` |
| Total source | **1,683 lines** across 23 files |
| Client components | **2** — `Navbar.tsx`, `Reveal.tsx`. Everything else is a server component. |
| First Load JS | **112 kB** |

### 2.2 Component inventory

```
src/
├── app/            layout · page · globals.css · opengraph-image · sitemap · robots
├── components/
│   ├── layout/     Navbar (214 lines — scroll state, active section, focus-trapped mobile menu)
│   ├── sections/   Hero · About · Skills · Projects · Experience · Contact
│   └── ui/         Container · Section · Reveal · Tag · Button · SocialRow
├── content/        site.ts (173 lines — all copy) · types.ts
└── lib/            utils.ts (cn) · nav.ts (shared nav links)
```

### 2.3 What must be preserved

Regardless of direction chosen, these are load-bearing and should survive:

- **`src/content/site.ts` as the single source of truth.** All copy and data, typed. No copy is hardcoded in JSX. This is the most valuable asset in the repo and should be carried forward verbatim.
- **The `pain` field rule.** Every project carries a required one-line problem statement in plain English. This rule is what removed three weak projects from the site. It is the single strongest content decision here.
- **Résumé at `public/resume.pdf`** and the download links.
- **SEO scaffolding** — `Person` JSON-LD with `sameAs`, sitemap, robots, build-time OG image.
- **Accessibility work** — semantic landmarks, one `h1`, focus rings, focus-trapped mobile menu, `prefers-reduced-motion` gating, `<noscript>` reveal fallback.
- **Honesty constraints.** The site claims only JavaScript, TypeScript, Python, Next.js, React, Tailwind, Node/Express, Flask, Supabase/Postgres, SQLite. No Laravel, no PHP as a skill. Two projects, both defensible.

### 2.4 Reusable as-is

`Container`, `Section`, `Tag`, `Button`, `SocialRow`, `cn()`, `nav.ts`, `types.ts`, and the entire `content/` layer. A redesign is a **presentation-layer change**; the data layer does not need to move.

### 2.5 What is genuinely weak

| Weakness | Severity | Note |
|---|---|---|
| **Conventional information architecture** | **High** | Hero → About → Skills → Projects → Experience → Contact is the default template order. This is the brief's strongest point. |
| **Projects are told, not shown** | **High** | Two text cards. No architecture diagram, no screenshot, no code, no demo. For an engineer, this is the biggest miss — §4.2. |
| **No visual identity beyond the palette** | Medium | Emerald-on-black with mono labels is tasteful but not *distinctive*. Many engineer portfolios look like this. |
| **Skills section is inert** | Medium | Five static tag cards. Correctly avoids proficiency bars, but adds nothing a reader couldn't infer from the projects. |
| **Thin on evidence** | Medium | GitHub Foundations cert and ECWoC are one-liners. No writing, no metrics, no artefacts. |
| **Hero says little** | Low–Medium | Name, one-line position, 40-word blurb. Correct and clear, but it does not *show* anything. |

---

## 3. Reference analysis

### 3.1 Codédex — https://www.codedex.io/

**Inspected directly, 2026-12-02.**

Measured facts:

| Property | Value |
|---|---|
| Body background | `rgb(2, 6, 23)` — `#020617` |
| Display font | **Press Start 2P** (8-bit pixel face) |
| Body font | **Mulish** |
| Third face | `PixelGridM` (custom) |

What's actually on the page:

- A **full-bleed illustrated pixel-art hero** — 16-bit RPG landscape with parallax mountains, animated clouds, grass, flowers, and a smiling CRT-monitor character. It fills the viewport.
- The words "Coding Adventure" are a **custom painted wordmark**, not type — gradient fill, outline, sparkles.
- A gold pixel-bordered **"Get started"** button as the single CTA.
- A promo bar with a **live scarcity meter** ("39/100 claimed") — gamification in the chrome.
- Course cards each carry a **distinct pixel-art biome illustration** (Python = forest, HTML = riverside ruins, SQL = purple cavern) plus metadata chips: `BEGINNER`, `CERTIFICATE`.

**Transferable lessons**

1. **Identity lives in illustration, not UI chrome.** Strip the art and Codédex is an ordinary dark card grid. The art *is* the brand.
2. **Differentiate repeated items by artwork, not layout.** Every course card has identical structure; the biome makes each memorable.
3. **Dual-font strategy** — a characterful display face used sparingly against a neutral, highly legible body face.
4. **Metadata as chips** — small, scannable, consistent.

**Honest caveat.** This identity is expensive. It rests on a commissioned pixel-art library maintained by a funded company. You do not have an illustrator. A pixel-art portfolio built from generated or stock art reads as *cheaper* than restraint — this is the central risk in Concept A, and §17 treats it as the top risk in the document.

### 3.2 Boot.dev — https://www.boot.dev/

**Inspected directly, 2026-12-02.**

| Property | Value |
|---|---|
| Body background | `rgb(37, 41, 54)` — `#252936` |
| Display font | **Arcuata** (serif) |
| Body font | **DM Sans** |
| `h1` | "Learn to code, but for real." — 48px serif, illuminated drop cap |

What's actually on the page:

- An **ornate metal-and-gem logo plaque** — the wordmark is a rendered object, not text.
- Serif headings throughout: *"Mediocrity doesn't cut it anymore"*, *"Pick a Learning Path"*, *"Meet Boots"*.
- A glowing **amber CTA** — `WRITE SOME CODE`, letterspaced uppercase, with *"(it takes 2 minutes)"* underneath reducing commitment anxiety.
- **A gilded horizontal rail dividing sections** — an ornamental brass band that chapters the page.
- Alternating dark surfaces with **subtle stone/marble texture** rather than one flat colour.
- A 2×3 benefit grid: gold line icon, bold claim, subordinate qualifier.
- **In-world demonstration** — the "Boots" mentor shown through an actual sample dialogue rather than a feature list.

**Transferable lessons**

1. **Serif display on dark reads as crafted and premium** and is rare in engineer portfolios — immediate differentiation at near-zero cost.
2. **The gilded rail is the single most stealable device here.** A textured divider turns a scroll into chapters.
3. **Texture over flat.** Subtle noise on alternating surfaces adds depth without imagery.
4. **Show, don't list.** The dialogue demo is worth more than a bullet list. Directly applicable to your projects.
5. **Reassurance next to the CTA** — "(it takes 2 minutes)" lowers the cost of clicking.

**Honest caveat.** Boot.dev's gamification — XP, streaks, achievements — lives inside the authenticated product, which I could not access. The marketing page itself is a well-typeset landing page, not a game. **Concept B should copy the typography and chaptering, not invent a fake XP system.**

### 3.3 Additional research

**Awwwards portfolio winners** — [portfolio category](https://www.awwwards.com/websites/website_category_portfolio/), [winner list](https://www.awwwards.com/inspiration_search/winner_category_portfolio/). Recent Developer Award / SOTD entries include Studio Namma (May 2026), ASTRODITHER by Robert Borghesi (May 2026), Juan Mora (May 2026), Adcker (May 2026), MERSI (Apr 2026), and Bruno Simon's long-standing portfolio. Common tooling tags: **Three.js, WebGL, Vite, Webflow**.

> **Important caveat.** Awwwards rewards *spectacle*, judged by designers. Its winners are frequently WebGL showpieces that take 4–8 seconds to become usable. That is a different success metric from "a recruiter understands you in twenty seconds". Treat Awwwards as a source of *technique*, not of *strategy*.

**What the hiring-side research says** — and note several of these sources are published by website builders with a commercial interest, so they are opinion, not evidence:

- A **memorable custom domain** is repeatedly named as a top factor. ([Codecademy](https://www.codecademy.com/resources/blog/software-developer-portfolio-tips), [CareerFoundry](https://careerfoundry.com/blog/web-development/software-engineer-portfolio))
- **Proof beats claims** — the portfolio is the evidence the résumé's claims are real.
- **Avoid proficiency bars**; group skills logically instead. *(Your site already does this.)*
- **~34% of recruiters first open portfolios on mobile.** ([Elementor](https://elementor.com/blog/best-web-developer-portfolio-examples/))
- **Few, well-explained projects beat many** — and the first write-up matters most. *(Your site already does this.)*
- Frequently cited exemplars: **Brittany Chiang** (brittanychiang.com), **Tania Rascia** (taniarascia.com) — Rascia's opens with a four-line career timeline, chef → junior dev → principal engineer.

**The uncomfortable finding:** three of the research's top recommendations — few well-explained projects, no proficiency bars, logical skill grouping — are things your current site already does correctly. The gap is **not** that your site breaks best practice. It is that best practice produces something competent and forgettable, and you want memorable.

---

## 4. What is actually wrong — and what isn't

### 4.1 Where the brief is inaccurate

The brief describes "another ordinary developer portfolio with a gradient background, generic cards". Checked against the code:

- **No gradients.** One radial emerald glow at ~6% opacity behind the hero. That is the only gradient in the stylesheet.
- **No generic cards.** Project cards lead with an oversized accent "pain line" carrying more visual weight than the tech tags — a deliberate, unusual choice.
- **Not an AI-template look.** No glassmorphism, no floating blobs, no proficiency bars, no logo wall, no typewriter effect. Each of those was explicitly rejected.

Pointing this out is not a defence of the status quo — it matters because **a redesign that "fixes" problems the site doesn't have will throw away decisions that were right.** Specifically at risk: the pain-line hierarchy, the no-proficiency-bars rule, the 112 kB budget, and the two-projects-only discipline.

### 4.2 Where the brief is correct

- **The IA is the default template order.** Hero → About → Skills → Projects → Experience → Contact is what every generator emits. This is the single best reason to redesign.
- **No distinctive identity.** Dark + single accent + mono labels is a *genre*, not an identity. Correct criticism.
- **Projects are told, not shown.** This is the most damaging gap. You are an engineer; your projects are described in prose a non-engineer could have written. There is no architecture diagram, no screenshot, no code, no interactive demo. **For a hiring engineer this is the difference between a claim and proof** — and the research in §3.3 is unanimous that proof is the point.
- **The site has no "moment".** The hover on "Let's talk" is the only one, and it's at the very bottom where most visitors never reach.

### 4.3 The honest diagnosis

> Your portfolio is **well-built and under-expressed**. The engineering is sound, the content discipline is unusually good, and the restraint is real. But restraint without a signature reads as *absence of personality* rather than *confidence*. The fix is not more effects. The fix is **one strong idea, executed thoroughly**, plus turning your projects from descriptions into demonstrations.

---

## 5. The strategic conflict you need to resolve

This site was built against an explicit brief, recorded in `SPEC.md`:

- Success = **recall**, not conversion.
- Survive a **20-second skim**.
- **112 kB** First Load JS, because ~34% of recruiters open on mobile data.
- **Everything defensible in an interview** — the rule that removed the HR Policy Assistant project, in your own words: *"I can't defend it."*

The redesign brief asks for an "interactive digital world". That is a legitimate goal, but it pulls against all four constraints:

| Current constraint | What the new brief implies |
|---|---|
| 112 kB First Load JS | GSAP ≈ 70 kB; Three.js ≈ 150 kB+; Lenis ≈ 15 kB |
| Usable in 2 seconds on mobile data | Illustrated/WebGL heroes commonly take 4–8 s |
| Every decision defensible | Custom shaders and physics you did not write |
| Restraint as the signature | Spectacle as the signature |

### The point that matters most

Your own rule was: **if you can't defend it, it doesn't ship.** That rule removed a project.

It applies with equal force to code. A portfolio built on a WebGL scene or a complex GSAP timeline you cannot explain is the *same liability* as a project you cannot defend — except now it is the first thing an interviewer sees, and the invitation to ask about it is the entire point of the site. You have told me, in your own words, that you know Next.js, Python and JavaScript. **Any direction chosen here must stay inside what you can explain line by line**, or it actively damages the thing it's meant to help.

This single constraint is why my recommendation in §8 is what it is.

---

## 6. Three creative directions

### CONCEPT A — "Cartridge" (Creative Coding Universe)

**Creative vision.** The portfolio as a retro software artefact — a boxed cartridge, a boot sequence, a CRT terminal. Not a game *about* you; a piece of software that has personality because it looks like it was built by someone who loves computers.

**Design philosophy.** Personality through *craft signals* — scanlines, phosphor glow, boot text, chunky borders — rather than through illustration you'd have to commission.

| Item | Direction |
|---|---|
| **Navigation** | Fixed bar styled as a CRT menu; active section marked with a `▸` caret rather than colour alone |
| **Hero** | A simulated boot sequence that types 4–5 lines (`> whoami`, `> role`, `> stack`) then settles into your name at full size. Completes in ≤1.2s, skippable on click, static final state under reduced motion |
| **Projects** | Each project as a "cartridge label" — bordered panel, title plate, the pain line as the tagline on the box |
| **About** | Terminal session: a prompt, your answer, scrollback |
| **Skills** | A "loadout" panel — categories as equipment slots |
| **Experience** | A changelog: `v1.0 — TechInnSolutions`, `v1.1 — Nexl Tech` |
| **Contact** | Boot-style `CONNECTION READY` panel with the mailto |
| **Motion** | Typing, scanline shimmer, cursor blink. CSS-only |
| **Mobile** | Fully intact — all effects are CSS, no canvas |

**Advantages.** Genuinely distinctive. Cheap to build. No illustration needed. Reads as *engineer with taste*.
**Disadvantages.** Retro-terminal is itself a crowded genre. Risks reading as gimmick if the content underneath is thin. Typing animations delay reading — the exact opposite of a 20-second skim.
**Complexity.** Low–Medium. ~5–8 kB of extra CSS/JS.

---

### CONCEPT B — "Field Notes" (Gamified Developer Experience, honestly interpreted)

**Creative vision.** Not XP bars — a **worked engineering logbook**. The site is structured as a series of problems you encountered, what you tried, what broke, and what you concluded. The "game" is the reader following your reasoning.

**Design philosophy.** Boot.dev's real lesson was *serif display + chaptering + show-don't-list*, not points. Applied properly this is the direction that makes you look most like a working engineer.

| Item | Direction |
|---|---|
| **Navigation** | Chapter-based — a slim left rail on desktop showing the chapter you're in, like a documentation site |
| **Hero** | Large serif statement of the *problem you find interesting*, not your job title. Your own line is the best copy on the site: *"LLM-as-judge is cheap and I did not trust it."* Name and role sit beneath it |
| **Projects** | **Full case studies.** Problem → constraint → approach → what I'd defend → what I did not solve. An inline architecture diagram (hand-authored SVG). Your retrieval-evaluation admission becomes a *strength*, because almost no junior admits one |
| **About** | A short career timeline — chef-to-engineer style, per Tania Rascia: *student → TechInnSolutions → Nexl Tech → teaching Python* |
| **Skills** | Folded into case studies — each tech appears attached to the problem it solved. A compact reference list at the end |
| **Experience** | Chaptered timeline with a gilded-rail divider between entries |
| **Contact** | Keep the oversized "Let's talk" — it already works |
| **Motion** | Chapter transitions, rail progress indicator, diagram draw-on-scroll. Modest |
| **Mobile** | Rail becomes a top progress bar; case studies stack |

**Advantages.** Plays directly to your actual strength — your LinkedIn "About" is genuinely well-written. Turns projects from claims into proof (§4.2's biggest gap). Nothing here requires skill you lack. Most defensible in interview; arguably *generates* good interview questions.
**Disadvantages.** Demands real writing. Longer page; needs excellent typography to carry it. Less immediately "wow" in a screenshot.
**Complexity.** Medium — the work is writing and SVG diagrams, not engineering.

---

### CONCEPT C — "Ink & Signal" (Premium Digital Studio)

**Creative vision.** A warm, light, editorial publication. Deliberately contrarian: in a field where every engineer portfolio is dark, **a beautifully set light page is the most differentiating choice available.**

**Design philosophy.** Confidence through typography and whitespace. No effects to hide behind.

| Item | Direction |
|---|---|
| **Navigation** | Minimal top-left wordmark; section index appears on scroll as a thin right-edge marker |
| **Hero** | Oversized serif name, generous margins, one line of role, one line of blurb. No animation on load |
| **Projects** | Magazine spreads — asymmetric two-column, large numeral, pull-quoted pain line, generous leading |
| **About** | Two-column editorial text with a drop cap |
| **Skills** | A typographic index — a set list, not cards |
| **Experience** | A ruled table, like a printed CV done beautifully |
| **Contact** | Full-bleed closing statement |
| **Motion** | Almost none — measured fades only |
| **Mobile** | Excellent by nature; editorial layouts degrade gracefully |

**Advantages.** Most "premium". Cheapest to build well. Best performance and accessibility. Light palette is genuinely rare in this field. Ages best.
**Disadvantages.** Least "interactive" — directly contradicts the brief's stated want. Unforgiving: with mediocre typography it looks unfinished. Light themes read as less "engineer-coded" to some audiences.
**Complexity.** Low.

---

## 7. Concept comparison

| | A — Cartridge | B — Field Notes | C — Ink & Signal |
|---|---|---|---|
| Distinctiveness | High | Medium-High | High |
| Fixes "told not shown" | No | **Yes** | Partly |
| Interview-defensible | Yes | **Strongest** | Yes |
| Build complexity | Low-Med | Medium | Low |
| Perf risk | Low | Low | **Lowest** |
| Mobile | Good | Good | **Best** |
| Matches brief's "interactive" want | Medium | Medium | Low |
| Risk of looking gimmicky | **High** | Low | Low |
| Work is mostly… | CSS | **Writing** | Typography |

---

## 8. Recommendation

**Concept B as the spine, Concept C's typography as the surface, one borrowed moment from Concept A.**

Concretely:

1. **Restructure around case studies** (B). This is the highest-value change in the document, because it fixes the one gap that genuinely costs you interviews: your projects are claims, not proof.
2. **Adopt serif display typography on a dark ground** (B/C). Rare in engineer portfolios, costs nothing, immediately distinctive.
3. **Steal Boot.dev's gilded rail** — a textured divider that chapters the scroll.
4. **Keep exactly one piece of theatre** (A): a single, fast, skippable moment in the hero. One moment is memorable; five are noise.
5. **Keep every content rule from the current site** — pain lines, two defensible projects, no proficiency bars, honest skill claims.
6. **Keep the performance discipline.** Target ≤140 kB. That allows serif webfonts and SVG diagrams, and still rules out GSAP + Three.js + Lenis.

**Why not A as the lead?** Retro-terminal is a crowded genre with a high gimmick risk, and typing animations fight the 20-second skim.

**Why not C as the lead?** It is the most beautiful and the least responsive to your actual problem. Making a page prettier does not turn a claim into proof.

**Why B wins.** It is the only direction whose main cost is *writing you have already demonstrated you can do* — your LinkedIn "About" and that FYP post are better than most junior engineers' writing. It converts your weakest section into your strongest asset, and every part is something you can explain in an interview.

---

## 9. Colour palettes

### Palette 1 — "Forge" *(recommended, pairs with Concept B)*

Dark, warm, brass accent. Distinct from the current emerald without abandoning dark.

| Role | Hex |
|---|---|
| Primary background | `#0E1116` |
| Secondary background | `#161B22` |
| Surface | `#1C222B` |
| Primary text | `#E8EDF2` |
| Secondary text | `#919BA7` |
| Accent | `#C9973F` (aged brass) |
| Interactive | `#4FD1C5` (teal — links/hover only) |
| Border | `#262D38` |

Contrast: secondary text on primary bg ≈ 5.4:1; brass on primary bg ≈ 7.1:1. Both pass AA.

### Palette 2 — "Cartridge" *(pairs with Concept A)*

| Role | Hex |
|---|---|
| Primary background | `#12101B` |
| Secondary background | `#1C1930` |
| Surface | `#241F3C` |
| Primary text | `#F4F1EA` |
| Secondary text | `#A49FBC` |
| Accent | `#FFD166` (arcade amber) |
| Interactive | `#FF6B9D` (magenta) |
| Border | `#2E2A47` |

### Palette 3 — "Ink & Signal" *(pairs with Concept C — light)*

| Role | Hex |
|---|---|
| Primary background | `#F5F2EC` (warm paper) |
| Secondary background | `#EAE5DB` |
| Surface | `#FFFFFF` |
| Primary text | `#15141A` |
| Secondary text | `#5C5852` |
| Accent | `#C2410C` (burnt orange) |
| Interactive | `#1E3A8A` (ink blue) |
| Border | `#D8D2C6` |

---

## 10. Typography

All faces below are free and self-hostable via `next/font`, so none costs a third-party request.

| Concept | Display | Body | Mono |
|---|---|---|---|
| A — Cartridge | **Pixelify Sans** (accents only) + **Space Grotesk** | Inter | JetBrains Mono |
| **B — Field Notes** | **Fraunces** (variable serif, optical sizing) | **DM Sans** | **JetBrains Mono** |
| C — Ink & Signal | **Instrument Serif** | **Inter Tight** | IBM Plex Mono |

**Recommended (B):** Fraunces for display, DM Sans for body, JetBrains Mono for labels, code and metadata.

Fraunces is the key choice. Its optical-size and `WONK` axes let headlines carry real character at large sizes while staying sober at small ones — exactly the Boot.dev effect, from an open font. Budget ~45 kB for two weights subset to Latin.

**Scale** (unchanged in structure from current — it works):

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Hero statement | `clamp(2.25rem, 6vw, 4.5rem)` | 600 | `-0.02em` |
| Chapter heading | `clamp(1.75rem, 4vw, 2.75rem)` | 600 | `-0.015em` |
| Case-study title | `1.5rem` | 500 | `-0.01em` |
| Body | `1.0625rem` | 400 | leading 1.75 |
| Mono label | `0.75rem` | 500 | `0.15em` upper |

---

## 11. Proposed information architecture

The key change: **projects move from one section among six to the spine of the page.**

```
┌─ 00  OPENING ─────────────────────────────────────┐
│  The problem you find interesting, set large.     │
│  Name + role beneath. Status. Résumé. One moment. │
└───────────────────────────────────────────────────┘
          ══ gilded rail ══
┌─ 01  CASE STUDY — Multi-Turn AI Chatbot ──────────┐
│  Pain → constraint → architecture (SVG) →         │
│  what I'd defend → what I did not solve → stack   │
└───────────────────────────────────────────────────┘
          ══ gilded rail ══
┌─ 02  CASE STUDY — Price Watchdog ─────────────────┐
└───────────────────────────────────────────────────┘
          ══ gilded rail ══
┌─ 03  THE ROUTE HERE ──────────────────────────────┐
│  Timeline: TechInnSolutions → Nexl Tech →         │
│  teaching Python. Education + cert as footnotes.  │
└───────────────────────────────────────────────────┘
┌─ 04  WHAT I REACH FOR ────────────────────────────┐
│  Compact typographic index, grouped. No bars.     │
└───────────────────────────────────────────────────┘
┌─ 05  CLOSING ─────────────────────────────────────┐
│  Keep the oversized "Let's talk" — it works.      │
└───────────────────────────────────────────────────┘
```

**What changed and why**

- **"About" is gone as a section.** Its content moves into the opening and the timeline. A standalone "Who I am" is the most skipped block on any portfolio.
- **Skills demoted and moved after the evidence.** Skills asserted before proof are noise; after two case studies they're a reference.
- **Projects promoted to chapters** with numbers, dividers and their own headings.
- **Experience reframed as "The Route Here"** — narrative, not a CV table.

---

## 12. Visual blueprint (recommended direction)

### 00 — Opening

- **Sees:** Near-black `#0E1116`. A large Fraunces statement, 3–6 words per line, ~2 lines. Beneath, in mono: `ZAIN ALI — BACKEND ENGINEER WHO SHIPS AI FEATURES`. Below that: availability dot, location, résumé download, email.
- **Background:** Flat, with a 2% noise overlay. No gradient, no illustration.
- **The one moment:** On load, the statement's key phrase is briefly masked and wipes in left-to-right over ~500 ms. Once per session (`sessionStorage`), skipped entirely under `prefers-reduced-motion`. Nothing else on the page animates on load.
- **Scroll:** A brass rail begins at the bottom edge, drawing downward as you scroll — the page's progress indicator.
- **Mobile:** Statement drops to `clamp` floor; metadata stacks; wipe still runs (CSS only).

### 01/02 — Case studies

- **Sees:** A chapter number in brass mono (`01`), the project name in Fraunces, then the **pain line as a pull quote** — large, brass, with a left rule. Carried over from the current site, where it already works.
- **Then:** two columns on desktop — narrative left, a **hand-authored SVG architecture diagram** right (for the chatbot: client → Edge route → provider adapter → {Gemini | Ollama} → Postgres/RLS → analytics).
- **Then:** a `WHAT I'D DEFEND` block — brass left border — carrying the forced-rating argument.
- **Then:** a `WHAT I DIDN'T SOLVE` block, deliberately styled identically. The retrieval-evaluation admission goes here.
- **Then:** stack chips, live demo, code links.
- **Scroll:** Diagram strokes draw in over ~600 ms on first view. Final state rendered if reduced-motion.
- **Mobile:** Diagram moves above the narrative, scaled to width; no horizontal scroll.

### 03 — The Route Here

Brass-railed vertical timeline. Each entry: role, org, dates in mono, two lines of substance. Present roles get a live dot. Education and the GitHub Foundations cert close it as two quiet footnotes.

### 04 — What I Reach For

Typographic index: a mono category label, then a comma-separated set list in body type. Five groups, no cards, no icons, no bars.

### 05 — Closing

Unchanged from current — the oversized SVG "Let's talk" that fills the container exactly and lights to accent on hover, over the 12-column footer grid. It is the best thing on the site today.

---

## 13. Motion & interaction strategy

**Principle: four motions total, each with a job. Anything beyond is decoration and gets cut.**

| # | Motion | Job | Cost |
|---|---|---|---|
| 1 | Hero phrase wipe | One memorable moment | CSS, ~0 kB |
| 2 | Scroll reveals (existing) | Pace the page | Existing `Reveal`, 0 kB |
| 3 | Diagram draw-on-scroll | Direct attention through architecture | CSS `stroke-dashoffset`, ~0 kB |
| 4 | Brass rail progress | Spatial orientation | ~15 lines JS |

**Library verdict: none.**

- **GSAP (~70 kB)** — nothing above needs it. Would consume half the performance budget.
- **Three.js (~150 kB+)** — not justifiable, and you could not defend the shader code.
- **Lenis / smooth scroll (~15 kB)** — actively harmful. It hijacks native scrolling, commonly breaks on trackpads, and is a known accessibility complaint.
- **Motion / Framer Motion (~50 kB)** — already removed once from this project for exactly this reason; re-adding it for four CSS-capable animations would repeat a mistake we measured.

**Explicitly rejected:** custom cursor (breaks touch, hurts a11y, adds nothing), magnetic buttons (fine on an agency site, fidgety here), page-transition loaders (an artificial wait on a site whose whole point is speed), parallax (motion-sickness trigger, poor mobile).

**Non-negotiable:** every motion gated behind `prefers-reduced-motion`, final state rendered when reduced, and the `<noscript>` fallback preserved.

---

## 14. Responsive strategy

| Range | Behaviour |
|---|---|
| < 640px | Single column. Diagrams above narrative, width-constrained. Rail becomes a 2px top progress bar. Hero at clamp floor. |
| 640–1023px | Two-column case-study text; diagram still full-width. Nav collapsed below 768px. |
| ≥ 1024px | Narrative/diagram split. Left chapter rail appears. |
| ≥ 1280px | Container caps at 1100px. |

Verify at 375, 390, 768, 1024, 1440. **Diagrams are the main risk** — SVG with a `viewBox` and no fixed width, as with the existing "Let's talk" headline, which already solves exactly this problem.

---

## 15. Technical architecture

### Proposed structure

```
src/
├── app/                  layout · page · globals.css · opengraph-image · sitemap · robots
├── components/
│   ├── layout/           Navbar · ChapterRail (new)
│   ├── chapters/         Opening · CaseStudy · Route · Toolkit · Closing
│   ├── diagrams/         ChatbotArchitecture.tsx · WatchdogFlow.tsx   (hand-authored SVG)
│   └── ui/               Container · Chapter · Reveal · Tag · Button · SocialRow · PullQuote (new) · Rail (new)
├── content/              site.ts (extended) · types.ts
└── lib/                  utils.ts · nav.ts
```

### Content model extension

`Project` gains four optional fields — **additive, nothing removed**:

```ts
interface Project {
  // ... existing: slug, title, category, pain, description, tags, live, github
  constraint?: string;      // what made it hard
  defend?: string;          // "what I'd defend in a code review"
  unsolved?: string;        // what you did not solve — the credibility multiplier
  diagram?: "chatbot" | "watchdog";
}
```

`unsolved` is the highest-leverage field in this plan. Almost no junior portfolio admits a limitation. Yours already has one worth printing.

### Dependencies

**Add: none.** Everything above is achievable with the current seven runtime dependencies plus two `next/font` families. If a diagram later proves unmaintainable by hand, reconsider — but hand-authored SVG for two diagrams is a few hundred lines and fully defensible.

**Budget:** ≤140 kB First Load JS (from 112 kB; the delta is webfonts).

---

## 16. Deliverable gap — and what I suggest instead

The brief asks for visual mockups. **I have no image-generation capability in this session**, so I have not produced any, and I have not invented descriptions of images that don't exist.

The better substitute, and the one the brief's own closing advice points at: **let me build the three directions as three real, standalone HTML pages** in the scratchpad — not in your project, not touching any source file. You open them side by side in a browser, at desktop and phone width, and pick one. Real type, real colour, real motion, real responsive behaviour — strictly more informative than a picture, and nothing to clean up afterwards if you hate all three.

---

## 17. Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | **Redesign discards what was right** — pain lines, two-project discipline, honest skill claims | Medium | **High** | §2.3 is the preservation list. Treat it as a contract. |
| 2 | **Case studies never get written** — the plan stalls at phase 5 with the old site half-replaced | **High** | **High** | Write both case studies as plain Markdown *before* any code. If the writing doesn't happen, stop — don't ship a half-redesign. |
| 3 | **Style claims skill you don't have** — pixel art you didn't draw, shaders you can't explain | Medium | **High** | Recommendation deliberately stays within hand-written CSS/SVG. |
| 4 | Performance regression from webfonts + SVG | Medium | Medium | Budget ≤140 kB; subset fonts; measure each phase. |
| 5 | Serif-on-dark renders thin on Windows | Medium | Low | Test Fraunces at weight 500+; avoid sub-16px serif. |
| 6 | **Effort spent here while the domain stays dead** | **High** | **High** | Fix DNS first. §0. |

---

## 18. Implementation roadmap

Phases 0 and 1 are prerequisites. **If phase 1 does not happen, do not start phase 2.**

| Phase | Work | Files | Complexity | Done when |
|---|---|---|---|---|
| **0** | **Fix `recluzedev.me`** — registrar check, Vercel domain, DNS | none | Low | `curl -sI https://recluzedev.me` → 200 |
| **1** | **Write both case studies as Markdown** — pain, constraint, approach, defend, unsolved | scratch | Medium | Two drafts you'd defend out loud |
| 2 | Design system — Palette 1 tokens, Fraunces + DM Sans, `Rail`, `PullQuote` | `globals.css`, `ui/` | Low | Tokens render; contrast verified |
| 3 | Opening chapter + the one moment | `chapters/Opening.tsx` | Low | Wipe runs once, skipped under reduced-motion |
| 4 | `CaseStudy` component + content model extension | `chapters/`, `content/` | Medium | Both render from `site.ts` |
| 5 | **Architecture diagrams (SVG)** | `diagrams/` | **Medium-High** | Legible at 375px, no overflow |
| 6 | Route Here + Toolkit | `chapters/` | Low | — |
| 7 | Chapter rail + nav rework | `layout/` | Medium | Keyboard reachable; focus trap intact |
| 8 | Closing — port existing footer unchanged | `chapters/Closing.tsx` | Low | Visually identical to today |
| 9 | Responsive pass | all | Medium | Verified at 5 widths |
| 10 | A11y + perf + SEO audit | all | Medium | ≤140 kB; axe clean; Lighthouse ≥95 |

**Testing each phase:** `npm run build` + `tsc --noEmit` + `npm run lint` clean, and a real browser pass at 1280 and 375. Stop the dev server before building — running `next build` against a live `next dev` corrupts `.next`, which already cost us a debugging cycle in this project.

---

## 19. Final recommendation

1. **Fix the domain this week.** Nothing in this document matters while `recluzedev.me` returns nothing.
2. **Commit to Concept B** — case studies as the spine, serif-on-dark, brass accent, four motions, no new dependencies.
3. **Write the two case studies before writing any code.** This plan lives or dies there. The writing is the product; the design is the frame.
4. **Protect §2.3.** The current site got real things right. A redesign that loses them is a downgrade wearing better typography.
5. **Next step:** say the word and I'll build the three directions as standalone HTML pages you can open and compare, then implement only the one you pick.

### What I need from you before implementation

- Approval of a direction (B, or a different one).
- Palette confirmation (1 — "Forge", or another).
- **The honest answer on the AI/Skills gap** still open in `SPEC.md`: the hero says "ships AI features", Skills claims no LLM tooling. Case studies make this more visible, not less.
- Whether `recluzedev.me` is still registered.

---

### Sources

- [Codédex](https://www.codedex.io/) — inspected directly, 2026-12-02
- [Boot.dev](https://www.boot.dev/) — inspected directly, 2026-12-02
- [Awwwards — portfolio category](https://www.awwwards.com/websites/website_category_portfolio/)
- [Awwwards — portfolio winners](https://www.awwwards.com/inspiration_search/winner_category_portfolio/)
- [Codecademy — software developer portfolio tips](https://www.codecademy.com/resources/blog/software-developer-portfolio-tips)
- [CareerFoundry — software engineer portfolio guide](https://careerfoundry.com/blog/web-development/software-engineer-portfolio)
- [Elementor — web developer portfolio examples](https://elementor.com/blog/best-web-developer-portfolio-examples/)
- [DEV — best developer portfolio examples 2026](https://dev.to/_d7eb1c1703182e3ce1782/best-developer-portfolio-examples-2026-2d8m)

*Builder-published sources above have a commercial interest in portfolio tooling and are treated as opinion, not evidence.*
