(() => {
  const COLORWAYS = [
    {
      index: 0,
      code: '01 / 04',
      name: 'Chalk & Bone',
      shortName: 'Chalk',
      image: 'assets/shoe-chalk.jpg',
      bg: [214, 211, 203],
      ink: [26, 25, 22],
      mutedAlpha: 0.64,
      surfaceAlpha: 0.36,
      surfaceStrongAlpha: 0.65,
      surfaceBase: [255, 255, 255],
      borderAlpha: 0.14,
      accent: [201, 100, 59],
      accentInk: [252, 250, 246],
      dockBg: [245, 243, 238, 0.82],
      swatches: ['#EAE6DD', '#C8BCA8', '#E6E1D5', '#C9643B'],
      hotspots: {
        heel: { tag: '01 // HEEL TAB', title: 'Terracotta Pull Loop', desc: 'High-tenacity woven webbing dyed in warm terracotta against unbleached bone knit.' },
        upper: { tag: '02 // ENGINEERED KNIT', title: 'Alabaster Mono-Knit', desc: 'Open-cell forefoot weave paired with warm sand suede overlays for breathable lockdown.' },
        sole: { tag: '03 // MIDSOLE CHASSIS', title: 'Ivory Nitrogen EVA', desc: 'Dual-density supercritical cushioning sculpted for balanced heel-to-toe energy return.' }
      }
    },
    {
      index: 1,
      code: '02 / 04',
      name: 'Obsidian & Ember',
      shortName: 'Obsidian',
      image: 'assets/shoe-obsidian.jpg',
      bg: [28, 29, 31],
      ink: [243, 241, 236],
      mutedAlpha: 0.68,
      surfaceAlpha: 0.08,
      surfaceStrongAlpha: 0.16,
      surfaceBase: [255, 255, 255],
      borderAlpha: 0.16,
      accent: [232, 90, 42],
      accentInk: [255, 255, 255],
      dockBg: [34, 35, 38, 0.84],
      swatches: ['#3A3B3E', '#202124', '#2D2E32', '#E85A2A'],
      hotspots: {
        heel: { tag: '01 // HEEL TAB', title: 'Burnt Ember Anchor', desc: 'High-visibility ember webbing tab contrasting sharply against matte stealth charcoal.' },
        upper: { tag: '02 // ENGINEERED KNIT', title: 'Carbon Stealth Knit', desc: 'Matte black engineered mesh fused with low-sheen obsidian nubuck panels.' },
        sole: { tag: '03 // MIDSOLE CHASSIS', title: 'Graphite Nitrogen EVA', desc: 'Stealth-dyed dual-density foam enclosing an internal carbon propulsion shank.' }
      }
    },
    {
      index: 2,
      code: '03 / 04',
      name: 'Sage & Slate',
      shortName: 'Sage',
      image: 'assets/shoe-sage.jpg',
      bg: [198, 204, 195],
      ink: [24, 33, 27],
      mutedAlpha: 0.66,
      surfaceAlpha: 0.34,
      surfaceStrongAlpha: 0.62,
      surfaceBase: [255, 255, 255],
      borderAlpha: 0.14,
      accent: [72, 107, 83],
      accentInk: [248, 250, 247],
      dockBg: [228, 233, 226, 0.82],
      swatches: ['#B5C2B4', '#8F8F78', '#E3DFD6', '#4E633D'],
      hotspots: {
        heel: { tag: '01 // HEEL TAB', title: 'Alpine Moss Loop', desc: 'Deep forest moss woven pull tab grounding the mineral sage upper.' },
        upper: { tag: '02 // ENGINEERED KNIT', title: 'Mineral Sage Weave', desc: 'Breathable sage knit paired with water-repellent olive-slate suede quarters.' },
        sole: { tag: '03 // MIDSOLE CHASSIS', title: 'Limestone Cushion Core', desc: 'Natural limestone-toned EVA foam calibrated for wet-pavement stability.' }
      }
    },
    {
      index: 3,
      code: '04 / 04',
      name: 'Cobalt & Silver',
      shortName: 'Cobalt',
      image: 'assets/shoe-cobalt.jpg',
      bg: [198, 207, 216],
      ink: [17, 24, 39],
      mutedAlpha: 0.66,
      surfaceAlpha: 0.36,
      surfaceStrongAlpha: 0.66,
      surfaceBase: [255, 255, 255],
      borderAlpha: 0.14,
      accent: [37, 88, 212],
      accentInk: [255, 255, 255],
      dockBg: [228, 235, 243, 0.82],
      swatches: ['#CFD4DC', '#2A437E', '#E6EAF0', '#1D52B8'],
      hotspots: {
        heel: { tag: '01 // HEEL TAB', title: 'Electric Cobalt Tab', desc: 'Saturated royal cobalt heel loop engineered for rapid slip-on entry.' },
        upper: { tag: '02 // ENGINEERED KNIT', title: 'Glacial Silver Knit', desc: 'Metallic cool-silver mesh locked inside deep royal cobalt suede overlays.' },
        sole: { tag: '03 // MIDSOLE CHASSIS', title: 'Ice-White Rocker Sole', desc: 'Crisp glacial midsole with decoupled lateral crash pad and high-grip rubber pods.' }
      }
    }
  ];

  const root = document.documentElement;
  const chapters = Array.from(document.querySelectorAll('.color-chapter'));
  const layers = COLORWAYS.map((_, i) => document.getElementById(`layer-${i}`));
  const dockSwatches = Array.from(document.querySelectorAll('.dock-swatch'));
  const dockProgress = document.getElementById('dock-progress');
  const statusCode = document.getElementById('status-code');
  const statusName = document.getElementById('status-name');
  const scrollCue = document.getElementById('scroll-cue');
  const paletteChips = document.getElementById('active-palette-chips');
  const shoeViewport = document.getElementById('shoe-viewport');
  const shoeStack = document.getElementById('shoe-stack');

  const hotspotBtns = {
    heel: document.getElementById('hotspot-heel'),
    upper: document.getElementById('hotspot-upper'),
    sole: document.getElementById('hotspot-sole')
  };
  const hotspotCard = document.getElementById('hotspot-card');
  const hotspotTag = document.getElementById('hotspot-tag');
  const hotspotTitle = document.getElementById('hotspot-title');
  const hotspotDesc = document.getElementById('hotspot-desc');
  const hotspotClose = document.getElementById('hotspot-close');

  const modeDissolve = document.getElementById('mode-dissolve');
  const modeSweep = document.getElementById('mode-sweep');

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

  let morphMode = 'dissolve'; // 'dissolve' | 'sweep'
  let activeIndex = 0;
  let selectedReserveColor = 0;
  let selectedSize = 'US 9';
  let openHotspot = null;
  let bag = [];

  // Smooth tilt state
  let targetTiltX = 0;
  let targetTiltY = 0;
  let currentTiltX = 0;
  let currentTiltY = 0;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpRgb(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function lerpRgba(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    const a = lerp(c1[3], c2[3], t).toFixed(3);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function computeScrollColorPosition() {
    // Map reading focal point against each chapter's vertical center so scrolling smoothly interpolates [0..3]
    const focalRatio = window.innerWidth <= 960 ? 0.72 : 0.5;
    const viewportMid = window.scrollY + window.innerHeight * focalRatio;
    const centers = chapters.map((ch) => ch.offsetTop + ch.offsetHeight * 0.5);

    if (viewportMid <= centers[0]) return 0;
    const last = centers.length - 1;
    if (viewportMid >= centers[last]) return last;

    for (let i = 0; i < last; i++) {
      if (viewportMid >= centers[i] && viewportMid <= centers[i + 1]) {
        const span = Math.max(1, centers[i + 1] - centers[i]);
        const localT = (viewportMid - centers[i]) / span;
        // Gentle S-curve easing inside transition zone while keeping continuous scroll scrub
        return i + localT;
      }
    }
    return 0;
  }

  function applyThemeAtPosition(pos) {
    const clamped = Math.max(0, Math.min(COLORWAYS.length - 1, pos));
    const i0 = Math.floor(clamped);
    const i1 = Math.min(COLORWAYS.length - 1, i0 + 1);
    const t = clamped - i0;

    const c0 = COLORWAYS[i0];
    const c1 = COLORWAYS[i1];

    root.style.setProperty('--bg', lerpRgb(c0.bg, c1.bg, t));
    root.style.setProperty('--ink', lerpRgb(c0.ink, c1.ink, t));
    root.style.setProperty('--accent', lerpRgb(c0.accent, c1.accent, t));
    root.style.setProperty('--accent-ink', lerpRgb(c0.accentInk, c1.accentInk, t));
    root.style.setProperty('--dock-bg', lerpRgba(c0.dockBg, c1.dockBg, t));

    const mutedA = lerp(c0.mutedAlpha, c1.mutedAlpha, t).toFixed(3);
    const inkR = Math.round(lerp(c0.ink[0], c1.ink[0], t));
    const inkG = Math.round(lerp(c0.ink[1], c1.ink[1], t));
    const inkB = Math.round(lerp(c0.ink[2], c1.ink[2], t));
    root.style.setProperty('--muted', `rgba(${inkR}, ${inkG}, ${inkB}, ${mutedA})`);

    const borderA = lerp(c0.borderAlpha, c1.borderAlpha, t).toFixed(3);
    root.style.setProperty('--border', `rgba(${inkR}, ${inkG}, ${inkB}, ${borderA})`);

    const surfA = lerp(c0.surfaceAlpha, c1.surfaceAlpha, t).toFixed(3);
    const surfStrongA = lerp(c0.surfaceStrongAlpha, c1.surfaceStrongAlpha, t).toFixed(3);
    root.style.setProperty('--surface', `rgba(255, 255, 255, ${surfA})`);
    root.style.setProperty('--surface-strong', `rgba(255, 255, 255, ${surfStrongA})`);

    // Update shoe layers
    layers.forEach((img, idx) => {
      if (morphMode === 'dissolve') {
        img.style.clipPath = 'none';
        if (idx === i0 && idx === i1) {
          img.style.opacity = '1';
          img.style.zIndex = '2';
        } else if (idx === i0) {
          img.style.opacity = '1';
          img.style.zIndex = '1';
        } else if (idx === i1) {
          img.style.opacity = t.toFixed(4);
          img.style.zIndex = '2';
        } else {
          img.style.opacity = '0';
          img.style.zIndex = '0';
        }
      } else {
        // Sweep wipe mode: new colorway wipes left-to-right across the identical shoe silhouette
        if (idx === i0 && idx === i1) {
          img.style.opacity = '1';
          img.style.clipPath = 'inset(0 0 0 0)';
          img.style.zIndex = '2';
        } else if (idx === i0) {
          img.style.opacity = '1';
          img.style.clipPath = 'inset(0 0 0 0)';
          img.style.zIndex = '1';
        } else if (idx === i1) {
          const rightPct = ((1 - t) * 100).toFixed(2);
          img.style.opacity = '1';
          img.style.clipPath = `inset(0 ${rightPct}% 0 0)`;
          img.style.zIndex = '2';
        } else {
          img.style.opacity = '0';
          img.style.clipPath = 'inset(0 100% 0 0)';
          img.style.zIndex = '0';
        }
      }
    });

    // Update dock progress bar
    const progressPct = (clamped / (COLORWAYS.length - 1)) * 100;
    dockProgress.style.width = `${progressPct.toFixed(2)}%`;

    if (window.scrollY > 40) {
      scrollCue.classList.add('is-hidden');
    } else {
      scrollCue.classList.remove('is-hidden');
    }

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

    chapters.forEach((ch, i) => ch.classList.toggle('is-active', i === idx));
    dockSwatches.forEach((btn, i) => btn.classList.toggle('active', i === idx));

    paletteChips.innerHTML = cw.swatches
      .map((hex) => `<span class="palette-chip" style="background:${hex}" title="${hex}"></span>`)
      .join('');

    if (openHotspot) {
      renderHotspot(openHotspot);
    }

    // Sync reserve preview automatically as user scrolls
    selectReserveColor(idx);
  }

  function renderHotspot(key) {
    openHotspot = key;
    const data = COLORWAYS[activeIndex].hotspots[key];
    hotspotTag.textContent = data.tag;
    hotspotTitle.textContent = data.title;
    hotspotDesc.textContent = data.desc;
    hotspotCard.hidden = false;

    Object.entries(hotspotBtns).forEach(([k, btn]) => {
      btn.classList.toggle('is-open', k === key);
    });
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
    reserveColorLabel.textContent = `${cw.code.split(' ')[0]} — ${cw.name}`;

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
        const idx = Number(btn.dataset.color);
        selectReserveColor(idx);
      });
    });
  }

  function renderBag() {
    bagCount.textContent = String(bag.length);
    const total = bag.length * 220;
    bagSubtotal.textContent = `$${total}`;
    checkoutBtn.disabled = bag.length === 0;
    drawerEmpty.hidden = bag.length > 0;
    checkoutConfirm.hidden = true;

    bagList.innerHTML = bag
      .map(
        (item, i) => `
      <li class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <p class="bag-item-title">KINETIC // 03 — ${item.name}</p>
          <p class="bag-item-meta">${item.size} &middot; $220</p>
        </div>
        <button type="button" class="bag-remove" data-remove="${i}">Remove</button>
      </li>`
      )
      .join('');

    bagList.querySelectorAll('.bag-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.remove);
        bag.splice(idx, 1);
        renderBag();
      });
    });
  }

  function addToBag(colorIdx, size) {
    const cw = COLORWAYS[colorIdx];
    bag.push({
      name: cw.name,
      image: cw.image,
      size
    });
    renderBag();
    openDrawer();
  }

  function openDrawer() {
    bagDrawer.hidden = false;
    drawerBackdrop.hidden = false;
  }

  function closeDrawer() {
    bagDrawer.hidden = true;
    drawerBackdrop.hidden = true;
  }

  // Smooth animation frame loop for both scroll interpolation and subtle 3D tilt
  let needsScrollSync = true;
  window.addEventListener(
    'scroll',
    () => {
      needsScrollSync = true;
    },
    { passive: true }
  );
  window.addEventListener('resize', () => {
    needsScrollSync = true;
  });

  shoeViewport.addEventListener('mousemove', (e) => {
    const rect = shoeViewport.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltY = nx * 7;
    targetTiltX = -ny * 5;
  });

  shoeViewport.addEventListener('mouseleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
  });

  function tick(now) {
    if (needsScrollSync) {
      const pos = computeScrollColorPosition();
      applyThemeAtPosition(pos);
      needsScrollSync = false;
    }

    currentTiltX = lerp(currentTiltX, targetTiltX, 0.08);
    currentTiltY = lerp(currentTiltY, targetTiltY, 0.08);
    const floatY = Math.sin(now * 0.0016) * 5;
    shoeStack.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;

    requestAnimationFrame(tick);
  }

  // Wire UI interactions
  dockSwatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      chapters[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  modeDissolve.addEventListener('click', () => {
    morphMode = 'dissolve';
    modeDissolve.classList.add('active');
    modeSweep.classList.remove('active');
    needsScrollSync = true;
  });

  modeSweep.addEventListener('click', () => {
    morphMode = 'sweep';
    modeSweep.classList.add('active');
    modeDissolve.classList.remove('active');
    needsScrollSync = true;
  });

  Object.entries(hotspotBtns).forEach(([key, btn]) => {
    btn.addEventListener('click', () => {
      if (openHotspot === key) {
        closeHotspot();
      } else {
        renderHotspot(key);
      }
    });
  });
  hotspotClose.addEventListener('click', closeHotspot);

  document.querySelectorAll('.quick-add').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.colorway);
      selectReserveColor(idx);
      addToBag(idx, selectedSize);
    });
  });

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

  bagTrigger.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  checkoutBtn.addEventListener('click', () => {
    bag = [];
    renderBag();
    checkoutConfirm.hidden = false;
  });

  // Initial setup
  renderReservePills();
  setActiveColorway(0);
  applyThemeAtPosition(computeScrollColorPosition());
  renderBag();
  requestAnimationFrame(tick);
})();
