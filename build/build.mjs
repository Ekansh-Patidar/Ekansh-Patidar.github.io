#!/usr/bin/env node
/**
 * build.mjs — renders the whole site as static HTML. No dependencies.
 *
 *   node build/build.mjs
 *
 * Reads:   assets/js/projects-data.js   (projects + case studies)
 *          content/site-data.js         (everything else)
 * Writes:  index.html, p/<slug>.html, 404.html, sitemap.xml
 *
 * The output is plain HTML/CSS with one small script (assets/js/main.js), so
 * GitHub Pages serves it straight from the repo root and crawlers, link
 * previews and no-JS visitors all see the full content.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BUILD_DATE = new Date().toISOString().slice(0, 10);

// ── Load data ────────────────────────────────────────────────────────────
const ctx = vm.createContext({});
for (const f of ["assets/js/projects-data.js", "content/site-data.js"]) {
  vm.runInContext(readFileSync(join(ROOT, f), "utf8"), ctx, { filename: f });
}
const { PROJECTS, PROJECT_CATEGORIES, SITE } = ctx;

// ── Checks: fail loudly instead of publishing something broken ──────────
const catIds = new Set(PROJECT_CATEGORIES.map((c) => c.id));
for (const p of PROJECTS) {
  if (!p.outcome) throw new Error(`${p.id}: outcome is required`);
  if (!catIds.has(p.category)) throw new Error(`${p.id}: unknown category "${p.category}"`);
  if (p.slug && !p.caseStudy) throw new Error(`${p.id}: has a slug but no caseStudy`);
  if (p.featured && !p.slug) throw new Error(`${p.id}: featured projects need a case study`);
  if (!p.links.length) throw new Error(`${p.id}: add at least one link (code, demo, model or write-up)`);
  for (const l of p.links) if (!/^https:\/\//.test(l.url)) throw new Error(`${p.id}: bad link ${l.url}`);
}

// ── Helpers ──────────────────────────────────────────────────────────────
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const catLabel = (id) => PROJECT_CATEGORIES.find((c) => c.id === id).label;
const ext = 'target="_blank" rel="noopener noreferrer"';

const ICONS = {
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  huggingface: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
  leetcode: '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  gfg: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
};
const icon = (name, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

const BADGE = { demo: "Live demo", live: "Live site", code: "Open source", model: "Public model", doc: "Write-up" };
const badges = (p) => {
  const seen = [...new Set(p.links.map((l) => l.type))];
  return seen.map((t) => `<li class="badge badge--${t}">${BADGE[t]}</li>`).join("");
};
const linkText = (l) => (l.type === "demo" ? "Live demo" : l.label);

// ── Shared page chrome ───────────────────────────────────────────────────
const NAV = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Achievements", "#achievements"],
  ["Skills", "#skills"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

function head({ title, description, canonical, base, ogType = "website", jsonLd = "", preloadImg = "" }) {
  const og = `${SITE.url}/assets/og-cover.png`;
  const ogAlt = "Ekansh Patidar, Product and AI, M.Tech Product Design and Management, IIIT Hyderabad";
  return `<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    ${canonical ? `<link rel="canonical" href="${canonical}" />` : '<meta name="robots" content="noindex" />'}
    <meta name="author" content="Ekansh Patidar" />
    <meta name="color-scheme" content="dark light" />
    <meta name="theme-color" content="#0c0a1a" />

    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Ekansh Patidar" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    ${canonical ? `<meta property="og:url" content="${canonical}" />` : ""}
    <meta property="og:image" content="${og}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${ogAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${og}" />
    <meta name="twitter:image:alt" content="${ogAlt}" />

    <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="${base}assets/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png" />

    <link rel="preload" href="${base}assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="${base}assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
    ${preloadImg}
    <link rel="stylesheet" href="${base}assets/css/site.css" />

    <!-- Theme before first paint: saved choice, else system preference, else dark -->
    <script>
      (function () {
        var d = document.documentElement, t;
        try { t = localStorage.getItem("theme"); } catch (e) {}
        if (t !== "light" && t !== "dark") {
          t = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
        }
        d.setAttribute("data-theme", t);
        d.classList.add("js");
      })();
    </script>
    <script src="${base}assets/js/main.js" defer></script>
    <script src="${base}assets/js/analytics.js" defer></script>
${jsonLd}
  </head>`;
}

function header(base, home) {
  const href = (h) => (home ? h : `${base}index.html${h}`);
  return `
    <a class="skip-link" href="#main">Skip to content</a>
    <canvas class="starfield" aria-hidden="true"></canvas>
    <div class="nebula" aria-hidden="true"></div>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="${home ? "#top" : `${base}index.html`}">
          <span class="brand-mark" aria-hidden="true"></span>Ekansh Patidar
        </a>
        <nav class="site-nav" id="site-nav" aria-label="Main">
          <ul>
            ${NAV.map(([l, h]) => `<li><a href="${href(h)}">${l}</a></li>`).join("\n            ")}
          </ul>
        </nav>
        <div class="header-actions">
          <button class="icon-btn theme-toggle" type="button" aria-label="Switch to light theme">
            ${icon("sun", "icon icon-sun")}${icon("moon", "icon icon-moon")}
          </button>
          <a class="btn btn--small btn--primary header-resume" href="${SITE.resumeUrl}" ${ext}>Resume</a>
          <button class="icon-btn menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">
            ${icon("menu", "icon icon-menu")}${icon("close", "icon icon-close")}
          </button>
        </div>
      </div>
    </header>`;
}


// Decorative constellations (aria-hidden). Points are [x, y] in a 0-200 box.
const CONSTELLATIONS = {
  cassiopeia: { pts: [[6, 30], [52, 70], [92, 38], [140, 78], [190, 22]], lines: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  dipper: { pts: [[4, 22], [44, 10], [80, 20], [112, 44], [118, 88], [178, 96], [188, 50]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
};
function constellation(name, cls) {
  const c = CONSTELLATIONS[name];
  const lines = c.lines.map(([a, b]) => `<line x1="${c.pts[a][0]}" y1="${c.pts[a][1]}" x2="${c.pts[b][0]}" y2="${c.pts[b][1]}" />`).join("");
  const stars = c.pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 2.6 : 2}" />`).join("");
  return `<svg class="constellation ${cls}" viewBox="0 0 200 110" aria-hidden="true" focusable="false"><g class="c-lines">${lines}</g><g class="c-stars">${stars}</g></svg>`;
}

function footer(base) {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© 2026 Ekansh Patidar · Thanks for visiting my corner of the universe.</p>
        <ul class="footer-links">
          <li><a href="mailto:${SITE.email}">Email</a></li>
          ${SITE.profiles.slice(0, 3).map((p) => `<li><a href="${p.url}" ${ext}>${p.label}</a></li>`).join("\n          ")}
          <li><a href="${base}index.html#top">Back to orbit ↑</a></li>
        </ul>
      </div>
    </footer>`;
}

// ── Home page sections ───────────────────────────────────────────────────
function heroSection() {
  const h = SITE.hero;
  const socials = [
    ["mail", "Email Ekansh", `mailto:${SITE.email}`, false],
    ...SITE.profiles.slice(0, 3).map((p) => [p.id, p.label, p.url, true]),
  ];
  return `
      <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="container hero-grid">
          <div class="hero-copy">
            <ul class="track-chips" aria-label="What I work on">
              ${h.tracks
                .map(
                  (t) => `<li class="track-chip" data-accent="${t.accent}"><span class="track-chip-label">${esc(t.label)}</span><span class="track-chip-roles">${esc(t.roles)}</span></li>`
                )
                .join("\n              ")}
            </ul>
            <h1 class="display" id="hero-title">${esc(h.headline[0])} <span class="display-accent">${esc(h.headline[1])}</span></h1>
            <p class="lead">${esc(h.intro)}</p>
            <p class="availability">
              <span class="availability-dot" aria-hidden="true"></span>
              <span><strong>${esc(h.availability)}</strong><br /><span class="availability-loc">${SITE.lookingFor.locations.map(esc).join(" · ")}</span></span>
            </p>
            <div class="hero-actions">
              <a class="btn btn--primary" href="${SITE.resumeUrl}" ${ext}>${icon("file")}View resume</a>
              <a class="btn btn--ghost" href="#work">See the work ${icon("arrow")}</a>
              <ul class="social-row" aria-label="Contact and profiles">
                ${socials
                  .map(([ic, label, url, isExt]) => `<li><a class="icon-btn icon-btn--ring" href="${url}" ${isExt ? ext : ""} aria-label="${esc(label)}" title="${esc(label)}">${icon(ic)}</a></li>`)
                  .join("\n                ")}
              </ul>
            </div>
          </div>
          <div class="hero-art" aria-hidden="true">
            <img class="hero-moon" src="assets/moon-full.webp" width="520" height="520" alt="" decoding="async" />
            <svg class="orbit-svg" viewBox="0 0 520 520" focusable="false">
              <defs>
                <linearGradient id="ringA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" style="stop-color:var(--accent-ai)" />
                  <stop offset=".5" style="stop-color:var(--accent-ai-2)" />
                  <stop offset="1" style="stop-color:var(--accent-product)" />
                </linearGradient>
                <linearGradient id="ringB" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0" style="stop-color:var(--accent-data)" />
                  <stop offset="1" style="stop-color:var(--accent-eng)" />
                </linearGradient>
                <radialGradient id="core">
                  <stop offset="0" style="stop-color:var(--accent-ai)" stop-opacity=".38" />
                  <stop offset="1" style="stop-color:var(--accent-ai)" stop-opacity="0" />
                </radialGradient>
                <radialGradient id="pAmber" cx=".35" cy=".3" r=".75">
                  <stop offset="0" stop-color="#ffe2b8" /><stop offset=".45" stop-color="#ffa45c" /><stop offset="1" stop-color="#7a2e1a" />
                </radialGradient>
                <radialGradient id="pViolet" cx=".35" cy=".3" r=".75">
                  <stop offset="0" stop-color="#f3e8ff" /><stop offset=".45" stop-color="#b48cff" /><stop offset="1" stop-color="#3b1d7a" />
                </radialGradient>
                <radialGradient id="pTeal" cx=".35" cy=".3" r=".75">
                  <stop offset="0" stop-color="#dcfffa" /><stop offset=".45" stop-color="#4fd8c8" /><stop offset="1" stop-color="#0d4b52" />
                </radialGradient>
                <radialGradient id="pPink" cx=".35" cy=".3" r=".75">
                  <stop offset="0" stop-color="#ffe4f4" /><stop offset=".45" stop-color="#f47ad2" /><stop offset="1" stop-color="#6d1450" />
                </radialGradient>
                <path id="orbitOuter" d="M20 300a240 92 -16 1 0 480 -80a240 92 -16 1 0 -480 80" />
                <path id="orbitInner" d="M70 330a190 70 14 1 0 380 -40a190 70 14 1 0 -380 40" />
              </defs>
              <circle cx="260" cy="260" r="215" fill="url(#core)" />
              <use href="#orbitOuter" fill="none" stroke="url(#ringA)" stroke-width="2" opacity=".85" />
              <use href="#orbitInner" fill="none" stroke="url(#ringB)" stroke-width="1.5" opacity=".65" />
              <g class="planet">
                <circle r="15" fill="url(#pAmber)" />
                <ellipse rx="27" ry="7" fill="none" stroke="#ffd29a" stroke-opacity=".8" stroke-width="2.2" transform="rotate(-18)" />
                <animateMotion dur="34s" repeatCount="indefinite"><mpath href="#orbitOuter" /></animateMotion>
              </g>
              <g class="planet"><circle r="9" fill="url(#pPink)" /><animateMotion dur="34s" begin="-17s" repeatCount="indefinite"><mpath href="#orbitOuter" /></animateMotion></g>
              <g class="planet"><circle r="11" fill="url(#pTeal)" /><animateMotion dur="24s" repeatCount="indefinite"><mpath href="#orbitInner" /></animateMotion></g>
              <g class="planet"><circle r="7" fill="url(#pViolet)" /><animateMotion dur="24s" begin="-11s" repeatCount="indefinite"><mpath href="#orbitInner" /></animateMotion></g>
            </svg>
            <img class="hero-avatar" src="assets/avatar-hands.webp" width="580" height="720" alt="" fetchpriority="high" />
          </div>
        </div>
        ${constellation("cassiopeia", "constellation--hero")}
        <div class="horizon" aria-hidden="true"><div class="horizon-planet"></div></div>
      </section>`;
}

function currentlySection() {
  return `
      <section class="currently" aria-label="Currently">
        <div class="container">
          <ul class="currently-list">
            ${SITE.currently
              .map((c) => `<li><span class="currently-label">${esc(c.label)}</span><span class="currently-text">${esc(c.text)}</span></li>`)
              .join("\n            ")}
          </ul>
        </div>
      </section>`;
}

function featureCard(p) {
  const page = `p/${p.slug}.html`;
  const testedLink =
    p.caseStudy && p.caseStudy.testing
      ? `<a class="text-link" href="${page}#how-i-tested-it">How I tested it ${icon("arrow")}</a>`
      : "";
  const demoHint = p.links.find((l) => l.type === "demo" && l.label.length > 30);
  return `
          <article class="feature-card" data-accent="${p.category}" data-reveal>
            <div class="card-top">
              <span class="cat-pill">${esc(catLabel(p.category))}</span>
              <ul class="badges" aria-label="What's public">${badges(p)}</ul>
            </div>
            <h3 class="feature-challenge"><a class="card-link" href="${page}">${esc(p.challengeTitle)}</a></h3>
            <p class="feature-name">${esc(p.title)}${p.role ? ` · ${esc(p.role)}` : ""}</p>
            ${p.metric ? `<p class="feature-metric"><span class="metric-value">${esc(p.metric.value)}</span><span class="metric-label">${esc(p.metric.label)}</span></p>` : ""}
            <p class="feature-outcome">${esc(p.outcome)}</p>
            <ul class="tags" aria-label="Stack and methods">${p.stack.slice(0, 5).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <div class="card-actions">
              <a class="btn btn--accent" href="${page}">Read the case study ${icon("arrow")}</a>
              ${p.links.map((l) => `<a class="btn btn--ghost btn--small" href="${l.url}" ${ext}>${esc(linkText(l))} ${icon("out")}</a>`).join("\n              ")}
              ${testedLink}
            </div>
            ${demoHint ? `<p class="card-hint">${esc(demoHint.label)}.</p>` : ""}
          </article>`;
}

function projectCard(p) {
  const actions = p.links.map((l) => `<a class="text-link" href="${l.url}" ${ext}>${esc(linkText(l))} ${icon("out")}</a>`).join("\n                ");
  return `
            <article class="project-card" data-accent="${p.category}" data-category="${p.category}" data-reveal>
              <div class="card-top">
                <span class="cat-pill">${esc(catLabel(p.category))}</span>
                ${p.links.length ? `<ul class="badges" aria-label="What's public">${badges(p)}</ul>` : ""}
              </div>
              <h3 class="project-title">${esc(p.title)}</h3>
              ${p.role ? `<p class="project-role">${esc(p.role)}</p>` : ""}
              <p class="project-outcome">${esc(p.outcome)}</p>
              <p class="project-desc">${esc(p.oneLiner)}</p>
              <ul class="tags" aria-label="Stack and methods">${p.stack.slice(0, 4).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
              <div class="project-actions">
                ${actions}
              </div>
            </article>`;
}

function workSection() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);
  const counts = Object.fromEntries(PROJECT_CATEGORIES.map((c) => [c.id, rest.filter((p) => p.category === c.id).length]));
  return `
      <section class="section has-moon" id="work" aria-labelledby="work-title">
        <img class="moon moon--crescent" src="assets/moon-crescent.webp" width="314" height="314" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div class="container">
          <header class="section-head">
            <p class="eyebrow">Selected work<span class="eyebrow-sub">Missions</span></p>
            <h2 id="work-title">Problems I've worked on, and what happened</h2>
            <p class="section-intro">Four projects with the decisions written up in full. Each one has a case study, and most have something live you can open.</p>
          </header>
          <div class="feature-grid">
${featured.map(featureCard).join("\n")}
          </div>

          <div class="more-head" id="projects">
            <h3 class="more-title">More projects</h3>
            <div class="filters" role="group" aria-label="Filter projects by category">
              <button type="button" class="filter is-active" data-filter="all" aria-pressed="true">All <span class="filter-count">${rest.length}</span></button>
              ${PROJECT_CATEGORIES.filter((c) => counts[c.id])
                .map((c) => `<button type="button" class="filter" data-filter="${c.id}" data-accent="${c.id}" aria-pressed="false">${esc(c.label)} <span class="filter-count">${counts[c.id]}</span></button>`)
                .join("\n              ")}
            </div>
          </div>
          <div class="project-grid" aria-live="polite">
${rest.map(projectCard).join("\n")}
          </div>
        </div>
      </section>`;
}

function experienceSection() {
  return `
      <section class="section has-moon" id="experience" aria-labelledby="experience-title">
        <img class="moon moon--ice" src="assets/moon-ice.webp" width="414" height="414" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div class="container">
          <header class="section-head">
            <p class="eyebrow">Experience<span class="eyebrow-sub">Flight log</span></p>
            <h2 id="experience-title">Where I've worked</h2>
          </header>
          <ol class="timeline">
            ${SITE.experience
              .map(
                (e) => `<li class="timeline-item" data-reveal>
              <div class="timeline-meta">
                <p class="timeline-dates">${esc(e.dates)}</p>
                <p class="timeline-place">${esc(e.place)}</p>
              </div>
              <div class="timeline-body">
                <h3 class="timeline-role">${esc(e.role)} <span class="timeline-at">at</span> <a href="${e.companyUrl}" ${ext}>${esc(e.company)}</a></h3>
                ${e.context ? `<p class="timeline-context">${esc(e.context)}</p>` : ""}
                ${
                  e.highlights.length
                    ? `<ul class="stat-row">${e.highlights.map(([v, l]) => `<li><span class="stat-value">${esc(v)}</span><span class="stat-label">${esc(l)}</span></li>`).join("")}</ul>`
                    : ""
                }
                <ul class="timeline-points">
                  ${e.points.map((pt) => `<li>${pt}</li>`).join("\n                  ")}
                </ul>
              </div>
            </li>`
              )
              .join("\n            ")}
          </ol>
        </div>
      </section>`;
}

function achievementsSection() {
  return `
      <section class="section" id="achievements" aria-labelledby="achievements-title">
        <div class="container">
          <header class="section-head">
            <p class="eyebrow">Achievements<span class="eyebrow-sub">Bright spots</span></p>
            <h2 id="achievements-title">Ranks, rounds and reps</h2>
          </header>
          <ul class="achievement-grid">
            ${SITE.achievements
              .map(
                (a) => `<li class="achievement" data-accent="${a.accent}" data-reveal>
              ${a.date ? `<p class="achievement-date">${esc(a.date)}</p>` : ""}
              <h3>${esc(a.title)}</h3>
              <p>${esc(a.text)}</p>
              ${a.links ? `<p class="achievement-links">${a.links.map((l) => `<a class="text-link" href="${l.url}" ${ext}>${esc(l.label)} ${icon("out")}</a>`).join(" ")}</p>` : ""}
            </li>`
              )
              .join("\n            ")}
          </ul>
        </div>
      </section>`;
}

function skillsSection() {
  return `
      <section class="section has-moon" id="skills" aria-labelledby="skills-title">
        <img class="moon moon--dark" src="assets/moon-dark.webp" width="420" height="420" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div class="container">
          <header class="section-head">
            <p class="eyebrow">Skills<span class="eyebrow-sub">On board</span></p>
            <h2 id="skills-title">What I bring to a team</h2>
          </header>
          <div class="skill-groups">
            ${SITE.skills
              .map(
                (g) => `<div class="skill-group" data-accent="${g.accent}" data-reveal>
              <h3>${esc(g.label)}</h3>
              <ul class="skill-list">${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            </div>`
              )
              .join("\n            ")}
          </div>
        </div>
      </section>`;
}

function aboutSection() {
  return `
      <section class="section" id="about" aria-labelledby="about-title">
        <div class="container about-grid">
          <div class="about-photo" data-reveal>
            <span class="about-ring about-ring--back" aria-hidden="true"></span>
            <img src="assets/profile.webp" width="480" height="640" alt="Ekansh Patidar" loading="lazy" decoding="async" />
            <span class="about-ring about-ring--front" aria-hidden="true"></span>
          </div>
          <div class="about-copy">
            <header class="section-head">
              <p class="eyebrow">About<span class="eyebrow-sub">Origin story</span></p>
              <h2 id="about-title">A bit about me</h2>
            </header>
            ${SITE.about.map((t) => `<p>${esc(t)}</p>`).join("\n            ")}
            <h3 class="sub-title">Education</h3>
            <ul class="edu-list">
              ${SITE.education
                .map(
                  (e) => `<li>
                <p class="edu-degree">${esc(e.degree)}</p>
                <p class="edu-meta">${esc(e.school)} · ${esc(e.dates)} · <strong>${esc(e.score)}</strong></p>
              </li>`
                )
                .join("\n              ")}
            </ul>
          </div>
        </div>
      </section>`;
}

function contactSection() {
  const lf = SITE.lookingFor;
  const items = [
    ["mail", "Email", SITE.email, `mailto:${SITE.email}`, false],
    ["phone", "Phone", SITE.phone, SITE.phoneHref, false],
    ...SITE.profiles.map((p) => [p.id, p.label, p.handle, p.url, true]),
  ];
  return `
      <section class="section has-moon contact" id="contact" aria-labelledby="contact-title">
        <img class="moon moon--crescent" src="assets/moon-crescent.webp" width="314" height="314" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div class="container">
          <div class="contact-panel" data-reveal>
            ${constellation("dipper", "constellation--contact")}
            <div class="contact-intro">
              <p class="eyebrow">Contact<span class="eyebrow-sub">Open a channel</span></p>
              <h2 id="contact-title">Let's talk</h2>
              <p class="contact-availability"><span class="availability-dot" aria-hidden="true"></span>${esc(SITE.hero.availability)}.</p>
              <dl class="looking">
                <div><dt>Roles</dt><dd>${lf.roles.map(esc).join(" · ")}</dd></div>
                <div><dt>Also open to</dt><dd>${esc(lf.also.replace(/^Also open to /, "").replace(/\.$/, ""))}</dd></div>
                <div><dt>Locations</dt><dd>${lf.locations.map(esc).join(" · ")}</dd></div>
              </dl>
              <div class="hero-actions">
                <a class="btn btn--primary" href="mailto:${SITE.email}">${icon("mail")}Email me</a>
                <a class="btn btn--ghost" href="${SITE.resumeUrl}" ${ext}>${icon("file")}View resume</a>
              </div>
            </div>
            <ul class="contact-list">
              ${items
                .map(
                  ([ic, label, value, url, isExt]) => `<li><a href="${url}" ${isExt ? ext : ""}>${icon(ic)}<span><span class="contact-label">${esc(label)}</span><span class="contact-value">${esc(value)}</span></span></a></li>`
                )
                .join("\n              ")}
              <li class="contact-static">${icon("pin")}<span><span class="contact-label">Based in</span><span class="contact-value">${esc(SITE.location)}</span></span></li>
            </ul>
          </div>
        </div>
      </section>`;
}

// ── Pages ────────────────────────────────────────────────────────────────
function homePage() {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: `${SITE.url}/`,
    image: `${SITE.url}/assets/profile.webp`,
    email: `mailto:${SITE.email}`,
    jobTitle: "M.Tech Student, Product Design and Management",
    description:
      "Product and AI. M.Tech in Product Design and Management at IIIT Hyderabad; former Product Manager Intern at Krypton AI Technologies.",
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    affiliation: { "@type": "CollegeOrUniversity", name: "IIIT Hyderabad" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University Institute of Technology, RGPV, Bhopal" },
    knowsAbout: ["Product Management", "Product Discovery", "User Research", "Retrieval-Augmented Generation", "LLM Fine-tuning", "LLM Evaluation", "Machine Learning", "Data Analytics"],
    sameAs: SITE.profiles.map((p) => p.url),
  };
  return `${head({
    title: "Ekansh Patidar — Product & AI | M.Tech PDM, IIIT Hyderabad",
    description:
      "Ekansh Patidar: Product and AI. M.Tech in Product Design and Management at IIIT Hyderabad, former Product Manager Intern at Krypton AI Technologies, open to internships and full-time roles from January 2027 onwards.",
    canonical: `${SITE.url}/`,
    base: "",
    preloadImg: '<link rel="preload" href="assets/avatar-hands.webp" as="image" type="image/webp" />',
    jsonLd: `    <script type="application/ld+json">${JSON.stringify(personLd)}</script>`,
  })}
  <body>${header("", true)}
    <main id="main">${heroSection()}${currentlySection()}${workSection()}${experienceSection()}${achievementsSection()}${skillsSection()}${aboutSection()}${contactSection()}
    </main>${footer("")}
  </body>
</html>
`;
}

function caseStudyPage(p, others) {
  const cs = p.caseStudy;
  const url = `${SITE.url}/p/${p.slug}.html`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.pageTitle,
    description: cs.meta,
    url,
    image: `${SITE.url}/assets/og-cover.png`,
    author: { "@type": "Person", name: SITE.name, url: `${SITE.url}/` },
  };
  const testing = cs.testing
    ? `
        <section class="cs-section" aria-labelledby="how-i-tested-it">
          <h2 id="how-i-tested-it">How I tested it</h2>
          <p class="cs-lead">${cs.testing.intro}</p>
          <ol class="test-steps">
            ${cs.testing.steps.map(([t, body]) => `<li><h3>${esc(t)}</h3><p>${body}</p></li>`).join("\n            ")}
          </ol>
        </section>`
    : "";
  const links = p.links.length
    ? `<div class="cs-links">
            ${p.links
              .map(
                (l, i) => `<a class="cs-link${i === 0 ? " cs-link--primary" : ""}" href="${l.url}" ${ext}>
              <span><span class="cs-link-title">${esc(l.type === "demo" ? "Live demo" : l.label)}</span><span class="cs-link-sub">${esc(l.type === "demo" ? l.label : new URL(l.url).host + new URL(l.url).pathname.replace(/\/$/, ""))}</span></span>
              ${icon("out")}
            </a>`
              )
              .join("\n            ")}
          </div>`
    : "";
  return `${head({
    title: `${p.title} case study | Ekansh Patidar`,
    description: cs.meta,
    canonical: url,
    base: "../",
    ogType: "article",
    jsonLd: `    <script type="application/ld+json">${JSON.stringify(articleLd)}</script>`,
  })}
  <body class="cs-page" data-accent="${p.category}">${header("../", false)}
    <main id="main" class="container cs-main">
      <a class="back-link" href="../index.html#work">← All work</a>
      <p class="eyebrow">${esc(catLabel(p.category))} · Case study</p>
      <h1 class="cs-title">${esc(cs.pageTitle)}</h1>
      <p class="cs-challenge">${esc(p.challengeTitle)}</p>
      ${p.role ? `<p class="cs-role">${esc(p.role)}</p>` : ""}
      ${p.links.length ? `<ul class="badges" aria-label="What's public">${badges(p)}</ul>` : ""}
      <ul class="cs-stats" aria-label="Key numbers">
        ${cs.stats.map(([v, l]) => `<li><span class="stat-value">${esc(v)}</span><span class="stat-label">${esc(l)}</span></li>`).join("\n        ")}
      </ul>

      <section class="cs-section" aria-labelledby="problem">
        <h2 id="problem">Problem</h2>
        ${cs.problem.map((t) => `<p>${t}</p>`).join("\n        ")}
      </section>

      <section class="cs-section" aria-labelledby="what-i-did">
        <h2 id="what-i-did">What I did</h2>
        <ul class="cs-list">
          ${cs.did.map((t) => `<li>${t}</li>`).join("\n          ")}
        </ul>
      </section>

      <section class="cs-section" aria-labelledby="decisions">
        <h2 id="decisions">The decisions I made, and why</h2>
        ${cs.decisions.map(([t, w]) => `<article class="decision"><h3>${esc(t)}</h3><p>${w}</p></article>`).join("\n        ")}
      </section>
${testing}
      <section class="cs-section" aria-labelledby="result">
        <h2 id="result">Result</h2>
        <p class="cs-result">${cs.result}</p>
      </section>

      <section class="cs-section" aria-labelledby="stack">
        <h2 id="stack">Stack</h2>
        <ul class="tags tags--large">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </section>

      <section class="cs-section" aria-labelledby="links">
        <h2 id="links">Links</h2>
        ${links}
      </section>

      <nav class="cs-next" aria-label="Other case studies">
        <p class="eyebrow">More case studies</p>
        <ul>
          ${others.map((o) => `<li data-accent="${o.category}"><a href="${o.slug}.html"><span class="cs-next-cat">${esc(catLabel(o.category))}</span>${esc(o.challengeTitle)}</a></li>`).join("\n          ")}
        </ul>
      </nav>
    </main>${footer("../")}
  </body>
</html>
`;
}

function notFoundPage() {
  // GitHub Pages serves this at any missing URL, so paths must be root-absolute.
  return `${head({
    title: "Page not found | Ekansh Patidar",
    description: "This page doesn't exist. Head back to Ekansh Patidar's portfolio.",
    canonical: null,
    base: "/",
  })}
  <body class="nf-page">${header("/", false)}
    <main id="main" class="container nf-main">
      <p class="nf-code">404</p>
      <h1>This page drifted out of orbit.</h1>
      <p>The link may be old or mistyped. Everything else is one click away.</p>
      <div class="hero-actions nf-actions">
        <a class="btn btn--primary" href="/">Back to home</a>
        <a class="btn btn--ghost" href="/#work">See the work</a>
        <a class="btn btn--ghost" href="/#contact">Contact</a>
      </div>
    </main>${footer("/")}
  </body>
</html>
`;
}

function sitemap(slugs) {
  const urls = [`${SITE.url}/`, ...slugs.map((s) => `${SITE.url}/p/${s}.html`)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by build/build.mjs -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u, i) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n    <priority>${i === 0 ? "1.0" : "0.8"}</priority>\n  </url>`).join("\n")}
</urlset>
`;
}

// ── Write ────────────────────────────────────────────────────────────────
const out = (rel, content) => {
  mkdirSync(dirname(join(ROOT, rel)), { recursive: true });
  writeFileSync(join(ROOT, rel), content);
  console.log("wrote", rel);
};

const withPages = PROJECTS.filter((p) => p.slug);
out("index.html", homePage());
// Remove case-study pages whose project no longer has a slug.
for (const f of readdirSync(join(ROOT, "p"))) {
  if (f.endsWith(".html") && !withPages.some((p) => `${p.slug}.html` === f)) {
    unlinkSync(join(ROOT, "p", f));
    console.log("removed", `p/${f}`);
  }
}
for (const p of withPages) out(`p/${p.slug}.html`, caseStudyPage(p, withPages.filter((o) => o !== p)));
out("404.html", notFoundPage());
out("sitemap.xml", sitemap(withPages.map((p) => p.slug)));
