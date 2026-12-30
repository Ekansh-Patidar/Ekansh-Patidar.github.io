# Design notes

These notes explain why the site looks and works the way it does. To change the site, see [README.md](README.md).

## 1. What I studied first

I read the source of six well-known open-source portfolios before changing anything. For each I noted what to borrow and what to avoid.

| Repo | Borrowed | Avoided |
|---|---|---|
| **bchiang7/v4** | All colours and sizes defined once as CSS custom properties. A small type scale. Featured projects as large cards and the rest in a compact grid. | Gatsby and GraphQL for a one-page site. |
| **leerob/site** | Prose held to about 60–70 characters a line. Long-form pages kept quiet so the writing carries them. | Next.js, which needs a server-side build. |
| **ryanfitzgerald/devportfolio** | One config file holds all content. Cards that are plain content, with no tricks. | Template defaults that would make the site look generic. |
| **soumyajit4419/Portfolio** | Nothing structural. | A heavy dependency tree (particles, typewriter, bootstrap, several animation libraries) for effects that cost load time and add little meaning. |
| **mldangelo/personal-site** | Content kept in data files, separate from layout. A print stylesheet. Automated checks before publishing. | A full React/Next toolchain. |
| **vivek9patel/vivek9patel.github.io** | One strong visual concept carried through the whole site. | A concept so strong (a fake desktop OS) that it gets in the way of reading. |

Rules I took from this:
- One concept: space, made colourful.
- Content lives in data files.
- Featured work is separate from everything else.
- Tokens are defined once.
- No dependency that doesn't pay for itself.

## 2. Visual direction

**Theme.** The old site was black, white and orbits. The new one keeps the orbits but moves into a nebula.
- The base is deep indigo (`#0c0a1a`), not pure black, so the colour has somewhere to sit.
- Four soft radial "nebula" gradients sit behind the page, fixed, so they shift as you scroll.

**Category colours.** Each project category has its own accent, so colour carries meaning:

| Category | Accent |
|---|---|
| Case Studies & Research (product) | amber → coral |
| AI & ML | violet → magenta |
| Data & Analytics | cyan → teal |
| Engineering | blue |

A card, filter or chip sets `data-accent` and inherits `--accent` / `--accent-2`. This is also how the skill groups and achievement cards pick up their colour.

**Light theme.** This is a warm off-white (`#faf6ef`), not a plain inversion. The accents are darkened per theme so they keep AA contrast.

**Theme choice.**
- Dark is the default.
- The site follows the system setting until the visitor uses the toggle. After that the choice is saved in `localStorage`.
- A tiny inline script in `<head>` applies the theme before first paint, so there is no flash.

**Type.**
- Bricolage Grotesque (display) is a characterful grotesque with an optical-size axis, so large headings tighten while small ones stay open.
- Inter (body) is a neutral, highly legible face for reading.
- Both are variable, latin-subset WOFF2 files, self-hosted, about 126 KB together.
- Display sizes use `clamp()` so headings scale smoothly from 360 px to desktop.

**Motion.** Each moving thing has a job:
- The starfield gives depth, with an occasional shooting star.
- The hero orbit and the drifting moons carry the identity.
- A short fade-up as sections enter the screen gives pacing.

Under `prefers-reduced-motion` all of it stops:
- The starfield draws one static frame, with no shooting stars.
- The orbit's SMIL animation is paused.
- Moon drift and reveals are skipped.

The starfield also pauses when the tab is hidden.

### Making the space theme read at a glance

The first redesign used a starfield, faint nebula blobs and a small orbit. That read as "dark tech site", not space. A second survey of space-themed portfolios found the same split:
- sites that rely on a starfield alone read as generic (Naresh-Khatri/3d-portfolio);
- sites that read as space show a recognisable celestial object up front: a black-hole arc (sanidhyy/space-portfolio), a 3D Earth (adrianhajdin/project_3D_developer_portfolio), or one ringed-planet illustration (ttomczak3/Milky-Way).

