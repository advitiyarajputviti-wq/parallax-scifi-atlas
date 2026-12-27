// PARALLAX — v3 Thrilling Arcade Mini-Games (12 Unique Bespoke Canvas Games)
// Juicy physics, glowing particles, screen shake, combos, moving hazards,
// AND unmistakable 1-glance clarity with START overlay + mouse/keyboard/buttons.

class ParallaxGameHost {
  constructor(container) {
    this.container = container;
    this.cleanups = [];
  }

  onCleanup(fn) { this.cleanups.push(fn); }

  destroy() {
    while (this.cleanups.length) {
      const fn = this.cleanups.pop();
      try { fn(); } catch (_) {}
    }
    this.container.innerHTML = '';
  }

  mount(worldId) {
    this.destroy();
    const map = {
      dune: () => this.gameDune(),
      starwars: () => this.gameStarWars(),
      neuromancer: () => this.gameNeuromancer(),
      akira: () => this.gameAkira(),
      sultana: () => this.gameSultana(),
      frankenstein: () => this.gameFrankenstein(),
      nautilus: () => this.gameNautilus(),
      threebody: () => this.gameThreeBody(),
      solaris: () => this.gameSolaris(),
      binti: () => this.gameBinti(),
      truestory: () => this.gameTrueStory(),
      hitchhikers: () => this.gameHitchhikers()
    };
    (map[worldId] || map.dune)();
    // Automatically upgrade EVERY game canvas to razor-sharp HiDPI Retina resolution!
    this.container.querySelectorAll('canvas').forEach(cv => this.makeHiDPI(cv));
  }

