/**
 * projects-ui.js — Modal-based project display + category switching
 * Opens a full-screen blurred modal with circular project emoji cards
 */

(function () {
  const MOBILE_BP = 640;
  const MIN_SIZE = 210;
  const MAX_SIZE = 420;
  const PAD = 48;

  const STAGGER_OFFSETS = [-28, 18, -14, 32, -22, 12, -18, 26];

  // Hover line under each card: says what the click leads to.
  function hoverMessage(proj) {
    if (proj.slug) return "Case study inside";
    if (proj.links.length) return proj.links[0].type === "doc" ? "Full write-up inside" : "Code and details inside";
    return "Repo coming soon";
  }

  // Category labels come from projects-data.js so there is one list of keys.
  const CAT_META = {};
  (window.PROJECT_CATEGORIES || []).forEach((c) => {
    CAT_META[c.id] = { label: c.label };
  });

  /* ── SVG face parts ── */
  function eyesSVG(hover) {
    if (hover) {
      return `<svg class="emoji-eyes" viewBox="0 0 80 24" aria-hidden="true">
        <path d="M12 14 L16 8 L20 14 L16 18 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M60 14 L64 8 L68 14 L64 18 Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
    }
    return `<svg class="emoji-eyes" viewBox="0 0 80 24" aria-hidden="true">
      <circle cx="20" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="60" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }

  function lipsSVG(hover) {
    if (hover) {
      return `<svg class="emoji-lips" viewBox="0 0 60 20" aria-hidden="true">
        <path d="M8 6 Q30 22 52 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg class="emoji-lips" viewBox="0 0 60 20" aria-hidden="true">
      <path d="M10 10 Q30 16 50 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  function isMobile() {
    return window.innerWidth <= MOBILE_BP;
  }

  class ProjectsUI {
    constructor() {
      this.backdrop = document.getElementById("projectsModalBackdrop");
      this.modal = document.getElementById("projectsModal");
      this.modalBody = document.getElementById("projectsModalBody");
      this.modalHint = document.getElementById("projectsModalHint");
      this.closeBtn = document.getElementById("projectsModalClose");
      this.currentCat = null;
      this.projects = [];
      this._resizeHandler = null;
    }

    init() {
      // Category button click → open modal
      document.querySelectorAll(".cat-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document
            .querySelectorAll(".cat-btn")
            .forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const cat = btn.dataset.category;
          if (window.UserTracker) window.UserTracker.recordCategoryOpen(cat);
          this._openModal(cat);
        });
      });

      // Close modal
      if (this.closeBtn) {
        this.closeBtn.addEventListener("click", () => this._closeModal());
      }

      // Click backdrop to close
      if (this.backdrop) {
        this.backdrop.addEventListener("click", (e) => {
          if (e.target === this.backdrop) this._closeModal();
        });
      }

      // Escape key to close
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this._closeModal();
      });

      // Re-squarify on resize (e.g. orientation change on mobile)
      this._resizeHandler = () => {
        if (this.backdrop && this.backdrop.classList.contains("open")) {
          requestAnimationFrame(() => this._squareifyAll());
        }
      };
      window.addEventListener("resize", this._resizeHandler);
    }

    _openModal(categoryId) {
      this.currentCat = categoryId;
      this.projects =
        (window.PROJECTS_DATA && window.PROJECTS_DATA[categoryId]) || [];

      // Render content
      if (this.projects.length === 0) {
        if (this.modalBody) {
          this.modalBody.innerHTML = `
            <div class="projects-modal-empty">
              <span class="empty-icon">🚀</span>
              <span class="empty-label">Coming Soon</span>
              <span class="empty-sub">Projects in this category are on their way!</span>
            </div>`;
        }
        if (this.modalHint) this.modalHint.style.display = "none";
      } else {
        if (this.modalBody) {
          this.modalBody.innerHTML = this.projects
            .map((p, i) => this._cardHTML(p, i))
            .join("");
          this._bindCardEvents();
          requestAnimationFrame(() => this._squareifyAll());
        }
        if (this.modalHint) this.modalHint.style.display = "";
      }

      // Name the dialog after the category for screen readers
      if (this.modal) {
        this.modal.setAttribute("role", "dialog");
        this.modal.setAttribute("aria-modal", "true");
        this.modal.setAttribute("aria-label", `${(CAT_META[categoryId] || {}).label || "Projects"} projects`);
      }

      // Show modal
      if (this.backdrop) {
        this.backdrop.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    }

    _closeModal() {
      if (this.backdrop) {
        this.backdrop.classList.remove("open");
        document.body.style.overflow = "";
      }
    }

    _cardHTML(proj, index) {
      // On mobile, suppress the Y-stagger (cards stack vertically — stagger looks broken)
      const stagger = isMobile()
        ? 0
        : STAGGER_OFFSETS[index % STAGGER_OFFSETS.length];
      const msg = hoverMessage(proj);
      const tags = proj.stack
        .slice(0, 5)
        .map((t) => `<span class="project-emoji-tag">${t}</span>`)
        .join("");
      const href = window.projectPrimaryHref ? window.projectPrimaryHref(proj) : null;
      const external = href && !proj.slug;
      const link = href
        ? `<a class="project-emoji-link" href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}
               aria-label="${proj.slug ? "Read the case study" : "Open"}: ${proj.title}" onclick="event.stopPropagation()">
              <span class="icon-${proj.slug ? "arrow-right" : "external-link"}" aria-hidden="true"></span>
            </a>`
        : "";

      return `
        <article class="project-emoji" data-id="${proj.id}"
          style="--emoji-accent:${proj.color};--stagger-y:${stagger}px;--i:${index}">
          <div class="project-emoji-inner">
            <h4 class="project-emoji-title">${proj.title}</h4>
            <div class="project-emoji-face-default">${eyesSVG(false)}</div>
            <div class="project-emoji-face-hover" hidden>${eyesSVG(true)}</div>
            <p class="project-emoji-about">${proj.oneLiner}</p>
            <p class="project-emoji-outcome"><strong>Outcome:</strong> ${proj.outcome}</p>
            <div class="project-emoji-lips-default">${lipsSVG(false)}</div>
            <div class="project-emoji-lips-hover" hidden>${lipsSVG(true)}</div>
            <div class="project-emoji-tags">${tags}</div>
            ${link}
          </div>
          <p class="project-emoji-message">${msg}</p>
        </article>`;
    }

    _bindCardEvents() {
      if (!this.modalBody) return;
      this.modalBody.querySelectorAll(".project-emoji").forEach((card, i) => {
        const proj = this.projects[i];
        if (!proj) return;

        card.addEventListener("mouseenter", () => {
          if (isMobile()) return;
          this._setHoverFace(card, true);
        });

        card.addEventListener("mouseleave", () => {
          this._setHoverFace(card, false);
        });

        // Track project view on click (for both mobile and desktop)
        card.addEventListener("click", (e) => {
          if (e.target.closest(".project-emoji-link")) return;
          if (window.UserTracker) window.UserTracker.recordProjectView(proj.id);
        });
      });
    }

    _setHoverFace(card, hovered) {
      card.classList.toggle("is-hovered", hovered);
      card
        .querySelector(".project-emoji-face-default")
        ?.toggleAttribute("hidden", hovered);
      card
        .querySelector(".project-emoji-face-hover")
        ?.toggleAttribute("hidden", !hovered);
      card
        .querySelector(".project-emoji-lips-default")
        ?.toggleAttribute("hidden", hovered);
      card
        .querySelector(".project-emoji-lips-hover")
        ?.toggleAttribute("hidden", !hovered);
    }

    _squareifyAll() {
      if (!this.modalBody) return;

      const cards = this.modalBody.querySelectorAll(".project-emoji");
      const containerWidth = this.modalBody.clientWidth || window.innerWidth;
      const mob = isMobile();

      let maxSize;
      if (mob) {
        // Single-column on mobile: card can be up to 85 % of viewport width
        // and no taller than 65 % of viewport height so it stays on-screen
        maxSize = Math.min(
          Math.floor(window.innerWidth * 0.85),
          Math.floor(window.innerHeight * 0.65),
          MAX_SIZE
        );
      } else {
        // Desktop: two cards per row, limited by viewport height
        const maxTwoUpWidth = Math.floor((containerWidth - 24) / 2);
        const viewportLimit = Math.floor(window.innerHeight * 0.78);
        maxSize = Math.min(MAX_SIZE, maxTwoUpWidth, viewportLimit);
      }

      // Ensure maxSize is at least MIN_SIZE so content isn't crushed
      maxSize = Math.max(maxSize, MIN_SIZE);

      cards.forEach((card) => {
        const inner = card.querySelector(".project-emoji-inner");
        if (!inner) return;

        // Reset so scrollWidth / scrollHeight reflect natural content size
        card.style.width = "auto";
        card.style.height = "auto";
        inner.style.width = "auto";

        const contentW = inner.scrollWidth;
        const contentH = inner.scrollHeight;
        const size = Math.min(
          Math.max(Math.max(contentW, contentH) + PAD, MIN_SIZE),
          maxSize,
        );

        card.style.width = `${size}px`;
        card.style.height = `${size}px`;
        inner.style.width = `${Math.max(0, size - PAD)}px`;
      });
    }
  }

  function initWhenReady() {
    let ui = null;
    function tryInit() {
      if (ui) return true;
      const el = document.getElementById("projectsModalBackdrop");
      if (!el) return false;
      ui = new ProjectsUI();
      ui.init();
      window.projectsUI = ui;
      return true;
    }

    const obs = new MutationObserver(() => {
      if (tryInit()) obs.disconnect();
    });
    obs.observe(document.body, { childList: true, subtree: true });

    let n = 0;
    const poll = () => {
      if (tryInit() || ++n > 12) return;
      setTimeout(poll, 250);
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", poll);
    } else {
      poll();
    }
    setTimeout(poll, 800);
  }

  initWhenReady();
})();