The heavy versions (Three.js, GLTF models, video backgrounds) were ruled out. These devices give the same read with CSS, SVG and a 2D canvas:

| Device | Where | How |
|---|---|---|
| Planet horizon | Bottom of the hero | One very wide circle with only its top arc showing, a lit rim and layered `box-shadow` atmosphere, faded out with a mask |
| Real moons | Behind the avatar, and drifting at the page edges | The moon photos from the original site, cut into transparent WebP discs (about 80 KB for all four). They tie the redesign to the first version of the site. |
| Shaded planets | On the hero orbits | Radial-gradient spheres lit from the top-left; one has a ring |
| Ringed-planet glyph | Every section label | A tiny SVG that replaces the plain line |
| Constellations | Hero (Cassiopeia), contact panel (Big Dipper) | Inline SVG: thin lines and glowing points |
| Milky Way band | Behind everything | Drawn once on its own static canvas: a diagonal haze plus a dense river of faint stars |
| Star glints and shooting stars | Starfield | Pre-rendered four-point sprites for the brightest stars; a meteor every 3.5–9.5 seconds |
| Dashed orbit arcs | Behind section headings | A faint dashed ellipse with one small planet |

Copy carries the theme quietly. Labels stay plain, with a small italic sub-label: "Selected work · *Missions*", "Experience · *Flight log*", "Contact · *Open a channel*". The footer reads "Back to orbit ↑".

Body text never sits on a glow. Scenery is behind content (`z-index: -1`), the edge moons sit in the page gutters and are hidden below 760 px, and axe still reports no contrast issues in either theme.

**Rendering cost.** The Milky Way band is static. Glints are sprites, so no gradient is built per frame. The canvas is capped at 1.5× pixel density and redraws at about 30 fps. No SVG filters animate.

## 3. Information architecture

Order on the home page:
1. **Hero.** Both tracks (Product, AI), the greeting, a short personal intro, availability with locations, and the resume and work buttons. The tracks and availability are above the fold at 360 × 780.
2. **Currently.** Five short facts: studying, the internship just finished, latest ship, recent competition, GATE.
3. **Selected work.** Four featured cards, then "More projects": the other nine in a filterable grid.
4. Experience, Achievements, Skills, About (with education), Contact.

**Featured cards** lead with the *problem* as a headline (the challenge title), then the result as a large number, then the one-sentence outcome.
- This answers "what was hard, and what happened" before "what tools".
- Each links to a case study at `p/<slug>.html`, structured as Problem → What I did → Decisions → Result → Stack → Links.
- Sitechat adds "How I tested it", because the evaluation is the point of that project.

**What was removed:**
- the project modal (a case study is now a real page with its own URL);
- the emoji faces;
- the "needy" hover copy;
- the planet-per-project 3D scene (the orbit is now decoration in the hero only).

The modal hid content from crawlers and couldn't be linked to. The 3D scene made projects hard to scan.

**Filters** are plain `<button aria-pressed>` elements. They hide cards with the `hidden` attribute. Without JavaScript the filters don't show and every card is visible.

## 4. Headline

The hero first said "I write the PRD and build the AI." It was accurate, but it read as a pitch. The opening line should welcome a visitor and say who they're meeting before saying what he does. So the hero now opens with:

> **Hi, I'm Ekansh.**
> *Welcome to my little corner of the universe.*

The second line also sets up the space theme. The intro under it is personal rather than technical: understanding people first and building second, the M.Tech, and an invitation to say hi. The role detail moved to the Product / AI track chips above the headline, and the facts sit in the "Currently" strip just below.

Earlier options, for the record:
- "Product decisions, backed by evidence."
- "I write the PRD and build the AI." (used in the first redesign)
- "Research that gets adopted, and AI that's measured."

## 5. Build: why a tiny generator instead of Babel or Vite

The old site shipped React, in-browser Babel and the Tailwind CDN, and compiled JSX in the visitor's browser on every load. That caused three problems:
- **Speed.** Several hundred KB of JavaScript had to download and run before anything appeared.
- **Discoverability.** `curl` and link-preview bots saw an empty `<div id="root">`.
- **Production warnings.** Both Babel-standalone and the Tailwind CDN print "not for production" warnings to the console.

