/**
 * projects-3d.js  —  Space-themed 3D projects section
 *
 * Features:
 *  • Starfield background rendered in Three.js scene (Points geometry)
 *  • Emoji sprites float with per-sprite phase offsets
 *  • Category switch: sprites animate in with a pop-in (GSAP scale 0 → 1)
 *  • Click: overlay bounces open, sprite emoji swaps to 😊, thanks toast shown
 *  • Message bubble: rotates through happy/sad messages for random sprites
 *  • Sad emoji 😢 appears on a random subset of ignored projects (not all)
 *  • Empty category: shows "Coming Soon" state, hides canvas
 *  • WebGL fallback: shows Coming Soon if WebGL unavailable
 */

/* ORIGINAL projects-3d.js — preserved for content reference
class Projects3D { ... }
(see git history / commented file for the previous version)
*/

// ─── WebGL detection ────────────────────────────────────────────────────────
function isWebGLSupported() {
  try {
    const c = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

// ─── Main class ─────────────────────────────────────────────────────────────
class Projects3D {
  constructor(canvasId) {
    this.canvas    = document.getElementById(canvasId);
    this.scene     = new THREE.Scene();
    this.camera    = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    this.renderer  = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });

    this.sprites      = [];     // THREE.Sprite objects
    this.projectRefs  = [];     // matching project data
    this.spritePhases = [];     // per-sprite float phase offsets
    this.currentCategory = 'case-studies';
    this.messageTimer    = null;
    this.raycaster       = new THREE.Raycaster();
    this.mouse           = new THREE.Vector2();
    this.stars           = null;  // Points object for starfield

    // Engagement message pools
    this.messages = {
      happy: [
        '👋 Check this one out!',
        '✨ This one\'s a favorite!',
        '🔥 Look at this project!',
        '💡 Here\'s something cool →',
        '🚀 This one\'s worth a click!',
        '🌟 Don\'t miss this one!'
      ],
      sad: [
        '😢 Please check this one too...',
        '🥺 This project needs some love!',
        '😔 Don\'t leave this one behind...',
        '💔 Give this one a chance?',
        '🙏 Just one click, I promise!'
      ]
    };

    // Track which projects show sad emoji (random subset of ignored ones)
    this.sadEmojiProjects = new Set();

    this.init();
  }

  // ── Init ──────────────────────────────────────────────────────────────────
  init() {
    const w = this.canvas.parentElement.clientWidth || 600;
    const h = parseInt(getComputedStyle(this.canvas).height) || 400;

    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.camera.position.set(0, 0, 6);

    // Ambient light (needed for MeshBasicMaterial sprites)
    this.scene.add(new THREE.AmbientLight(0xffffff, 1));

    // Build starfield
    this._buildStarfield();

    // Load initial category
    this.loadCategory(this.currentCategory);

    // Category button listeners
    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.category;
        if (window.UserTracker) window.UserTracker.recordCategoryOpen(cat);
        this.loadCategory(cat);
      });
    });

    // Overlay close
    const closeBtn = document.getElementById('overlayClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this._closeOverlay());
    }

    // Canvas interactions
    this.canvas.addEventListener('click',     e => this._onClick(e));
    this.canvas.addEventListener('mousemove', e => this._onMouseMove(e));

    // Resize
    window.addEventListener('resize', () => this._onResize());

    // Animation loop
    this._animate();

    // Message cycle — starts after a short delay
    this.messageTimer = setTimeout(() => this._showNextMessage(), 2500);
  }

  // ── Starfield ─────────────────────────────────────────────────────────────
  _buildStarfield() {
    const count = 280;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 4; // behind sprites
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true
    });
    this.stars = new THREE.Points(geo, mat);
    this.scene.add(this.stars);
  }

  // ── Emoji texture canvas ──────────────────────────────────────────────────
  _makeEmojiTexture(emoji, color) {
    const sz  = 256;
    const cvs = document.createElement('canvas');
    cvs.width = cvs.height = sz;
    const ctx = cvs.getContext('2d');

    // Soft glow circle
    const grad = ctx.createRadialGradient(sz/2, sz/2, 0, sz/2, sz/2, sz/2);
    grad.addColorStop(0,   color + '44');
    grad.addColorStop(0.6, color + '11');
    grad.addColorStop(1,   'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sz/2, sz/2, sz/2, 0, Math.PI * 2);
    ctx.fill();

    // Emoji character
    ctx.font         = `${Math.round(sz * 0.48)}px serif`;
    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji, sz / 2, sz / 2 + sz * 0.03);

    return new THREE.CanvasTexture(cvs);
  }

  // ── Decide which ignored projects get sad emoji (random ~50%) ─────────────
  _refreshSadSet(projects) {
    this.sadEmojiProjects.clear();
    const ignored = projects.filter(p =>
      window.UserTracker && window.UserTracker.isProjectIgnored(p.id)
    );
    // Pick a random subset (~half, minimum 1 if any ignored)
    ignored.forEach(p => {
      if (Math.random() < 0.5) this.sadEmojiProjects.add(p.id);
    });
    // Always add at least one if any ignored (so the feature is visible)
    if (ignored.length > 0 && this.sadEmojiProjects.size === 0) {
      const pick = ignored[Math.floor(Math.random() * ignored.length)];
      this.sadEmojiProjects.add(pick.id);
    }
  }

  // ── Load category ─────────────────────────────────────────────────────────
  loadCategory(categoryId) {
    // Clear old sprites
    this.sprites.forEach(s => {
      s.material.map.dispose();
      s.material.dispose();
      this.scene.remove(s);
    });
    this.sprites     = [];
    this.projectRefs = [];
    this.spritePhases = [];
    this.currentCategory = categoryId;

    // Close any open overlay
    this._closeOverlay(true);

    const projects = (window.PROJECTS_DATA && window.PROJECTS_DATA[categoryId]) || [];
    const emptyEl  = document.getElementById('canvasEmptyState');

    if (projects.length === 0) {
      // Show "Coming Soon" state
      this.canvas.style.display = 'none';
      if (emptyEl) emptyEl.removeAttribute('hidden');
      return;
    }

    // Hide "Coming Soon", show canvas
    this.canvas.style.display = 'block';
    if (emptyEl) emptyEl.setAttribute('hidden', '');

    // Decide sad emoji set for this load
    this._refreshSadSet(projects);

    // Grid layout: max 3 per row
    const cols     = Math.min(projects.length, 3);
    const rows     = Math.ceil(projects.length / cols);
    const spacingX = 2.4;
    const spacingY = 2.5;

    projects.forEach((proj, i) => {
      const row = Math.floor(i / cols);
      const col = i % cols;
      const totalInRow = Math.min(projects.length - row * cols, cols);

      // Use sad emoji for random subset of ignored
      const useSad   = this.sadEmojiProjects.has(proj.id);
      const emoji    = useSad ? '😢' : proj.emoji;
      const texture  = this._makeEmojiTexture(emoji, proj.color);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite   = new THREE.Sprite(material);

      const offsetX = (col - (totalInRow - 1) / 2) * spacingX;
      const offsetY = (rows === 1 ? 0 : (rows - 1) / 2 - row) * spacingY;

      // Start scaled to zero for pop-in
      sprite.position.set(offsetX, offsetY, 0);
      sprite.scale.set(0, 0, 1);
      sprite.userData = { projectId: proj.id, index: i, baseX: offsetX, baseY: offsetY };

      this.scene.add(sprite);
      this.sprites.push(sprite);
      this.projectRefs.push(proj);
      this.spritePhases.push(Math.random() * Math.PI * 2);

      // Pop-in animation — staggered
      if (window.gsap) {
        gsap.to(sprite.scale, {
          x: 1.5, y: 1.5,
          duration: 0.55,
          delay: i * 0.1,
          ease: 'back.out(1.7)'
        });
      } else {
        // Fallback: instant show
        sprite.scale.set(1.5, 1.5, 1);
      }
    });

    // Adjust camera Z based on row count
    const targetZ = 5 + rows * 0.6;
    if (window.gsap) {
      gsap.to(this.camera.position, { z: targetZ, duration: 0.6 });
    } else {
      this.camera.position.z = targetZ;
    }

    // Resize canvas height
    const newH = Math.max(320, rows * 260);
    this.canvas.style.height = newH + 'px';
    this._onResize();
  }

  // ── Swap a sprite's emoji texture in-scene ────────────────────────────────
  _swapSpriteEmoji(spriteIdx, emoji, color) {
    const sprite = this.sprites[spriteIdx];
    if (!sprite) return;
    const oldTex = sprite.material.map;
    sprite.material.map = this._makeEmojiTexture(emoji, color);
    sprite.material.needsUpdate = true;
    if (oldTex) oldTex.dispose();
  }

  // ── Open overlay with bounce animation ───────────────────────────────────
  _openOverlay(proj, spriteIdx) {
    const overlay   = document.getElementById('projectDetailOverlay');
    const satMsg    = document.getElementById('overlaySatisfiedMsg');
    const emojiEl   = document.getElementById('overlayEmoji');
    const titleEl   = document.getElementById('overlayTitle');
    const descEl    = document.getElementById('overlayDesc');
    const tagsEl    = document.getElementById('overlayTags');
    const linkEl    = document.getElementById('overlayLink');
    if (!overlay) return;

    // Record view
    const viewCount = window.UserTracker ? window.UserTracker.recordProjectView(proj.id) : 1;

    // Satisfied message (shows after 1st view)
    if (satMsg) {
      satMsg.textContent = viewCount === 1
        ? '😊 Thanks for checking this out!'
        : '😊 Glad you\'re looking again!';
    }

    // Swap sprite to satisfied emoji
    this._swapSpriteEmoji(spriteIdx, '😊', proj.color);

    // Populate overlay content
    if (emojiEl) emojiEl.textContent = proj.emoji;
    if (titleEl) titleEl.textContent = proj.title;
    if (descEl)  descEl.textContent  = proj.description;
    if (tagsEl)  tagsEl.innerHTML    = proj.tags
      .map(t => `<span class="overlay-tag">${t}</span>`)
      .join('');
    if (linkEl)  linkEl.href = proj.link;

    // Animate open
    overlay.classList.add('open');

    // Show thanks toast
    this._showThanksToast();
  }

  _closeOverlay(instant) {
    const overlay = document.getElementById('projectDetailOverlay');
    if (overlay) overlay.classList.remove('open');
  }

  // ── Thanks toast ──────────────────────────────────────────────────────────
  _showThanksToast() {
    const toast = document.getElementById('thanksToast');
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  }

  // ── Message bubble cycle ──────────────────────────────────────────────────
  _showNextMessage() {
    if (this.sprites.length === 0) {
      this.messageTimer = setTimeout(() => this._showNextMessage(), 3000);
      return;
    }

    const bubble = document.getElementById('projectMessageBubble');
    const msgEl  = document.getElementById('projectMessageText');
    if (!bubble || !msgEl) return;

    // Pick random sprite
    const idx  = Math.floor(Math.random() * this.sprites.length);
    const proj = this.projectRefs[idx];
    if (!proj) return;

    // Determine if this project is in sad set
    const isSad = this.sadEmojiProjects.has(proj.id);
    const pool  = isSad ? this.messages.sad : this.messages.happy;
    msgEl.textContent = pool[Math.floor(Math.random() * pool.length)];

    // Show bubble
    bubble.classList.add('visible');

    // Pulse the sprite
    const sprite = this.sprites[idx];
    if (sprite && window.gsap) {
      gsap.to(sprite.scale, {
        x: 1.9, y: 1.9,
        duration: 0.28,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      });
    }

    // Auto-hide, schedule next
    setTimeout(() => bubble.classList.remove('visible'), 2600);
    this.messageTimer = setTimeout(() => this._showNextMessage(), 4500);

    // Mark ignored if seen 2+ times (for future loads to assign sad emoji)
    if (window.UserTracker) {
      const vc = window.UserTracker.getProjectViewCount(proj.id);
      if (vc >= 2 && !window.UserTracker.isProjectIgnored(proj.id)) {
        window.UserTracker.markProjectIgnored(proj.id);
      }
    }
  }

  // ── Click handler ─────────────────────────────────────────────────────────
  _onClick(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width)  * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top)  / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const hits = this.raycaster.intersectObjects(this.sprites);
    if (hits.length === 0) return;

    const sprite = hits[0].object;
    const { index } = sprite.userData;
    const proj = this.projectRefs[index];
    if (!proj) return;

    // Click bounce
    if (window.gsap) {
      gsap.to(sprite.scale, {
        x: 2.2, y: 2.2,
        duration: 0.12,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out'
      });
    }

    this._openOverlay(proj, index);
  }

  // ── Mouse move (cursor) ───────────────────────────────────────────────────
  _onMouseMove(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width)  * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top)  / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const hits = this.raycaster.intersectObjects(this.sprites);
    this.canvas.style.cursor = hits.length > 0 ? 'pointer' : 'default';
  }

  // ── Resize ────────────────────────────────────────────────────────────────
  _onResize() {
    const w = this.canvas.parentElement.clientWidth || 600;
    const h = this.canvas.clientHeight || 400;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  // ── Animation loop ────────────────────────────────────────────────────────
  _animate() {
    requestAnimationFrame(() => this._animate());
    const t = Date.now() * 0.001;

    // Float each sprite on its own sine wave
    this.sprites.forEach((s, i) => {
      const base = s.userData.baseY || 0;
      s.position.y = base + Math.sin(t * 0.8 + this.spritePhases[i]) * 0.18;
    });

    // Slowly rotate starfield
    if (this.stars) {
      this.stars.rotation.y = t * 0.012;
      this.stars.rotation.x = t * 0.006;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// ─── Initialization — waits for React to render the canvas ──────────────────
(function initWhenReady() {
  let p3d = null;

  function tryInit() {
    if (p3d) return true;
    const canvas = document.getElementById('projectsCanvas');
    if (!canvas) return false;

    if (!isWebGLSupported()) {
      // Show "Coming Soon" fallback for all
      canvas.style.display = 'none';
      const em = document.getElementById('canvasEmptyState');
      if (em) {
        em.removeAttribute('hidden');
        const icon  = em.querySelector('.empty-icon');
        const label = em.querySelector('.empty-label');
        const sub   = em.querySelector('.empty-sub');
        if (icon)  icon.textContent  = '🌐';
        if (label) label.textContent = 'WebGL not supported';
        if (sub)   sub.textContent   = 'Try a modern browser for the 3D experience.';
      }
      return true;
    }

    try {
      p3d = new Projects3D('projectsCanvas');
      window.projects3D = p3d;
      return true;
    } catch (e) {
      console.error('[Projects3D] Init error:', e);
      return false;
    }
  }

  // MutationObserver — fires as soon as React adds the canvas to DOM
  const obs = new MutationObserver(() => {
    if (tryInit()) obs.disconnect();
  });
  obs.observe(document.body, { childList: true, subtree: true });

  // Polling fallback (exponential backoff, max 10 attempts)
  let attempt = 0;
  function poll() {
    if (p3d) return;
    if (tryInit()) { obs.disconnect(); return; }
    if (++attempt < 10) setTimeout(poll, 200 * Math.min(attempt, 5));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', poll);
  } else {
    poll();
  }

  // Safety net at 1s and 2.5s
  setTimeout(poll, 1000);
  setTimeout(poll, 2500);
})();
