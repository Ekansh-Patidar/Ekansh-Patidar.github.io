/**
 * main.js — the only script the site needs. Everything works without it;
 * this adds the theme toggle, mobile menu, project filter, scroll reveals
 * and the starfield. All motion respects prefers-reduced-motion.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ── Theme toggle ─────────────────────────────────────────────────────
  function setTheme(theme, save) {
    root.setAttribute("data-theme", theme);
    if (save) {
      try { localStorage.setItem("theme", theme); } catch (e) {}
    }
    var next = theme === "dark" ? "light" : "dark";
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.setAttribute("aria-label", "Switch to " + next + " theme");
      b.setAttribute("title", "Switch to " + next + " theme");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0c0a1a" : "#faf6ef");
  }

  function initTheme() {
    setTheme(root.getAttribute("data-theme") || "dark", false);
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      });
    });
    // Follow the system setting until the visitor picks one themselves.
    var light = window.matchMedia("(prefers-color-scheme: light)");
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem("theme"); } catch (err) {}
      if (!saved) setTheme(e.matches ? "light" : "dark", false);
    };
    if (light.addEventListener) light.addEventListener("change", onChange);
  }

  // ── Mobile menu ──────────────────────────────────────────────────────
  function initMenu() {
    var btn = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;

    function close(focusButton) {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Open menu");
      if (focusButton) btn.focus();
    }
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) close(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) close(true);
    });
  }

  // ── Project filter ───────────────────────────────────────────────────
  function initFilter() {
    var buttons = document.querySelectorAll(".filter");
    var cards = document.querySelectorAll(".project-card");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        cards.forEach(function (c) {
          var show = f === "all" || c.getAttribute("data-category") === f;
          c.hidden = !show;
          if (show) c.classList.add("is-visible");
        });
      });
    });
  }

  // ── Scroll reveals ───────────────────────────────────────────────────
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach(function (el) { io.observe(el); });
  }

  // ── Hero orbit: stop the planets for reduced-motion visitors ─────────
  function initOrbit() {
    var svg = document.querySelector(".orbit-svg");
    if (!svg || !svg.pauseAnimations) return;
    var apply = function () {
      if (reduceMotion.matches) svg.pauseAnimations();
      else svg.unpauseAnimations();
    };
    apply();
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", apply);
  }

  // ── Starfield: 2D canvas, three depth layers, gentle twinkle ─────────
  function initStars() {
    var canvas = document.querySelector(".starfield");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var stars = [];
    var w = 0;
    var h = 0;
    var raf = 0;
    var scrollY = window.scrollY;

    function starColor() {
      return getComputedStyle(root).getPropertyValue("--star-rgb").trim() || "238,235,248";
    }
    var rgb = starColor();

    function build() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(220, (w * h) / 7000));
      stars = [];
      for (var i = 0; i < count; i++) {
        var depth = Math.random();
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h * 1.6,
          r: 0.35 + depth * 1.15,
          depth: 0.15 + depth * 0.6, // parallax factor
          base: 0.25 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.2,
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      var span = h * 1.6;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var y = (s.y - scrollY * s.depth * 0.25) % span;
        if (y < 0) y += span;
        if (y > h) continue;
        var tw = reduceMotion.matches ? 1 : 0.7 + 0.3 * Math.sin(t / 1000 * s.speed + s.phase);
        ctx.globalAlpha = s.base * tw;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgb(" + rgb + ")";
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function loop(t) {
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduceMotion.matches) draw(0);
      else raf = requestAnimationFrame(loop);
    }

    build();
    start();

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { build(); start(); }, 150);
    });
    window.addEventListener("scroll", function () {
      scrollY = window.scrollY;
      if (reduceMotion.matches) draw(0);
    }, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    });
    new MutationObserver(function () {
      rgb = starColor();
      if (reduceMotion.matches) draw(0);
    }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", start);
  }

  function init() {
    initTheme();
    initMenu();
    initFilter();
    initReveal();
    initOrbit();
    initStars();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
