// PARALLAX — Procedural Cinematic Web Audio Engine ("Zimmer Engine v2")
// 12 INDIVIDUAL WORLDS · 12 UNIQUE CHROMATIC KEYS (C, C#, D, Eb, E, F, F#, G, Ab, A, Bb, B)
// Zero overlapping keys, radically distinct tempos (56–138 BPM), textures & ensembles.

class ParallaxAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.analyser = null;
    this.reverb = null;
    this.reverbGain = null;
    this.dryGain = null;
    this.delay = null;
    this.delayFb = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.ambientNodes = [];

    this.playing = false;
    this.muted = false;
    this.volume = 0.72;
    this.intensity = 'score'; // 'ambient' | 'score' | 'climax'
    this.currentWorld = 'dune';
    this.stepTimer = null;
    this.stepIndex = 0;
    this.chordIndex = 0;
    this.noiseBuffer = null;

    // ALL 12 UNIQUE CHROMATIC ROOT KEYS!
    this.tracks = {
      // D (64 BPM) — Tectonic desert brass & Phrygian duduk
      dune: {
        title: 'Arrakis Cathedral',
        key: 'D Phrygian Dom.',
        bpm: 64,
        roots: [38, 39, 33, 38],
        chords: [[50, 57, 62, 66], [51, 58, 63, 67], [45, 52, 57, 61], [50, 57, 62, 69]],
        scale: [62, 63, 66, 67, 69, 70, 72, 74],
        reverbMix: 0.65, rain: 0, wind: 0.16, ocean: 0
      },
      // Bb (116 BPM) — Heroic brass fanfare & sparkling celesta
      starwars: {
        title: 'Binary Horizon',
        key: 'Bb Lydian / Major',
        bpm: 116,
        roots: [46, 48, 43, 41],
        chords: [[58, 62, 65, 70], [60, 64, 67, 70], [55, 58, 62, 67], [53, 57, 60, 65]],
        scale: [70, 72, 74, 76, 77, 79, 81, 82],
        reverbMix: 0.50, rain: 0, wind: 0.03, ocean: 0
      },
      // C (88 BPM) — Moody rain-drenched CS-80 noir synth
      neuromancer: {
        title: 'Chiba Rain 2084',
        key: 'C Natural Minor',
        bpm: 88,
        roots: [36, 32, 34, 31],
        chords: [[48, 55, 60, 63], [44, 51, 56, 60], [46, 53, 58, 62], [43, 50, 55, 59]],
        scale: [60, 62, 63, 65, 67, 68, 70, 72],
        reverbMix: 0.68, rain: 0.18, wind: 0.02, ocean: 0
      },
      // F# (138 BPM) — Explosive Japanese Hirajoshi taiko & gamelan!
      akira: {
        title: 'Neo-Tokyo Express',
        key: 'F# Hirajoshi',
        bpm: 138,
        roots: [42, 42, 43, 39],
        chords: [[54, 61, 66, 67], [54, 56, 61, 66], [55, 62, 66, 71], [51, 58, 61, 66]],
        scale: [66, 68, 69, 73, 74, 78, 80, 81],
        reverbMix: 0.44, rain: 0, wind: 0.06, ocean: 0
      },
      // F (104 BPM) — Bright sunlit marimba & airy breeze
      sultana: {
        title: 'Glass Canopy Morning',
        key: 'F Lydian',
        bpm: 104,
        roots: [41, 43, 45, 48],
        chords: [[53, 57, 60, 64], [55, 59, 62, 67], [57, 60, 64, 67], [53, 57, 64, 67]],
        scale: [65, 67, 69, 71, 72, 74, 76, 77],
        reverbMix: 0.42, rain: 0, wind: 0.09, ocean: 0
      },
      // Eb (72 BPM) — Gothic storm cello & eerie bowed glass
      frankenstein: {
        title: 'Spark of Geneva',
        key: 'Eb Minor / Locrian',
        bpm: 72,
        roots: [39, 36, 37, 34],
        chords: [[51, 54, 58, 63], [48, 51, 54, 58], [49, 52, 56, 61], [46, 49, 53, 58]],
        scale: [63, 64, 66, 68, 69, 71, 73, 75],
        reverbMix: 0.64, rain: 0.14, wind: 0.08, ocean: 0
      },
      // G (96 BPM) — Deep-sea pipe organ, sonar pings & clockwork
      nautilus: {
        title: 'Abyssal Pipe Organ',
        key: 'G Harmonic Minor',
        bpm: 96,
        roots: [43, 39, 38, 43],
        chords: [[55, 58, 62, 67], [51, 55, 58, 63], [50, 54, 57, 62], [55, 58, 62, 66]],
        scale: [67, 69, 70, 72, 74, 75, 78, 79],
        reverbMix: 0.72, rain: 0, wind: 0, ocean: 0.15
      },
      // A (78 BPM) — Cold Interstellar felt piano & cathedral organ
      threebody: {
        title: 'Pendulum of Trisolaris',
        key: 'A Dorian',
        bpm: 78,
        roots: [33, 36, 38, 35],
        chords: [[45, 52, 57, 60], [48, 55, 60, 64], [50, 54, 57, 62], [47, 52, 59, 62]],
        scale: [69, 71, 72, 74, 76, 78, 79, 81],
        reverbMix: 0.76, rain: 0, wind: 0.06, ocean: 0
      },
      // B (56 BPM) — Dreamy Whole-Tone plasma ocean choir
      solaris: {
        title: 'Mirrors of Plasma',
        key: 'B Whole-Tone',
        bpm: 56,
        roots: [35, 37, 39, 35],
        chords: [[59, 63, 67, 71], [61, 65, 69, 73], [63, 67, 71, 75], [59, 61, 65, 69]],
        scale: [71, 73, 75, 77, 79, 81, 83],
        reverbMix: 0.84, rain: 0, wind: 0, ocean: 0.22
      },
      // E (108 BPM) — Regal kora plucks & djembe polyrhythms
      binti: {
        title: 'Harmonics of Third Fish',
        key: 'E Minor Pentatonic',
        bpm: 108,
        roots: [40, 38, 36, 35],
        chords: [[52, 59, 64, 67], [50, 57, 62, 66], [48, 55, 60, 64], [47, 54, 59, 62]],
        scale: [64, 67, 69, 71, 74, 76, 79, 81],
        reverbMix: 0.48, rain: 0, wind: 0.04, ocean: 0
      },
      // Ab (84 BPM) — Bright celestial lyre & glass harmonica
      truestory: {
        title: 'Whirlwind to Selene',
        key: 'Ab Mixolydian',
        bpm: 84,
        roots: [44, 42, 40, 44],
        chords: [[56, 60, 63, 68], [54, 58, 61, 66], [52, 56, 59, 64], [56, 60, 63, 66]],
        scale: [68, 70, 72, 73, 75, 77, 78, 80],
        reverbMix: 0.58, rain: 0, wind: 0.06, ocean: 0
      },
      // C# (126 BPM) — Bouncy playful retro synth & cheerful rimshots!
      hitchhikers: {
        title: 'Improbability Drive',
        key: 'C# Major',
        bpm: 126,
        roots: [37, 42, 44, 37],
        chords: [[61, 65, 68, 72], [66, 70, 73, 77], [68, 72, 75, 78], [61, 65, 68, 70]],
        scale: [61, 63, 65, 66, 68, 70, 72, 73],
        reverbMix: 0.34, rain: 0, wind: 0, ocean: 0
      }
    };
  }

  midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.saturator = this.ctx.createWaveShaper();
    this.saturator.curve = this._makeSoftClipCurve(2.1);
    this.saturator.oversample = '2x';

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4.5;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.18;

    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 128;
    this.analyser.smoothingTimeConstant = 0.82;

    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = 0.88;
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.92;

    this.reverb = this.ctx.createConvolver();
    this.reverb.buffer = this._buildImpulseResponse(4.0, 2.6);
    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.56;
    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.value = 0.72;

    this.delay = this.ctx.createDelay(1.2);
    this.delay.delayTime.value = 0.375;
    this.delayFb = this.ctx.createGain();
    this.delayFb.gain.value = 0.35;
    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 2200;
    this.delay.connect(delayFilter);
    delayFilter.connect(this.delayFb);
    this.delayFb.connect(this.delay);
    delayFilter.connect(this.reverb);
    delayFilter.connect(this.dryGain);

    this.musicBus.connect(this.dryGain);
    this.musicBus.connect(this.reverb);
    this.sfxBus.connect(this.dryGain);
    this.sfxBus.connect(this.reverb);

    this.reverb.connect(this.reverbGain);
    this.dryGain.connect(this.saturator);
    this.reverbGain.connect(this.saturator);

    this.saturator.connect(this.compressor);
    this.compressor.connect(this.master);
    this.master.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    this.noiseBuffer = this._createNoiseBuffer(3.0);
  }

  _makeSoftClipCurve(amount) {
    const n = 2048;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * amount) / Math.tanh(amount);
    }
    return curve;
  }

  _buildImpulseResponse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-t * 95));
        const white = Math.random() * 2 - 1;
        last = (last + 0.08 * white) / 1.08;
        data[i] = (last * 1.9 + white * 0.22) * env;
      }
    }
    return impulse;
  }

  _createNoiseBuffer(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.14) * 1.8));
    }
    return buf;
  }

  startAmbientBed(worldId) {
    this.stopAmbientBed();
    if (!this.ctx) return;
    const track = this.tracks[worldId] || this.tracks.dune;
    const now = this.ctx.currentTime;

    const addNoise = (lvl, filterType, freq, Q, lfoRate, lfoDepth, toReverb) => {
      if (!lvl) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const f = this.ctx.createBiquadFilter();
      f.type = filterType;
      f.frequency.value = freq;
      f.Q.value = Q;
      let lfo = null;
      if (lfoRate > 0) {
        lfo = this.ctx.createOscillator();
        const lg = this.ctx.createGain();
        lfo.frequency.value = lfoRate;
        lg.gain.value = lfoDepth;
        lfo.connect(lg);
        lg.connect(f.frequency);
        lfo.start();
      }
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(lvl, now + 1.8);
      src.connect(f); f.connect(g); g.connect(toReverb ? this.reverb : this.dryGain);
      src.start();
      this.ambientNodes.push({ src, lfo, gain: g });
    };

    addNoise(track.wind, 'bandpass', worldId === 'dune' ? 300 : 560, 1.5, 0.09, 170, true);
    addNoise(track.rain, 'highpass', 1500, 0.8, 0, 0, false);
    addNoise(track.ocean, 'lowpass', 280, 1.2, 0.14, 150, true);
  }

  stopAmbientBed() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.ambientNodes.forEach(node => {
      try {
        node.gain.gain.cancelScheduledValues(now);
        node.gain.gain.setValueAtTime(node.gain.gain.value, now);
        node.gain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
        setTimeout(() => {
          try { node.src.stop(); } catch (_) {}
          try { if (node.lfo) node.lfo.stop(); } catch (_) {}
        }, 550);
      } catch (_) {}
    });
    this.ambientNodes = [];
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master && !this.muted) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
  }

  setIntensity(level) { this.intensity = level; }

  play(worldId) {
    this.init();
    if (worldId) this.currentWorld = worldId;
    if (this.playing) this.stopScheduler();
    this.playing = true;
    this.stepIndex = 0;
    this.chordIndex = 0;

    const track = this.tracks[this.currentWorld] || this.tracks.dune;
    this.reverbGain.gain.setTargetAtTime(track.reverbMix, this.ctx.currentTime, 0.35);
    this.delay.delayTime.setTargetAtTime((60 / track.bpm) * 0.75, this.ctx.currentTime, 0.25);
    this.startAmbientBed(this.currentWorld);
    this._triggerBar(track, 0);

    const eighthMs = (60 / track.bpm) * 500;
    this.stepTimer = setInterval(() => {
      if (!this.playing) return;
      this.stepIndex++;
      const stepInBar = this.stepIndex % 8;
      if (stepInBar === 0) {
        this.chordIndex = (this.chordIndex + 1) % track.chords.length;
        this._triggerBar(track, this.chordIndex);
      }
      this._triggerStep(track, stepInBar);
    }, eighthMs);
  }

  switchWorld(worldId) {
    this.currentWorld = worldId;
    if (this.ctx) this.playTransitionWhoosh(worldId);
    if (this.playing) this.play(worldId);
  }

  stop() {
    this.playing = false;
    this.stopScheduler();
    this.stopAmbientBed();
  }

  stopScheduler() {
    if (this.stepTimer) { clearInterval(this.stepTimer); this.stepTimer = null; }
  }

  toggle(worldId) {
    if (this.playing) { this.stop(); return false; }
    this.play(worldId || this.currentWorld); return true;
  }

  _triggerBar(track, cIdx) {
    const now = this.ctx.currentTime;
    const barDur = (60 / track.bpm) * 4;
    const root = track.roots[cIdx];
    const chord = track.chords[cIdx];
    const w = this.currentWorld;
    const climax = this.intensity === 'climax';
    const ambient = this.intensity === 'ambient';

    this.voiceSubDrone(root, barDur * 1.15, ambient ? 0.14 : climax ? 0.28 : 0.20);

    switch (w) {
      case 'dune':
        if (!ambient && (cIdx % 2 === 0 || climax)) this.voiceBrassBRAAAM(root, barDur * 0.9, climax ? 0.34 : 0.22);
        this.voicePadEnsemble(chord, barDur * 1.15, 0.11, 820);
        this.voiceDesertReed(track.scale[(cIdx * 2) % track.scale.length], barDur * 0.72, now + 0.35, 0.12);
        break;
      case 'starwars':
        this.voicePadEnsemble(chord, barDur * 1.08, climax ? 0.20 : 0.15, 1750);
        if (!ambient && (cIdx === 0 || climax)) this.voiceBrassBRAAAM(root + 12, barDur * 0.58, 0.16);
        break;
      case 'neuromancer':
        this.voiceCS80Pad(chord, barDur * 1.2, climax ? 0.22 : 0.16);
        break;
      case 'akira':
        // Fierce Hirajoshi resonant drone + brass stab
        if (!ambient) this.voiceBrassBRAAAM(root, barDur * 0.42, climax ? 0.28 : 0.18);
        this.voicePipeOrgan(chord, barDur * 0.95, 0.09);
        break;
      case 'sultana':
        this.voicePadEnsemble(chord, barDur * 1.1, 0.09, 2300);
        this.voiceGlassNote(chord[3] + 12, 0.1, 1.8);
        break;
      case 'frankenstein':
        this.voicePadEnsemble(chord, barDur * 1.2, 0.12, 620);
        if (cIdx === 0 || cIdx === 2) this.voiceThunderRumble();
        break;
      case 'nautilus':
        this.voicePipeOrgan(chord, barDur * 1.15, climax ? 0.2 : 0.14);
        if (!ambient && cIdx % 2 === 0) this.voiceSonarPing(root + 24);
        break;
      case 'threebody':
        this.voicePipeOrgan(chord, barDur * 1.2, ambient ? 0.08 : climax ? 0.22 : 0.14);
        break;
      case 'solaris':
        // Whole-tone floating dream choir
        this.voiceGlassHarmonica(chord, barDur * 1.35, 0.12);
        break;
      case 'binti':
        this.voicePadEnsemble(chord, barDur * 1.05, 0.11, 1380);
        if (!ambient && cIdx % 2 === 0) this.voiceBrassBRAAAM(root + 12, barDur * 0.48, 0.12);
        break;
      case 'truestory':
        this.voiceGlassHarmonica(chord, barDur * 1.2, 0.10);
        break;
      case 'hitchhikers':
        // Cheerful bouncy electric-piano stab!
        this.voiceRetroPad(chord, barDur * 0.78, 0.12);
        break;
    }
  }

  _triggerStep(track, step) {
    const now = this.ctx.currentTime;
    const w = this.currentWorld;
    const chord = track.chords[this.chordIndex];
    const climax = this.intensity === 'climax';
    const ambient = this.intensity === 'ambient';

    if (w === 'dune') {
      if (!ambient && (step === 0 || step === 4 || (climax && step === 6))) this.voiceTaiko(step === 0 ? 52 : 66, step === 0 ? 0.42 : 0.26);
    } else if (w === 'starwars') {
      if (!ambient && (step === 0 || step === 4 || climax)) this.voiceTaiko(step === 0 ? 66 : 84, 0.22);
      if (!ambient && (climax || step % 2 === 0)) this.voiceOstinatoBrass(track.roots[this.chordIndex] + 12, climax ? 0.13 : 0.08);
      if (step % 2 === 0) this.voiceGlassNote(chord[(step / 2) % 4] + 24, 0.045, 0.8);
    } else if (w === 'neuromancer') {
      if (!ambient && (step === 0 || step === 4)) this.voiceSubKick(0.28);
      if (!ambient && step % 2 === 1) this.voiceHiHat(0.032);
      this.voicePluck(chord[step % 4] + (step >= 4 ? 24 : 12), 0.068, now, 0.7);
    } else if (w === 'akira') {
      // Relentless Japanese taiko & gamelan pattern!
      if (!ambient && (step === 0 || step === 2 || step === 3 || step === 5 || step === 6 || climax)) {
        this.voiceTaiko(step % 3 === 0 ? 74 : 96, step % 3 === 0 ? 0.34 : 0.2);
      }
      if (step % 2 === 0 || climax) {
        const n = track.scale[(step + this.chordIndex * 2) % track.scale.length];
        this.voiceGamelanBell(n, climax ? 0.11 : 0.08);
      }
    } else if (w === 'sultana') {
      const idx = [0, 2, 1, 3, 2, 3, 1, 0][step];
      this.voiceMarimba(chord[idx] + 12, 0.11);
      if (!ambient && (step === 0 || step === 5)) this.voiceDjembe(128, 0.1);
    } else if (w === 'frankenstein') {
      if (step % 2 === 0) this.voiceGlassNote(track.scale[(step + this.chordIndex) % track.scale.length] + 12, 0.06, 1.4);
      if (!ambient && step === 0) this.voiceTaiko(48, 0.24);
    } else if (w === 'nautilus') {
      if (!ambient) this.voiceClockTick(step % 2 === 0 ? 0.065 : 0.04, step % 2 === 0 ? 1750 : 2300);
      if (step % 2 === 0) this.voicePluck(chord[(step / 2) % 4] + 12, 0.075, now, 1.0);
    } else if (w === 'threebody') {
      const arp = [chord[0] + 12, chord[2] + 12, chord[1] + 12, chord[3] + 12];
      this.voiceFeltPiano(arp[step % 4], climax ? 0.14 : 0.1);
      if (!ambient && step % 2 === 0) this.voiceClockTick(0.055, step % 4 === 0 ? 1400 : 1900);
    } else if (w === 'solaris') {
      if (step === 0 || step === 4) {
        const n = track.scale[(step + this.chordIndex) % track.scale.length];
        this.voiceGlassNote(n, 0.09, 2.8);
      }
    } else if (w === 'binti') {
      if (!ambient && (step === 0 || step === 3 || step === 6)) this.voiceDjembe(step === 0 ? 88 : 146, 0.26);
      if (step !== 1 && step !== 4) this.voicePluck(track.scale[(step * 2 + this.chordIndex) % track.scale.length], 0.1, now, 1.2);
    } else if (w === 'truestory') {
      if (step === 0 || step === 3 || step === 5) this.voicePluck(track.scale[(step + this.chordIndex) % track.scale.length], 0.095, now, 1.8);
    } else if (w === 'hitchhikers') {
      // Bouncy quirky synth bass + playful rhodes stabs!
      if (!ambient && (step % 2 === 0)) this.voiceRetroBounce(chord[step % 4] + (step === 6 ? 12 : 0), 0.10);
      if (!ambient && (step === 2 || step === 6)) this.voiceHiHat(0.06);
      if (!ambient && (step === 0 || step === 4)) this.voiceSubKick(0.2);
    }
  }

  // ===== VOICES =====
  voiceSubDrone(midi, dur, level = 0.2) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = this.midiToFreq(midi);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g); g.connect(this.dryGain);
    osc.start(now); osc.stop(now + dur + 0.05);
  }

  voiceBrassBRAAAM(midi, dur, level = 0.24) {
    const now = this.ctx.currentTime;
    const freq = this.midiToFreq(midi);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.Q.value = 3.2;
    filter.frequency.setValueAtTime(110, now);
    filter.frequency.exponentialRampToValueAtTime(1250, now + dur * 0.24);
    filter.frequency.exponentialRampToValueAtTime(160, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + dur * 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    [-14, -6, 0, 6, 14].forEach((cents, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq * (idx === 2 ? 2 : 1);
      osc.detune.value = cents;
      const vg = this.ctx.createGain(); vg.gain.value = 0.22;
      osc.connect(vg); vg.connect(filter);
      osc.start(now); osc.stop(now + dur + 0.08);
    });
    filter.connect(g); g.connect(this.musicBus);
  }

  voicePadEnsemble(chord, dur, level = 0.13, cutoff = 1200) {
    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = cutoff;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    chord.forEach(m => {
      [-7, 7].forEach(det => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth'; osc.frequency.value = this.midiToFreq(m); osc.detune.value = det;
        const vg = this.ctx.createGain(); vg.gain.value = 0.13;
        osc.connect(vg); vg.connect(filter);
        osc.start(now); osc.stop(now + dur + 0.08);
      });
    });
    filter.connect(g); g.connect(this.musicBus);
  }

  voiceCS80Pad(chord, dur, level = 0.18) {
    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.Q.value = 2.6;
    filter.frequency.setValueAtTime(260, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + dur * 0.38);
    filter.frequency.exponentialRampToValueAtTime(320, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + dur * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    chord.forEach(m => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth'; osc.frequency.value = this.midiToFreq(m);
      const vg = this.ctx.createGain(); vg.gain.value = 0.23;
      osc.connect(vg); vg.connect(filter);
      osc.start(now); osc.stop(now + dur + 0.08);
    });
    filter.connect(g); g.connect(this.musicBus);
  }

  voicePipeOrgan(chord, dur, level = 0.14) {
    const now = this.ctx.currentTime;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    chord.forEach(m => {
      const b = this.midiToFreq(m);
      [{ mult: 0.5, a: 0.2, t: 'sine' }, { mult: 1, a: 0.25, t: 'triangle' }, { mult: 2, a: 0.1, t: 'sine' }].forEach(r => {
        const osc = this.ctx.createOscillator(); osc.type = r.t; osc.frequency.value = b * r.mult;
        const vg = this.ctx.createGain(); vg.gain.value = r.a;
        osc.connect(vg); vg.connect(lp);
        osc.start(now); osc.stop(now + dur + 0.08);
      });
    });
    lp.connect(g); g.connect(this.musicBus);
  }

  voiceGlassHarmonica(chord, dur, level = 0.11) {
    const now = this.ctx.currentTime;
    chord.forEach((m, i) => {
      const t = now + i * 0.14;
      const osc = this.ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = this.midiToFreq(m + 12);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(level * 0.48, t + 0.5);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g); g.connect(this.reverb);
      osc.start(t); osc.stop(t + dur + 0.08);
    });
  }

  voiceDesertReed(midi, dur, startTime, level = 0.12) {
    const t = startTime || this.ctx.currentTime;
    const freq = this.midiToFreq(midi);
    const osc = this.ctx.createOscillator(); osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 0.96, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.22);
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq * 1.6; bp.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(level, t + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(bp); bp.connect(g); g.connect(this.reverb);
    osc.start(t); osc.stop(t + dur + 0.08);
  }

  voiceGamelanBell(midi, level = 0.09) {
    const now = this.ctx.currentTime;
    const f = this.midiToFreq(midi);
    [1, 2.756, 5.4].forEach((mult, idx) => {
      const osc = this.ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = f * mult;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(level / (idx + 1), now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.7 / (idx + 0.6));
      osc.connect(g); g.connect(this.delay); g.connect(this.dryGain);
      osc.start(now); osc.stop(now + 0.9);
    });
  }

  voiceSonarPing(midi) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = this.midiToFreq(midi);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    osc.connect(g); g.connect(this.reverb);
    osc.start(now); osc.stop(now + 1.45);
  }

  voiceThunderRumble() {
    const now = this.ctx.currentTime;
    const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 180;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    n.connect(lp); lp.connect(g); g.connect(this.reverb);
    n.start(now); n.stop(now + 2.5);
  }

  voiceRetroPad(chord, dur, level = 0.12) {
    const now = this.ctx.currentTime;
    chord.forEach(m => {
      const osc = this.ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.value = this.midiToFreq(m);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(level * 0.4, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g); g.connect(this.dryGain);
      osc.start(now); osc.stop(now + dur + 0.05);
    });
  }

  voiceRetroBounce(midi, level = 0.1) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'square'; osc.frequency.value = this.midiToFreq(midi);
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2200, now); lp.frequency.exponentialRampToValueAtTime(340, now + 0.16);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(lp); lp.connect(g); g.connect(this.dryGain);
    osc.start(now); osc.stop(now + 0.2);
  }

  voiceFeltPiano(midi, level = 0.10) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.value = this.midiToFreq(midi);
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1400, now); lp.frequency.exponentialRampToValueAtTime(320, now + 1.2);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(level, now + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
    osc.connect(lp); lp.connect(g); g.connect(this.musicBus);
    osc.start(now); osc.stop(now + 1.35);
  }

  voiceMarimba(midi, level = 0.11) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = this.midiToFreq(midi);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(level, now + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    osc.connect(g); g.connect(this.delay); g.connect(this.dryGain);
    osc.start(now); osc.stop(now + 0.55);
  }

  voicePluck(midi, level = 0.09, startTime, dur = 0.9) {
    const t = startTime || this.ctx.currentTime;
    const f = this.midiToFreq(midi);
    const osc = this.ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = f;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(f * 5, t); lp.frequency.exponentialRampToValueAtTime(f * 0.9, t + dur * 0.5);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(level, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(lp); lp.connect(g); g.connect(this.delay); g.connect(this.dryGain);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  voiceGlassNote(midi, level = 0.08, dur = 1.0) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = this.midiToFreq(midi);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(level, now + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g); g.connect(this.delay); g.connect(this.reverb);
    osc.start(now); osc.stop(now + dur + 0.05);
  }

  voiceOstinatoBrass(midi, level = 0.1) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = this.midiToFreq(midi);
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1600, now); lp.frequency.exponentialRampToValueAtTime(240, now + 0.18);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(level, now + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(lp); lp.connect(g); g.connect(this.musicBus);
    osc.start(now); osc.stop(now + 0.24);
  }

  voiceTaiko(pitch = 58, level = 0.34) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch * 2, now); osc.frequency.exponentialRampToValueAtTime(pitch * 0.65, now + 0.25);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(level, now + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    osc.connect(g); g.connect(this.musicBus);
    osc.start(now); osc.stop(now + 0.68);
  }

  voiceSubKick(level = 0.28) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'sine';
    osc.frequency.setValueAtTime(120, now); osc.frequency.exponentialRampToValueAtTime(36, now + 0.16);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    osc.connect(g); g.connect(this.dryGain);
    osc.start(now); osc.stop(now + 0.32);
  }

  voiceHiHat(level = 0.03) {
    const now = this.ctx.currentTime;
    const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 6500;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    n.connect(hp); hp.connect(g); g.connect(this.dryGain);
    n.start(now); n.stop(now + 0.05);
  }

  voiceClockTick(level = 0.05, freq = 1800) {
    const now = this.ctx.currentTime;
    const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 8;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    n.connect(bp); bp.connect(g); g.connect(this.dryGain);
    n.start(now); n.stop(now + 0.04);
  }

  voiceDjembe(pitch = 140, level = 0.22) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator(); osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch * 1.45, now); osc.frequency.exponentialRampToValueAtTime(pitch, now + 0.08);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g); g.connect(this.musicBus);
    osc.start(now); osc.stop(now + 0.24);
  }

  // ===== SFX =====
  playTransitionWhoosh() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const n = this.ctx.createBufferSource(); n.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2;
    bp.frequency.setValueAtTime(160, now); bp.frequency.exponentialRampToValueAtTime(1400, now + 0.25); bp.frequency.exponentialRampToValueAtTime(140, now + 0.65);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.16, now + 0.14); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    n.connect(bp); bp.connect(g); g.connect(this.sfxBus);
    n.start(now); n.stop(now + 0.7);
  }

  sfxClick(pitch = 660) { this.init(); if (this.muted) return; this.voiceGlassNote(Math.round(69 + 12 * Math.log2(pitch / 440)), 0.09, 0.12); }
  sfxWin() { this.init(); if (this.muted) return; [60, 64, 67, 72, 76].forEach((m, i) => this.voicePluck(m, 0.14, this.ctx.currentTime + i * 0.08, 1.3)); }
  sfxDiscovery() { this.sfxWin(); }
  sfxFail() { this.init(); if (this.muted) return; this.voiceBrassBRAAAM(34, 0.7, 0.26); }
  sfxWormRoar() { this.init(); if (this.muted) return; this.voiceBrassBRAAAM(29, 1.8, 0.38); this.voiceTaiko(34, 0.5); }
  sfxStep(ok = true) { this.init(); if (this.muted) return; this.voiceTaiko(ok ? 90 : 52, ok ? 0.16 : 0.3); }
  sfxLaser() {
    this.init(); if (this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(1400, now); o.frequency.exponentialRampToValueAtTime(180, now + 0.14);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.14, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    o.connect(g); g.connect(this.sfxBus); o.start(now); o.stop(now + 0.17);
  }
  sfxR2D2() {
    this.init(); if (this.muted) return;
    [1200, 1850, 1520, 2400, 1700, 2650].forEach((f, i) => {
      const t = this.ctx.currentTime + i * 0.065;
      const o = this.ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (i % 2 ? 0.78 : 1.25), t + 0.055);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g); g.connect(this.sfxBus); o.start(t); o.stop(t + 0.065);
    });
  }
  sfxElectricSpark() {
    this.init(); if (this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.type = 'square';
    o.frequency.setValueAtTime(110, now); o.frequency.linearRampToValueAtTime(520, now + 0.08);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.12, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    o.connect(g); g.connect(this.sfxBus); o.start(now); o.stop(now + 0.26);
  }
  sfxChime(midi = 76) { this.init(); if (this.muted) return; this.voiceGlassNote(midi, 0.14, 1.1); }
  sfxKonami() { this.init(); if (this.muted) return; this.voiceBrassBRAAAM(38, 1.5, 0.3); this.sfxWin(); }

  getVisualizerData() {
    if (!this.analyser) return null;
    const arr = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(arr);
    return arr;
  }
}

window.PARALLAX_AUDIO = new ParallaxAudioEngine();