  // Scales canvas backing bitmap by devicePixelRatio (up to 2.5x) so lines, dunes,
  // fonts, glow halos, and sprites are 100% razor sharp on every laptop/monitor!
  makeHiDPI(canvas) {
    const lw = Number(canvas.getAttribute('width')) || 760;
    const lh = Number(canvas.getAttribute('height')) || 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(lw * dpr);
    canvas.height = Math.round(lh * dpr);
    canvas.style.aspectRatio = `${lw} / ${lh}`;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }
    return { ctx, w: lw, h: lh, dpr };
  }

  overlay(title, rule, btnText, onClick) {
    const ov = document.createElement('div');
    ov.className = 'g-overlay';
    ov.innerHTML = `
      <div class="g-ov-card">
        <div class="g-ov-title">${title}</div>
        <p class="g-ov-rule">${rule}</p>
        <button class="g-btn primary g-ov-btn">${btnText}</button>
      </div>
    `;
    ov.querySelector('button').addEventListener('click', () => {
      PARALLAX_AUDIO.sfxClick(720);
      ov.remove();
      onClick();
    });
    return ov;
  }

  spawnParticles(arr, x, y, color, count = 12, speed = 4) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (0.4 + Math.random()) * speed;
      arr.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, r: 2 + Math.random() * 3, color });
    }
  }

  updateParticles(ctx, arr) {
    for (let i = arr.length - 1; i >= 0; i--) {
      const p = arr[i];
      p.x += p.vx; p.y += p.vy; p.life -= 0.035;
      if (p.life <= 0) { arr.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // ══════════════════════════════════════════════════════════════════
  // 1. DUNE — Sandwalk & Worm Chase (Cinema-Grade HiDPI Villeneuve Edition)
  // ══════════════════════════════════════════════════════════════════
  gameDune() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">SIETCH DIST</span><strong id="dw-d">0 / 150 m</strong></div>
          <div><span class="hud-lbl">SPICE</span><strong id="dw-sp">0 mg</strong></div>
          <div><span class="hud-lbl">STRIDE</span><strong id="dw-tm">UNEVEN</strong></div>
          <div><span class="hud-lbl">WORM TREMOR</span><strong id="dw-w">0%</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="dw-c" width="960" height="360" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary g-big" id="dw-step">STEP (SPACE / CLICK)</button>
          <button class="g-btn" id="dw-thump">PLANT THUMPER (T)</button>
        </div>
      </div>
    `;
    const W = 960, H = 360;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#dw-c'), ctx = c.getContext('2d');
    const elD = this.container.querySelector('#dw-d'), elSp = this.container.querySelector('#dw-sp');
    const elTm = this.container.querySelector('#dw-tm'), elW = this.container.querySelector('#dw-w');
    const bTh = this.container.querySelector('#dw-thump');

    // Pre-seed stars, wind dust, and spice motes for rich atmospheric depth
    const stars = Array.from({ length: 55 }, () => ({ x: Math.random() * W, y: Math.random() * 140, r: 0.4 + Math.random() * 1.1, a: 0.15 + Math.random() * 0.55 }));
    const sandWind = Array.from({ length: 65 }, () => ({
      x: Math.random() * W, y: 120 + Math.random() * 240,
      len: 18 + Math.random() * 44, v: 0.9 + Math.random() * 2.2,
      a: 0.06 + Math.random() * 0.16, spice: Math.random() < 0.18
    }));

    let dist = 0, spice = 0, threat = 0, active = false, lost = false, lastTap = 0, prevGap = 0;
    let gaps = [], parts = [], shake = 0, wormDist = -130, thumper = 0, bob = 0, stride = 0;
    let foot = 0, prints = [], ripples = [], raf = 0, time = 0, scrollOff = 0, targetScroll = 0;

    const reset = () => {
      dist = 0; spice = 0; threat = 0; lastTap = 0; prevGap = 0; gaps = []; parts = [];
      wormDist = -130; thumper = 0; prints = []; ripples = []; lost = false; active = true;
      scrollOff = 0; targetScroll = 0; shake = 0;
      bTh.disabled = false; elD.textContent = '0 / 150 m'; elSp.textContent = '0 mg';
      elW.textContent = '0%'; elTm.textContent = 'WALK'; elTm.style.color = '';
    };

    const step = () => {
      if (!active) return;
      const now = performance.now();
      let uneven = true;
      if (lastTap > 0) {
        const g = Math.min(1150, now - lastTap);
        uneven = !(prevGap > 0 && Math.abs(g - prevGap) < 125 && g < 860);
        gaps.push({ g, ok: uneven }); if (gaps.length > 9) gaps.shift();
        if (!uneven) {
          threat = Math.min(100, threat + 22); shake = 10;
          elTm.textContent = 'STEADY! ⚠'; elTm.style.color = '#ff5a3c';
          this.spawnParticles(parts, 520, 272, '#ff7744', 14, 4.2);
          ripples.push({ x: 520, y: 274, r: 8, a: 0.9, col: '#ff5a3c' });
        } else {
          threat = Math.max(0, threat - 5.5);
          elTm.textContent = 'FREMEN ✓'; elTm.style.color = '#6de0a3';
          ripples.push({ x: 520, y: 274, r: 6, a: 0.55, col: '#e5a94c' });
        }
        prevGap = g;
      }
      lastTap = now; bob = 1; foot = 1 - foot; stride = foot ? 1 : -1;
      dist = Math.min(150, dist + 6 + Math.floor(Math.random() * 4));
      targetScroll = dist * 7.5;
      // Kick up warm golden sand puff at foot
      this.spawnParticles(parts, 514, 274, '#e0a25a', 10, 2.8);
      if (Math.random() < 0.72) {
        spice += 15; this.spawnParticles(parts, 520, 224, '#56d4f5', 9, 3.2);
      }
      prints.push({ x: 518, y: foot ? 276 : 290, a: 1 });
      if (prints.length > 18) prints.shift();
      PARALLAX_AUDIO.sfxStep(uneven);
      elD.textContent = `${dist} / 150 m`; elSp.textContent = `${spice} mg`; elW.textContent = `${Math.round(threat)}%`;

      if (threat >= 100) {
        active = false; lost = true; shake = 26; PARALLAX_AUDIO.sfxWormRoar();
        this.spawnParticles(parts, 518, 250, '#e5a24c', 36, 7.5);
        stage.appendChild(this.overlay('Shai-Hulud Erupted!', `You harvested ${spice} mg before your steady beat woke the Maker. Vary short taps with longer pauses!`, 'CROSS AGAIN', reset));
      } else if (dist >= 150) {
        active = false; PARALLAX_AUDIO.sfxWin();
        stage.appendChild(this.overlay('Sietch Tabr Reached!', `Master Fremen sandwalker — delivered ${spice} mg of pure melange safely.`, 'WALK AGAIN', reset));
      }
    };

    const dropThumper = () => {
      if (!active || thumper > 0) return;
      thumper = 210; threat = Math.max(0, threat - 50); bTh.disabled = true; shake = 7;
      PARALLAX_AUDIO.sfxClick(220);
      this.spawnParticles(parts, 265, 268, '#ffae42', 20, 4.5);
      ripples.push({ x: 265, y: 270, r: 10, a: 1, col: '#ffae42' });
    };

    // Sculptural dual-lit dune renderer with windward glowing rim highlights!
    const drawDuneLayer = (baseY, amp, freq, phase, fillTop, fillBot, rimCol, speed) => {
      const s = scrollOff * speed;
      const pts = [];
      for (let x = 0; x <= W; x += 16) {
        const y = baseY
          + Math.sin((x + s) * freq + phase) * amp
          + Math.sin((x + s) * freq * 2.15 + phase * 1.7) * (amp * 0.28);
        pts.push({ x, y });
      }
      const g = ctx.createLinearGradient(0, baseY - amp, 0, H);
      g.addColorStop(0, fillTop); g.addColorStop(1, fillBot);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, H);
      pts.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();

      // Sunlit golden specular crest rim line
      ctx.strokeStyle = rimCol; ctx.lineWidth = 1.6;
      ctx.beginPath();
      pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.stroke();
    };

    const draw = () => {
      time += 0.016;
      scrollOff += (targetScroll - scrollOff) * 0.1;
      if (active) {
        threat = Math.max(0, threat - 0.045);
        if (thumper > 0) {
          thumper--;
          if (thumper % 28 === 0) ripples.push({ x: 265, y: 270, r: 8, a: 0.9, col: '#ff6a3c' });
        }
        elW.textContent = `${Math.round(threat)}%`;
      }
      bob = Math.max(0, bob - 0.075);
      shake = Math.max(0, shake - 0.65);

      ctx.save();
      if (shake > 0.2) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake * 0.7);

      // 1. IMAX Twilight Desert Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, 225);
      sky.addColorStop(0, '#09060a');
      sky.addColorStop(0.28, '#261414');
      sky.addColorStop(0.62, '#7d3d18');
      sky.addColorStop(0.88, '#d47c2a');
      sky.addColorStop(1, '#f3b963');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

      // Distant high-altitude desert stars
      stars.forEach(st => {
        ctx.fillStyle = `rgba(255,240,210,${st.a * (0.7 + 0.3 * Math.sin(time * 2 + st.x))})`;
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      });

      // Solar horizon bloom
      const haze = ctx.createRadialGradient(W * 0.68, 212, 12, W * 0.68, 212, 310);
      haze.addColorStop(0, 'rgba(255, 222, 150, 0.55)');
      haze.addColorStop(0.5, 'rgba(218, 128, 46, 0.18)');
      haze.addColorStop(1, 'rgba(218, 128, 46, 0)');
      ctx.fillStyle = haze; ctx.fillRect(0, 0, W, 260);

      // 2. Sculpted Giant Pale Moon of Arrakis (with crater texture & soft atmospheric crescent!)
      const mx = 740, my = 92, mr = 46;
      const mg = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 2.4);
      mg.addColorStop(0, 'rgba(255, 232, 186, 0.34)');
      mg.addColorStop(1, 'rgba(229, 154, 58, 0)');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr * 2.4, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.clip();
      const mBody = ctx.createRadialGradient(mx - 14, my - 12, 6, mx, my, mr);
      mBody.addColorStop(0, '#fff2d8'); mBody.addColorStop(0.7, '#d9b589'); mBody.addColorStop(1, '#7a5233');
      ctx.fillStyle = mBody; ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
      // Subtle lunar maria craters
      ctx.fillStyle = 'rgba(110, 72, 42, 0.25)';
      [[-12, -8, 12], [10, 8, 15], [-2, 18, 9], [16, -16, 7]].forEach(([ox, oy, cr]) => {
        ctx.beginPath(); ctx.arc(mx + ox, my + oy, cr, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();

      // 3. Four Layered Wind-Carved Dune Ranges (Rich atmospheric perspective!)
      drawDuneLayer(186, 28, 0.0052, 0.4, '#4d2712', '#261207', 'rgba(244,185,102,0.28)', 0.18);
      drawDuneLayer(214, 24, 0.0068, 2.1, '#7c3f18', '#3c1b0a', 'rgba(255,202,120,0.42)', 0.36);

      // Distant Sietch Tabr cliff fortress rising into view as distance nears 150m!
      const sietchX = 520 + (150 - dist) * 7.8;
      if (sietchX < W + 120) {
        ctx.fillStyle = '#1f1108';
        ctx.beginPath();
        ctx.moveTo(sietchX - 55, 250); ctx.lineTo(sietchX - 28, 158);
        ctx.lineTo(sietchX + 18, 144); ctx.lineTo(sietchX + 58, 178); ctx.lineTo(sietchX + 86, 250);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#56d4f5';
        [[0, 184, 14, 4], [-14, 200, 10, 3], [18, 198, 12, 3]].forEach(([ox, oy, w, h]) => ctx.fillRect(sietchX + ox, oy, w, h));
      }

      drawDuneLayer(244, 18, 0.0085, 4.0, '#b56321', '#5a2b0d', 'rgba(255,214,132,0.58)', 0.62);

      // 4. Shai-Hulud Seismic Dust Crest & Articulated Segments!
      const targetWorm = thumper > 0 ? 150 : 65 + (threat / 100) * 415;
      wormDist += (targetWorm - wormDist) * 0.08;
      if (threat > 8 || thumper > 0) {
        // Sweeping volumetric sand plume behind the subterranean worm
        for (let s = 0; s < 5; s++) {
          const sx = wormDist - s * 28;
          const sy = 266 + Math.sin(time * 6 + s) * 4;
          const sr = (18 + threat * 0.34) * (1 - s * 0.14);
          const wg = ctx.createRadialGradient(sx, sy - sr * 0.4, 2, sx, sy, sr * 1.4);
          wg.addColorStop(0, `rgba(240, 175, 95, ${0.22 + threat * 0.004})`);
          wg.addColorStop(1, 'rgba(180, 95, 32, 0)');
          ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(sx, sy, sr * 1.4, 0, Math.PI * 2); ctx.fill();
        }
        if (threat > 30) {
          // Ridged armored dorsal crest slicing the sand!
          ctx.fillStyle = '#2d180a';
          ctx.strokeStyle = 'rgba(235, 168, 86, 0.55)'; ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(wormDist, 272, 16 + threat * 0.24, Math.PI, 0);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }

      // Foreground shaded dune floor
      drawDuneLayer(278, 10, 0.011, 1.2, '#cc7b2b', '#3a1b08', 'rgba(255,224,155,0.45)', 1.0);

      // Subtle wind-swept sand ripple lines on foreground floor
      ctx.strokeStyle = 'rgba(58, 25, 8, 0.22)'; ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const ry = 294 + i * 11;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 40) {
          const y = ry + Math.sin((x + scrollOff * 1.1) * 0.025 + i) * 2.5;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Footprints scrolling left
      prints.forEach(p => {
        p.x -= bob * 6.5; p.a = Math.max(0, p.a - 0.004);
        ctx.fillStyle = `rgba(38,18,6,${p.a * 0.55})`;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 11, 3.8, -0.05, 0, Math.PI * 2); ctx.fill();
      });

      // Seismic ripples expanding along sand
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]; rp.r += 2.6; rp.a -= 0.028;
        if (rp.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.globalAlpha = rp.a; ctx.strokeStyle = rp.col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r * 2.2, rp.r * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Planted Thumper beacon
      if (thumper > 0) {
        ctx.fillStyle = '#18100a'; ctx.fillRect(261, 248, 8, 24);
        ctx.fillStyle = Math.sin(time * 24) > 0 ? '#ff6a3c' : '#ffbe55';
        ctx.beginPath(); ctx.arc(265, 246, 5, 0, Math.PI * 2); ctx.fill();
      }

      // 5. Cloaked Fremen Wanderer (Billowing Scarf, Lantern Glow & Articulated Stride!)
      if (!lost) {
        const wx = 520;
        const wy = 266 - Math.sin(bob * Math.PI) * 12;
        // Soft ground shadow
        ctx.fillStyle = 'rgba(20, 8, 2, 0.55)';
        ctx.beginPath(); ctx.ellipse(wx, 278, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
        // Warm amber lantern glow onto dunes
        const lg = ctx.createRadialGradient(wx + 22, wy - 20, 2, wx + 22, wy - 20, 68);
        lg.addColorStop(0, 'rgba(255, 224, 150, 0.52)');
        lg.addColorStop(1, 'rgba(255, 160, 60, 0)');
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(wx + 22, wy - 20, 68, 0, Math.PI * 2); ctx.fill();

        // Billowing desert cloak catching the wind!
        const flutter = Math.sin(time * 8 + bob * 3) * 8;
        ctx.fillStyle = '#120a05';
        ctx.beginPath();
        ctx.moveTo(wx - 4, wy - 56);
        ctx.quadraticCurveTo(wx - 28, wy - 36 + flutter * 0.6, wx - 42 - bob * 10, wy - 14 + flutter);
        ctx.quadraticCurveTo(wx - 24, wy - 4, wx - 14, wy + 8);
        ctx.lineTo(wx + 12, wy + 8);
        ctx.quadraticCurveTo(wx + 16, wy - 26, wx + 6, wy - 56);
        ctx.closePath(); ctx.fill();
        // Hood & subtle golden rim highlight
        ctx.strokeStyle = 'rgba(255, 198, 110, 0.65)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(wx - 4, wy - 62); ctx.quadraticCurveTo(wx + 11, wy - 58, wx + 10, wy - 32); ctx.stroke();
        ctx.fillStyle = '#120a05';
        ctx.beginPath(); ctx.arc(wx, wy - 56, 10, 0, Math.PI * 2); ctx.fill();
        // Blue Eyes of Ibad
        ctx.fillStyle = '#56e2ff';
        ctx.shadowColor = '#56e2ff'; ctx.shadowBlur = 6;
        ctx.fillRect(wx + 2, wy - 58, 5, 2.2);
        ctx.shadowBlur = 0;
        // Held amber lantern
        ctx.fillStyle = '#ffe299';
        ctx.beginPath(); ctx.arc(wx + 20, wy - 20, 3.8, 0, Math.PI * 2); ctx.fill();
      } else {
        // Dramatic erupting Shai-Hulud ring-toothed maw!
        const cx = 520, cy = 278;
        ctx.fillStyle = '#1f0e06'; ctx.strokeStyle = '#e59a3a'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(cx, cy, 98, 72, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f8ead0';
        for (let a = -0.88; a <= 0.88; a += 0.16) {
          const tx = cx + Math.sin(a) * 80, ty = cy - Math.cos(a) * 58;
          ctx.beginPath(); ctx.moveTo(tx - 5, ty); ctx.lineTo(cx + Math.sin(a) * 44, cy - Math.cos(a) * 28); ctx.lineTo(tx + 5, ty); ctx.fill();
        }
      }

      // 6. Drifting high-speed desert sand-wind streaks & glowing blue spice motes
      sandWind.forEach(sw => {
        sw.x -= sw.v + bob * 3.5;
        if (sw.x < -60) { sw.x = W + 20; sw.y = 120 + Math.random() * 240; }
        if (sw.spice) {
          ctx.fillStyle = `rgba(86, 212, 245, ${sw.a * 2.4})`;
          ctx.beginPath(); ctx.arc(sw.x, sw.y, 1.8, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(255, 208, 140, ${sw.a})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(sw.x, sw.y); ctx.lineTo(sw.x + sw.len, sw.y - 2); ctx.stroke();
        }
      });

      this.updateParticles(ctx, parts);

      // 7. Crisp Translucent Holographic Rhythm Seismograph HUD (top-left)
      ctx.fillStyle = 'rgba(12, 7, 4, 0.62)';
      ctx.strokeStyle = 'rgba(229, 154, 58, 0.42)'; ctx.lineWidth = 1;
      ctx.fillRect(20, 18, 224, 62); ctx.strokeRect(20, 18, 224, 62);
      ctx.fillStyle = '#f4e8d3'; ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillText('SEISMIC STRIDE (VARY BAR HEIGHT)', 30, 34);
      gaps.forEach((gp, i) => {
        const bh = Math.max(5, Math.min(34, gp.g / 30));
        ctx.fillStyle = gp.ok ? '#6de0a3' : '#ff5a3c';
        ctx.fillRect(30 + i * 22, 72 - bh, 15, bh);
      });

      // Sleek distance ribbon (top-right)
      ctx.fillStyle = 'rgba(12, 7, 4, 0.55)'; ctx.fillRect(270, 24, 668, 8);
      const dg = ctx.createLinearGradient(270, 0, 938, 0);
      dg.addColorStop(0, '#e59a3a'); dg.addColorStop(1, '#56d4f5');
      ctx.fillStyle = dg; ctx.fillRect(270, 24, (dist / 150) * 668, 8);
      ctx.fillStyle = 'rgba(255,240,210,0.8)'; ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillText(`SIETCH TABR · ${dist} / 150 m`, 795, 48);

      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    this.container.querySelector('#dw-step').addEventListener('click', step);
    c.addEventListener('click', step);
    bTh.addEventListener('click', dropThumper);
    const onKey = (e) => {
      if (!active || ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); step(); }
      if (e.key.toLowerCase() === 't') dropThumper();
    };
    window.addEventListener('keydown', onKey);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', onKey); });

    draw();
    stage.appendChild(this.overlay('Sandwalk & Worm Chase', 'Vary the height of your step bars (mix quick taps & short pauses). Reach Sietch Tabr (150 m) — press T to plant a Thumper if Shai-Hulud closes in!', 'BEGIN CROSSING', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 2. STAR WARS — Death Star Trench Run (3D Trench + Shoot TIEs + Force!)
  // ══════════════════════════════════════════════════════════════════
  gameStarWars() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">PORT DIST</span><strong id="sw-d">3000 m</strong></div>
          <div><span class="hud-lbl">SCORE</span><strong id="sw-sc">0</strong></div>
          <div><span class="hud-lbl">SHIELDS</span><strong id="sw-hp">100%</strong></div>
          <div><span class="hud-lbl">FORCE (F)</span><strong id="sw-f">READY</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="sw-c" width="760" height="310" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary" id="sw-fire">FIRE LASERS (CLICK / SPACE)</button>
          <button class="g-btn" id="sw-force">USE FORCE (F)</button>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#sw-c'), ctx = c.getContext('2d');
    const elD = this.container.querySelector('#sw-d'), elSc = this.container.querySelector('#sw-sc');
    const elHp = this.container.querySelector('#sw-hp'), elF = this.container.querySelector('#sw-f');

    let px = 380, py = 215, dist = 3000, score = 0, hp = 100, force = 0, scroll = 0;
    let active = false, enemies = [], lasers = [], bolts = [], parts = [], spawnT = 0, raf = 0, keys = {};

    const reset = () => {
      px = 380; py = 215; dist = 3000; score = 0; hp = 100; force = 0;
      enemies = []; lasers = []; bolts = []; parts = []; active = true;
      elSc.textContent = '0'; elHp.textContent = '100%'; elF.textContent = 'READY';
    };

    const shoot = () => {
      if (!active) return;
      PARALLAX_AUDIO.sfxLaser();
      lasers.push({ x: px - 28, y: py + 12, z: 1 }, { x: px + 28, y: py + 12, z: 1 });
      if (dist < 750 && Math.abs(px - 380) < (force > 0 ? 115 : 55)) {
        active = false; PARALLAX_AUDIO.sfxWin();
        stage.appendChild(this.overlay('Direct Hit!', `Great shot, kid! Exhaust port destroyed with ${score} TIE bonus points!`, 'FLY AGAIN', reset));
      }
    };

    const useForce = () => {
      if (!active || force > 0) return;
      force = 240; elF.textContent = 'ACTIVE'; PARALLAX_AUDIO.sfxChime(76);
    };

    const draw = () => {
      if (active) {
        if (keys.ArrowLeft) px = Math.max(150, px - 7);
        if (keys.ArrowRight) px = Math.min(610, px + 7);
        if (keys.ArrowUp) py = Math.max(115, py - 5);
        if (keys.ArrowDown) py = Math.min(268, py + 5);
        const speedMul = force > 0 ? 0.45 : 1;
        if (force > 0) { force--; if (force === 0) elF.textContent = 'DONE'; }
        scroll = (scroll + 7 * speedMul) % 80;
        dist = Math.max(0, dist - 7 * speedMul);
        spawnT++;
        if (spawnT > 44 && dist > 300) {
          spawnT = 0;
          enemies.push({ x: 380 + (Math.random() - 0.5) * 240, y: 120 + Math.random() * 45, z: 0.1 });
        }
        elD.textContent = `${Math.round(dist)} m`;
      }

      ctx.fillStyle = '#04060b'; ctx.fillRect(0, 0, 760, 310);
      const vpX = 380, vpY = 112;
      ctx.strokeStyle = force > 0 ? 'rgba(66,212,255,0.48)' : 'rgba(255,138,42,0.34)';
      ctx.lineWidth = 1.5;
      [[0, 30], [0, 310], [760, 30], [760, 310]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(vpX, vpY); ctx.lineTo(x, y); ctx.stroke(); });
      for (let i = 0; i < 8; i++) {
        const z = ((i * 80 + scroll) % 640) / 640, p = Math.pow(z, 1.8);
        ctx.strokeRect(vpX - p * 380, vpY - p * 75, p * 760, p * 270);
      }

      // Exhaust port approaching!
      if (dist < 1100) {
        const s = Math.max(0.2, (1100 - dist) / 850);
        ctx.strokeStyle = '#ffd060'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(vpX, vpY + 52 * s, 20 * s, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ff6a2a'; ctx.beginPath(); ctx.arc(vpX, vpY + 52 * s, 12 * s, 0, Math.PI * 2); ctx.fill();
      }

      // TIE Fighters
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (active) e.z += force > 0 ? 0.008 : 0.018;
        const ex = vpX + (e.x - vpX) * e.z * 2.2;
        const ey = vpY + (e.y - vpY) * e.z * 2.2;
        const r = 6 + e.z * 24;
        ctx.strokeStyle = '#dce8ff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ex - r, ey - r * 0.7); ctx.lineTo(ex - r, ey + r * 0.7);
        ctx.moveTo(ex + r, ey - r * 0.7); ctx.lineTo(ex + r, ey + r * 0.7);
        ctx.moveTo(ex - r, ey); ctx.lineTo(ex + r, ey); ctx.stroke();
        ctx.fillStyle = '#ff4433'; ctx.beginPath(); ctx.arc(ex, ey, r * 0.34, 0, Math.PI * 2); ctx.fill();

        if (active && Math.random() < 0.012 && e.z > 0.3 && e.z < 0.8) {
          bolts.push({ x: ex, y: ey, vx: (px - ex) * 0.035, vy: (py - ey) * 0.035 });
        }
        if (e.z > 1.15) enemies.splice(i, 1);
      }

      // Player red lasers hitting TIEs
      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i]; l.z -= 0.09;
        const lx = vpX + (l.x - vpX) * l.z, ly = vpY + (l.y - vpY) * l.z;
        ctx.strokeStyle = '#ff4444'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly + 14); ctx.stroke();
        let hit = false;
        for (let ei = enemies.length - 1; ei >= 0; ei--) {
          const e = enemies[ei];
          const ex = vpX + (e.x - vpX) * e.z * 2.2, ey = vpY + (e.y - vpY) * e.z * 2.2;
          if (Math.hypot(lx - ex, ly - ey) < 38) {
            this.spawnParticles(parts, ex, ey, '#ff9840', 14, 4.5);
            enemies.splice(ei, 1);
            hit = true;
            score += 100; elSc.textContent = score;
            break;
          }
        }
        if (hit || l.z < 0.08) lasers.splice(i, 1);
      }

      // Enemy green bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]; b.x += b.vx; b.y += b.vy;
        ctx.fillStyle = '#6dff8f'; ctx.beginPath(); ctx.arc(b.x, b.y, 5, 0, Math.PI * 2); ctx.fill();
        if (active && Math.hypot(b.x - px, b.y - py) < 28) {
          bolts.splice(i, 1); hp = Math.max(0, hp - 20); elHp.textContent = `${hp}%`;
          PARALLAX_AUDIO.sfxElectricSpark();
          if (hp <= 0) { active = false; stage.appendChild(this.overlay('Shields Down!', 'Dodge the green blasts and clear TIE fighters first.', 'RELAUNCH', reset)); }
        } else if (b.y > 320 || b.x < 0 || b.x > 760) bolts.splice(i, 1);
      }

      if (active && dist <= 0) {
        active = false; PARALLAX_AUDIO.sfxFail();
        stage.appendChild(this.overlay('Overshot the Port!', 'Fire your lasers right when the golden Exhaust Port nears center!', 'RETRY RUN', reset));
      }

      // X-Wing + targeting reticle
      ctx.strokeStyle = force > 0 ? '#42d4ff' : '#ff8a2a'; ctx.lineWidth = 2;
      ctx.strokeRect(px - 22, py - 18, 44, 36);
      ctx.strokeStyle = '#eef3fa'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px - 38, py + 24); ctx.lineTo(px, py + 12); ctx.lineTo(px + 38, py + 24); ctx.stroke();
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => {
      const r = c.getBoundingClientRect();
      px = Math.max(150, Math.min(610, ((e.clientX - r.left) / r.width) * 760));
      py = Math.max(115, Math.min(268, ((e.clientY - r.top) / r.height) * 310));
    });
    c.addEventListener('click', shoot);
    this.container.querySelector('#sw-fire').addEventListener('click', shoot);
    this.container.querySelector('#sw-force').addEventListener('click', useForce);
    const kd = (e) => { keys[e.code] = true; if (active && e.code === 'Space') { e.preventDefault(); shoot(); } if (e.key.toLowerCase() === 'f') useForce(); };
    const ku = (e) => { keys[e.code] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });

    draw();
    stage.appendChild(this.overlay('Death Star Trench Run', 'Shoot swooping TIE fighters, slow time with THE FORCE (F), and blast the golden Exhaust Port when it arrives!', 'LAUNCH X-WING', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 3. NEUROMANCER — Cyberspace ICE Run (Neon Grid Shooter!)
  // ══════════════════════════════════════════════════════════════════
  gameNeuromancer() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">DATA SHARDS</span><strong id="nm-d">0 / 10</strong></div>
          <div><span class="hud-lbl">FIREWALLS</span><strong id="nm-k">0</strong></div>
          <div><span class="hud-lbl">DECK HP</span><strong id="nm-hp">100%</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="nm-c" width="760" height="290" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary" id="nm-fire">FIRE EMP PULSE (SPACE / CLICK)</button>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#nm-c'), ctx = c.getContext('2d');
    const elD = this.container.querySelector('#nm-d'), elK = this.container.querySelector('#nm-k'), elHp = this.container.querySelector('#nm-hp');

    let py = 145, data = 0, kills = 0, hp = 100, active = false, objs = [], shots = [], parts = [], t = 0, raf = 0, keys = {};

    const reset = () => { py = 145; data = 0; kills = 0; hp = 100; objs = []; shots = []; parts = []; active = true; elD.textContent = '0 / 10'; elK.textContent = '0'; elHp.textContent = '100%'; };
    const fire = () => { if (!active) return; PARALLAX_AUDIO.sfxLaser(); shots.push({ x: 118, y: py }); };

    const draw = () => {
      t += 0.05;
      if (active) {
        if (keys.ArrowUp || keys.KeyW) py = Math.max(36, py - 6);
        if (keys.ArrowDown || keys.KeyS) py = Math.min(254, py + 6);
        if (Math.random() < 0.032) {
          objs.push({ x: 780, y: 38 + Math.random() * 214, shard: Math.random() < 0.48, vx: 4.5 + Math.random() * 2.5 });
        }
      }
      ctx.fillStyle = '#07050f'; ctx.fillRect(0, 0, 760, 290);
      // Scrolling cyberspace grid
      ctx.strokeStyle = 'rgba(0,240,255,0.14)'; ctx.lineWidth = 1;
      for (let x = -(t * 45) % 48; x < 760; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 290); ctx.stroke(); }
      for (let y = 0; y < 290; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(760, y); ctx.stroke(); }

      // Shots
      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i]; s.x += 12;
        ctx.fillStyle = '#00f0ff'; ctx.fillRect(s.x, s.y - 3, 22, 6);
        if (s.x > 780) shots.splice(i, 1);
      }

      // Shards & Red Black-ICE Blocks
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; if (active) o.x -= o.vx;
        if (o.shard) {
          ctx.fillStyle = '#ffd84d'; ctx.beginPath();
          ctx.moveTo(o.x, o.y - 12); ctx.lineTo(o.x + 12, o.y); ctx.lineTo(o.x, o.y + 12); ctx.lineTo(o.x - 12, o.y); ctx.closePath(); ctx.fill();
        } else {
          ctx.fillStyle = '#ff2e93'; ctx.fillRect(o.x - 18, o.y - 18, 36, 36);
          ctx.strokeStyle = '#fff'; ctx.strokeRect(o.x - 14, o.y - 14, 28, 28);
          for (let j = shots.length - 1; j >= 0; j--) {
            if (Math.hypot(shots[j].x - o.x, shots[j].y - o.y) < 28) {
              this.spawnParticles(parts, o.x, o.y, '#ff2e93', 14, 4.5);
              objs.splice(i, 1); shots.splice(j, 1); kills++; elK.textContent = kills;
              PARALLAX_AUDIO.sfxChime(74); break;
            }
          }
          if (!objs[i]) continue;
        }
        if (active && Math.hypot(o.x - 95, o.y - py) < 28) {
          if (o.shard) {
            data++; elD.textContent = `${data} / 10`; PARALLAX_AUDIO.sfxChime(80);
            this.spawnParticles(parts, o.x, o.y, '#ffd84d', 12, 4);
            if (data >= 10) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('Wintermute Unlocked!', `Extracted 10 Data Shards and shattered ${kills} Black ICE firewalls!`, 'JACK IN AGAIN', reset)); }
          } else {
            hp = Math.max(0, hp - 25); elHp.textContent = `${hp}%`; PARALLAX_AUDIO.sfxElectricSpark();
            this.spawnParticles(parts, 95, py, '#ff2e93', 16, 5);
            if (hp <= 0) { active = false; stage.appendChild(this.overlay('Flatlined!', 'Black ICE burned your deck. Blast red squares with EMPs!', 'REJACK IN', reset)); }
          }
          objs.splice(i, 1);
        } else if (o.x < -40) objs.splice(i, 1);
      }

      // Deck avatar
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath(); ctx.moveTo(118, py); ctx.lineTo(78, py - 14); ctx.lineTo(86, py); ctx.lineTo(78, py + 14); ctx.closePath(); ctx.fill();
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => { const r = c.getBoundingClientRect(); py = Math.max(36, Math.min(254, ((e.clientY - r.top) / r.height) * 290)); });
    c.addEventListener('click', fire);
    this.container.querySelector('#nm-fire').addEventListener('click', fire);
    const kd = (e) => { keys[e.code] = true; if (active && e.code === 'Space') { e.preventDefault(); fire(); } };
    const ku = (e) => { keys[e.code] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });

    draw();
    stage.appendChild(this.overlay('Cyberspace ICE Run', 'Move mouse (or W/S) to catch 10 gold Data Shards — shoot red Black ICE firewalls with Space or Click!', 'JACK IN', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 4. AKIRA — Neo-Tokyo Overdrive Drift (High-Speed Bike + Smash Mode!)
  // ══════════════════════════════════════════════════════════════════
  gameAkira() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">SPEED</span><strong id="ak-s">280 km/h</strong></div>
          <div><span class="hud-lbl">TIME LEFT</span><strong id="ak-t">22s</strong></div>
          <div><span class="hud-lbl">PSYCHIC ORBS</span><strong id="ak-o">0 / 3</strong></div>
          <div><span class="hud-lbl">MODE</span><strong id="ak-m">NORMAL</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="ak-c" width="760" height="290" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary g-big" id="ak-l">← LEFT</button>
          <button class="g-btn primary g-big" id="ak-mid">CENTER</button>
          <button class="g-btn primary g-big" id="ak-r">RIGHT →</button>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#ak-c'), ctx = c.getContext('2d');
    const elT = this.container.querySelector('#ak-t'), elO = this.container.querySelector('#ak-o'), elM = this.container.querySelector('#ak-m');

    let lane = 1, bx = 380, orbs = 0, drive = 0, time = 22, items = [], parts = [], spawnT = 0, active = false, secInt = null, raf = 0;
    const lanesX = [205, 380, 555];

    const end = (win, msg) => {
      active = false; clearInterval(secInt);
      win ? PARALLAX_AUDIO.sfxWin() : PARALLAX_AUDIO.sfxFail();
      stage.appendChild(this.overlay(win ? 'Expressway Conquered!' : 'Crash in Sector 7!', msg, 'RIDE AGAIN', reset));
    };

    const reset = () => {
      lane = 1; bx = 380; orbs = 0; drive = 0; time = 22; items = []; parts = []; spawnT = 0; active = true;
      elT.textContent = '22s'; elO.textContent = '0 / 3'; elM.textContent = 'NORMAL'; elM.style.color = '';
      clearInterval(secInt);
      secInt = setInterval(() => { if (!active) return; time--; elT.textContent = `${time}s`; if (time <= 0) end(true, 'Outran Neo-Tokyo police and hit full crimson speed!'); }, 1000);
    };

    const draw = () => {
      bx += (lanesX[lane] - bx) * 0.24;
      if (active && drive > 0) { drive--; if (drive === 0) { elM.textContent = 'NORMAL'; elM.style.color = ''; } }
      ctx.fillStyle = '#0c0506'; ctx.fillRect(0, 0, 760, 290);
      // Perspective asphalt & flashing neon markers
      ctx.fillStyle = '#1b0d10'; ctx.beginPath(); ctx.moveTo(220, 0); ctx.lineTo(540, 0); ctx.lineTo(740, 290); ctx.lineTo(20, 290); ctx.fill();
      ctx.strokeStyle = 'rgba(255,60,60,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([20, 20]);
      ctx.lineDashOffset = -(performance.now() * 0.28);
      [292, 468].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 290); ctx.stroke(); });
      ctx.setLineDash([]);

      if (active) {
        spawnT++;
        if (spawnT > 34) {
          spawnT = 0;
          items.push({ lane: Math.floor(Math.random() * 3), y: -20, orb: Math.random() < 0.34, v: 5.8 + (22 - time) * 0.14 });
        }
      }

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i]; if (active) it.y += it.v;
        const ix = lanesX[it.lane];
        if (it.orb) {
          ctx.fillStyle = '#42d4ff'; ctx.beginPath(); ctx.arc(ix, it.y, 15, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.stroke();
        } else {
          ctx.fillStyle = drive > 0 ? '#662020' : '#ffb830'; ctx.fillRect(ix - 40, it.y - 13, 80, 26);
          ctx.fillStyle = '#110607'; ctx.font = 'bold 11px monospace'; ctx.fillText('BARRIER', ix - 26, it.y + 4);
        }
        if (active && Math.abs(ix - bx) < 42 && it.y > 195 && it.y < 245) {
          if (it.orb) {
            orbs++; this.spawnParticles(parts, ix, it.y, '#42d4ff', 14, 5); PARALLAX_AUDIO.sfxChime(82);
            if (orbs >= 3) { orbs = 0; drive = 220; elM.textContent = 'OVERDRIVE!'; elM.style.color = '#42d4ff'; PARALLAX_AUDIO.sfxDiscovery(); }
            elO.textContent = `${orbs} / 3`;
          } else if (drive > 0) {
            this.spawnParticles(parts, ix, it.y, '#ffb830', 22, 6); PARALLAX_AUDIO.sfxElectricSpark();
          } else {
            end(false, 'Grab 3 blue psychic orbs to trigger OVERDRIVE and smash barriers!');
          }
          items.splice(i, 1);
        } else if (it.y > 315) items.splice(i, 1);
      }

      // Red light-cycle + glowing scarlet trails!
      ctx.fillStyle = drive > 0 ? 'rgba(66,212,255,0.45)' : 'rgba(255,42,42,0.5)';
      ctx.fillRect(bx - 12, 232, 24, 58);
      ctx.fillStyle = drive > 0 ? '#42d4ff' : '#ff2a2a';
      ctx.fillRect(bx - 15, 200, 30, 42);
      ctx.fillStyle = '#fff'; ctx.fillRect(bx - 6, 208, 12, 10);
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    this.container.querySelector('#ak-l').addEventListener('click', () => { lane = 0; this.spawnParticles(parts, bx, 238, '#ff4444', 6, 3); });
    this.container.querySelector('#ak-mid').addEventListener('click', () => { lane = 1; this.spawnParticles(parts, bx, 238, '#ff4444', 6, 3); });
    this.container.querySelector('#ak-r').addEventListener('click', () => { lane = 2; this.spawnParticles(parts, bx, 238, '#ff4444', 6, 3); });
    const onKey = (e) => { if (!active) return; if (e.code === 'ArrowLeft') lane = Math.max(0, lane - 1); if (e.code === 'ArrowRight') lane = Math.min(2, lane + 1); };
    window.addEventListener('keydown', onKey);
    this.onCleanup(() => { clearInterval(secInt); cancelAnimationFrame(raf); window.removeEventListener('keydown', onKey); });

    draw();
    stage.appendChild(this.overlay('Neo-Tokyo Overdrive Drift', 'Drift across 3 lanes for 22s! Collect 3 blue orbs to ignite OVERDRIVE and smash right through barriers!', 'START BIKE', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 5. SULTANA'S DREAM — Sunbeam Relay (Joyful Breakout/Mirror Bounce!)
  // ══════════════════════════════════════════════════════════════════
  gameSultana() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">LANTERNS LIT</span><strong id="su-l">0 / 10</strong></div>
          <div><span class="hud-lbl">SUNBEAMS</span><strong id="su-b">3</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="su-c" width="760" height="290" class="game-canvas"></canvas>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#su-c'), ctx = c.getContext('2d');
    const elL = this.container.querySelector('#su-l'), elB = this.container.querySelector('#su-b');

    let px = 380, ball = { x: 380, y: 210, vx: 4, vy: -4.2 }, lives = 3, bricks = [], parts = [], lit = 0, active = false, raf = 0, keys = {};

    const reset = () => {
      px = 380; lives = 3; lit = 0; parts = []; ball = { x: 380, y: 210, vx: 4.2, vy: -4.4 };
      bricks = [];
      for (let r = 0; r < 2; r++) {
        for (let k = 0; k < 5; k++) bricks.push({ x: 95 + k * 124, y: 42 + r * 44, w: 98, h: 28, on: true });
      }
      active = true; elL.textContent = '0 / 10'; elB.textContent = '3';
    };

    const draw = () => {
      if (active) {
        if (keys.ArrowLeft) px = Math.max(70, px - 8);
        if (keys.ArrowRight) px = Math.min(690, px + 8);
        ball.x += ball.vx; ball.y += ball.vy;
        if (ball.x < 12 || ball.x > 748) ball.vx *= -1;
        if (ball.y < 12) ball.vy *= -1;
        if (ball.y > 246 && ball.y < 268 && Math.abs(ball.x - px) < 68) {
          ball.vy = -Math.abs(ball.vy);
          ball.vx = (ball.x - px) * 0.11;
          PARALLAX_AUDIO.sfxChime(70);
          this.spawnParticles(parts, ball.x, 250, '#ffd84d', 8, 3);
        }
        bricks.forEach(b => {
          if (b.on && ball.x > b.x && ball.x < b.x + b.w && ball.y > b.y && ball.y < b.y + b.h) {
            b.on = false; ball.vy *= -1; lit++;
            elL.textContent = `${lit} / 10`; PARALLAX_AUDIO.sfxChime(65 + lit * 2);
            this.spawnParticles(parts, b.x + b.w / 2, b.y + 14, '#56d18d', 16, 4.5);
            if (lit >= 10) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('Ladyland Shines!', 'Every solar canopy lantern bloomed under morning light!', 'PLAY AGAIN', reset)); }
          }
        });
        if (ball.y > 300) {
          lives--; elB.textContent = lives; PARALLAX_AUDIO.sfxClick(300);
          if (lives <= 0) { active = false; stage.appendChild(this.overlay('Cloud Passed Over', 'Keep bouncing the golden beam to bloom all 10 lanterns!', 'TRY AGAIN', reset)); }
          else { ball = { x: px, y: 210, vx: 3.8, vy: -4.2 }; }
        }
      }

      const bg = ctx.createLinearGradient(0, 0, 0, 290);
      bg.addColorStop(0, '#eef7ea'); bg.addColorStop(1, '#dcead8');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 760, 290);

      bricks.forEach(b => {
        if (!b.on) return;
        ctx.fillStyle = '#147a55'; ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = '#ffe588'; ctx.fillText('❀ SOLAR', b.x + 18, b.y + 18);
      });

      // Brass mirror paddle
      ctx.fillStyle = '#cf7f1e'; ctx.fillRect(px - 62, 250, 124, 14);
      // Golden sunbeam orb
      ctx.fillStyle = '#ffbe2a'; ctx.beginPath(); ctx.arc(ball.x, ball.y, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => { const r = c.getBoundingClientRect(); px = Math.max(70, Math.min(690, ((e.clientX - r.left) / r.width) * 760)); });
    const kd = (e) => { keys[e.code] = true; }; const ku = (e) => { keys[e.code] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });

    draw();
    stage.appendChild(this.overlay('Sunbeam Relay', 'Slide your curved brass mirror (mouse or arrows) to bounce the golden Sunbeam and bloom all 10 canopy lanterns!', 'SHINE ON', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 6. FRANKENSTEIN — Storm Over Geneva (Catch Lightning, Dodge Surge!)
  // ══════════════════════════════════════════════════════════════════
  gameFrankenstein() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">HEART CHARGE</span><strong id="fr-v">0 / 100%</strong></div>
          <div><span class="hud-lbl">STABILITY</span><strong id="fr-h">3</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="fr-c" width="760" height="290" class="game-canvas"></canvas>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#fr-c'), ctx = c.getContext('2d');
    const elV = this.container.querySelector('#fr-v'), elH = this.container.querySelector('#fr-h');

    let px = 380, charge = 0, hp = 3, bolts = [], parts = [], flash = 0, active = false, raf = 0, keys = {};
    const reset = () => { px = 380; charge = 0; hp = 3; bolts = []; parts = []; active = true; elV.textContent = '0 / 100%'; elH.textContent = '3'; };

    const draw = () => {
      if (active) {
        if (keys.ArrowLeft) px = Math.max(48, px - 8);
        if (keys.ArrowRight) px = Math.min(712, px + 8);
        if (Math.random() < 0.036) {
          bolts.push({ x: 40 + Math.random() * 680, y: -20, bad: Math.random() < 0.34, v: 3.8 + Math.random() * 2.4 });
        }
      }
      flash = Math.max(0, flash - 0.05);
      ctx.fillStyle = flash > 0.1 ? '#293e4e' : '#0f0b0a'; ctx.fillRect(0, 0, 760, 290);

      // Storm clouds
      ctx.fillStyle = 'rgba(180,200,220,0.08)'; ctx.fillRect(0, 0, 760, 42);

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]; if (active) b.y += b.v;
        ctx.strokeStyle = b.bad ? '#ff4444' : '#5bc2db'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(b.x, b.y - 22); ctx.lineTo(b.x + 8, b.y - 8); ctx.lineTo(b.x - 6, b.y + 8); ctx.lineTo(b.x + 2, b.y + 20); ctx.stroke();
        if (active && Math.abs(b.x - px) < 42 && b.y > 224 && b.y < 268) {
          if (b.bad) {
            hp--; elH.textContent = hp; PARALLAX_AUDIO.sfxFail();
            this.spawnParticles(parts, px, 236, '#ff4444', 18, 5);
            if (hp <= 0) { active = false; stage.appendChild(this.overlay('Overloaded!', 'Red overcharge arcs shattered the coils. Catch only cyan bolts!', 'TRY AGAIN', reset)); }
          } else {
            charge = Math.min(100, charge + 15); flash = 0.7; elV.textContent = `${charge} / 100%`;
            PARALLAX_AUDIO.sfxElectricSpark(); this.spawnParticles(parts, px, 236, '#5bc2db', 16, 4.5);
            if (charge >= 100) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('“It’s Alive!”', '100% galvanic charge reached above Geneva!', 'STRIKE AGAIN', reset)); }
          }
          bolts.splice(i, 1);
        } else if (b.y > 310) bolts.splice(i, 1);
      }

      // Copper collector rod
      ctx.fillStyle = '#d49b4b'; ctx.fillRect(px - 36, 240, 72, 16);
      ctx.fillStyle = '#5bc2db'; ctx.beginPath(); ctx.arc(px, 236, 12, 0, Math.PI * 2); ctx.fill();
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => { const r = c.getBoundingClientRect(); px = Math.max(48, Math.min(712, ((e.clientX - r.left) / r.width) * 760)); });
    const kd = (e) => { keys[e.code] = true; }; const ku = (e) => { keys[e.code] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); });

    draw();
    stage.appendChild(this.overlay('Storm Over Geneva', 'Move Victor’s copper rod (mouse or arrows) to catch blue lightning to 100% — dodge red surge arcs!', 'RAISE ROD', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 7. NAUTILUS — Abyss Hunt (Smooth Sub + Pearls + Sonar Push!)
  // ══════════════════════════════════════════════════════════════════
  gameNautilus() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">PEARLS</span><strong id="na-p">0 / 8</strong></div>
          <div><span class="hud-lbl">HULL</span><strong id="na-h">100%</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="na-c" width="760" height="290" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary" id="na-ping">FIRE SONAR PING (SPACE / CLICK)</button>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#na-c'), ctx = c.getContext('2d');
    const elP = this.container.querySelector('#na-p'), elH = this.container.querySelector('#na-h');

    let py = 145, pearls = 0, hp = 100, objs = [], pings = [], parts = [], active = false, raf = 0;
    const reset = () => { py = 145; pearls = 0; hp = 100; objs = []; pings = []; parts = []; active = true; elP.textContent = '0 / 8'; elH.textContent = '100%'; };
    const sonar = () => {
      if (!active) return;
      pings.push({ x: 145, y: py, r: 10 });
      PARALLAX_AUDIO.voiceSonarPing(72);
    };

    const draw = () => {
      ctx.fillStyle = '#051519'; ctx.fillRect(0, 0, 760, 290);
      if (active && Math.random() < 0.032) {
        objs.push({ x: 790, y: 40 + Math.random() * 210, pearl: Math.random() < 0.5, v: 3.4 + Math.random() * 1.8 });
      }
      // Expanding sonar rings push squids away!
      for (let i = pings.length - 1; i >= 0; i--) {
        const p = pings[i]; p.r += 9;
        ctx.strokeStyle = `rgba(66,201,184,${Math.max(0, 1 - p.r / 300)})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, -0.9, 0.9); ctx.stroke();
        objs.forEach(o => { if (!o.pearl && Math.abs(Math.hypot(o.x - p.x, o.y - p.y) - p.r) < 28) o.x += 120; });
        if (p.r > 300) pings.splice(i, 1);
      }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; if (active) o.x -= o.v;
        if (o.pearl) {
          ctx.fillStyle = '#fff5d4'; ctx.beginPath(); ctx.arc(o.x, o.y, 12, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#d9a441'; ctx.stroke();
        } else {
          ctx.fillStyle = '#29575c'; ctx.beginPath(); ctx.arc(o.x, o.y, 20, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ff6b52'; ctx.beginPath(); ctx.arc(o.x - 6, o.y - 4, 3, 0, Math.PI * 2); ctx.fill();
        }
        if (active && Math.hypot(o.x - 118, o.y - py) < 32) {
          if (o.pearl) {
            pearls++; elP.textContent = `${pearls} / 8`; PARALLAX_AUDIO.sfxChime(78);
            this.spawnParticles(parts, o.x, o.y, '#ffe999', 12, 4);
            if (pearls >= 8) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('Treasure of the Abyss!', 'Collected 8 luminous pearls beneath the waves!', 'DIVE AGAIN', reset)); }
          } else {
            hp = Math.max(0, hp - 25); elH.textContent = `${hp}%`; PARALLAX_AUDIO.sfxFail();
            if (hp <= 0) { active = false; stage.appendChild(this.overlay('Hull Breached!', 'Use SONAR PING to shove giant squids backward!', 'TRY AGAIN', reset)); }
          }
          objs.splice(i, 1);
        } else if (o.x < -50) objs.splice(i, 1);
      }

      // Nautilus brass submarine
      ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.ellipse(118, py, 36, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#42c9b8'; ctx.beginPath(); ctx.arc(132, py, 7, 0, Math.PI * 2); ctx.fill();
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => { const r = c.getBoundingClientRect(); py = Math.max(32, Math.min(258, ((e.clientY - r.top) / r.height) * 290)); });
    c.addEventListener('click', sonar);
    this.container.querySelector('#na-ping').addEventListener('click', sonar);
    const kd = (e) => { if (active && e.code === 'Space') { e.preventDefault(); sonar(); } };
    window.addEventListener('keydown', kd);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); });

    draw();
    stage.appendChild(this.overlay('Nautilus Abyss Dive', 'Guide your submarine with your mouse to collect 8 pearls — click or press Space to fire SONAR and push squids back!', 'SUBMERGE', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 8. THREE-BODY PROBLEM — Orbiting Suns + Live Heat Gauge (FIXED + HiDPI!)
  // ══════════════════════════════════════════════════════════════════
  gameThreeBody() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">SURFACE TEMP</span><strong id="tb-temp">22°C</strong></div>
          <div><span class="hud-lbl">TECH ARK</span><strong id="tb-civ">0%</strong></div>
          <div><span class="hud-lbl">INTEGRITY</span><strong id="tb-hp">100%</strong></div>
          <div><span class="hud-lbl">STATE</span><strong id="tb-state">HYDRATED</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="tb-canvas" width="960" height="340" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary g-big" id="tb-btn">💧 HYDRATED — CLICK TO DEHYDRATE (SPACE)</button>
        </div>
      </div>
    `;
    const W = 960, H = 340, cx = W / 2, cy = 152;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#tb-canvas'), ctx = c.getContext('2d');
    const elT = this.container.querySelector('#tb-temp');
    const elC = this.container.querySelector('#tb-civ');
    const elHp = this.container.querySelector('#tb-hp');
    const elS = this.container.querySelector('#tb-state');
    const btn = this.container.querySelector('#tb-btn');

    const stars = Array.from({ length: 85 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.4 + Math.random() * 1.4, a: 0.25 + Math.random() * 0.65 }));
    let hyd = true, civ = 0, hp = 100, t = 0, active = false, raf = 0, parts = [];

    const syncBtn = () => {
      elS.textContent = hyd ? 'HYDRATED' : 'DEHYDRATED';
      elS.style.color = hyd ? '#42d49a' : '#ffd082';
      btn.textContent = hyd ? '💧 HYDRATED — CLICK TO DEHYDRATE (SPACE)' : '🛡 DEHYDRATED — CLICK TO HYDRATE (SPACE)';
    };

    const reset = () => {
      hyd = true; civ = 0; hp = 100; t = 0; parts = []; active = true;
      elC.textContent = '0%'; elHp.textContent = '100%'; syncBtn();
    };

    const toggle = () => {
      if (!active) return;
      hyd = !hyd; syncBtn();
      PARALLAX_AUDIO.sfxChime(hyd ? 72 : 56);
      this.spawnParticles(parts, cx, cy, hyd ? '#42d49a' : '#ffd082', 12, 3.2);
    };

    const draw = () => {
      if (active) t += 0.018;
      // Deep space cosmos gradient
      const bg = ctx.createRadialGradient(cx, cy, 24, cx, cy, 520);
      bg.addColorStop(0, '#101d30'); bg.addColorStop(0.55, '#070c16'); bg.addColorStop(1, '#03050a');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      stars.forEach(s => {
        ctx.fillStyle = `rgba(215,235,255,${s.a * (0.7 + 0.3 * Math.sin(t * 2 + s.x))})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      });

      // Subtle dashed orbital paths
      ctx.strokeStyle = 'rgba(104,195,255,0.12)'; ctx.lineWidth = 1; ctx.setLineDash([4, 8]);
      [[290, 96], [260, 112], [320, 82]].forEach(([rx, ry]) => {
        ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.setLineDash([]);

      // Three chaotic glowing suns!
      const suns = [
        { x: cx + Math.cos(t) * 290, y: cy + Math.sin(t * 0.92) * 96, col: '#dceeff', glow: 'rgba(160,215,255,', r: 21 },
        { x: cx + Math.cos(t * 1.48 + 2.1) * 260, y: cy + Math.sin(t * 1.14 + 1.0) * 112, col: '#ffbe66', glow: 'rgba(255,190,90,', r: 17 },
        { x: cx + Math.cos(-t * 0.84 + 4.2) * 320, y: cy + Math.sin(t * 1.62) * 82, col: '#ff6644', glow: 'rgba(255,95,65,', r: 14 }
      ];

      let heat = 0;
      suns.forEach(s => {
        const d = Math.max(55, Math.hypot(s.x - cx, s.y - cy));
        heat += 14500 / (d * d);
        // Gravitational light line tether
        ctx.strokeStyle = `${s.glow}0.14)`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(cx, cy); ctx.stroke();
        // Volumetric solar corona halo
        const sg = ctx.createRadialGradient(s.x, s.y, s.r * 0.2, s.x, s.y, s.r * 4.2);
        sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.28, s.col);
        sg.addColorStop(0.65, `${s.glow}0.28)`); sg.addColorStop(1, `${s.glow}0)`);
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 4.2, 0, Math.PI * 2); ctx.fill();
      });

      const tempC = Math.round(heat * 88 - 80);
      const safe = tempC >= -10 && tempC <= 58;
      const hot = tempC > 58;

      // Trisolaris planet with dynamic atmosphere glow + dehydrated shield ring
      const pg = ctx.createRadialGradient(cx, cy, 14, cx, cy, 58);
      pg.addColorStop(0, safe ? 'rgba(66,212,154,0.45)' : hot ? 'rgba(255,80,55,0.55)' : 'rgba(104,195,255,0.55)');
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(cx, cy, 58, 0, Math.PI * 2); ctx.fill();

      const body = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 26);
      if (!hyd) { body.addColorStop(0, '#e3e8f0'); body.addColorStop(1, '#586475'); }
      else if (safe) { body.addColorStop(0, '#72f0be'); body.addColorStop(1, '#125c6e'); }
      else if (hot) { body.addColorStop(0, '#ffae66'); body.addColorStop(1, '#8c1d18'); }
      else { body.addColorStop(0, '#b5e6ff'); body.addColorStop(1, '#1f4d78'); }
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();

      if (!hyd) {
        ctx.strokeStyle = '#ffd082'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, 35, t * 2, t * 2 + Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }

      // Era banner right under the planet
      ctx.textAlign = 'center';
      ctx.font = '600 12px "IBM Plex Mono", monospace';
      ctx.fillStyle = safe ? '#6de0a3' : hot ? '#ff6a5b' : '#68c3ff';
      const eraLbl = safe ? 'STABLE ERA · STAY HYDRATED TO GROW' : hot ? 'SCORCHING CHAOTIC ERA · DEHYDRATE!' : 'FREEZING CHAOTIC ERA · DEHYDRATE!';
      ctx.fillText(eraLbl, cx, 262);
      ctx.textAlign = 'left';

      // Crisp Heat Gauge Track
      const gx = 200, gw = 560, gy = 286;
      const pct = Math.max(0, Math.min(1, (tempC + 60) / 190));
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(gx, gy, gw, 16);
      // Freezing (blue) / Safe (green) / Scorching (red)
      ctx.fillStyle = 'rgba(104,195,255,0.35)'; ctx.fillRect(gx, gy, gw * 0.26, 16);
      ctx.fillStyle = 'rgba(66,212,154,0.42)'; ctx.fillRect(gx + gw * 0.26, gy, gw * 0.36, 16);
      ctx.fillStyle = 'rgba(255,77,77,0.38)'; ctx.fillRect(gx + gw * 0.62, gy, gw * 0.38, 16);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.strokeRect(gx, gy, gw, 16);
      // Marker needle
      const mx = gx + pct * gw;
      ctx.fillStyle = '#fff'; ctx.fillRect(mx - 3, gy - 5, 6, 26);
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '10px "IBM Plex Mono", monospace';
      ctx.fillText('FREEZE', gx + 4, gy + 32);
      ctx.fillText('STABLE ZONE', gx + gw * 0.38, gy + 32);
      ctx.fillText('SCORCH', gx + gw - 46, gy + 32);

      if (active) {
        if (safe && hyd) {
          civ = Math.min(100, civ + 0.14);
          if (Math.random() < 0.08) this.spawnParticles(parts, cx, cy, '#6de0a3', 1, 2.2);
        } else if (!safe && hyd) {
          hp = Math.max(0, hp - 0.34);
          if (Math.random() < 0.15) this.spawnParticles(parts, cx, cy, hot ? '#ff5a3c' : '#68c3ff', 2, 3);
        }
        elT.textContent = `${tempC}°C`;
        elT.style.color = safe ? '#6de0a3' : hot ? '#ff6a5b' : '#68c3ff';
        elC.textContent = `${Math.round(civ)}%`;
        elHp.textContent = `${Math.round(hp)}%`;
        elHp.style.color = hp < 35 ? '#ff5a3c' : '';
        if (hp <= 0) {
          active = false; PARALLAX_AUDIO.sfxFail();
          stage.appendChild(this.overlay('Civilization Lost!', 'Three chaotic suns overwhelmed Trisolaris. Press SPACE to DEHYDRATE whenever the white needle leaves green!', 'RETRY ERA', reset));
        } else if (civ >= 100) {
          active = false; PARALLAX_AUDIO.sfxWin();
          stage.appendChild(this.overlay('Spacefaring Escape!', 'You survived the Three-Body Problem and launched your fleet into the cosmos!', 'PLAY AGAIN', reset));
        }
      }
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    btn.addEventListener('click', toggle);
    c.addEventListener('click', toggle);
    const kd = (e) => { if (active && e.code === 'Space') { e.preventDefault(); toggle(); } };
    window.addEventListener('keydown', kd);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); });

    draw();
    stage.appendChild(this.overlay('Three-Sun Gravity Dance', 'Watch the white needle on the Heat Gauge! Stay HYDRATED inside the green Stable Zone to build your Ark to 100% — click or press SPACE to DEHYDRATE in red/blue Chaos!', 'ENTER ORBIT', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 9. SOLARIS — Living Ocean Drift (Swirling Plasma + Memory Echoes!)
  // ══════════════════════════════════════════════════════════════════
  gameSolaris() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">MEMORIES</span><strong id="so-m">0 / 10</strong></div>
          <div><span class="hud-lbl">CLARITY</span><strong id="so-c">3</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="so-cv" width="760" height="290" class="game-canvas"></canvas>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#so-cv'), ctx = c.getContext('2d');
    const elM = this.container.querySelector('#so-m'), elC = this.container.querySelector('#so-c');

    let px = 380, py = 145, mem = 0, hp = 3, objs = [], parts = [], t = 0, active = false, raf = 0;
    const reset = () => { mem = 0; hp = 3; objs = []; parts = []; active = true; elM.textContent = '0 / 10'; elC.textContent = '3'; };

    const draw = () => {
      t += 0.025;
      const g = ctx.createRadialGradient(380 + Math.sin(t) * 140, 145, 20, 380, 145, 420);
      g.addColorStop(0, '#2a1c4f'); g.addColorStop(0.55, '#11162c'); g.addColorStop(1, '#070a14');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 760, 290);

      // Slow ocean ripples
      ctx.strokeStyle = 'rgba(156,146,255,0.16)';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(380, 145, 110 + i * 75 + Math.sin(t + i) * 16, 48 + i * 28, 0, 0, Math.PI * 2); ctx.stroke();
      }
      if (active && Math.random() < 0.028) {
        objs.push({ x: Math.random() > 0.5 ? -20 : 780, y: 36 + Math.random() * 218, good: Math.random() < 0.55, vx: 0, vy: 0 });
        const o = objs[objs.length - 1];
        o.vx = o.x < 0 ? 2.4 + Math.random() * 1.4 : -(2.4 + Math.random() * 1.4);
      }

      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; if (active) o.x += o.vx;
        if (o.good) {
          ctx.fillStyle = '#ffd082'; ctx.beginPath(); ctx.arc(o.x, o.y, 12, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.strokeStyle = '#ff6b8b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(o.x, o.y, 16, 0, Math.PI * 2); ctx.stroke();
        }
        if (active && Math.hypot(o.x - px, o.y - py) < 28) {
          if (o.good) {
            mem++; elM.textContent = `${mem} / 10`; PARALLAX_AUDIO.sfxChime(71 + mem);
            this.spawnParticles(parts, o.x, o.y, '#ffd082', 14, 4);
            if (mem >= 10) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('Mirror Complete!', 'Solaris understood your reflection across 10 harmonized memories.', 'DRIFT AGAIN', reset)); }
          } else {
            hp--; elC.textContent = hp; PARALLAX_AUDIO.sfxFail();
            if (hp <= 0) { active = false; stage.appendChild(this.overlay('Lost in Memory', 'Steer around hollow pink phantom rings!', 'RETRY', reset)); }
          }
          objs.splice(i, 1);
        } else if (o.x < -50 || o.x > 810) objs.splice(i, 1);
      }

      ctx.fillStyle = '#9c92ff'; ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => {
      const r = c.getBoundingClientRect();
      px = Math.max(24, Math.min(736, ((e.clientX - r.left) / r.width) * 760));
      py = Math.max(24, Math.min(266, ((e.clientY - r.top) / r.height) * 290));
    });
    this.onCleanup(() => cancelAnimationFrame(raf));

    draw();
    stage.appendChild(this.overlay('Memory Echo Drift', 'Guide your glowing probe with the mouse to gather 10 golden Memories — avoid hollow pink Phantom Rings!', 'ENTER OCEAN', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 10. BINTI — Pulse Bridge Rhythm (Mini Guitar-Hero / Beat Lanes!)
  // ══════════════════════════════════════════════════════════════════
  gameBinti() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">HARMONY</span><strong id="bi-s">0 / 12</strong></div>
          <div><span class="hud-lbl">COMBO</span><strong id="bi-co">x1</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="bi-c" width="760" height="270" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary g-big" id="bi-1" style="border-color:#f0b840;color:#0c0819;background:#f0b840">GATE 1</button>
          <button class="g-btn primary g-big" id="bi-2" style="border-color:#ff6a5b;color:#0c0819;background:#ff6a5b">GATE 2</button>
          <button class="g-btn primary g-big" id="bi-3" style="border-color:#42d9b8;color:#0c0819;background:#42d9b8">GATE 3</button>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#bi-c'), ctx = c.getContext('2d');
    const elS = this.container.querySelector('#bi-s'), elCo = this.container.querySelector('#bi-co');
    const cols = ['#f0b840', '#ff6a5b', '#42d9b8'], notes = [64, 67, 71], lx = [205, 380, 555];

    let score = 0, combo = 1, orbs = [], parts = [], spawnT = 0, active = false, raf = 0;
    const reset = () => { score = 0; combo = 1; orbs = []; parts = []; spawnT = 0; active = true; elS.textContent = '0 / 12'; elCo.textContent = 'x1'; };

    const hit = (lane) => {
      if (!active) return;
      const idx = orbs.findIndex(o => o.lane === lane && o.y > 175 && o.y < 252);
      if (idx >= 0) {
        this.spawnParticles(parts, lx[lane], 215, cols[lane], 16, 4.5);
        orbs.splice(idx, 1); score++; combo++;
        PARALLAX_AUDIO.sfxChime(notes[lane]);
        elS.textContent = `${score} / 12`; elCo.textContent = `x${combo}`;
        if (score >= 12) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('Starship Harmonized!', `Third Fish sings at peace! Top combo: x${combo}`, 'PLAY AGAIN', reset)); }
      } else {
        combo = 1; elCo.textContent = 'x1'; PARALLAX_AUDIO.sfxClick(260);
      }
    };

    const draw = () => {
      ctx.fillStyle = '#0c0819'; ctx.fillRect(0, 0, 760, 270);
      // Harmony target line
      ctx.strokeStyle = 'rgba(240,184,64,0.65)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(90, 215); ctx.lineTo(670, 215); ctx.stroke();
      lx.forEach((x, i) => {
        ctx.strokeStyle = cols[i]; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, 215, 22, 0, Math.PI * 2); ctx.stroke();
      });

      if (active) {
        spawnT++;
        if (spawnT > 42) { spawnT = 0; orbs.push({ lane: Math.floor(Math.random() * 3), y: -15 }); }
      }
      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i]; if (active) o.y += 3.5;
        ctx.fillStyle = cols[o.lane]; ctx.beginPath(); ctx.arc(lx[o.lane], o.y, 17, 0, Math.PI * 2); ctx.fill();
        if (o.y > 280) { orbs.splice(i, 1); combo = 1; elCo.textContent = 'x1'; }
      }
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    [0, 1, 2].forEach(i => this.container.querySelector(`#bi-${i + 1}`).addEventListener('click', () => hit(i)));
    const kd = (e) => { if (e.key === '1') hit(0); if (e.key === '2') hit(1); if (e.key === '3') hit(2); };
    window.addEventListener('keydown', kd);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); });

    draw();
    stage.appendChild(this.overlay('Pulse Bridge Rhythm', 'Press GATE 1, 2, or 3 right as each glowing energy orb crosses the golden harmony line! Hit 12 to unite the ship.', 'PLAY RHYTHM', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 11. A TRUE STORY — Moonbeam Whirlwind Cannon (Wind + Moving Moon!)
  // ══════════════════════════════════════════════════════════════════
  gameTrueStory() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">VOYAGE</span><strong id="ts-v">1 / 3</strong></div>
          <div><span class="hud-lbl">WIND</span><strong id="ts-w">CALM</strong></div>
          <div><span class="hud-lbl">POWER</span><strong id="ts-p">0%</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="ts-c" width="760" height="260" class="game-canvas"></canvas>
        </div>
        <div class="game-controls" style="justify-content:center">
          <button class="g-btn primary g-big" id="ts-hold">HOLD TO CHARGE — RELEASE TO SAIL!</button>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#ts-c'), ctx = c.getContext('2d');
    const elV = this.container.querySelector('#ts-v'), elW = this.container.querySelector('#ts-w'), elP = this.container.querySelector('#ts-p');
    const btn = this.container.querySelector('#ts-hold');

    let stageNum = 1, wind = 0, power = 0, charging = false, ship = null, active = false, t = 0, parts = [], raf = 0;
    const setupWind = () => {
      wind = stageNum === 1 ? 0 : (stageNum === 2 ? -0.05 : 0.06);
      elW.textContent = wind === 0 ? 'CALM' : wind < 0 ? '← HEADWIND' : 'TAILWIND →';
    };
    const reset = () => { stageNum = 1; power = 0; ship = null; active = true; elV.textContent = '1 / 3'; setupWind(); };

    const draw = () => {
      t += 0.025;
      const my = 112 + (stageNum >= 2 ? Math.sin(t) * 38 : 0);
      if (active && charging) { power = Math.min(100, power + 1.15); elP.textContent = `${Math.round(power)}%`; }
      if (ship) {
        ship.vx += wind; ship.vy += 0.14; ship.x += ship.vx; ship.y += ship.vy;
        if (Math.hypot(ship.x - 600, ship.y - my) < 42) {
          this.spawnParticles(parts, ship.x, ship.y, '#b58420', 20, 5);
          ship = null; PARALLAX_AUDIO.sfxWin();
          if (stageNum >= 3) { active = false; stage.appendChild(this.overlay('Master of the Heavens!', 'You sailed Lucian’s ship to the Moon across all 3 shifting wind voyages!', 'SAIL AGAIN', reset)); }
          else { stageNum++; elV.textContent = `${stageNum} / 3`; setupWind(); }
        } else if (ship.x > 790 || ship.y > 280) {
          ship = null; PARALLAX_AUDIO.sfxFail();
        }
      }

      ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, 760, 260);
      ctx.fillStyle = '#1f459c'; ctx.beginPath(); ctx.arc(100, 195, 28, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b58420'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(600, my, 40, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#fffdf7'; ctx.beginPath(); ctx.arc(600, my, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (active && !ship) {
        let px = 124, py = 175, vx = 4 + (power / 100) * 9.5, vy = -4 - (power / 100) * 5;
        ctx.fillStyle = 'rgba(181,132,32,0.5)';
        for (let i = 0; i < 36; i++) { vx += wind * 2; vy += 0.28; px += vx * 2; py += vy * 2; ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill(); }
      }
      if (ship) { ctx.fillStyle = '#1f459c'; ctx.beginPath(); ctx.arc(ship.x, ship.y, 7, 0, Math.PI * 2); ctx.fill(); }
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    const launch = () => { if (!charging || !active) return; charging = false; ship = { x: 124, y: 175, vx: 4 + (power / 100) * 9.5, vy: -4 - (power / 100) * 5 }; PARALLAX_AUDIO.sfxChime(78); };
    btn.addEventListener('mousedown', () => { if (active && !ship) charging = true; });
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); if (active && !ship) charging = true; });
    window.addEventListener('mouseup', launch); window.addEventListener('touchend', launch);
    this.onCleanup(() => { cancelAnimationFrame(raf); window.removeEventListener('mouseup', launch); window.removeEventListener('touchend', launch); });

    draw();
    stage.appendChild(this.overlay('Moonbeam Whirlwind Cannon', 'Hold to stretch the golden arc — release to land on the moving Moon through shifting winds (3 voyages)!', 'SET SAIL', reset));
  }

  // ══════════════════════════════════════════════════════════════════
  // 12. HITCHHIKER'S GUIDE — Improbability Space Dodge!
  // ══════════════════════════════════════════════════════════════════
  gameHitchhikers() {
    this.container.innerHTML = `
      <div class="game-shell">
        <div class="game-hud">
          <div><span class="hud-lbl">TEA MUGS (42)</span><strong id="hh-s">0 / 8</strong></div>
          <div><span class="hud-lbl">TOWELS LEFT</span><strong id="hh-l">3</strong></div>
        </div>
        <div class="g-stage" style="padding:0">
          <canvas id="hh-c" width="760" height="290" class="game-canvas"></canvas>
        </div>
      </div>
    `;
    const stage = this.container.querySelector('.g-stage');
    const c = this.container.querySelector('#hh-c'), ctx = c.getContext('2d');
    const elS = this.container.querySelector('#hh-s'), elL = this.container.querySelector('#hh-l');

    let px = 380, score = 0, lives = 3, objs = [], parts = [], chaos = 0, active = false, raf = 0;
    const reset = () => { px = 380; score = 0; lives = 3; objs = []; parts = []; chaos = 0; active = true; elS.textContent = '0 / 8'; elL.textContent = '3'; };

    const draw = () => {
      if (chaos > 0) chaos--;
      ctx.fillStyle = chaos > 0 ? `hsl(${(chaos * 9) % 360}, 65%, 90%)` : '#f8f3dc';
      ctx.fillRect(0, 0, 760, 290);

      if (active && Math.random() < 0.036) {
        objs.push({ x: 35 + Math.random() * 690, y: -20, mug: Math.random() < 0.48, v: 3.8 + Math.random() * 2.2 });
      }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; if (active) o.y += o.v;
        if (o.mug) {
          ctx.fillStyle = '#ffd84d'; ctx.beginPath(); ctx.arc(o.x, o.y, 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1c2331'; ctx.font = 'bold 12px monospace'; ctx.fillText('42', o.x - 8, o.y + 4);
        } else {
          ctx.fillStyle = '#c43e2b'; ctx.fillRect(o.x - 24, o.y - 12, 48, 24);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 10px monospace'; ctx.fillText('VOGON', o.x - 16, o.y + 4);
        }
        if (active && Math.abs(o.x - px) < 42 && o.y > 222 && o.y < 268) {
          if (o.mug) {
            score++; elS.textContent = `${score} / 8`; chaos = 42; PARALLAX_AUDIO.sfxChime(76 + score);
            this.spawnParticles(parts, o.x, o.y, '#0d8a8a', 14, 4.5);
            if (score >= 8) { active = false; PARALLAX_AUDIO.sfxWin(); stage.appendChild(this.overlay('DON’T PANIC!', '8 cups of hot tea grabbed & zero Vogon poetry endured!', 'HITCHHIKE AGAIN', reset)); }
          } else {
            lives--; elL.textContent = lives; PARALLAX_AUDIO.sfxFail();
            if (lives <= 0) { active = false; stage.appendChild(this.overlay('Vogon Poem Recited!', 'Steer around red VOGON ships next time!', 'TRY AGAIN', reset)); }
          }
          objs.splice(i, 1);
        } else if (o.y > 315) objs.splice(i, 1);
      }

      // Heart of Gold saucer + tiny yellow towel!
      ctx.fillStyle = '#0d8a8a'; ctx.beginPath(); ctx.ellipse(px, 248, 38, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd84d'; ctx.fillRect(px - 10, 232, 20, 8);
      this.updateParticles(ctx, parts);
      raf = requestAnimationFrame(draw);
    };

    c.addEventListener('mousemove', (e) => { const r = c.getBoundingClientRect(); px = Math.max(44, Math.min(716, ((e.clientX - r.left) / r.width) * 760)); });
    this.onCleanup(() => cancelAnimationFrame(raf));

    draw();
    stage.appendChild(this.overlay('Improbability Space Dodge', 'Move your golden saucer to grab 8 steaming [42] tea mugs (triggers Improbability colors!) and dodge red VOGON blocks!', 'DON’T PANIC', reset));
  }
}

window.ParallaxGameHost = ParallaxGameHost;
