# PARALLAX — The Global Atlas of Human Science Fiction

An interactive static web experience exploring humanity’s science fiction heritage—from **Lucian of Samosata’s *A True Story* (c. 160 CE)** to modern global masterpieces—complete with **12 individual sci-fi worlds**, **12 distinct chromatic musical keys** synthesized live via Web Audio, **12 HiDPI canvas arcade mini-games**, an interactive world map, a filterable timeline, a `-punk` taxonomy matrix, and hidden reader artifacts.

> **Live play & zero build step:** Open `index.html` in any modern browser, or deploy directly with GitHub Pages.

## Features

- **12 Individual Sci-Fi Worlds** (one book/film per world, zero umbrella stacking):
  - *Dune* (USA, 1965) · *Star Wars* (USA, 1977) · *Neuromancer* (Canada/USA, 1984) · *Akira* (Japan, 1982/1988) · *Sultana’s Dream* (Bengal/India, 1905) · *Frankenstein* (England, 1818) · *20,000 Leagues Under the Seas* (France, 1870) · *The Three-Body Problem* (China, 2006) · *Solaris* (Poland, 1961) · *Binti* (Nigeria/USA, 2015) · *A True Story* (Syria/Greece, c. 160 CE) · *The Hitchhiker’s Guide to the Galaxy* (UK, 1979)
- **Dynamic Polarity & Typography** — Dark palettes for dark/mythic worlds, bright sunlit palettes for hopeful/playful sci-fi, with paired Google Fonts matched to each era and culture.
- **Bespoke 16:9 Artwork** — 12 unique hero stills stored in `assets/`.
- **Procedural “Zimmer Engine” Web Audio Score** — Stereo convolution reverb, brass swells, pipe organ ranks, Phrygian reeds, CS-80 pads, gamelan bells, marimbas, kora plucks, and live spectrum visualizer across all **12 unique chromatic keys (`C` through `B`)**.
- **12 HiDPI Canvas Arcade Mini-Games** — Automatically DPR-scaled (`devicePixelRatio`) with clear start overlays, mouse/touch/keyboard support, particles, and distinct mechanics for each world.
- **Global Atlas, Timeline & Reader’s Guide** — Spoiler-free story overviews, “What if?” curiosity hooks, “Start Here” recommendations, interactive SVG world map, filterable timeline (`160 CE → Now`), 12 `-punk` aesthetic cards, and 8 hidden reader artifacts (try typing `42`, `1977`, or the Konami Code).

## Project Structure

```text
scifi-chronicles/
├── index.html          # Main document & layout
├── styles.css          # Dynamic theme engine, editorial cards & responsive styles
├── data.js             # 12 individual worlds, atlas pins, timeline, -punks & artifacts
├── audio.js            # Procedural Web Audio composer engine (12 chromatic keys)
├── games.js            # 12 HiDPI canvas arcade mini-games
├── app.js              # World switcher, hero atmosphere canvas, atlas, timeline & secrets
├── assets/             # 12 bespoke 16:9 hero artworks (.jpg)
└── .github/workflows/
    └── pages.yml       # Automatic GitHub Pages deployment
```

## Keyboard Shortcuts

- `M` — Toggle the procedural score
- `G` — Jump to the active world’s mini-game
- `42` — Unlock the Hitchhiker’s artifact
- `1977` — Unlock the Voyager Golden Record
- `↑ ↑ ↓ ↓ ← → ← → B A` — Hyperdrive Easter egg

## Deploy to GitHub Pages

1. Push this repository to GitHub on branch `main`.
2. In your repository go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions** (the included `.github/workflows/pages.yml` deploys automatically).
