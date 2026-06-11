/**
 * space-background.js — Global fixed starfield canvas + scattered planet images
 */
(function initSpaceBackground() {
  if (typeof THREE === 'undefined') return;

  let renderer = null;
  let scene = null;
  let camera = null;
  let stars = null;
  let canvas = null;

  function buildStarfield() {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 10;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true
    });
    stars = new THREE.Points(geo, mat);
    scene.add(stars);
  }

  function resize() {
    if (!canvas || !renderer || !camera) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function animate() {
    requestAnimationFrame(animate);
    const t = Date.now() * 0.001;
    if (stars) {
      stars.rotation.y = t * 0.008;
      stars.rotation.x = t * 0.004;
    }
    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  function tryInit() {
    canvas = document.getElementById('spaceCanvas');
    if (!canvas || renderer) return !!renderer;

    scene  = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    resize();
    buildStarfield();
    window.addEventListener('resize', resize);
    animate();
    return true;
  }

  function waitForCanvas() {
    if (tryInit()) return;
    const obs = new MutationObserver(() => { if (tryInit()) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
    let n = 0;
    const poll = () => {
      if (tryInit() || ++n > 15) return;
      setTimeout(poll, 200);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', poll);
    } else {
      poll();
    }
  }

  waitForCanvas();
})();


/**
 * Scattered planets — Using actual planet/moon images (I1-I6)
 * Positioned at edges/corners to not cover any text
 * Opacity and brightness increased for better visibility
 */
(function initScatteredPlanets() {
  const PLANET_CONFIGS = [
    // I1 — crescent moon, top-left, partially off-screen
    {
      src: 'assets/I1.webp',
      size: 180,
      top: '3%',
      left: '-60px',
      right: null,
      opacity: 0.55,
      animation: 'planetFloat1',
      duration: 28,
      rotate: true,
      rotateDuration: 120
    },
    // I5 — half moon, top-right corner
    {
      src: 'assets/I5.jpg',
      size: 120,
      top: '6%',
      left: null,
      right: '2%',
      opacity: 0.50,
      animation: 'planetFloat2',
      duration: 24,
      rotate: false,
      rotateDuration: 0
    },
    // I3 — large detailed moon, right edge mid-page, partially off
    {
      src: 'assets/I3.jpg',
      size: 220,
      top: '25%',
      left: null,
      right: '-80px',
      opacity: 0.45,
      animation: 'planetFloat3',
      duration: 30,
      rotate: true,
      rotateDuration: 200
    },
    // I6 — smooth planet, left side
    {
      src: 'assets/I6.jpg',
      size: 90,
      top: '42%',
      left: '3%',
      right: null,
      opacity: 0.50,
      animation: 'planetFloat4',
      duration: 20,
      rotate: true,
      rotateDuration: 80
    },
    // I2 — dark planet, bottom-left, large and partially off
    {
      src: 'assets/I2.jpg',
      size: 200,
      top: '60%',
      left: '-90px',
      right: null,
      opacity: 0.45,
      animation: 'planetFloat2',
      duration: 32,
      rotate: true,
      rotateDuration: 150
    },
    // I4 — moon and earth, right side lower
    {
      src: 'assets/I4.jpg',
      size: 160,
      top: '72%',
      left: null,
      right: '-50px',
      opacity: 0.48,
      animation: 'planetFloat1',
      duration: 26,
      rotate: false,
      rotateDuration: 0
    },
    // I5 again — smaller, bottom-left
    {
      src: 'assets/I5.jpg',
      size: 70,
      top: '85%',
      left: '5%',
      right: null,
      opacity: 0.45,
      animation: 'planetFloat3',
      duration: 18,
      rotate: true,
      rotateDuration: 100
    },
    // I3 again — small, bottom-right area
    {
      src: 'assets/I3.jpg',
      size: 100,
      top: '92%',
      left: null,
      right: '3%',
      opacity: 0.40,
      animation: 'planetFloat4',
      duration: 22,
      rotate: true,
      rotateDuration: 180
    }
  ];

  function createPlanets() {
    const container = document.getElementById('planetsLayer');
    if (!container) return false;

    // Clear existing planets
    container.innerHTML = '';

    PLANET_CONFIGS.forEach((cfg, i) => {
      const el = document.createElement('div');
      el.className = 'scattered-planet';

      // Create the image element
      const img = document.createElement('img');
      img.src = cfg.src;
      img.alt = '';
      img.loading = 'lazy';

      // Apply rotation to img if configured
      if (cfg.rotate && cfg.rotateDuration > 0) {
        img.style.animation = `planetRotate ${cfg.rotateDuration}s linear infinite`;
      }

      el.appendChild(img);

      el.style.cssText = `
        width: ${cfg.size}px;
        height: ${cfg.size}px;
        top: ${cfg.top};
        ${cfg.left !== null ? 'left: ' + cfg.left + ';' : ''}
        ${cfg.right !== null ? 'right: ' + cfg.right + ';' : ''}
        opacity: ${cfg.opacity};
        animation: ${cfg.animation} ${cfg.duration}s ease-in-out infinite;
        animation-delay: ${i * 1.5}s;
      `;

      container.appendChild(el);
    });

    return true;
  }

  function waitForLayer() {
    if (createPlanets()) return;
    const obs = new MutationObserver(() => { if (createPlanets()) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
    let n = 0;
    const poll = () => {
      if (createPlanets() || ++n > 15) return;
      setTimeout(poll, 200);
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', poll);
    } else {
      poll();
    }
  }

  waitForLayer();
})();