// PARALLAX — Main Application Controller
// Dynamic world switcher, bespoke animated atmospheric hero canvas per world,
// interactive global SVG map, filterable timeline, -punk matrix, audio deck,
// hidden artifacts collector, and Konami Hyperdrive Easter egg!

(function () {
  const DATA = window.PARALLAX_DATA;
  const AUDIO = window.PARALLAX_AUDIO;
  const gameHost = new window.ParallaxGameHost(document.getElementById('game-host'));

  const state = {
    worldId: 'dune',
    pinId: 'syria-greece',
    tlFilter: 'all',
    found: new Set(JSON.parse(localStorage.getItem('parallax_artifacts') || '[]')),
    typedBuf: '',
    konamiBuf: []
  };

  const els = {
    chips: document.getElementById('world-chips'),
    heroImg: document.getElementById('hero-bg-img'),
    heroCanvas: document.getElementById('hero-canvas'),
    heroContent: document.getElementById('hero-content'),
    heroOrigin: document.getElementById('hero-origin'),
    heroTitle: document.getElementById('hero-title'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    heroTagline: document.getElementById('hero-tagline'),
    heroDesc: document.getElementById('hero-desc'),
    heroMetrics: document.getElementById('hero-metrics'),
    heroScoreBtn: document.getElementById('hero-score-btn'),
    heroSecret: document.getElementById('hero-secret'),
    moodBadge: document.getElementById('mood-badge'),
    artifactBtn: document.getElementById('artifact-btn'),
    artifactCount: document.getElementById('artifact-count'),
    dossierWork: document.getElementById('dossier-work'),
    dossierHook: document.getElementById('dossier-hook'),
    dossierOverview: document.getElementById('dossier-overview'),
    dossierMindblow: document.getElementById('dossier-mindblow'),
    dossierPunks: document.getElementById('dossier-punks'),
    dossierQuote: document.getElementById('dossier-quote'),
    dossierAuthor: document.getElementById('dossier-author'),
    shRead: document.getElementById('sh-read'),
    shWatch: document.getElementById('sh-watch'),
    shVibe: document.getElementById('sh-vibe'),
    shNext: document.getElementById('sh-next'),
    gameTag: document.getElementById('game-tag'),
    gameTitle: document.getElementById('game-title'),
    gameHint: document.getElementById('game-hint'),
    atlasPins: document.getElementById('atlas-pins'),
    atlasDossier: document.getElementById('atlas-dossier'),
    tlFilters: document.getElementById('timeline-filters'),
    tlList: document.getElementById('timeline-list'),
    punkGrid: document.getElementById('punk-grid'),
    deckPlay: document.getElementById('deck-play'),
    deckTitle: document.getElementById('deck-title'),
    deckMeta: document.getElementById('deck-meta'),
    vizCanvas: document.getElementById('viz-canvas'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalCard: document.getElementById('modal-card'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 3200);
  }

  function applyTheme(world) {
    const root = document.documentElement;
    Object.entries(world.theme).forEach(([k, v]) => root.style.setProperty(k, v));
    document.body.dataset.mood = world.mood;
    els.moodBadge.textContent = world.moodLabel;
  }

  // ══════ LIVING ATMOSPHERIC HERO CANVAS (HiDPI Retina Crisp!) ══════
  const hCtx = els.heroCanvas.getContext('2d');
  let heroParticles = [];
  let heroT = 0;
  let heroW = 1280;
  let heroH = 680;

  function resizeHeroCanvas() {
    const rect = els.heroCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroW = Math.max(800, rect.width);
    heroH = Math.max(520, rect.height);
    els.heroCanvas.width = Math.round(heroW * dpr);
    els.heroCanvas.height = Math.round(heroH * dpr);
    hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
  }

  function seedParticles() {
    heroParticles = Array.from({ length: 78 }, () => ({
      x: Math.random() * heroW,
      y: Math.random() * heroH,
      r: 0.7 + Math.random() * 2.4,
      vx: -0.6 + Math.random() * 1.4,
      vy: -0.5 + Math.random() * 1.2,
      a: 0.15 + Math.random() * 0.65
    }));
  }

  function drawHeroAtmosphere() {
    heroT += 0.012;
    const w = heroW;
    const h = heroH;
    hCtx.clearRect(0, 0, w, h);
    const id = state.worldId;

    if (id === 'dune') {
      heroParticles.forEach(p => {
        p.x -= 0.75 + p.r * 0.45; p.y += Math.sin(heroT + p.r * 6) * 0.25;
        if (p.x < 0) { p.x = w; p.y = Math.random() * h; }
        hCtx.fillStyle = p.r > 2.3 ? `rgba(58,168,200,${p.a * 0.62})` : `rgba(255,205,130,${p.a * 0.52})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); hCtx.fill();
      });
    } else if (id === 'starwars') {
      heroParticles.forEach(p => {
        p.x += 0.9 + p.r * 0.5; p.y -= 0.15;
        if (p.x > w) { p.x = 0; p.y = Math.random() * h; }
        hCtx.fillStyle = p.r > 2.2 ? `rgba(255,150,60,${p.a * 0.65})` : `rgba(180,235,255,${p.a * 0.55})`;
        hCtx.fillRect(p.x, p.y, p.r * 1.6, 1.3);
      });
    } else if (id === 'neuromancer') {
      hCtx.strokeStyle = 'rgba(0, 240, 255, 0.22)'; hCtx.lineWidth = 1;
      heroParticles.forEach(p => {
        p.y += 6 + p.r * 2.2; p.x -= 1.2;
        if (p.y > h) { p.y = -15; p.x = Math.random() * w; }
        hCtx.beginPath(); hCtx.moveTo(p.x, p.y); hCtx.lineTo(p.x - 4, p.y + 18); hCtx.stroke();
      });
    } else if (id === 'akira') {
      // Sweeping high-speed crimson light-cycle streaks
      hCtx.strokeStyle = 'rgba(255, 42, 42, 0.32)'; hCtx.lineWidth = 2;
      heroParticles.forEach(p => {
        p.x -= 8 + p.r * 4;
        if (p.x < -60) { p.x = w + 40; p.y = Math.random() * h; }
        hCtx.beginPath(); hCtx.moveTo(p.x, p.y); hCtx.lineTo(p.x + 36, p.y); hCtx.stroke();
      });
    } else if (id === 'sultana') {
      heroParticles.forEach(p => {
        p.y -= 0.25 + p.r * 0.1; p.x += Math.sin(heroT + p.r * 10) * 0.35;
        if (p.y < 0) p.y = h;
        hCtx.fillStyle = `rgba(255, 224, 128, ${p.a * 0.55})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); hCtx.fill();
      });
    } else if (id === 'frankenstein') {
      heroParticles.forEach(p => {
        p.y -= 0.25 + p.r * 0.1; p.x += Math.sin(heroT + p.r * 4) * 0.2;
        if (p.y < 0) p.y = h;
        hCtx.fillStyle = p.r > 2.2 ? `rgba(91,194,219,${p.a * 0.58})` : `rgba(212,155,75,${p.a * 0.45})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2); hCtx.fill();
      });
    } else if (id === 'nautilus') {
      // Rising deep-sea bioluminescent bubbles
      heroParticles.forEach(p => {
        p.y -= 0.55 + p.r * 0.25; p.x += Math.sin(heroT * 1.2 + p.r * 5) * 0.4;
        if (p.y < 0) { p.y = h; p.x = Math.random() * w; }
        hCtx.strokeStyle = `rgba(66,201,184,${p.a * 0.45})`; hCtx.lineWidth = 1;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r * 1.8, 0, Math.PI * 2); hCtx.stroke();
      });
    } else if (id === 'threebody') {
      heroParticles.forEach(p => {
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(heroT * 1.4 + p.r * 5));
        hCtx.fillStyle = `rgba(180,225,255,${p.a * tw * 0.55})`;
        hCtx.fillRect(p.x, p.y * 0.72, 1.4, 1.4);
      });
    } else if (id === 'solaris') {
      heroParticles.forEach(p => {
        p.x += Math.sin(heroT * 0.5 + p.r * 8) * 0.35; p.y += Math.cos(heroT * 0.4 + p.r * 4) * 0.2;
        hCtx.fillStyle = `rgba(156,146,255,${p.a * 0.5})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r * 1.6, 0, Math.PI * 2); hCtx.fill();
      });
    } else if (id === 'binti') {
      heroParticles.forEach(p => {
        p.y -= 0.22 + p.r * 0.08; p.x += Math.sin(heroT + p.r * 7) * 0.28;
        if (p.y < 0) p.y = h;
        hCtx.fillStyle = p.r > 2 ? `rgba(240,184,64,${p.a * 0.68})` : `rgba(255,106,91,${p.a * 0.5})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2); hCtx.fill();
      });
    } else if (id === 'truestory') {
      heroParticles.forEach(p => {
        p.y -= 0.18 + p.r * 0.06; p.x += Math.sin(heroT * 0.8 + p.r * 5) * 0.22;
        if (p.y < 0) p.y = h;
        hCtx.fillStyle = p.r > 2 ? `rgba(181,132,32,${p.a * 0.5})` : `rgba(31,69,156,${p.a * 0.28})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2); hCtx.fill();
      });
    } else {
      // Hitchhiker's cheerful floating confetti motes
      heroParticles.forEach(p => {
        p.y -= 0.35 + p.r * 0.15; p.x += Math.cos(heroT + p.r * 9) * 0.4;
        if (p.y < 0) p.y = h;
        hCtx.fillStyle = p.r > 2.2 ? `rgba(217,91,38,${p.a * 0.5})` : `rgba(13,138,138,${p.a * 0.45})`;
        hCtx.beginPath(); hCtx.arc(p.x, p.y, p.r * 1.1, 0, Math.PI * 2); hCtx.fill();
      });
    }

    requestAnimationFrame(drawHeroAtmosphere);
  }

  // ══════ LIVE COMPOSER VISUALIZER ══════
  const vCtx = els.vizCanvas.getContext('2d');
  function drawViz() {
    const data = AUDIO.getVisualizerData();
    const w = els.vizCanvas.width, h = els.vizCanvas.height;
    vCtx.clearRect(0, 0, w, h);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e59a3a';
    vCtx.fillStyle = accent;
    const bars = 18;
    for (let i = 0; i < bars; i++) {
      const amp = data && AUDIO.playing ? (data[i * 2] / 255) : (0.12 + 0.08 * Math.sin(Date.now() * 0.004 + i));
      const bh = Math.max(3, amp * h);
      vCtx.fillRect(i * (w / bars) + 2, (h - bh) / 2, (w / bars) - 4, bh);
    }
    requestAnimationFrame(drawViz);
  }

  // ══════ WORLD SWITCHING ══════
  function renderWorldChips() {
    els.chips.innerHTML = DATA.worlds.map(w => `
      <button class="world-chip ${w.id === state.worldId ? 'active' : ''}" data-world="${w.id}" role="tab" aria-selected="${w.id === state.worldId}">
        <span class="wc-idx">${w.index}</span>
        <span class="wc-mood" style="background:${w.mood === 'bright' ? '#f7d154' : w.theme['--accent']}"></span>
        <span>${w.label}</span>
      </button>
    `).join('');
    els.chips.querySelectorAll('.world-chip').forEach(btn => {
      btn.addEventListener('click', () => selectWorld(btn.dataset.world, true));
    });
  }

  function selectWorld(worldId, userTriggered = false) {
    const world = DATA.worlds.find(w => w.id === worldId) || DATA.worlds[0];
    state.worldId = world.id;
    applyTheme(world);
    renderWorldChips();

    // Swap hero background artwork (if available)
    if (world.image) {
      els.heroImg.style.backgroundImage = `url('${world.image}')`;
      els.heroImg.style.opacity = '1';
    } else {
      els.heroImg.style.backgroundImage = 'none';
      els.heroImg.style.opacity = '0';
    }

    // Re-trigger gentle hero content reveal
    els.heroContent.style.animation = 'none';
    void els.heroContent.offsetWidth;
    els.heroContent.style.animation = '';

    els.heroOrigin.textContent = world.origin;
    els.heroTitle.textContent = world.name;
    els.heroSubtitle.textContent = world.subtitle;
    els.heroTagline.textContent = `“${world.tagline}”`;
    els.heroDesc.textContent = world.description;

    els.heroMetrics.innerHTML = world.metrics.map(m => `
      <div class="metric-cell">
        <span class="metric-k">${m.k}</span>
        <span class="metric-v">${m.v}</span>
      </div>
    `).join('');

    // Secret glyph linked to this world's hidden Easter egg
    els.heroSecret.dataset.artifact = world.hiddenHint.artifactId;
    els.heroSecret.title = world.hiddenHint.label;

    // Editorial Overview, Curiosity Hook & "Start Here" Guide
    els.dossierWork.textContent = world.primaryWork;
    els.dossierHook.textContent = world.curiosityHook || world.tagline;
    els.dossierOverview.textContent = world.overview || world.cultureNote || world.description;
    els.dossierMindblow.innerHTML = (world.mindBlow || []).map(item => `<li>${item}</li>`).join('');
    els.dossierPunks.innerHTML = world.punks.map(p => `<span class="tag">${p}</span>`).join('');
    els.dossierQuote.textContent = `“${world.quote.text}”`;
    els.dossierAuthor.textContent = `— ${world.quote.author}`;
    if (world.startHere) {
      els.shRead.textContent = world.startHere.read;
      els.shWatch.textContent = world.startHere.watch;
      els.shVibe.textContent = world.startHere.vibe;
      els.shNext.textContent = world.startHere.next;
    }

    // Game metadata & mount world-specific playable mini-game!
    els.gameTag.textContent = world.game.tag;
    els.gameTitle.textContent = world.game.title;
    els.gameHint.textContent = world.game.hint;
    gameHost.mount(world.id);

    // Update Composer Deck info & switch musical cue!
    els.deckTitle.textContent = world.score.title;
    els.deckMeta.textContent = `${world.score.key} · ${world.score.bpm} BPM`;
    if (userTriggered) {
      AUDIO.switchWorld(world.id);
      showToast(`Entered ${world.name} — ${world.score.title}`);
    }
  }

  // ══════ GLOBAL ATLAS MAP ══════
  function renderAtlas() {
    els.atlasPins.innerHTML = DATA.atlasPins.map(p => `
      <g class="map-pin ${p.id === state.pinId ? 'active' : ''}" data-pin="${p.id}" transform="translate(${p.x},${p.y})">
        <circle class="pin-halo" r="12" />
        <circle class="pin-core" r="5.5" />
      </g>
    `).join('');
    els.atlasPins.querySelectorAll('.map-pin').forEach(pin => {
      pin.addEventListener('click', () => {
        state.pinId = pin.dataset.pin;
        AUDIO.sfxClick(580);
        renderAtlas();
      });
    });

    const p = DATA.atlasPins.find(x => x.id === state.pinId) || DATA.atlasPins[0];
    els.atlasDossier.innerHTML = `
      <div>
        <div class="atlas-region">${p.region} · ${p.year}</div>
        <h3 class="atlas-title">${p.title}</h3>
        <div class="atlas-meta">${p.author} — ${p.punk}</div>
        <p style="color:var(--text-dim)">${p.summary}</p>
      </div>
      <div style="margin-top:1.5rem">
        <button class="btn btn-primary" id="atlas-jump">Immerse in Matching World →</button>
      </div>
    `;
    document.getElementById('atlas-jump').addEventListener('click', () => {
      selectWorld(p.worldId, true);
      document.getElementById('immersive').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ══════ CHRONOLOGICAL TIMELINE ══════
  function renderTimeline() {
    const filters = [
      { id: 'all', label: 'All Works' },
      { id: 'bright', label: 'Bright / Hopeful' },
      { id: 'dark', label: 'Dark / Mythic' },
      { id: 'asia', label: 'Asia & Middle East' },
      { id: 'africa-latam', label: 'Africa & LatAm' },
      { id: 'europe', label: 'Europe & Slavic' }
    ];
    els.tlFilters.innerHTML = filters.map(f =>
      `<button class="filter-btn ${state.tlFilter === f.id ? 'active' : ''}" data-f="${f.id}">${f.label}</button>`
    ).join('');
    els.tlFilters.querySelectorAll('.filter-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.tlFilter = b.dataset.f;
        AUDIO.sfxClick(500);
        renderTimeline();
      });
    });

    const items = DATA.timeline.filter(item => {
      if (state.tlFilter === 'all') return true;
      if (state.tlFilter === 'bright' || state.tlFilter === 'dark') return item.mood === state.tlFilter;
      if (state.tlFilter === 'asia') return /Japan|China|India|Bengal|Syria|Egypt/.test(item.country);
      if (state.tlFilter === 'africa-latam') return /Nigeria|Argentina|Brazil/.test(item.country);
      if (state.tlFilter === 'europe') return /England|France|Germany|Poland|Czechoslovakia|USSR|UK/.test(item.country);
      return true;
    });

    els.tlList.innerHTML = items.map(item => `
      <article class="tl-card">
        <div class="tl-top">
          <span>${item.year} · ${item.country}</span>
          <span class="tl-mood-pill">${item.mood}</span>
        </div>
        <h3 class="tl-title">${item.title}</h3>
        <div class="tl-author">${item.author}</div>
        <p class="tl-note">${item.note}</p>
        <div class="tl-foot">
          <span style="font-family:var(--font-mono);font-size:0.65rem;color:var(--text-muted)">${item.punk}</span>
          <button class="tl-jump" data-w="${item.worldId}">Enter World →</button>
        </div>
      </article>
    `).join('');

    els.tlList.querySelectorAll('.tl-jump').forEach(b => {
      b.addEventListener('click', () => {
        selectWorld(b.dataset.w, true);
        document.getElementById('immersive').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // ══════ "-PUNK" TAXONOMY GRID ══════
  function renderPunks() {
    els.punkGrid.innerHTML = DATA.punks.map(pk => `
      <article class="punk-card" data-w="${pk.worldId}">
        <div class="swatch-row">
          ${pk.swatches.map(s => `<span style="background:${s}"></span>`).join('')}
        </div>
        <div class="punk-meta">${pk.era} · ${pk.mood}</div>
        <h3 class="punk-name">${pk.name}</h3>
        <p class="punk-motifs">${pk.motifs}</p>
        <div class="punk-works">${pk.works}</div>
      </article>
    `).join('');
    els.punkGrid.querySelectorAll('.punk-card').forEach(card => {
      card.addEventListener('click', () => {
        selectWorld(card.dataset.w, true);
        document.getElementById('immersive').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // ══════ HIDDEN ARTIFACTS & MODALS ══════
  function updateArtifactUI() {
    const total = Object.keys(DATA.artifacts).length;
    els.artifactCount.textContent = `${state.found.size}/${total} Artifacts`;
    document.querySelectorAll('.micro-gem').forEach(b => {
      b.classList.toggle('found', state.found.has(b.dataset.artifact));
    });
  }

  function revealArtifact(id) {
    const art = DATA.artifacts[id];
    if (!art) return;
    const isNew = !state.found.has(id);
    state.found.add(id);
    localStorage.setItem('parallax_artifacts', JSON.stringify([...state.found]));
    updateArtifactUI();
    if (id === 'hologram') AUDIO.sfxR2D2();
    else if (isNew) AUDIO.sfxDiscovery();
    else AUDIO.sfxChime(74);

    els.modalCard.innerHTML = `
      <div class="modal-kicker">${isNew ? '★ New Hidden Artifact Discovered' : 'Artifact Field Note'}</div>
      <h2 class="modal-title">${art.title}</h2>
      <div class="modal-quote">${art.quote}</div>
      <p class="modal-note">${art.note}<br><strong style="color:var(--accent)">${art.source}</strong></p>
      <button class="btn btn-primary" id="modal-close">Return to the Atlas</button>
    `;
    els.modalBackdrop.classList.add('open');
    document.getElementById('modal-close').addEventListener('click', closeModal);
  }

  function openArtifactLog() {
    const keys = Object.keys(DATA.artifacts);
    els.modalCard.innerHTML = `
      <div class="modal-kicker">Reader’s Secret Codex</div>
      <h2 class="modal-title">${state.found.size} / ${keys.length} Hidden Gems Found</h2>
      <p class="modal-note">Scattered throughout the hero stage, footer strip, and secret keystrokes (try typing <strong>42</strong> or the Konami Code).</p>
      <div class="drawer-list">
        ${keys.map(k => {
          const a = DATA.artifacts[k];
          const ok = state.found.has(k);
          return `<div class="drawer-item ${ok ? 'found' : 'locked'}">${ok ? `★ ${a.title} — ${a.source}` : '◇ Undiscovered Signal — keep exploring'}</div>`;
        }).join('')}
      </div>
      <div style="margin-top:1.3rem"><button class="btn btn-primary" id="modal-close">Close Codex</button></div>
    `;
    els.modalBackdrop.classList.add('open');
    document.getElementById('modal-close').addEventListener('click', closeModal);
  }

  function closeModal() {
    els.modalBackdrop.classList.remove('open');
  }

  // ══════ EVENT WIRING ══════
  const syncPlayBtn = () => {
    els.deckPlay.textContent = AUDIO.playing ? '❚❚' : '▶';
    els.heroScoreBtn.textContent = AUDIO.playing ? '❚❚ Pause Zimmer Score' : '♪ Ignite Hans-Zimmer Score';
  };

  els.deckPlay.addEventListener('click', () => {
    AUDIO.toggle(state.worldId);
    syncPlayBtn();
  });

  els.heroScoreBtn.addEventListener('click', () => {
    AUDIO.toggle(state.worldId);
    syncPlayBtn();
  });

  document.querySelectorAll('.int-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.int-btn').forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      AUDIO.setIntensity(btn.dataset.int);
      showToast(`Score intensity: ${btn.textContent}`);
    });
  });

  els.heroSecret.addEventListener('click', () => revealArtifact(els.heroSecret.dataset.artifact));
  els.artifactBtn.addEventListener('click', openArtifactLog);
  els.modalBackdrop.addEventListener('click', (e) => { if (e.target === els.modalBackdrop) closeModal(); });
  document.querySelectorAll('.micro-gem').forEach(b => {
    b.addEventListener('click', () => revealArtifact(b.dataset.artifact));
  });

  // Global keyboard shortcuts + "42" secret + Konami Code!
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    if (e.key.toLowerCase() === 'm') { AUDIO.toggle(state.worldId); syncPlayBtn(); }
    if (e.key.toLowerCase() === 'g') { document.getElementById('game').scrollIntoView({ behavior: 'smooth' }); }

    // Secret "42" Hitchhiker's trigger
    if (/^[0-9]$/.test(e.key)) {
      state.typedBuf = (state.typedBuf + e.key).slice(-4);
      if (state.typedBuf.endsWith('42')) {
        revealArtifact('fortyTwo');
        state.typedBuf = '';
      } else if (state.typedBuf.endsWith('1977')) {
        revealArtifact('voyager');
        state.typedBuf = '';
      }
    }

    // Secret Konami Code Hyperdrive!
    state.konamiBuf.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
    if (state.konamiBuf.length > 10) state.konamiBuf.shift();
    if (KONAMI.every((k, i) => state.konamiBuf[i] === k)) {
      AUDIO.sfxKonami();
      showToast('⚡ HYPERDRIVE ENGAGED — All 8 worlds salute the traveler!');
      document.body.style.transition = 'filter 0.4s';
      document.body.style.filter = 'saturate(1.7) brightness(1.18)';
      setTimeout(() => { document.body.style.filter = ''; }, 900);
      state.konamiBuf = [];
    }
  });

  // ══════ BOOT ══════
  window.addEventListener('resize', resizeHeroCanvas);
  resizeHeroCanvas();
  selectWorld('dune', false);
  renderAtlas();
  renderTimeline();
  renderPunks();
  updateArtifactUI();
  drawHeroAtmosphere();
  drawViz();
})();
