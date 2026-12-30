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

  // ── Starfield: 2D canvas with depth, glints, a milky-way band and the
  //    odd shooting star. Static frame for reduced-motion visitors. ──────
  function initStars() {
    var canvas = document.querySelector(".starfield");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var stars = [];
    // The milky-way band never moves, so it lives on its own canvas, drawn once.
    var band = document.createElement("canvas");
    band.className = "starband";
    band.setAttribute("aria-hidden", "true");
    canvas.parentNode.insertBefore(band, canvas);
    var sprites = {}; // pre-rendered glint images, one per colour
    var lastFrame = 0;
    var meteors = [];
    var nextMeteor = 0;
    var w = 0;
    var h = 0;
    var raf = 0;
    var scrollY = window.scrollY;
    var TINTS = ["255,214,170", "200,180,255", "170,235,255", "255,190,225"];

    function themeRgb() {
      return getComputedStyle(root).getPropertyValue("--star-rgb").trim() || "238,235,248";
    }
    function isLight() { return root.getAttribute("data-theme") === "light"; }
    var rgb = themeRgb();

    function gauss() { return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; }

    function buildBand() {
      // A soft diagonal river of tiny stars and haze, drawn once.
      band.width = Math.round(w * dpr);
      band.height = Math.round(h * dpr);
      var b = band.getContext("2d");
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      var len = Math.hypot(w, h);
      b.translate(w * 0.5, h * 0.5);
      b.rotate(-0.42);
      var haze = b.createLinearGradient(0, -h * 0.22, 0, h * 0.22);
      var c = isLight() ? "120,90,200" : "185,160,255";
      haze.addColorStop(0, "rgba(" + c + ",0)");
      haze.addColorStop(0.5, "rgba(" + c + "," + (isLight() ? 0.05 : 0.07) + ")");
      haze.addColorStop(1, "rgba(" + c + ",0)");
      b.fillStyle = haze;
      b.fillRect(-len / 2, -h * 0.22, len, h * 0.44);
      var n = Math.round(Math.min(900, len * 0.7));
      b.fillStyle = "rgb(" + rgb + ")";
      for (var i = 0; i < n; i++) {
        b.globalAlpha = 0.08 + Math.random() * 0.35;
        b.beginPath();
        b.arc((Math.random() - 0.5) * len, gauss() * h * 0.14, Math.random() * 0.7 + 0.2, 0, Math.PI * 2);
        b.fill();
      }
      b.globalAlpha = 1;
    }

    function build() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(340, (w * h) / 4200));
      stars = [];
      for (var i = 0; i < count; i++) {
        var depth = Math.random();
        var bright = Math.random() < 0.035;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h * 1.6,
          r: bright ? 1.3 + Math.random() * 0.8 : 0.35 + depth * 1.1,
          depth: 0.15 + depth * 0.6, // parallax factor
          base: bright ? 0.95 : 0.3 + Math.random() * 0.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.4,
          tint: Math.random() < 0.22 ? TINTS[i % TINTS.length] : null,
          glint: bright,
        });
      }
      buildBand();
    }

    function sprite(color) {
      // A soft halo with a four-point spike, drawn once at 32px.
      if (sprites[color]) return sprites[color];
      var c = document.createElement("canvas");
      c.width = c.height = 64;
      var g = c.getContext("2d");
      var rad = g.createRadialGradient(32, 32, 0, 32, 32, 22);
      rad.addColorStop(0, "rgba(" + color + ",0.6)");
      rad.addColorStop(1, "rgba(" + color + ",0)");
      g.fillStyle = rad;
      g.fillRect(0, 0, 64, 64);
      g.strokeStyle = "rgba(" + color + ",0.55)";
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(4, 32); g.lineTo(60, 32);
      g.moveTo(32, 4); g.lineTo(32, 60);
      g.stroke();
      return (sprites[color] = c);
    }

    function drawGlint(x, y, r, a, color) {
      var size = r * 14;
      ctx.globalAlpha = a;
      ctx.drawImage(sprite(color), x - size / 2, y - size / 2, size, size);
    }

    function spawnMeteor(t) {
      var fromLeft = Math.random() < 0.5;
      var angle = (fromLeft ? 0.35 : Math.PI - 0.35) + (Math.random() - 0.5) * 0.25;
      meteors.push({
        x: fromLeft ? Math.random() * w * 0.6 : w * 0.4 + Math.random() * w * 0.6,
        y: Math.random() * h * 0.45,
        vx: Math.cos(angle),
        vy: Math.sin(angle),
        speed: 0.75 + Math.random() * 0.5, // px per ms
        len: 120 + Math.random() * 120,
        born: t,
        life: 900 + Math.random() * 500,
      });
      nextMeteor = t + 3500 + Math.random() * 6000;
    }

    function drawMeteors(t) {
      for (var i = meteors.length - 1; i >= 0; i--) {
        var m = meteors[i];
        var age = t - m.born;
        if (age > m.life) { meteors.splice(i, 1); continue; }
        var p = age / m.life;
        var hx = m.x + m.vx * m.speed * age;
        var hy = m.y + m.vy * m.speed * age;
        var tl = m.len * Math.min(1, p * 3);
        var fade = p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3;
        var g = ctx.createLinearGradient(hx, hy, hx - m.vx * tl, hy - m.vy * tl);
        g.addColorStop(0, "rgba(" + rgb + "," + 0.95 * fade + ")");
        g.addColorStop(1, "rgba(" + rgb + ",0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx - m.vx * tl, hy - m.vy * tl);
        ctx.stroke();
        ctx.fillStyle = "rgba(" + rgb + "," + fade + ")";
        ctx.beginPath();
        ctx.arc(hx, hy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      var span = h * 1.6;
      var still = reduceMotion.matches;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var y = (s.y - scrollY * s.depth * 0.25) % span;
        if (y < 0) y += span;
        if (y > h + 10) continue;
        var tw = still ? 1 : 0.65 + 0.35 * Math.sin(t / 1000 * s.speed + s.phase);
        var color = s.tint && !isLight() ? s.tint : rgb;
        var a = s.base * tw;
        if (s.glint) drawGlint(s.x, y, s.r, a, color);
        ctx.globalAlpha = a;
        ctx.fillStyle = "rgb(" + color + ")";
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!still) {
        if (!nextMeteor) nextMeteor = t + 1800;
        if (t > nextMeteor) spawnMeteor(t);
        drawMeteors(t);
      }
    }

    function loop(t) {
      if (t - lastFrame > 32) { draw(t); lastFrame = t; } // ~30 fps is plenty for twinkle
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
      else { nextMeteor = 0; start(); }
    });
    new MutationObserver(function () {
      rgb = themeRgb();
      sprites = {};
      buildBand();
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