Options considered:

| Option | Verdict |
|---|---|
| Pre-compile the JSX with Babel, keep React | Faster, but still renders on the client, so crawlers still see little. Keeps React for a site with no real interactivity. |
| Vite + React (or Astro) | Fixes rendering, but adds npm, a lockfile, a CI deploy step and a toolchain to maintain for about 15 KB of HTML. |
| **Zero-dependency Node generator** | **Chosen.** |

How the chosen generator works:
- `build/build.mjs` reads the two data files and writes plain HTML.
- It has no `npm install`, no `node_modules` and no lockfile. Any Node 18+ runs it.
- The generated HTML is committed, so GitHub Pages keeps deploying straight from the repo root with no Actions workflow.
- It validates the data before writing anything. Every project must have an outcome and a valid category, featured projects need a case study, and links must be https. A mistake fails the build instead of shipping.

**Tailwind was dropped.** The CDN build is a runtime compiler, not meant for production, and utility classes in the generator's template strings would have been harder to read than a stylesheet. Instead, one hand-written stylesheet (`assets/css/site.css`, about 7.7 KB gzipped) is organised as tokens → base → layout → components → sections → motion/print.

**React and icon libraries were removed.** Icons are inline SVG paths in the generator, drawn in the Lucide style. The only runtime script is `assets/js/main.js` (about 8 KB unminified), which handles:
- the theme toggle;
- the mobile menu;
- filters;
- reveals;
- the orbit pause;
- the starfield.

First load is roughly 11 KB of HTML, 8 KB of CSS, 3 KB of JS, 126 KB of fonts and a 24 KB avatar (gzipped where it applies). The old stack shipped well over 1 MB of JavaScript.

## 6. Discoverability

Every page has:
- a unique title and description;
- a canonical URL;
- Open Graph and Twitter tags;
- an OG image.

The home page carries `Person` JSON-LD. Case studies carry `Article` JSON-LD.

The site also has:
- `robots.txt`;
- `sitemap.xml` (regenerated on every build);
- a styled `404.html`.

**Analytics.** GoatCounter is cookieless and collects no personal data. It is off until a code is set in `assets/js/analytics.js`.

**OG image.** `assets/og-cover.svg` is the source. The PNG is exported through `build/og-render.html`, so the preview uses the site's real fonts.

## 7. Accessibility

- **Contrast.** `build/contrast.mjs` checks every text/background token pair in both themes against WCAG AA and fails if any pair misses. axe-core reports no WCAG A/AA violations on any page in either theme, at desktop width and at 360 px.
- **Keyboard and screen readers.**
  - a skip link;
  - a visible `:focus-visible` ring on every control;
  - labelled icon buttons;
  - `aria-pressed` filters;
  - an `aria-expanded` mobile menu that closes on Esc and returns focus.
- **Forced colours (Windows High Contrast)** and a **print stylesheet** are included. Print shows all projects, hides decoration, and prints the URLs of outbound links.
- **Images** have `width`/`height` (no layout shift), alt text, and `loading="lazy"` below the fold.

## 8. Where this departs from the redesign brief

The redesign brief conflicted with earlier decisions in four places. The earlier decisions were kept:

1. **One resume, not two.** The brief allowed a separate AI/ML resume. The site links only the Product resume.
2. **Product first, AI as support.** AI Engineer is not presented as an equal identity. The tracks read "Product" then "AI Product · RAG · Fine-tuning · LLM evaluation".
3. **Availability wording** is exactly "Open to internships and full-time roles from January 2027 onwards", never split into internship and full-time dates.
4. **About stays personal.** It says who I am and what I enjoy, with no project metrics. The metrics live in the work section.

Timeframes, solo/team labels and stronger outcomes were not added. Projects without a stated timeframe hide that field, and outcomes stay exactly as on the resume.
