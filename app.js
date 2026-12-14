(() => {
  const COLORWAYS = [
    {
      index: 0,
      code: '01 / 04',
      num: '01',
      kicker: '01 // MONOLITH',
      word: 'CHALK',
      name: 'Chalk & Bone',
      shortName: 'Chalk',
      image: 'assets/shoe-chalk.webp',
      bg: [214, 211, 203],
      ink: [26, 25, 22],
      mutedAlpha: 0.62,
      surfaceAlpha: 0.34,
      surfaceStrongAlpha: 0.64,
      borderAlpha: 0.14,
      accent: [201, 100, 59],
      accentInk: [252, 250, 246],
      dockBg: [245, 243, 238, 0.8],
      swatches: ['#EAE6DD', '#C8BCA8', '#E6E1D5', '#C9643B'],
      hotspots: {
        heel: { tag: '01', title: 'Terracotta Pull Tab' },
        upper: { tag: '02', title: 'Alabaster Mono-Knit' },
        sole: { tag: '03', title: 'Ivory Nitrogen EVA' }
      }
    },
    {
      index: 1,
      code: '02 / 04',
      num: '02',
      kicker: '02 // NIGHT CADENCE',
      word: 'OBSIDIAN',
      name: 'Obsidian & Ember',
      shortName: 'Obsidian',
      image: 'assets/shoe-obsidian.webp',
      bg: [22, 23, 26],
      ink: [244, 242, 237],
      mutedAlpha: 0.66,
      surfaceAlpha: 0.08,
      surfaceStrongAlpha: 0.16,
      borderAlpha: 0.16,
      accent: [232, 90, 42],
      accentInk: [255, 255, 255],
      dockBg: [30, 31, 35, 0.84],
      swatches: ['#3A3B3E', '#202124', '#2D2E32', '#E85A2A'],
      hotspots: {
        heel: { tag: '01', title: 'Burnt Ember Tab' },
        upper: { tag: '02', title: 'Carbon Stealth Knit' },
        sole: { tag: '03', title: 'Graphite Nitrogen EVA' }
      }
    },
    {
      index: 2,
      code: '03 / 04',
      num: '03',
      kicker: '03 // TERRAIN',
      word: 'SAGE',
      name: 'Sage & Slate',
      shortName: 'Sage',
      image: 'assets/shoe-sage.webp',
      bg: [196, 203, 193],
      ink: [24, 33, 27],
      mutedAlpha: 0.64,
      surfaceAlpha: 0.34,
      surfaceStrongAlpha: 0.62,
      borderAlpha: 0.14,
      accent: [72, 107, 83],
      accentInk: [248, 250, 247],
      dockBg: [228, 233, 226, 0.82],
      swatches: ['#B5C2B4', '#8F8F78', '#E3DFD6', '#4E633D'],
      hotspots: {
        heel: { tag: '01', title: 'Alpine Moss Tab' },
        upper: { tag: '02', title: 'Mineral Sage Knit' },
        sole: { tag: '03', title: 'Limestone EVA' }
      }
    },
    {
      index: 3,
      code: '04 / 04',
      num: '04',
      kicker: '04 // VELOCITY',
      word: 'COBALT',
      name: 'Cobalt & Silver',
      shortName: 'Cobalt',
      image: 'assets/shoe-cobalt.webp',
      bg: [197, 207, 217],
      ink: [17, 24, 39],
      mutedAlpha: 0.64,
      surfaceAlpha: 0.36,
      surfaceStrongAlpha: 0.66,
      borderAlpha: 0.14,
      accent: [37, 88, 212],
      accentInk: [255, 255, 255],
      dockBg: [228, 235, 243, 0.82],
      swatches: ['#CFD4DC', '#2A437E', '#E6EAF0', '#1D52B8'],
      hotspots: {
        heel: { tag: '01', title: 'Electric Blue Tab' },
        upper: { tag: '02', title: 'Glacial Silver Knit' },
        sole: { tag: '03', title: 'Ice-White Rocker EVA' }
      }
    }
  ];

  const root = document.documentElement;
  const chapters = Array.from(document.querySelectorAll('.scroll-chapter'));
  const dockSwatches = Array.from(document.querySelectorAll('.dock-swatch'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const dockProgress = document.getElementById('dock-progress');

  const statusCode = document.getElementById('status-code');
  const statusName = document.getElementById('status-name');
  const kineticNum = document.getElementById('kinetic-num');
  const kineticWord = document.getElementById('kinetic-word');
  const captionKicker = document.getElementById('caption-kicker');
  const captionTitle = document.getElementById('caption-title');
  const captionSwatches = document.getElementById('caption-swatches');
  const angleReadout = document.getElementById('angle-readout');
  const dragHint = document.getElementById('drag-hint');

  const spinToggle = document.getElementById('spin-toggle');
  const fxToggle = document.getElementById('fx-toggle');
  const fxLabel = document.getElementById('fx-label');

  const canvasStage = document.getElementById('canvas-stage');
  const canvasEl = document.getElementById('kinetic-canvas');
  const shoeFallback = document.getElementById('shoe-fallback');
  const fallbackStack = document.getElementById('fallback-stack');
  const fallbackLayers = COLORWAYS.map((_, i) => document.getElementById(`fb-${i}`));

  const hotspotBtns = {
    heel: document.getElementById('hotspot-heel'),
    upper: document.getElementById('hotspot-upper'),
    sole: document.getElementById('hotspot-sole')
  };
  const hotspotCard = document.getElementById('hotspot-card');
  const hotspotTag = document.getElementById('hotspot-tag');
  const hotspotTitle = document.getElementById('hotspot-title');
  const hotspotClose = document.getElementById('hotspot-close');

  const reserveImg = document.getElementById('reserve-preview-img');
  const reserveColorLabel = document.getElementById('reserve-colorway-label');
  const reservePillsContainer = document.getElementById('reserve-color-pills');
  const sizeGrid = document.getElementById('size-grid');
  const reserveSubmit = document.getElementById('reserve-submit');

  const bagTrigger = document.getElementById('bag-trigger');
  const bagCount = document.getElementById('bag-count');
  const bagDrawer = document.getElementById('bag-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const bagList = document.getElementById('bag-list');
  const drawerEmpty = document.getElementById('drawer-empty');
  const bagSubtotal = document.getElementById('bag-subtotal');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutConfirm = document.getElementById('checkout-confirm');

  let fxMode = 'wave'; // 'wave' | 'dissolve'
  let autoSpin = true;
  let activeIndex = 0;
  let selectedReserveColor = 0;
  let selectedSize = 'US 9';
  let openHotspot = null;
  let bag = [];

  // 3D rotation & physics state
  let scrollPos = 0;
  let smoothScrollPos = 0;
  let lastAppliedPos = -999;
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  let spinAngle = 0.25; // slight 3/4 initial hero angle
  let dragRotY = 0;
  let dragRotX = 0.08;
  let velY = 0;
  let velX = 0;
  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;

  let pointerNormX = 0;
  let pointerNormY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;
  let targetSpotX = 50;
  let targetSpotY = 50;
  let smoothSpotX = 50;
  let smoothSpotY = 50;
  let hasInteracted = false;

  // Cached layout metrics (never read layout inside rAF tick)
  let chapterCenters = [];
  let cachedHalfHeight = window.innerHeight * 0.5;
  let lastDegText = '';

  function refreshLayoutMetrics() {
    cachedHalfHeight = window.innerHeight * 0.5;
    chapterCenters = chapters.map((ch) => ch.offsetTop + ch.offsetHeight * 0.5);
  }
  refreshLayoutMetrics();
  window.addEventListener('resize', refreshLayoutMetrics, { passive: true });
  window.addEventListener('load', refreshLayoutMetrics, { passive: true });

  // Color state for WebGL uniforms
  let currentColorState = {
    i0: 0,
    i1: 0,
    t: 0,
    accent: [201 / 255, 100 / 255, 59 / 255],
    ink: [26 / 255, 25 / 255, 22 / 255]
  };

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function damp(a, b, lambda, dt) {
    return lerp(a, b, 1 - Math.exp(-lambda * dt));
  }

  function smoothstep01(t) {
    return t * t * (3 - 2 * t);
  }

  function lerpRgb(c1, c2, t) {
    return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
  }

  function lerpRgba(c1, c2, t) {
    return `rgba(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))}, ${lerp(c1[3], c2[3], t).toFixed(3)})`;
  }

  // Cursor spotlight tracking (damped inside rAF tick)
  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = e.clientY / Math.max(1, window.innerHeight);
      targetSpotX = nx * 100;
      targetSpotY = ny * 100;
      pointerNormX = nx - 0.5;
      pointerNormY = ny - 0.5;
    },
    { passive: true }
  );

  // Drag-to-rotate 360° in 3D with inertia
  canvasStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;
    isDragging = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    velX = 0;
    velY = 0;
    canvasStage.setPointerCapture(e.pointerId);
    if (!hasInteracted) {
      hasInteracted = true;
      dragHint.classList.add('is-hidden');
    }
  });

  canvasStage.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;

    const rotDeltaY = dx * 0.01;
    const rotDeltaX = dy * 0.007;
    dragRotY += rotDeltaY;
    dragRotX = Math.max(-0.75, Math.min(0.75, dragRotX + rotDeltaX));
    velY = lerp(velY, rotDeltaY, 0.55);
    velX = lerp(velX, rotDeltaX, 0.55);
  });

  function stopDragging() {
    isDragging = false;
  }
  canvasStage.addEventListener('pointerup', stopDragging);
  canvasStage.addEventListener('pointercancel', stopDragging);

  canvasStage.addEventListener('dblclick', () => {
    dragRotX = 0.08;
    velX = 0;
    velY = 0.09;
  });

  function computeScrollColorPosition() {
    const viewportMid = window.scrollY + cachedHalfHeight;
    if (!chapterCenters.length) return 0;
    if (viewportMid <= chapterCenters[0]) return 0;
    const last = chapterCenters.length - 1;
    if (viewportMid >= chapterCenters[last]) return last;

    for (let i = 0; i < last; i++) {
      if (viewportMid >= chapterCenters[i] && viewportMid <= chapterCenters[i + 1]) {
        const span = Math.max(1, chapterCenters[i + 1] - chapterCenters[i]);
        return i + (viewportMid - chapterCenters[i]) / span;
      }
    }
    return 0;
  }

  function applyThemeAtPosition(pos) {
    const clamped = Math.max(0, Math.min(COLORWAYS.length - 1, pos));
    if (Math.abs(clamped - lastAppliedPos) < 0.00015) return;
    lastAppliedPos = clamped;

    const i0 = Math.floor(clamped);
    const i1 = Math.min(COLORWAYS.length - 1, i0 + 1);
    const rawT = clamped - i0;
    const t = smoothstep01(rawT);

    const c0 = COLORWAYS[i0];
    const c1 = COLORWAYS[i1];

    const accR = Math.round(lerp(c0.accent[0], c1.accent[0], t));
    const accG = Math.round(lerp(c0.accent[1], c1.accent[1], t));
    const accB = Math.round(lerp(c0.accent[2], c1.accent[2], t));

    const inkR = Math.round(lerp(c0.ink[0], c1.ink[0], t));
    const inkG = Math.round(lerp(c0.ink[1], c1.ink[1], t));
    const inkB = Math.round(lerp(c0.ink[2], c1.ink[2], t));

    root.style.setProperty('--bg', lerpRgb(c0.bg, c1.bg, t));
    root.style.setProperty('--ink', `rgb(${inkR}, ${inkG}, ${inkB})`);
    root.style.setProperty('--accent', `rgb(${accR}, ${accG}, ${accB})`);
    root.style.setProperty('--accent-rgb', `${accR}, ${accG}, ${accB}`);
    root.style.setProperty('--accent-ink', lerpRgb(c0.accentInk, c1.accentInk, t));
    root.style.setProperty('--dock-bg', lerpRgba(c0.dockBg, c1.dockBg, t));

    const mutedA = lerp(c0.mutedAlpha, c1.mutedAlpha, t).toFixed(3);
    root.style.setProperty('--muted', `rgba(${inkR}, ${inkG}, ${inkB}, ${mutedA})`);

    const borderA = lerp(c0.borderAlpha, c1.borderAlpha, t).toFixed(3);
    root.style.setProperty('--border', `rgba(${inkR}, ${inkG}, ${inkB}, ${borderA})`);

    const surfA = lerp(c0.surfaceAlpha, c1.surfaceAlpha, t).toFixed(3);
    const surfStrongA = lerp(c0.surfaceStrongAlpha, c1.surfaceStrongAlpha, t).toFixed(3);
    root.style.setProperty('--surface', `rgba(255, 255, 255, ${surfA})`);
    root.style.setProperty('--surface-strong', `rgba(255, 255, 255, ${surfStrongA})`);

    currentColorState.i0 = i0;
    currentColorState.i1 = i1;
    currentColorState.t = t;
    currentColorState.accent = [accR / 255, accG / 255, accB / 255];
    currentColorState.ink = [inkR / 255, inkG / 255, inkB / 255];

    // Parallax kinetic watermark drift
    const driftX = (clamped - 1.5) * -45;
    kineticWord.style.transform = `translate3d(${driftX.toFixed(1)}px, 0, 0)`;
    kineticNum.style.transform = `translate3d(0, ${(clamped * -18).toFixed(1)}px, 0)`;

    // Update fallback opacity if active
    fallbackLayers.forEach((img, idx) => {
      if (!img) return;
      if (idx === i0 && idx === i1) {
        img.style.opacity = '1';
      } else if (idx === i0) {
        img.style.opacity = (1 - t).toFixed(4);
      } else if (idx === i1) {
        img.style.opacity = t.toFixed(4);
      } else {
        img.style.opacity = '0';
      }
    });

    const progressPct = (clamped / (COLORWAYS.length - 1)) * 100;
    dockProgress.style.width = `${progressPct.toFixed(2)}%`;

    const nearest = Math.round(clamped);
    if (nearest !== activeIndex) {
      setActiveColorway(nearest);
    }
  }

  function setActiveColorway(idx) {
    activeIndex = idx;
    const cw = COLORWAYS[idx];

    statusCode.textContent = cw.code;
    statusName.textContent = cw.name;
    kineticNum.textContent = cw.num;
    kineticWord.textContent = cw.word;
    captionKicker.textContent = cw.kicker;
    captionTitle.textContent = cw.name;

    captionSwatches.innerHTML = cw.swatches
      .map((hex) => `<span class="palette-chip" style="background:${hex}"></span>`)
      .join('');

    dockSwatches.forEach((btn, i) => btn.classList.toggle('active', i === idx));
    railDots.forEach((dot, i) => dot.classList.toggle('active', i === idx));

    if (openHotspot) {
      renderHotspot(openHotspot);
    }
    selectReserveColor(idx);
  }

  function renderHotspot(key) {
    openHotspot = key;
    const data = COLORWAYS[activeIndex].hotspots[key];
    hotspotTag.textContent = data.tag;
    hotspotTitle.textContent = data.title;
    hotspotCard.hidden = false;
    Object.entries(hotspotBtns).forEach(([k, btn]) => btn.classList.toggle('is-open', k === key));
  }

  function closeHotspot() {
    openHotspot = null;
    hotspotCard.hidden = true;
    Object.values(hotspotBtns).forEach((btn) => btn.classList.remove('is-open'));
  }

  function selectReserveColor(idx) {
    selectedReserveColor = idx;
    const cw = COLORWAYS[idx];
    reserveImg.src = cw.image;
    reserveImg.alt = `KINETIC 03 in ${cw.name}`;
    reserveColorLabel.textContent = cw.name;
    Array.from(reservePillsContainer.children).forEach((pill, i) => {
      pill.classList.toggle('active', i === idx);
    });
  }

  function renderReservePills() {
    reservePillsContainer.innerHTML = COLORWAYS.map(
      (cw, idx) => `
      <button type="button" class="reserve-pill ${idx === selectedReserveColor ? 'active' : ''}" data-color="${idx}">
        <span class="reserve-pill-dot" style="background: rgb(${cw.accent.join(',')})"></span>
        <span>${cw.shortName}</span>
      </button>`
    ).join('');

    reservePillsContainer.querySelectorAll('.reserve-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectReserveColor(Number(btn.dataset.color));
      });
    });
  }

  function renderBag() {
    bagCount.textContent = String(bag.length);
    bagSubtotal.textContent = `$${bag.length * 220}`;
    checkoutBtn.disabled = bag.length === 0;
    drawerEmpty.hidden = bag.length > 0;
    checkoutConfirm.hidden = true;

    bagList.innerHTML = bag
      .map(
        (item, i) => `
      <li class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <p class="bag-item-title">${item.name}</p>
          <p class="bag-item-meta">${item.size} &middot; $220</p>
        </div>
        <button type="button" class="bag-remove" data-remove="${i}">Remove</button>
      </li>`
      )
      .join('');

    bagList.querySelectorAll('.bag-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        bag.splice(Number(btn.dataset.remove), 1);
        renderBag();
      });
    });
  }

  function addToBag(colorIdx, size) {
    const cw = COLORWAYS[colorIdx];
    bag.push({ name: cw.name, image: cw.image, size });
    renderBag();
    bagDrawer.hidden = false;
    drawerBackdrop.hidden = false;
  }

  // =========================================================================
  // THREE.JS VOLUMETRIC 3D SNEAKER ENGINE
  // =========================================================================
  let threeEngine = null;

  function initThreeEngine() {
    if (!window.THREE) return null;
    const THREE = window.THREE;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvasStage.clientWidth, canvasStage.clientHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      canvasStage.clientWidth / Math.max(1, canvasStage.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0.15, 7.6);

    const shoeGroup = new THREE.Group();
    scene.add(shoeGroup);

    // Load 4 colorway textures + depth heightmap
    const texLoader = new THREE.TextureLoader();
    const colorTextures = COLORWAYS.map((cw) => {
      const t = texLoader.load(cw.image);
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      return t;
    });
    const depthTexture = texLoader.load('assets/shoe-depth.png');
    depthTexture.minFilter = THREE.LinearFilter;
    depthTexture.magFilter = THREE.LinearFilter;
    depthTexture.generateMipmaps = false;

    // Build closed bilateral 3D sculpted sneaker mesh (front + back shells welded along silhouette edge)
    const W = 4.6;
    const H = W * (540 / 960);
    const segX = 160;
    const segY = 90;

    function buildSculptedShoeGeometry() {
      const cols = segX + 1;
      const rows = segY + 1;
      const perSide = cols * rows;
      const totalVerts = perSide * 2;

      const positions = new Float32Array(totalVerts * 3);
      const uvs = new Float32Array(totalVerts * 2);
      const sides = new Float32Array(totalVerts);
      const indices = [];

      for (let s = 0; s < 2; s++) {
        const sideVal = s === 0 ? 1.0 : -1.0;
        const base = s * perSide;
        for (let iy = 0; iy <= segY; iy++) {
          const v = 1 - iy / segY;
          const y = (0.5 - iy / segY) * H;
          for (let ix = 0; ix <= segX; ix++) {
            const u = ix / segX;
            const x = (u - 0.5) * W;
            const idx = base + iy * cols + ix;
            positions[idx * 3] = x;
            positions[idx * 3 + 1] = y;
            positions[idx * 3 + 2] = 0;
            uvs[idx * 2] = u;
            uvs[idx * 2 + 1] = v;
            sides[idx] = sideVal;
          }
        }

        for (let iy = 0; iy < segY; iy++) {
          for (let ix = 0; ix < segX; ix++) {
            const a = base + iy * cols + ix;
            const b = a + 1;
            const c = a + cols;
            const d = c + 1;
            if (s === 0) {
              indices.push(a, c, b);
              indices.push(b, c, d);
            } else {
              indices.push(a, b, c);
              indices.push(b, d, c);
            }
          }
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setAttribute('aSide', new THREE.BufferAttribute(sides, 1));
      geo.setIndex(indices);
      return geo;
    }

    const uniforms = {
      uTex0: { value: colorTextures[0] },
      uTex1: { value: colorTextures[0] },
      uDepth: { value: depthTexture },
      uMix: { value: 0 },
      uWaveMode: { value: 1.0 },
      uTime: { value: 0 },
      uDepthScale: { value: 0.56 },
      uAccent: { value: new THREE.Color(201 / 255, 100 / 255, 59 / 255) },
      uLightDir: { value: new THREE.Vector3(0.55, 0.72, 0.85).normalize() }
    };

    const shoeMaterial = new THREE.ShaderMaterial({
      uniforms,
      transparent: false,
      side: THREE.FrontSide,
      vertexShader: `
        attribute float aSide;
        uniform sampler2D uTex0;
        uniform sampler2D uDepth;
        uniform float uDepthScale;
        uniform float uTime;
        varying vec2 vUv;
        varying float vSide;
        varying vec3 vWorldPos;
        varying vec3 vAxisX;
        varying vec3 vAxisY;
        varying vec3 vAxisZ;

        void main() {
          vUv = uv;
          vSide = aSide;

          float d = texture2D(uDepth, uv).r;
          // 5-tap neighborhood minimum alpha across 1.5 grid cells guarantees all boundary triangles sit flat at z=0
          vec2 stepUv = vec2(1.0 / 120.0, 1.0 / 68.0);
          float aC = texture2D(uTex0, uv).a;
          float aL = texture2D(uTex0, uv - vec2(stepUv.x, 0.0)).a;
          float aR = texture2D(uTex0, uv + vec2(stepUv.x, 0.0)).a;
          float aD = texture2D(uTex0, uv - vec2(0.0, stepUv.y)).a;
          float aU = texture2D(uTex0, uv + vec2(0.0, stepUv.y)).a;
          float aMin = min(aC, min(min(aL, aR), min(aD, aU)));

          float weld = smoothstep(0.45, 0.95, aMin);
          float sculpted = d * weld;

          vec3 pos = position;
          pos.z = aSide * sculpted * uDepthScale;
          pos.z += sin((uv.x - 0.35) * 3.14159) * 0.035 * sculpted;

          vAxisX = normalize(modelMatrix[0].xyz);
          vAxisY = normalize(modelMatrix[1].xyz);
          vAxisZ = normalize(modelMatrix[2].xyz);

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTex0;
        uniform sampler2D uTex1;
        uniform sampler2D uDepth;
        uniform float uMix;
        uniform float uWaveMode;
        uniform float uTime;
        uniform float uDepthScale;
        uniform vec3 uAccent;
        uniform vec3 uLightDir;

        varying vec2 vUv;
        varying float vSide;
        varying vec3 vWorldPos;
        varying vec3 vAxisX;
        varying vec3 vAxisY;
        varying vec3 vAxisZ;

        void main() {
          vec4 c0 = texture2D(uTex0, vUv);
          vec4 c1 = texture2D(uTex1, vUv);

          // Discard outside silhouette (well past the z=0 welded rim)
          float alpha = mix(c0.a, c1.a, uMix);
          if (alpha < 0.22) discard;

          // Smooth 3D normal from depth heightfield that wraps continuously across the z=0 midline
          vec2 texel = vec2(0.006, 0.01);
          float dCur = texture2D(uDepth, vUv).r;
          float dL = texture2D(uDepth, vUv - vec2(texel.x, 0.0)).r;
          float dR = texture2D(uDepth, vUv + vec2(texel.x, 0.0)).r;
          float dD = texture2D(uDepth, vUv - vec2(0.0, texel.y)).r;
          float dU = texture2D(uDepth, vUv + vec2(0.0, texel.y)).r;

          float nx = clamp((dL - dR) * uDepthScale * 6.5, -1.0, 1.0);
          float ny = clamp((dD - dU) * uDepthScale * 6.5, -1.0, 1.0);
          float nz = vSide * mix(0.06, 0.85, smoothstep(0.05, 0.42, dCur));
          vec3 localN = normalize(vec3(nx, ny, nz));
          vec3 worldN = normalize(vAxisX * localN.x + vAxisY * localN.y + vAxisZ * localN.z);
          vec3 viewDir = normalize(cameraPosition - vWorldPos);

          // Colorway transition: Chromatic Wave FX vs Smooth Dissolve
          vec3 baseCol;
          float waveEdgeGlow = 0.0;
          if (uWaveMode > 0.5) {
            float waveCoord = vUv.x * 0.88 + vUv.y * 0.22 + sin(vUv.y * 14.0 + uTime * 3.2) * 0.035;
            float edge = smoothstep(uMix - 0.11, uMix + 0.02, waveCoord);
            float blend = 1.0 - edge;
            baseCol = mix(c0.rgb, c1.rgb, blend);

            float transActive = sin(clamp(uMix, 0.0, 1.0) * 3.14159);
            float band = exp(-pow((waveCoord - uMix) * 18.0, 2.0));
            waveEdgeGlow = band * transActive * 0.75;
          } else {
            baseCol = mix(c0.rgb, c1.rgb, uMix);
          }

          // Dynamic 3D Studio Lighting (Key light + soft interior Fresnel)
          float ndotl = max(dot(worldN, uLightDir), 0.0);
          float wrapLight = 0.84 + 0.24 * ndotl;

          vec3 halfVec = normalize(uLightDir + viewDir);
          float spec = pow(max(dot(worldN, halfVec), 0.0), 32.0) * 0.11;

          float rimMask = smoothstep(0.08, 0.45, dCur);
          float fresnel = pow(1.0 - max(dot(worldN, viewDir), 0.0), 3.4) * rimMask;
          vec3 rimGlow = uAccent * fresnel * 0.22;

          vec3 finalCol = baseCol * wrapLight + vec3(spec) + rimGlow + uAccent * waveEdgeGlow;
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `
    });

    const shoeMesh = new THREE.Mesh(buildSculptedShoeGeometry(), shoeMaterial);
    shoeGroup.add(shoeMesh);

    // 3D Gyroscopic Studio Rings orbiting the sneaker
    const ringsGroup = new THREE.Group();
    scene.add(ringsGroup);

    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xc9643b,
      transparent: true,
      opacity: 0.32
    });
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x1a1916,
      transparent: true,
      opacity: 0.16
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.008, 12, 140), ringMatA);
    ring1.rotation.set(Math.PI * 0.38, 0.2, 0);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.92, 0.005, 12, 160), ringMatB);
    ring2.rotation.set(-Math.PI * 0.32, -0.4, 0.3);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.006, 12, 120, Math.PI * 1.35), ringMatA);
    ring3.rotation.set(Math.PI * 0.48, 0.1, 0);

    ringsGroup.add(ring1, ring2, ring3);

    // 3D Floating Nitrogen Micro-Particles (bokeh cloud orbiting around shoe)
    const particleCount = 160;
    const pPos = new Float32Array(particleCount * 3);
    const pScale = new Float32Array(particleCount);
    const pPhase = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 2.8;
      pPos[i * 3 + 2] = r * Math.cos(phi);
      pScale[i] = 0.5 + Math.random() * 1.6;
      pPhase[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(pScale, 1));
    particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));

    const particleMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAccent: { value: new THREE.Color(201 / 255, 100 / 255, 59 / 255) },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;

        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.8 + aPhase) * 0.16;
          p.x += cos(uTime * 0.5 + aPhase) * 0.08;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aScale * 18.0 * uPixelRatio * (1.0 / -mvPosition.z);
          vAlpha = 0.35 + 0.35 * sin(uTime * 1.4 + aPhase);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uAccent;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float glow = pow(1.0 - dist * 2.0, 2.2);
          gl_FragColor = vec4(mix(uAccent, vec3(1.0), 0.35), glow * vAlpha);
        }
      `
    });

    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    // Dynamic 3D Contact Shadow Plane underneath shoe
    const shadowGeo = new THREE.PlaneGeometry(4.4, 1.8);
    const shadowMat = new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0.34 }
      },
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 centered = (vUv - 0.5) * 2.0;
          float r = length(centered);
          float alpha = exp(-r * r * 2.8) * uOpacity;
          gl_FragColor = vec4(0.04, 0.04, 0.05, alpha);
        }
      `
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI * 0.5;
    shadowPlane.position.y = -1.42;
    scene.add(shadowPlane);

    // 3D local coordinates and damped screen states for the 3 surface hotspots
    const hotspotAnchors = {
      heel: new THREE.Vector3(-1.56, 0.25, 0.24),
      upper: new THREE.Vector3(0.08, 0.14, 0.48),
      sole: new THREE.Vector3(-0.22, -0.44, 0.42)
    };
    const hotspotState = {
      heel: { x: 0, y: 0, alpha: 1, init: false },
      upper: { x: 0, y: 0, alpha: 1, init: false },
      sole: { x: 0, y: 0, alpha: 1, init: false }
    };
    const projVec = new THREE.Vector3();
    const normalVec = new THREE.Vector3();

    let stageW = canvasStage.clientWidth || window.innerWidth;
    let stageH = Math.max(1, canvasStage.clientHeight || window.innerHeight);
    let baseCamZ = stageW < 640 ? 9.6 : stageW < 960 ? 8.4 : 7.4;
    let smoothCamZ = baseCamZ;
    let smoothRingPulse = 1.0;
    let revealScale = 0.92;

    function handleResize() {
      stageW = canvasStage.clientWidth || window.innerWidth;
      stageH = Math.max(1, canvasStage.clientHeight || window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(stageW, stageH, false);
      camera.aspect = stageW / stageH;
      baseCamZ = stageW < 640 ? 9.6 : stageW < 960 ? 8.4 : 7.4;
      camera.position.z = baseCamZ;
      camera.updateProjectionMatrix();
      particleMat.uniforms.uPixelRatio.value = dpr;
    }

    window.addEventListener('resize', handleResize, { passive: true });
    handleResize();

    return {
      update(timeSec, dt, totalRotY, totalRotX, totalRotZ, bobY, scrollVel, dragSpeed) {
        // Update shader textures & colors
        uniforms.uTex0.value = colorTextures[currentColorState.i0];
        uniforms.uTex1.value = colorTextures[currentColorState.i1];
        uniforms.uMix.value = currentColorState.t;
        uniforms.uWaveMode.value = fxMode === 'wave' ? 1.0 : 0.0;
        uniforms.uTime.value = timeSec;

        const [ar, ag, ab] = currentColorState.accent;
        const [ir, ig, ib] = currentColorState.ink;
        uniforms.uAccent.value.setRGB(ar, ag, ab);
        ringMatA.color.setRGB(ar, ag, ab);
        ringMatB.color.setRGB(ir, ig, ib);
        particleMat.uniforms.uAccent.value.setRGB(ar, ag, ab);
        particleMat.uniforms.uTime.value = timeSec;

        // Silky entrance reveal + subtle camera breathing
        revealScale = damp(revealScale, 1.0, 4.5, dt);
        shoeGroup.scale.setScalar(revealScale);

        const targetCamZ = baseCamZ + Math.min(0.45, Math.abs(scrollVel) * 0.03 + dragSpeed * 1.4);
        smoothCamZ = damp(smoothCamZ, targetCamZ, 5.5, dt);
        camera.position.z = smoothCamZ;

        // Apply 3D rotations & levitation bob
        shoeGroup.rotation.set(totalRotX, totalRotY, totalRotZ);
        shoeGroup.position.y = bobY + 0.06;
        shoeGroup.updateMatrixWorld();

        // Smooth orbital gyroscopic rings & particle cloud
        ringsGroup.rotation.y = timeSec * 0.22 + smoothScrollPos * 0.65;
        ring1.rotation.z = timeSec * 0.35;
        ring2.rotation.z = -timeSec * 0.24;
        ring3.rotation.z = timeSec * 0.52;
        const targetRingPulse = 1 + Math.min(0.14, Math.abs(scrollVel) * 0.018);
        smoothRingPulse = damp(smoothRingPulse, targetRingPulse, 6.5, dt);
        ringsGroup.scale.setScalar(smoothRingPulse);

        particlePoints.rotation.y = -timeSec * 0.12 + totalRotY * 0.18;
        particlePoints.rotation.x = Math.sin(timeSec * 0.3) * 0.08;

        // Reactive floor shadow scales smoothly with yaw & bob
        const shadowScaleX = 0.58 + 0.42 * Math.abs(Math.cos(totalRotY));
        shadowPlane.scale.set(shadowScaleX, 1.0, 1.0);
        shadowPlane.rotation.z = -totalRotY;
        shadowMat.uniforms.uOpacity.value = 0.32 - bobY * 0.45;

        renderer.render(scene, camera);

        // Smoothly damped 3D hotspot screen projection
        normalVec.set(0, 0, 1).applyQuaternion(shoeGroup.quaternion);
        const facingFront = normalVec.z > -0.1;
        const targetAlpha = facingFront ? 1.0 : 0.18;

        Object.entries(hotspotAnchors).forEach(([key, localPt]) => {
          const btn = hotspotBtns[key];
          if (!btn) return;
          projVec.copy(localPt).applyMatrix4(shoeGroup.matrixWorld).project(camera);

          const targetX = (projVec.x * 0.5 + 0.5) * stageW - 15;
          const targetY = (-projVec.y * 0.5 + 0.5) * stageH - 15;
          const st = hotspotState[key];

          if (!st.init) {
            st.x = targetX;
            st.y = targetY;
            st.alpha = targetAlpha;
            st.init = true;
          } else {
            st.x = damp(st.x, targetX, 22, dt);
            st.y = damp(st.y, targetY, 22, dt);
            st.alpha = damp(st.alpha, targetAlpha, 12, dt);
          }

          btn.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`;
          btn.style.opacity = st.alpha.toFixed(3);
          btn.style.pointerEvents = facingFront ? 'auto' : 'none';
        });
      }
    };
  }

  threeEngine = initThreeEngine();
  if (!threeEngine) {
    canvasEl.hidden = true;
    shoeFallback.hidden = false;
  }

  // =========================================================================
  // MAIN ANIMATION LOOP (Frame-Rate-Independent 3D Physics & Zero-Reflow)
  // =========================================================================
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
    lastTime = now;
    const timeSec = now * 0.001;

    // Frame-rate-independent scroll velocity & smooth scrub interpolation
    const currentScrollY = window.scrollY;
    const rawScrollDelta = (currentScrollY - lastScrollY) / Math.max(0.008, dt);
    lastScrollY = currentScrollY;
    scrollVelocity = damp(scrollVelocity, rawScrollDelta * 0.012, 8.5, dt);

    scrollPos = computeScrollColorPosition();
    smoothScrollPos = damp(smoothScrollPos, scrollPos, 7.2, dt);
    applyThemeAtPosition(smoothScrollPos);

    // Smooth pointer parallax & cursor spotlight
    smoothPointerX = damp(smoothPointerX, pointerNormX, 5.5, dt);
    smoothPointerY = damp(smoothPointerY, pointerNormY, 5.5, dt);

    if (Math.abs(targetSpotX - smoothSpotX) > 0.05 || Math.abs(targetSpotY - smoothSpotY) > 0.05) {
      smoothSpotX = damp(smoothSpotX, targetSpotX, 8.0, dt);
      smoothSpotY = damp(smoothSpotY, targetSpotY, 8.0, dt);
      root.style.setProperty('--mx', `${smoothSpotX.toFixed(2)}%`);
      root.style.setProperty('--my', `${smoothSpotY.toFixed(2)}%`);
    }

    // 3D rotation synthesis: Auto-Orbit 360° + Scroll Turn + Pointer Drag Inertia
    if (autoSpin && !isDragging) {
      spinAngle += dt * 0.48;
    }

    if (!isDragging) {
      const frameScale = dt * 60;
      dragRotY += velY * frameScale;
      dragRotX = Math.max(-0.75, Math.min(0.75, dragRotX + velX * frameScale));
      velY *= Math.exp(-3.4 * dt);
      velX *= Math.exp(-4.2 * dt);
    }

    const scrollSpin = smoothScrollPos * Math.PI * 1.15;
    const totalRotY = spinAngle + dragRotY + scrollSpin + smoothPointerX * 0.28;
    const totalRotX = dragRotX + Math.sin(timeSec * 0.85) * 0.065 - smoothPointerY * 0.2;
    const totalRotZ = Math.cos(timeSec * 0.65) * 0.04 + Math.max(-0.16, Math.min(0.16, scrollVelocity * 0.004));
    const bobY = Math.sin(timeSec * 1.7) * 0.065;

    // Dirty-checked 360° degree telemetry readout
    const deg = (((totalRotY * 180) / Math.PI) % 360 + 360) % 360;
    const degText = `${String(Math.round(deg)).padStart(3, '0')}°`;
    if (degText !== lastDegText) {
      lastDegText = degText;
      angleReadout.textContent = degText;
    }

    if (threeEngine) {
      const dragSpeed = Math.abs(velY) + Math.abs(velX);
      threeEngine.update(timeSec, dt, totalRotY, totalRotX, totalRotZ, bobY, scrollVelocity, dragSpeed);
    } else if (fallbackStack) {
      const degY = (totalRotY * 180) / Math.PI;
      const degX = (totalRotX * 180) / Math.PI;
      fallbackStack.style.transform = `translate3d(0, ${(bobY * 90).toFixed(1)}px, 0) rotateX(${degX.toFixed(1)}deg) rotateY(${degY.toFixed(1)}deg)`;
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // SILKY CUSTOM SMOOTH SCROLLER & UI INTERACTIONS
  // =========================================================================
  let scrollAnimId = null;

  function cancelSmoothScroll() {
    if (scrollAnimId !== null) {
      cancelAnimationFrame(scrollAnimId);
      scrollAnimId = null;
    }
  }
  window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
  window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

  function smoothScrollToY(targetY, duration = 950) {
    cancelSmoothScroll();
    const startY = window.scrollY;
    const dist = targetY - startY;
    if (Math.abs(dist) < 2) return;
    const startTime = performance.now();

    function easeInOutCubic(x) {
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + dist * easeInOutCubic(t));
      if (t < 1) {
        scrollAnimId = requestAnimationFrame(step);
      } else {
        scrollAnimId = null;
      }
    }
    scrollAnimId = requestAnimationFrame(step);
  }

  spinToggle.addEventListener('click', () => {
    autoSpin = !autoSpin;
    spinToggle.classList.toggle('active', autoSpin);
    spinToggle.setAttribute('aria-pressed', String(autoSpin));
  });

  fxToggle.addEventListener('click', () => {
    fxMode = fxMode === 'wave' ? 'dissolve' : 'wave';
    fxLabel.textContent = fxMode === 'wave' ? 'Wave FX' : 'Dissolve';
    fxToggle.classList.toggle('active', fxMode === 'dissolve');
  });

  function jumpToChapter(idx) {
    const ch = chapters[idx];
    if (!ch) return;
    const targetY = Math.max(0, ch.offsetTop + ch.offsetHeight * 0.5 - cachedHalfHeight);
    smoothScrollToY(targetY, 950);
  }

  document.getElementById('dock-reserve-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const sec = document.getElementById('reserve');
    if (sec) smoothScrollToY(sec.offsetTop - 40, 1000);
  });

  document.getElementById('brand-link').addEventListener('click', (e) => {
    e.preventDefault();
    smoothScrollToY(0, 900);
  });

  dockSwatches.forEach((btn) => {
    btn.addEventListener('click', () => jumpToChapter(Number(btn.dataset.index)));
  });

  railDots.forEach((dot) => {
    dot.addEventListener('click', () => jumpToChapter(Number(dot.dataset.index)));
  });

  Object.entries(hotspotBtns).forEach(([key, btn]) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (openHotspot === key) {
        closeHotspot();
      } else {
        renderHotspot(key);
      }
    });
  });
  hotspotClose.addEventListener('click', closeHotspot);

  sizeGrid.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSize = btn.dataset.size;
      sizeGrid.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  reserveSubmit.addEventListener('click', () => {
    addToBag(selectedReserveColor, selectedSize);
  });

  bagTrigger.addEventListener('click', () => {
    bagDrawer.hidden = false;
    drawerBackdrop.hidden = false;
  });

  function closeDrawer() {
    bagDrawer.hidden = true;
    drawerBackdrop.hidden = true;
  }
  drawerClose.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  checkoutBtn.addEventListener('click', () => {
    bag = [];
    renderBag();
    checkoutConfirm.hidden = false;
  });

  // Initialize
  renderReservePills();
  setActiveColorway(0);
  applyThemeAtPosition(computeScrollColorPosition());
  renderBag();
  requestAnimationFrame(tick);
})();
