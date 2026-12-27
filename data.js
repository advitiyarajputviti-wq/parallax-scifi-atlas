// PARALLAX — Global Atlas of Human Science Fiction (v3 Editorial Edition)
// 12 individual worlds with spoiler-free story overviews, curiosity hooks,
// "Why It'll Blow Your Mind" cards, newcomer "Start Here" guides,
// and 12 unique chromatic musical keys (C, C#, D, Eb, E, F, F#, G, Ab, A, Bb, B).

window.PARALLAX_DATA = {
  worlds: [
    {
      id: "dune",
      index: "01",
      name: "Dune",
      subtitle: "Arrakis · Desertpunk · Spice Opera",
      label: "Dune",
      mood: "dark",
      moodLabel: "Dark · Mythic",
      origin: "USA · 1965",
      primaryWork: "Dune — Frank Herbert",
      image: "assets/hero-dune.jpg",
      tagline: "Walk without rhythm, and you won’t attract the worm.",
      curiosityHook: "What if the most powerful substance in the universe only existed on one lethal desert planet — and computers were banned forever?",
      description:
        "Frank Herbert’s 1965 epic follows young nobleman Paul Atreides after his family is handed control of Arrakis: a blistering dune world where a single drop of water is worth blood, giant sandworms swallow harvesters whole, and the desert’s native Fremen quietly wait for a prophecy.",
      overview:
        "Unlike flashy raygun sci-fi, Dune plays like Game of Thrones fused with Lawrence of Arabia in deep space. Every noble house plots poisonings while wrestling with ecology, religion, and the terrifying cost of turning a human being into a living messiah.",
      mindBlow: [
        "Every AI & smart computer was destroyed in an ancient war — so humans trained their own minds into living calculators (‘Mentats’).",
        "Its hero arc flips Hollywood’s ‘chosen one’ trope on its head, warning how dangerous charismatic saviors really are.",
        "Without Dune, there would likely be no Star Wars, no Nausicaä, and no modern ecological world-building."
      ],
      startHere: {
        read: "Dune (1965) — 688 pages · Rich & atmospheric",
        watch: "Dune: Part One & Part Two (2021 / 2024, dir. Denis Villeneuve)",
        vibe: "Grand tragedy · Desert mysticism · Political chess",
        next: "Loved it? Try Hyperion or Foundation next."
      },
      quote: {
        text: "I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration.",
        author: "Frank Herbert, Dune (1965)"
      },
      punks: ["Desertpunk", "Spice Opera"],
      score: {
        title: "Arrakis Cathedral",
        composerNote: "Sub-bass tectonic drone · Phrygian duduk reed · Brass BRAAAM · Desert taiko",
        key: "D Phrygian Dom.",
        bpm: 64
      },
      game: {
        id: "sandwalk",
        title: "Sandwalk & Worm Chase",
        tag: "Rhythm-Breaking Arcade",
        hint: "Watch the beat spacing bar! Tap uneven steps to collect spice & escape the giant sandworm."
      },
      metrics: [
        { k: "Book Year", v: "1965" },
        { k: "Country", v: "USA" },
        { k: "Music Key", v: "D Phrygian Dom." },
        { k: "Tempo", v: "64 BPM" }
      ],
      theme: {
        '--bg': '#0c0805',
        '--bg-elev': '#16100a',
        '--bg-panel': 'rgba(22, 15, 9, 0.88)',
        '--bg-glass': 'rgba(18, 12, 7, 0.74)',
        '--text': '#f4e8d3',
        '--text-dim': '#c4ac88',
        '--text-muted': '#8f7655',
        '--accent': '#e59a3a',
        '--accent-2': '#3aa8c8',
        '--accent-glow': 'rgba(229, 154, 58, 0.34)',
        '--border': 'rgba(229, 154, 58, 0.24)',
        '--border-strong': 'rgba(229, 154, 58, 0.52)',
        '--font-display': "'Cinzel', Georgia, serif",
        '--font-body': "'Cormorant Garamond', Georgia, serif",
        '--font-mono': "'IBM Plex Mono', monospace",
        '--body-size': '1.16rem',
        '--display-track': '0.08em',
        '--radius': '4px'
      },
      hiddenHint: { artifactId: "litany", label: "Test the Gom Jabbar box" }
    },
    {
      id: "starwars",
      index: "02",
      name: "Star Wars",
      subtitle: "The Outer Rim · Used-Future Space Opera",
      label: "Star Wars",
      mood: "dark",
      moodLabel: "Dark · Heroic",
      origin: "USA · 1977",
      primaryWork: "Star Wars: A New Hope — George Lucas",
      image: "assets/hero-starwars.jpg",
      tagline: "A lived-in galaxy where grease meets myth.",
      curiosityHook: "What if a fairy-tale knight, a rusty space-western outlaw, and a samurai duel crashed straight into a galaxy-spanning rebellion?",
      description:
        "A bored farmboy staring at two setting suns intercepts a desperate hologram message hidden inside a scrappy little droid. Overnight, Luke Skywalker is swept into smoky cantinas, smuggling runs, mystical swordplay, and a suicidal trench flight against a moon-sized weapon.",
      overview:
        "George Lucas broke every rule of 1970s sci-fi by making the future look old, dented, and wonderfully human. It borrows samurai cinema from Japan’s Akira Kurosawa, World War II dogfights, and classic folklore to create a modern myth anyone can fall into in five minutes.",
      mindBlow: [
        "Before 1977, movie spaceships were spotless white labs — Star Wars invented the oil-stained ‘used future’ look.",
        "Its sound designer built lightsaber hums by mixing an old movie projector motor with a buzzing TV picture tube.",
        "Darth Vader wasn’t just a villain — his breathing mask gave cinema its most unforgettable mythic silhouette."
      ],
      startHere: {
        read: "Thrawn or Revenge of the Sith novelization (if you love books)",
        watch: "A New Hope (1977) → The Empire Strikes Back (1980) → Andor (series)",
        vibe: "Found family · Rebellion · John Williams goosebumps",
        next: "Loved the gritty rebellion? Watch Firefly or read The Expanse."
      },
      quote: {
        text: "Luminous beings are we, not this crude matter.",
        author: "The Empire Strikes Back (1980)"
      },
      punks: ["Cassette Futurism", "Space Opera"],
      score: {
        title: "Binary Horizon",
        composerNote: "Heroic French horn pads · Brass 8th-note ostinato · Timpani · Sparkling celesta",
        key: "Bb Lydian / Major",
        bpm: 116
      },
      game: {
        id: "trenchrun",
        title: "Death Star Trench Run",
        tag: "3D-Perspective Arcade",
        hint: "Steer your X-Wing with mouse or arrows, shoot TIEs (click/Space), press F for The Force, hit the port!"
      },
      metrics: [
        { k: "Film Year", v: "1977" },
        { k: "Country", v: "USA" },
        { k: "Music Key", v: "Bb Lydian" },
        { k: "Tempo", v: "116 BPM" }
      ],
      theme: {
        '--bg': '#05070c',
        '--bg-elev': '#0b1019',
        '--bg-panel': 'rgba(10, 15, 24, 0.88)',
        '--bg-glass': 'rgba(7, 11, 18, 0.76)',
        '--text': '#eef3fa',
        '--text-dim': '#a1b5ce',
        '--text-muted': '#677d99',
        '--accent': '#ff8a2a',
        '--accent-2': '#42d4ff',
        '--accent-glow': 'rgba(255, 138, 42, 0.32)',
        '--border': 'rgba(66, 212, 255, 0.24)',
        '--border-strong': 'rgba(255, 138, 42, 0.54)',
        '--font-display': "'Orbitron', sans-serif",
        '--font-body': "'Barlow', sans-serif",
        '--font-mono': "'Share Tech Mono', monospace",
        '--body-size': '1.03rem',
        '--display-track': '0.07em',
        '--radius': '2px'
      },
      hiddenHint: { artifactId: "hologram", label: "Decode R2-D2’s distress packet" }
    },
    {
      id: "neuromancer",
      index: "03",
      name: "Neuromancer",
      subtitle: "Chiba City · Classic Cyberpunk",
      label: "Neuromancer",
      mood: "dark",
      moodLabel: "Dark · Electric",
      origin: "Canada / USA · 1984",
      primaryWork: "Neuromancer — William Gibson",
      image: "assets/hero-cyberpunk.jpg",
      tagline: "The sky above the port was the color of television, tuned to a dead channel.",
      curiosityHook: "What if a burned-out hacker whose brain was fried gets ONE last heist — breaking into an omnipotent AI orbiting Earth?",
      description:
        "Case used to jack his mind straight into ‘cyberspace’ — a glowing neon 3D map of global data — until a syndicate punished him by crippling his nervous system. Now a razor-clawed street samurai named Molly pulls him off the rain-soaked alleys of Chiba City for an impossible corporate job.",
      overview:
        "Written on a manual typewriter in 1984 by a man who had never used a computer, Neuromancer invented the word ‘cyberspace’, inspired The Matrix, and swept every major sci-fi prize (Hugo, Nebula, and Philip K. Dick Award) in a single year.",
      mindBlow: [
        "Gibson coined ‘cyberspace’ and imagined immersive internet VR years before the World Wide Web even existed.",
        "It reads like electric noir poetry — fast, stylish, gritty, and packed with unforgettable street slang.",
        "Every cyberpunk game, anime, and hacker movie (Cyberpunk 2077, Ghost in the Shell, The Matrix) lives in Case’s shadow."
      ],
      startHere: {
        read: "Neuromancer (1984) — 271 pages · Fast & electric",
        watch: "Blade Runner (1982) or Ghost in the Shell (1995)",
        vibe: "Neon rain · Digital heist · High-tech low-life",
        next: "Loved the rush? Read Snow Crash or Do Androids Dream of Electric Sheep?"
      },
      quote: {
        text: "The street finds its own uses for things.",
        author: "William Gibson, Burning Chrome / Neuromancer era"
      },
      punks: ["Cyberpunk", "Noir SF"],
      score: {
        title: "Chiba Rain 2084",
        composerNote: "Vangelis CS-80 brass swells · Filtered rain · Deep Reese sub · Neon FM arps",
        key: "C Natural Minor",
        bpm: 88
      },
      game: {
        id: "icebreaker",
        title: "Cyberspace ICE Run",
        tag: "Neon Grid Shooter",
        hint: "Steer your cyan deck (arrows / mouse), grab gold Data Shards, and fire EMPs (Space/click) at red ICE!"
      },
      metrics: [
        { k: "Book Year", v: "1984" },
        { k: "Country", v: "Canada / USA" },
        { k: "Music Key", v: "C Minor" },
        { k: "Tempo", v: "88 BPM" }
      ],
      theme: {
        '--bg': '#07060d',
        '--bg-elev': '#110d1f',
        '--bg-panel': 'rgba(16, 11, 29, 0.88)',
        '--bg-glass': 'rgba(11, 8, 22, 0.78)',
        '--text': '#f1effa',
        '--text-dim': '#b5abd4',
        '--text-muted': '#7d72a1',
        '--accent': '#ff2e93',
        '--accent-2': '#00f0ff',
        '--accent-glow': 'rgba(255, 46, 147, 0.34)',
        '--border': 'rgba(0, 240, 255, 0.25)',
        '--border-strong': 'rgba(255, 46, 147, 0.56)',
        '--font-display': "'Rajdhani', sans-serif",
        '--font-body': "'Plus Jakarta Sans', sans-serif",
        '--font-mono': "'JetBrains Mono', monospace",
        '--body-size': '1.0rem',
        '--display-track': '0.06em',
        '--radius': '0px'
      },
      hiddenHint: { artifactId: "unicorn", label: "Find the folded silver unicorn" }
    },
    {
      id: "akira",
      index: "04",
      name: "Akira",
      subtitle: "Neo-Tokyo 2019 · Kinetic Anime Cyber-Epic",
      label: "Akira",
      mood: "dark",
      moodLabel: "Dark · Explosive",
      origin: "Japan · 1982 / 1988",
      primaryWork: "Akira — Katsuhiro Otomo",
      image: "assets/hero-akira.jpg",
      tagline: "The future screams down the expressway at two hundred miles an hour.",
      curiosityHook: "What if a reckless teen biker collided with a secret psychic experiment — and started losing control of god-like power?",
      description:
        "Thirty years after a mysterious blast leveled Tokyo, the rebuilt neon metropolis of Neo-Tokyo seethes with street riots, rival motorcycle gangs, and secret military labs. When young rider Tetsuo crashes into an eerie numbered child, his mind begins awakening something the city cannot survive.",
      overview:
        "Akira didn’t just raise the bar for Japanese animation — it kicked the door off its hinges worldwide. With 160,000 hand-painted animation cels (more than triple the norm) and a thunderous taiko-and-gamelan score, every frame feels alive with crackling concrete energy.",
      mindBlow: [
        "Every single glowing crimson taillight trail was animated by hand on real celluloid — zero CGI!",
        "The iconic ‘Akira Bike Slide’ has been lovingly copied in over 50 films, shows, and games (even Jordan Peele’s Nope).",
        "Its haunting score fuses ancient Japanese Buddhist chanting, Indonesian gamelan, and roaring analog synths."
      ],
      startHere: {
        read: "Akira Manga Box Set (6 volumes) — even deeper story!",
        watch: "Akira (1988) — 124 minutes · Watch loud with good speakers",
        vibe: "Adrenaline · Youth rebellion · Monumental scale",
        next: "Loved the intensity? Watch Ghost in the Shell or Paprika."
      },
      quote: {
        text: "The future is not a straight line. It is filled with many crossroads.",
        author: "Inspired by Neo-Tokyo’s psychic awakening"
      },
      punks: ["Cyberpunk", "Biopunk"],
      score: {
        title: "Neo-Tokyo Express",
        composerNote: "F# Hirajoshi Japanese scale · Driving taiko war drums · Gamelan bells · Overdriven bass",
        key: "F# Hirajoshi",
        bpm: 138
      },
      game: {
        id: "bikedrift",
        title: "Neo-Tokyo Overdrive Drift",
        tag: "High-Speed Expressway",
        hint: "Drift across 3 lanes (arrows / clicks), grab blue psychic orbs to trigger OVERDRIVE and smash barriers!"
      },
      metrics: [
        { k: "Manga / Film", v: "1982 / 1988" },
        { k: "Country", v: "Japan" },
        { k: "Music Key", v: "F# Hirajoshi" },
        { k: "Tempo", v: "138 BPM" }
      ],
      theme: {
        '--bg': '#0c0506',
        '--bg-elev': '#19090b',
        '--bg-panel': 'rgba(26, 9, 12, 0.88)',
        '--bg-glass': 'rgba(18, 7, 9, 0.78)',
        '--text': '#fff2f0',
        '--text-dim': '#d6a9a6',
        '--text-muted': '#966b69',
        '--accent': '#ff2a2a',
        '--accent-2': '#ffb830',
        '--accent-glow': 'rgba(255, 42, 42, 0.36)',
        '--border': 'rgba(255, 42, 42, 0.28)',
        '--border-strong': 'rgba(255, 184, 48, 0.55)',
        '--font-display': "'Space Grotesk', sans-serif",
        '--font-body': "'Inter', sans-serif",
        '--font-mono': "'JetBrains Mono', monospace",
        '--body-size': '0.99rem',
        '--display-track': '-0.01em',
        '--radius': '2px'
      },
      hiddenHint: { artifactId: "unicorn", label: "Check the Neo-Tokyo artifact log" }
    },
    {
      id: "sultana",
      index: "05",
      name: "Sultana’s Dream",
      subtitle: "Ladyland · Bright Solarpunk Utopia",
      label: "Sultana’s Dream",
      mood: "bright",
      moodLabel: "Bright · Hopeful",
      origin: "Bengal / India · 1905",
      primaryWork: "Sultana’s Dream — Begum Rokeya",
      image: "assets/hero-solarpunk.jpg",
      tagline: "A radiant city powered by sunlight, rainwater, and reason.",
      curiosityHook: "What if, in 1905 Calcutta, a writer imagined a peaceful solar-powered flying-car city a full century BEFORE ‘Solarpunk’ existed?",
      description:
        "A young woman dozing in her armchair wakes up in Ladyland — a lush, garden-covered country where giant glass mirrors concentrate pure sunlight for cooking and industry, rainwater is captured directly from clouds, and there is no crime, war, or smog anywhere.",
      overview:
        "Written in crisp, witty English by pioneering Bengali educator and feminist Begum Rokeya Sakhawat Hossain, this short gem flips colonial-era gender rules completely upside down with sharp humor and genuine scientific imagination.",
      mindBlow: [
        "At just ~15 pages, you can read the entire book over one cup of tea — and it’s freely available in the public domain!",
        "She described solar-thermal power, cloud-seeding rain control, and electric air-cars back in 1905.",
        "It reminds us that sci-fi isn’t only dystopias — imagining a brighter future is just as radical."
      ],
      startHere: {
        read: "Sultana’s Dream (1905) — 15 pages · Free online everywhere!",
        watch: "Sultana’s Dream (2023 animated feature, dir. Isabel Herguera)",
        vibe: "Hopeful · Sunlit · Sharp feminist wit",
        next: "Loved bright sci-fi? Read A Psalm for the Wild-Built (Becky Chambers)."
      },
      quote: {
        text: "We do not shut our men indoors, we simply keep power in the hands of sunlight, water, and reason.",
        author: "After Begum Rokeya, Sultana’s Dream (1905)"
      },
      punks: ["Solarpunk", "Hopepunk"],
      score: {
        title: "Glass Canopy Morning",
        composerNote: "F Lydian sunlit marimba · Airy flute swells · Warm acoustic breeze · Chimes",
        key: "F Lydian",
        bpm: 104
      },
      game: {
        id: "solargarden",
        title: "Sunbeam Relay",
        tag: "Mirror-Bounce Arcade",
        hint: "Slide the curved brass mirror (mouse / arrows) to bounce the golden Sunbeam and bloom every canopy lantern!"
      },
      metrics: [
        { k: "Book Year", v: "1905" },
        { k: "Country", v: "Bengal / India" },
        { k: "Music Key", v: "F Lydian" },
        { k: "Tempo", v: "104 BPM" }
      ],
      theme: {
        '--bg': '#f6f4ec',
        '--bg-elev': '#ece7d8',
        '--bg-panel': 'rgba(255, 253, 247, 0.92)',
        '--bg-glass': 'rgba(246, 243, 233, 0.84)',
        '--text': '#182c23',
        '--text-dim': '#435e50',
        '--text-muted': '#6d8275',
        '--accent': '#147a55',
        '--accent-2': '#cf7f1e',
        '--accent-glow': 'rgba(20, 122, 85, 0.2)',
        '--border': 'rgba(20, 122, 85, 0.2)',
        '--border-strong': 'rgba(20, 122, 85, 0.48)',
        '--font-display': "'Fraunces', Georgia, serif",
        '--font-body': "'Plus Jakarta Sans', sans-serif",
        '--font-mono': "'IBM Plex Mono', monospace",
        '--body-size': '1.01rem',
        '--display-track': '-0.01em',
        '--radius': '12px'
      },
      hiddenHint: { artifactId: "fortyTwo", label: "Type 42 anywhere for an optimist’s towel" }
    },
    {
      id: "frankenstein",
      index: "06",
      name: "Frankenstein",
      subtitle: "Geneva 1818 · Birth of Modern Sci-Fi",
      label: "Frankenstein",
      mood: "dark",
      moodLabel: "Gothic · Voltaic",
      origin: "England / Switzerland · 1818",
      primaryWork: "Frankenstein — Mary Shelley",
      image: "assets/hero-steampunk.jpg",
      tagline: "In the summer without a sun, a nineteen-year-old invented modern science fiction.",
      curiosityHook: "What if the real monster wasn’t the stitched-together Creature — but the brilliant scientist who abandoned him?",
      description:
        "During a freak volcanic storm in Geneva in 1816, an 18-year-old Mary Shelley accepted a dare to write the best ghost story. Instead of ghosts, she imagined obsessed student Victor Frankenstein using anatomy and electricity to spark life — then fleeing in horror when his creation opens its eyes.",
      overview:
        "Forget the groaning green movie stereotype: in the real book, the Creature teaches himself to read John Milton, speaks with heartbreaking eloquence, and begs for nothing more than one friend who won’t scream at his face.",
      mindBlow: [
        "Most historians crown this 1818 novel the true birth of modern science fiction — science replacing magic.",
        "Mary Shelley began writing it at age 18 while Mount Tambora’s ash clouds turned Europe’s summer dark and rainy.",
        "Every AI rebellion story today — from Terminator to Ex Machina — echoes Victor’s exact failure of empathy."
      ],
      startHere: {
        read: "Frankenstein (1818 text) — ~220 pages · Gripping & poetic",
        watch: "Frankenstein (1931) or Poor Things (2023) for playful echoes",
        vibe: "Thunderstorms · Tragedy · Heartbreaking empathy",
        next: "Loved the science-ethics chill? Read The Island of Doctor Moreau or Never Let Me Go."
      },
      quote: {
        text: "Beware; for I am fearless, and therefore powerful.",
        author: "Mary Shelley, Frankenstein (1818)"
      },
      punks: ["Gothic SF", "Biopunk"],
      score: {
        title: "Spark of Geneva",
        composerNote: "Eb dark minor strings · Distant storm thunder · Bowed cello drone · Tremolo glass",
        key: "Eb Minor / Locrian",
        bpm: 72
      },
      game: {
        id: "lightning",
        title: "Storm Over Geneva",
        tag: "Rooftop Catch Arcade",
        hint: "Slide Victor’s copper rod (mouse / arrows) to catch blue lightning bolts & dodge red surge arcs!"
      },
      metrics: [
        { k: "Book Year", v: "1818" },
        { k: "Country", v: "England" },
        { k: "Music Key", v: "Eb Minor" },
        { k: "Tempo", v: "72 BPM" }
      ],
      theme: {
        '--bg': '#0e0b0a',
        '--bg-elev': '#191311',
        '--bg-panel': 'rgba(22, 16, 14, 0.88)',
        '--bg-glass': 'rgba(16, 12, 10, 0.78)',
        '--text': '#efe4d0',
        '--text-dim': '#bfa888',
        '--text-muted': '#8a7459',
        '--accent': '#5bc2db',
        '--accent-2': '#d49b4b',
        '--accent-glow': 'rgba(91, 194, 219, 0.28)',
        '--border': 'rgba(91, 194, 219, 0.24)',
        '--border-strong': 'rgba(212, 155, 75, 0.5)',
        '--font-display': "'Playfair Display', Georgia, serif",
        '--font-body': "'IM Fell English', Georgia, serif",
        '--font-mono': "'Courier Prime', monospace",
        '--body-size': '1.08rem',
        '--display-track': '0.02em',
        '--radius': '4px'
      },
      hiddenHint: { artifactId: "laws", label: "Inspect the creator’s Zeroth Plate" }
    },
    {
      id: "nautilus",
      index: "07",
      name: "20,000 Leagues",
      subtitle: "The Nautilus · Victorian Steampunk",
      label: "20,000 Leagues",
      mood: "dark",
      moodLabel: "Moody · Deep-Sea",
      origin: "France · 1870",
      primaryWork: "Twenty Thousand Leagues Under the Seas — Jules Verne",
      image: "assets/hero-nautilus.jpg",
      tagline: "The sea is everything. It covers seven tenths of the terrestrial globe.",
      curiosityHook: "What if a mysterious rebel captain vanished beneath the ocean inside a luxurious electric submarine — years before real subs existed?",
      description:
        "Ships around the world are being rammed by an impossibly fast ‘sea monster.’ Professor Aronnax sets out to hunt it — only to get swept aboard the Nautilus, a brass-and-iron electric submarine commanded by the brooding genius Captain Nemo, who plays a giant pipe organ while giant squids glide outside his porthole.",
      overview:
        "Jules Verne obsessively researched real physics, marine biology, and battery engineering so his adventure felt eerily plausible. The Nautilus is essentially the 19th-century Starship Enterprise — carrying readers through sunken Atlantis, Antarctic ice tunnels, and abyssal forests.",
      mindBlow: [
        "Verne even described deep-sea scuba gear, electric stun bullets, and underwater solar farming decades early.",
        "The world’s first nuclear submarine (USS Nautilus, 1954) was literally named in honor of Verne’s ship!",
        "It gave Steampunk its enduring love of brass gauges, velvet salons, and defiant outsider inventors."
      ],
      startHere: {
        read: "20,000 Leagues Under the Seas — great in illustrated editions!",
        watch: "20,000 Leagues (1954 Disney classic) or Nadia: Secret of Blue Water",
        vibe: "Submarine wonder · Victorian craftsmanship · Mystery captain",
        next: "Loved the brass vibe? Read The Time Machine or The Difference Engine."
      },
      quote: {
        text: "Mobilis in Mobili — Moving within the moving element.",
        author: "Motto of the Nautilus, Jules Verne (1870)"
      },
      punks: ["Steampunk", "Clockpunk"],
      score: {
        title: "Abyssal Pipe Organ",
        composerNote: "G Harmonic Minor organ ranks · Deep brass sonar pings · Pocket-watch ticks",
        key: "G Harmonic Minor",
        bpm: 96
      },
      game: {
        id: "sonar",
        title: "Nautilus Abyss Dive",
        tag: "Submarine Sonar Action",
        hint: "Steer smoothly (mouse / W-S / arrows), grab glowing pearls, and fire SONAR (Space/click) to push squids back!"
      },
      metrics: [
        { k: "Book Year", v: "1870" },
        { k: "Country", v: "France" },
        { k: "Music Key", v: "G Harm. Minor" },
        { k: "Tempo", v: "96 BPM" }
      ],
      theme: {
        '--bg': '#061114',
        '--bg-elev': '#0c1f24',
        '--bg-panel': 'rgba(10, 27, 31, 0.88)',
        '--bg-glass': 'rgba(7, 20, 24, 0.78)',
        '--text': '#e8f0e6',
        '--text-dim': '#9cb8b5',
        '--text-muted': '#648582',
        '--accent': '#d9a441',
        '--accent-2': '#42c9b8',
        '--accent-glow': 'rgba(217, 164, 65, 0.3)',
        '--border': 'rgba(66, 201, 184, 0.25)',
        '--border-strong': 'rgba(217, 164, 65, 0.52)',
        '--font-display': "'Cinzel', Georgia, serif",
        '--font-body': "'Crimson Pro', Georgia, serif",
        '--font-mono': "'Courier Prime', monospace",
        '--body-size': '1.08rem',
        '--display-track': '0.04em',
        '--radius': '6px'
      },
      hiddenHint: { artifactId: "solaris", label: "Listen for the deep ocean whisper" }
    },
    {
      id: "threebody",
      index: "08",
      name: "Three-Body Problem",
      subtitle: "Red Coast Base · Dark Forest Hard SF",
      label: "Three-Body",
      mood: "dark",
      moodLabel: "Cold · Sublime",
      origin: "China · 2006",
      primaryWork: "The Three-Body Problem — Liu Cixin",
      image: "assets/hero-cosmic.jpg",
      tagline: "The universe is a dark forest. Every civilization is an armed hunter.",
      curiosityHook: "What if we finally received a message from aliens — and the VERY first words were: ‘DO NOT ANSWER’?",
      description:
        "During China’s Cultural Revolution, a disillusioned astrophysicist at a secret mountaintop dish fires a radio signal straight at the nearest star system. Four years later, a lone alien pacifist begs her not to reply — because their world orbits three chaotic suns that rip civilization apart, and their fleet is already turning toward Earth.",
      overview:
        "Starting as a grounded sci-fi murder mystery (why are Earth’s top physicists suddenly taking their own lives?), Liu Cixin expands the story into mind-bending astrophysics, a surreal VR game of orbiting suns, and the chilling ‘Dark Forest’ theory explaining why the night sky is so quiet.",
      mindBlow: [
        "It became the first Asian novel ever to win the Hugo Award — and hooked readers from Barack Obama to George R. R. Martin.",
        "Book 2 (The Dark Forest) introduces one of the sharpest game-theory twists in modern literature.",
        "Wait until you read about the ‘Sophon’ — unfolding a single proton across dimensions to spy on humanity."
      ],
      startHere: {
        read: "The Three-Body Problem (Book 1, ~400 pages) — unstoppable momentum!",
        watch: "Three-Body (Tencent 2023) or 3 Body Problem (Netflix 2024)",
        vibe: "Cosmic awe · Big ideas · Edge-of-seat physics",
        next: "Loved the mind-melting scale? Read Project Hail Mary or Arrival (Story of Your Life)."
      },
      quote: {
        text: "Do not answer! Do not answer! Do not answer!",
        author: "Liu Cixin, The Three-Body Problem (2006)"
      },
      punks: ["Hard Sci-Fi", "Cosmic SF"],
      score: {
        title: "Pendulum of Trisolaris",
        composerNote: "A Dorian ticking felt-piano arpeggio · Cold pipe organ · Deep space pulse",
        key: "A Dorian",
        bpm: 78
      },
      game: {
        id: "dehydrate",
        title: "Three-Sun Gravity Dance",
        tag: "Real Orbital Physics",
        hint: "Watch 3 orbiting suns drive the Heat Gauge! Stay HYDRATED in the green zone — DEHYDRATE in red/blue extremes!"
      },
      metrics: [
        { k: "Book Year", v: "2006" },
        { k: "Country", v: "China" },
        { k: "Music Key", v: "A Dorian" },
        { k: "Tempo", v: "78 BPM" }
      ],
      theme: {
        '--bg': '#070a0f',
        '--bg-elev': '#0f1620',
        '--bg-panel': 'rgba(13, 19, 28, 0.88)',
        '--bg-glass': 'rgba(8, 12, 18, 0.78)',
        '--text': '#e4edf5',
        '--text-dim': '#92a8bd',
        '--text-muted': '#5b7085',
        '--accent': '#68c3ff',
        '--accent-2': '#ff4d4d',
        '--accent-glow': 'rgba(104, 195, 255, 0.28)',
        '--border': 'rgba(104, 195, 255, 0.22)',
        '--border-strong': 'rgba(104, 195, 255, 0.5)',
        '--font-display': "'Space Grotesk', sans-serif",
        '--font-body': "'Inter', sans-serif",
        '--font-mono': "'IBM Plex Mono', monospace",
        '--body-size': '0.98rem',
        '--display-track': '-0.02em',
        '--radius': '2px'
      },
      hiddenHint: { artifactId: "voyager", label: "Check the 1977 interstellar disc" }
    },
    {
      id: "solaris",
      index: "09",
      name: "Solaris",
      subtitle: "Living Ocean · Philosophical Mirror",
      label: "Solaris",
      mood: "dark",
      moodLabel: "Dreamlike · Haunting",
      origin: "Poland · 1961",
      primaryWork: "Solaris — Stanisław Lem",
      image: "assets/hero-solaris.jpg",
      tagline: "We don’t want other worlds. We want mirrors.",
      curiosityHook: "What if humanity finally discovered alien intelligence — an ocean covering a whole planet — and it couldn’t care less about speaking English?",
      description:
        "Psychologist Kris Kelvin arrives aboard a creaking research station hovering over Solaris, a world swallowed by a vast thinking plasma ocean. He finds the crew terrified and half-mad — because the ocean has started plucking their deepest lost memories out of their sleep and materializing them right outside their doors.",
      overview:
        "Polish master Stanisław Lem wrote Solaris as a poetic critique of Hollywood’s assumption that aliens would look or think like us. It asks a quieter, much spookier question: even if we met a true alien god, could we ever understand what it wants?",
      mindBlow: [
        "Lem spends vivid, hypnotic chapters describing gigantic geometric ‘mimoid’ towers rising spontaneously from the sea.",
        "Adapted into two iconic films — Andrei Tarkovsky’s haunting 1972 masterpiece and Steven Soderbergh’s 2002 drama.",
        "If you love eerie mystery like Annihilation or Arrival, Solaris is their wise grandparent."
      ],
      startHere: {
        read: "Solaris (1961) — ~204 pages · Haunting & unforgettable",
        watch: "Solaris (1972, dir. Andrei Tarkovsky)",
        vibe: "Hypnotic · Psychological mystery · Grief & wonder",
        next: "Loved the uncanny zone? Read Roadside Picnic (Strugatsky Brothers)."
      },
      quote: {
        text: "Man has gone out to explore other worlds without having explored his own labyrinth.",
        author: "Stanisław Lem, Solaris (1961)"
      },
      punks: ["Philosophical SF", "Zone SF"],
      score: {
        title: "Mirrors of Plasma",
        composerNote: "B Whole-Tone floating dream chords · Slow tidal choir · Glass overtone shimmer",
        key: "B Whole-Tone",
        bpm: 56
      },
      game: {
        id: "oceanmirror",
        title: "Memory Echo Drift",
        tag: "Iridescent Ocean Arcade",
        hint: "Steer your glowing probe (mouse / arrows) across the swirling plasma sea: catch gold Memories, dodge Phantom Rings!"
      },
      metrics: [
        { k: "Book Year", v: "1961" },
        { k: "Country", v: "Poland" },
        { k: "Music Key", v: "B Whole-Tone" },
        { k: "Tempo", v: "56 BPM" }
      ],
      theme: {
        '--bg': '#070b14',
        '--bg-elev': '#10182b',
        '--bg-panel': 'rgba(13, 20, 36, 0.88)',
        '--bg-glass': 'rgba(9, 14, 26, 0.78)',
        '--text': '#e8efff',
        '--text-dim': '#9cb0d9',
        '--text-muted': '#677ca8',
        '--accent': '#9c92ff',
        '--accent-2': '#ffd082',
        '--accent-glow': 'rgba(156, 146, 255, 0.3)',
        '--border': 'rgba(156, 146, 255, 0.25)',
        '--border-strong': 'rgba(255, 208, 130, 0.45)',
        '--font-display': "'Cormorant Garamond', Georgia, serif",
        '--font-body': "'Crimson Pro', Georgia, serif",
        '--font-mono': "'DM Mono', monospace",
        '--body-size': '1.14rem',
        '--display-track': '0.04em',
        '--radius': '10px'
      },
      hiddenHint: { artifactId: "solaris", label: "Touch the ocean memory wave" }
    },
    {
      id: "binti",
      index: "10",
      name: "Binti",
      subtitle: "The Third Fish · Africanfuturism",
      label: "Binti",
      mood: "dark",
      moodLabel: "Regal · Radiant",
      origin: "Nigeria / USA · 2015",
      primaryWork: "Binti — Nnedi Okorafor",
      image: "assets/hero-afrofuturism.jpg",
      tagline: "She harmonized a living starship with mathematics, red clay, and peace.",
      curiosityHook: "What if the first human accepted to the galaxy’s greatest university had to survive an alien ambush armed only with math, a singing brass astrolabe, and red desert clay?",
      description:
        "Binti is a gifted young Himba ‘harmonizer’ who secretly leaves her tight-knit family to board Third Fish — a majestic, living shrimp-like starship. Halfway across the stars, fierce jellyfish-like Meduse aliens board the vessel, and Binti realizes only deep listening and her ancestral gifts can stop a slaughter.",
      overview:
        "Winning both the Hugo and Nebula Awards for Best Novella, Nigerian-American author Nnedi Okorafor weaves African cosmology, math-as-music, and bold identity into a fast, luminous page-turner you can finish in one unforgettable evening.",
      mindBlow: [
        "Instead of erasing her heritage to fit into the future, Binti’s Himba otjize clay literally saves her life in space.",
        "Okorafor distinguishes ‘Africanfuturism’ from Western sci-fi by centering African culture directly inside the cosmos.",
        "Its spaceship isn’t cold steel — it breathes, grows, and sings in mathematical harmonics."
      ],
      startHere: {
        read: "Binti (2015) — 96 pages · Fast, fierce & moving",
        watch: "Pair with Black Panther aesthetics or Lagoon (upcoming adaptations)",
        vibe: "Living starships · Identity · Peacemaking",
        next: "Loved it? Read Octavia Butler’s Parable of the Sower or Kindred."
      },
      quote: {
        text: "I was a master harmonizer. I could speak the language of current and peace.",
        author: "Inspired by Binti — Nnedi Okorafor (2015)"
      },
      punks: ["Africanfuturism", "Biopunk"],
      score: {
        title: "Harmonics of Third Fish",
        composerNote: "E Minor Pentatonic kora plucks · Syncopated djembe polyrhythm · Warm regal horn",
        key: "E Pentatonic",
        bpm: 108
      },
      game: {
        id: "harmonize",
        title: "Pulse Bridge Rhythm",
        tag: "Musical Beat-Lane Game",
        hint: "Hit lane 1, 2, or 3 (keys or clicks) right as each glowing energy orb crosses the golden harmony line!"
      },
      metrics: [
        { k: "Book Year", v: "2015" },
        { k: "Country", v: "Nigeria / USA" },
        { k: "Music Key", v: "E Pentatonic" },
        { k: "Tempo", v: "108 BPM" }
      ],
      theme: {
        '--bg': '#0c0819',
        '--bg-elev': '#17102c',
        '--bg-panel': 'rgba(20, 13, 40, 0.88)',
        '--bg-glass': 'rgba(13, 9, 26, 0.78)',
        '--text': '#f9f2e4',
        '--text-dim': '#cbb7d9',
        '--text-muted': '#907ca3',
        '--accent': '#f0b840',
        '--accent-2': '#ff6a5b',
        '--accent-glow': 'rgba(240, 184, 64, 0.32)',
        '--border': 'rgba(240, 184, 64, 0.25)',
        '--border-strong': 'rgba(240, 184, 64, 0.56)',
        '--font-display': "'Syne', sans-serif",
        '--font-body': "'DM Sans', sans-serif",
        '--font-mono': "'JetBrains Mono', monospace",
        '--body-size': '1.0rem',
        '--display-track': '0.01em',
        '--radius': '8px'
      },
      hiddenHint: { artifactId: "voyager", label: "Spin the Voyager Golden Record" }
    },
    {
      id: "truestory",
      index: "11",
      name: "A True Story",
      subtitle: "First Sci-Fi Book · Lunar Voyage",
      label: "A True Story",
      mood: "bright",
      moodLabel: "Bright · Mythic",
      origin: "Syria / Greece · c. 160 CE",
      primaryWork: "A True Story — Lucian of Samosata",
      image: "assets/hero-origins.jpg",
      tagline: "Humanity’s very first voyage to the Moon—on a whirlwind ship.",
      curiosityHook: "Did you know humans wrote about space warfare, aliens, and colonizing Venus nearly 1,900 YEARS ago — with a giant winking smile?",
      description:
        "In 2nd-century Syria/Greece, satirist Lucian opened his book with a cheeky promise: ‘The one true thing I am saying is that I am lying.’ Then his wooden sailing ship gets hurled into the sky by a towering waterspout, landing smack in the middle of a war between the King of the Moon and the King of the Sun — fought with giant vulture-riders and spiderweb shields!",
      overview:
        "Predating rockets and telescopes by over a millennium, A True Story is wildly funny, poetic, and astonishingly modern. Right alongside Japan’s 10th-century lunar princess myth (Kaguya-hime) and Kepler’s 1608 Somnium, it proves dreaming of other worlds is as old as storytelling itself.",
      mindBlow: [
        "It features interplanetary war, alien ecosystems, giant space whales, and even a ‘telescope’ mirror looking back at Earth!",
        "Lucian invented the classic sci-fi spoof: exaggerating travel-book tall tales until they shoot straight into orbit.",
        "It’s a short, joyous ~45-page classic you can read free online right now."
      ],
      startHere: {
        read: "A True Story (c. 160 CE) — ~45 pages · Hilarious & effortless",
        watch: "A Trip to the Moon (1902, dir. Georges Méliès) — its joyful silent-film cousin!",
        vibe: "Ancient whimsy · Bright skies · Pure curiosity",
        next: "Loved ancient wonders? Read Kaguya-hime or Kepler’s Somnium."
      },
      quote: {
        text: "I warn you not to believe a single word of it—yet every word is a mirror of wonder.",
        author: "After Lucian of Samosata, A True Story (c. 160 CE)"
      },
      punks: ["Mythpunk", "Proto-SF"],
      score: {
        title: "Whirlwind to Selene",
        composerNote: "Ab Major lyre & harp arpeggios · Glass harmonica · Luminous rising chords",
        key: "Ab Mixolydian",
        bpm: 84
      },
      game: {
        id: "moonsling",
        title: "Moonbeam Whirlwind Cannon",
        tag: "Wind & Gravity Launch",
        hint: "Aim angle & hold power to sail Lucian’s ship through shifting winds onto the moving Moon (3 voyages)!"
      },
      metrics: [
        { k: "Written", v: "c. 160 CE" },
        { k: "Country", v: "Syria / Greece" },
        { k: "Music Key", v: "Ab Mixolydian" },
        { k: "Tempo", v: "84 BPM" }
      ],
      theme: {
        '--bg': '#f4f0e6',
        '--bg-elev': '#e8e2d2',
        '--bg-panel': 'rgba(255, 252, 245, 0.92)',
        '--bg-glass': 'rgba(244, 240, 230, 0.84)',
        '--text': '#182442',
        '--text-dim': '#435170',
        '--text-muted': '#6f7c99',
        '--accent': '#1f459c',
        '--accent-2': '#b58420',
        '--accent-glow': 'rgba(31, 69, 156, 0.2)',
        '--border': 'rgba(31, 69, 156, 0.2)',
        '--border-strong': 'rgba(181, 132, 32, 0.5)',
        '--font-display': "'Cormorant Garamond', Georgia, serif",
        '--font-body': "'Crimson Pro', Georgia, serif",
        '--font-mono': "'DM Mono', monospace",
        '--body-size': '1.14rem',
        '--display-track': '0.03em',
        '--radius': '6px'
      },
      hiddenHint: { artifactId: "kaguya", label: "Touch Kaguya’s crescent moon" }
    },
    {
      id: "hitchhikers",
      index: "12",
      name: "Hitchhiker’s Guide",
      subtitle: "Don’t Panic · Bright Absurdist SF",
      label: "Hitchhiker’s Guide",
      mood: "bright",
      moodLabel: "Bright · Playful",
      origin: "United Kingdom · 1979",
      primaryWork: "The Hitchhiker’s Guide to the Galaxy — Douglas Adams",
      image: "assets/hero-hitchhikers.jpg",
      tagline: "Don’t panic, always carry a towel, and remember: 42.",
      curiosityHook: "What if Earth wasn’t destroyed by evil conquerors — just cleared away like a house blocking a cosmic highway?",
      description:
        "Seconds before alien bureaucrats vaporize Earth for a hyperspace bypass, ordinary Arthur Dent grabs his bathrobe and escapes with his secret-alien friend Ford Prefect. What follows is a wildly hilarious detour across improbability-powered starships, depressed robots, terrible Vogon poetry, and the search for the Meaning of Life.",
      overview:
        "Douglas Adams started this phenomenon as a BBC radio comedy before turning it into one of the most beloved, quotable sci-fi books ever written. It lovingly mocks human ego and bureaucracy — reminding readers that the universe is weird, silly, and deeply worth exploring.",
      mindBlow: [
        "Its fictional ‘Guide’ — a glowing pocket screen packed with crowdsourced info — essentially predicted Wikipedia and the iPad.",
        "Ask Google ‘the answer to life, the universe and everything’ and it still answers 42.",
        "It proves sci-fi doesn’t need gloom to feel timeless — pure comedic brilliance works just as hard."
      ],
      startHere: {
        read: "The Hitchhiker’s Guide to the Galaxy — ~208 pages · Laugh-out-loud",
        watch: "2005 film (charming) or the original 1978 BBC radio series!",
        vibe: "Cozy chaos · Deadpan British wit · Pure joy",
        next: "Loved the sharp humor? Read Murderbot Diaries (All Systems Red) or Discworld."
      },
      quote: {
        text: "Space is big. You just won’t believe how vastly, hugely, mind-bogglingly big it is.",
        author: "Douglas Adams, Hitchhiker’s Guide (1979)"
      },
      punks: ["Hopepunk", "Absurdist SF"],
      score: {
        title: "Improbability Drive",
        composerNote: "C# Major bouncy retro synth · Cheerful electric piano · Snappy rimshots",
        key: "C# Major",
        bpm: 126
      },
      game: {
        id: "catch42",
        title: "Improbability Space Dodge",
        tag: "Silly Arcade Roadtrip",
        hint: "Steer your golden saucer (mouse / arrows) past Vogon ships & falling petunias — grab golden [42] tea mugs!"
      },
      metrics: [
        { k: "Book Year", v: "1979" },
        { k: "Country", v: "United Kingdom" },
        { k: "Music Key", v: "C# Major" },
        { k: "Tempo", v: "126 BPM" }
      ],
      theme: {
        '--bg': '#f8f3dc',
        '--bg-elev': '#ede4be',
        '--bg-panel': 'rgba(255, 252, 236, 0.92)',
        '--bg-glass': 'rgba(248, 243, 220, 0.85)',
        '--text': '#1c2331',
        '--text-dim': '#485266',
        '--text-muted': '#707a8f',
        '--accent': '#d95b26',
        '--accent-2': '#0d8a8a',
        '--accent-glow': 'rgba(217, 91, 38, 0.24)',
        '--border': 'rgba(13, 138, 138, 0.22)',
        '--border-strong': 'rgba(217, 91, 38, 0.5)',
        '--font-display': "'Fraunces', Georgia, serif",
        '--font-body': "'Plus Jakarta Sans', sans-serif",
        '--font-mono': "'Share Tech Mono', monospace",
        '--body-size': '1.0rem',
        '--display-track': '0.01em',
        '--radius': '14px'
      },
      hiddenHint: { artifactId: "fortyTwo", label: "Press 4 then 2 on your keyboard" }
    }
  ],

  atlasPins: [
    { id: "syria-greece", x: 590, y: 175, region: "Syria & Greece", year: "c. 160 CE", title: "A True Story", author: "Lucian of Samosata", punk: "Mythpunk / Proto-SF", worldId: "truestory", summary: "Humanity’s earliest surviving lunar voyage: a whirlwind sailing ship thrust into war between Moon and Sun." },
    { id: "japan-akira", x: 855, y: 178, region: "Japan", year: "1982 / 1988", title: "Akira", author: "Katsuhiro Otomo", punk: "Cyberpunk / Biopunk", worldId: "akira", summary: "Neo-Tokyo’s blinding crimson light trails and roaring taiko soundtrack permanently reshaped cinema and anime." },
    { id: "uk-frankenstein", x: 478, y: 118, region: "United Kingdom", year: "1818", title: "Frankenstein", author: "Mary Shelley", punk: "Gothic SF", worldId: "frankenstein", summary: "Born during the storm-drenched summer of 1816—replacing curses with galvanic science and deep empathy." },
    { id: "uk-hitch", x: 486, y: 132, region: "United Kingdom", year: "1979", title: "Hitchhiker’s Guide", author: "Douglas Adams", punk: "Hopepunk / Absurdist", worldId: "hitchhikers", summary: "Don’t Panic: Earth is cleared for a hyperspace bypass and 42 becomes the geekiest joke in history." },
    { id: "france-verne", x: 498, y: 152, region: "France", year: "1870", title: "20,000 Leagues Under the Seas", author: "Jules Verne", punk: "Steampunk", worldId: "nautilus", summary: "Captain Nemo’s brass-and-electric Nautilus forged the modern blueprint for steampunk exploration." },
    { id: "bengal-india", x: 718, y: 215, region: "India & Bengal", year: "1905", title: "Sultana’s Dream", author: "Begum Rokeya", punk: "Solarpunk", worldId: "sultana", summary: "A century before Solarpunk was named, Calcutta imagined Ladyland powered purely by solar mirrors and rain." },
    { id: "poland-solaris", x: 556, y: 126, region: "Poland", year: "1961", title: "Solaris", author: "Stanisław Lem", punk: "Philosophical SF", worldId: "solaris", summary: "A living planet-wide ocean silently mirrors the buried memories of the scientists studying it." },
    { id: "china-threebody", x: 785, y: 175, region: "China", year: "2006", title: "The Three-Body Problem", author: "Liu Cixin", punk: "Hard Cosmic SF", worldId: "threebody", summary: "Unpredictable three-sun chaos and silent Dark Forest game theory on a breathtaking interstellar scale." },
    { id: "nigeria-binti", x: 506, y: 266, region: "Nigeria", year: "2015", title: "Binti", author: "Nnedi Okorafor", punk: "Africanfuturism", worldId: "binti", summary: "A Himba harmonizer boards a living starship carrying ochre clay, math, and radical peacemaking." },
    { id: "usa-dune", x: 185, y: 168, region: "USA", year: "1965", title: "Dune", author: "Frank Herbert", punk: "Desertpunk / Spice Opera", worldId: "dune", summary: "Ecology, prophecy, giant sandworms, and imperial statecraft on the arid world of Arrakis." },
    { id: "usa-starwars", x: 225, y: 182, region: "USA", year: "1977", title: "Star Wars", author: "George Lucas", punk: "Cassette Futurism", worldId: "starwars", summary: "Used-future starfighters, binary sunsets, and mythic duels inspired by Kurosawa and Campbell." },
    { id: "canada-neuro", x: 228, y: 132, region: "Canada / USA", year: "1984", title: "Neuromancer", author: "William Gibson", punk: "Classic Cyberpunk", worldId: "neuromancer", summary: "Coined cyberspace and forged the neon rain-soaked deck-jockey fantasy." },
    { id: "argentina-latam", x: 322, y: 392, region: "Argentina", year: "1957", title: "The Eternaut", author: "H. G. Oesterheld", punk: "Survival SF", worldId: "threebody", summary: "Deadly alien snowfall over Buenos Aires—Latin America’s immortal tribute to collective courage." },
    { id: "brazil-solar", x: 356, y: 322, region: "Brazil", year: "2012+", title: "Brazilian Solarpunk", author: "Global Collective", punk: "Solarpunk", worldId: "sultana", summary: "Tropical renewable futures pushing joyfully back against inevitable apocalypse." },
    { id: "czech-rur", x: 542, y: 136, region: "Czechia", year: "1920", title: "R.U.R.", author: "Karel Čapek", punk: "Clockpunk / Atompunk", worldId: "nautilus", summary: "Gave the entire world the word ‘robot’ in a razor-sharp Prague play." }
  ],

  timeline: [
    { year: "c. 160 CE", country: "Syria / Greece", title: "A True Story", author: "Lucian of Samosata", punk: "Mythpunk", mood: "bright", worldId: "truestory", note: "First surviving voyage to the Moon—sailing into cosmic satire and alien wonder." },
    { year: "c. 950 CE", country: "Japan", title: "The Tale of the Bamboo Cutter", author: "Anonymous (Heian Court)", punk: "Mythpunk", mood: "bright", worldId: "truestory", note: "A glowing child discovered in bamboo belongs to a celestial civilization beyond the Moon." },
    { year: "1270 CE", country: "Egypt / Syria", title: "Theologus Autodidactus", author: "Ibn al-Nafis", punk: "Proto-SF", mood: "bright", worldId: "truestory", note: "Early speculative astronomy and empirical physiology exploring the physical fate of Earth." },
    { year: "1608", country: "Germany", title: "Somnium (The Dream)", author: "Johannes Kepler", punk: "Clockpunk", mood: "bright", worldId: "truestory", note: "Scientifically grounded lunar voyage showing Earth hanging above the Moon’s horizon." },
    { year: "1818", country: "England", title: "Frankenstein", author: "Mary Shelley", punk: "Gothic SF", mood: "dark", worldId: "frankenstein", note: "The birth of modern science fiction: galvanic spark, hubris, and profound loneliness." },
    { year: "1870", country: "France", title: "20,000 Leagues Under the Seas", author: "Jules Verne", punk: "Steampunk", mood: "dark", worldId: "nautilus", note: "Captain Nemo’s electric Nautilus pioneered brass-and-rivet wonder beneath the waves." },
    { year: "1905", country: "Bengal / India", title: "Sultana’s Dream", author: "Begum Rokeya", punk: "Solarpunk", mood: "bright", worldId: "sultana", note: "Radiant feminist utopia powered by solar mirrors, clean water harvesting, and gardens." },
    { year: "1920", country: "Czechoslovakia", title: "R.U.R.", author: "Karel Čapek", punk: "Atompunk", mood: "dark", worldId: "nautilus", note: "Introduced the word ‘robot’ and staged humanity’s first synthetic labor uprising." },
    { year: "1927", country: "Germany", title: "Metropolis", author: "Fritz Lang & Thea von Harbou", punk: "Dieselpunk", mood: "dark", worldId: "neuromancer", note: "Towering art-deco megacities that sculpted the visual language of future cinema." },
    { year: "1957", country: "Argentina", title: "The Eternaut", author: "H. G. Oesterheld", punk: "Survival SF", mood: "dark", worldId: "threebody", note: "‘The only real hero is a collective hero’—deadly snowfall over Buenos Aires." },
    { year: "1961", country: "Poland", title: "Solaris", author: "Stanisław Lem", punk: "Philosophical SF", mood: "dark", worldId: "solaris", note: "An unfathomable ocean planet holding a silent mirror up to human memory." },
    { year: "1965", country: "USA", title: "Dune", author: "Frank Herbert", punk: "Desertpunk", mood: "dark", worldId: "dune", note: "Ecology, prophecy, and colossal sandworms transform space opera into high literature." },
    { year: "1977", country: "USA", title: "Star Wars: A New Hope", author: "George Lucas", punk: "Cassette Futurism", mood: "dark", worldId: "starwars", note: "Battered ships, binary sunsets, and mythic samurai-flavored galactic adventure." },
    { year: "1979", country: "UK", title: "The Hitchhiker’s Guide", author: "Douglas Adams", punk: "Hopepunk", mood: "bright", worldId: "hitchhikers", note: "Earth demolished for a bypass—don’t panic, pack a towel, and trust 42." },
    { year: "1982–88", country: "Japan", title: "Akira", author: "Katsuhiro Otomo", punk: "Cyberpunk", mood: "dark", worldId: "akira", note: "Explosive crimson Neo-Tokyo light trails and booming taiko reshape global animation." },
    { year: "1984", country: "Canada / USA", title: "Neuromancer", author: "William Gibson", punk: "Cyberpunk", mood: "dark", worldId: "neuromancer", note: "Coined cyberspace and forged the neon rain-soaked hacker aesthetic." },
    { year: "2006", country: "China", title: "The Three-Body Problem", author: "Liu Cixin", punk: "Hard Cosmic SF", mood: "dark", worldId: "threebody", note: "Chaotic three-sun physics and the chilling game theory of the Dark Forest." },
    { year: "2015", country: "Nigeria / USA", title: "Binti", author: "Nnedi Okorafor", punk: "Africanfuturism", mood: "bright", worldId: "binti", note: "Himba mathematics and living starships bring vibrant Africanfuturism to center stage." }
  ],

  punks: [
    { name: "Desertpunk", era: "Timeless", mood: "Dark · Monumental", worldId: "dune", swatches: ["#120c06", "#e59a3a", "#3aa8c8"], motifs: "Dunes · Stillsuits · Sandworms · Spice", works: "Dune, Mad Max: Fury Road" },
    { name: "Cassette Futurism", era: "1970s–80s", mood: "Analog · Used", worldId: "starwars", swatches: ["#090c12", "#ff8a2a", "#42d4ff"], motifs: "CRT scopes · Toggle switches · Scarred hulls", works: "Star Wars, Alien, Cowboy Bebop" },
    { name: "Cyberpunk", era: "1980s+", mood: "Dark · Electric", worldId: "neuromancer", swatches: ["#08060f", "#ff2e93", "#00f0ff"], motifs: "Neon rain · Neural jacks · Megacorps", works: "Neuromancer, Blade Runner" },
    { name: "Anime Biopunk", era: "1982–95", mood: "Explosive · Red", worldId: "akira", swatches: ["#140607", "#ff2a2a", "#ffb830"], motifs: "Superbikes · Psychic waves · Concrete towers", works: "Akira, Ghost in the Shell" },
    { name: "Solarpunk", era: "1905 → Now", mood: "Bright · Hopeful", worldId: "sultana", swatches: ["#f5f2e6", "#147a55", "#cf7f1e"], motifs: "Solar glass · Sky gardens · Clean water", works: "Sultana’s Dream, Monk & Robot" },
    { name: "Gothic SF", era: "1818", mood: "Stormy · Voltaic", worldId: "frankenstein", swatches: ["#120e0c", "#5bc2db", "#d49b4b"], motifs: "Lightning · Leyden jars · Hubris & empathy", works: "Frankenstein, Dr. Jekyll" },
    { name: "Steampunk", era: "1870s", mood: "Moody · Brass", worldId: "nautilus", swatches: ["#091a1e", "#d9a441", "#42c9b8"], motifs: "Submarines · Brass valves · Pipe organs", works: "20,000 Leagues, Difference Engine" },
    { name: "Hard Cosmic SF", era: "2000s+", mood: "Cold · Sublime", worldId: "threebody", swatches: ["#070a0f", "#68c3ff", "#ff4d4d"], motifs: "Orbital chaos · Radio dishes · Game theory", works: "Three-Body Problem, Interstellar" },
    { name: "Philosophical SF", era: "1960s–70s", mood: "Dreamlike · Quiet", worldId: "solaris", swatches: ["#080c17", "#9c92ff", "#ffd082"], motifs: "Living oceans · Memory mirrors · Silence", works: "Solaris, Roadside Picnic" },
    { name: "Africanfuturism", era: "2010s+", mood: "Regal · Cosmic", worldId: "binti", swatches: ["#0f0921", "#f0b840", "#ff6a5b"], motifs: "Ochre clay · Math harmony · Living ships", works: "Binti, Lagoon, Rosewater" },
    { name: "Mythpunk", era: "Ancient+", mood: "Bright · Poetic", worldId: "truestory", swatches: ["#f4efe2", "#1f459c", "#b58420"], motifs: "Moon ships · Astrolabes · Folklore", works: "A True Story, Kaguya-hime" },
    { name: "Hopepunk", era: "1979 → Now", mood: "Bright · Playful", worldId: "hitchhikers", swatches: ["#f8f3dc", "#d95b26", "#0d8a8a"], motifs: "Towels · Kindness · Defiant humor", works: "Hitchhiker’s Guide, Wayfarers" }
  ],

  artifacts: {
    litany: { title: "The Litany Against Fear", source: "Dune · Frank Herbert (1965)", quote: "“I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration.”", note: "Hidden inside the Gom Jabbar box test — you kept your hand inside and remained human." },
    fortyTwo: { title: "42 — Don’t Panic", source: "The Hitchhiker’s Guide · Douglas Adams (1979)", quote: "“The Answer to the Great Question... Of Life, the Universe and Everything... Is... Forty-two.”", note: "You typed 42 (or caught the Babel glyph). Always know where your towel is." },
    laws: { title: "The Zeroth Law of Robotics", source: "Isaac Asimov · Robots and Empire (1985)", quote: "“0. A robot may not harm humanity, or, by inaction, allow humanity to come to harm.”", note: "Tucked beneath the Three Laws plate — deduced after 20,000 years of watching humanity." },
    unicorn: { title: "Gaff’s Origami Unicorn", source: "Blade Runner / Cyberpunk Canon (1982)", quote: "“It’s too bad she won’t live. But then again, who does?”", note: "Folded from silver foil in the rain — proving someone had seen the private dream." },
    hologram: { title: "Priority Transmission · Alderaan", source: "Star Wars: A New Hope (1977)", quote: "“Help me, Obi-Wan Kenobi. You’re my only hope.”", note: "You decoded the blue-scanline R2 distress packet tucked inside the Outer Rim hull." },
    solaris: { title: "The Living Ocean’s Mirror", source: "Solaris · Stanisław Lem (1961)", quote: "“We don’t want other worlds. We want mirrors.”", note: "A quiet whisper from the symmetric plasma island drifting across Solaris." },
    voyager: { title: "Voyager Golden Record · 1977", source: "Carl Sagan & Ann Druyan", quote: "“We step out of our solar system seeking only peace and friendship.”", note: "Still flying over 24 billion km away—carrying 55 languages and music across the dark." },
    kaguya: { title: "The Feather Robe of the Moon", source: "The Tale of the Bamboo Cutter · Japan (c. 950 CE)", quote: "“Should I ever don this robe, my heart will forget the sorrows of Earth.”", note: "A thousand years before Apollo 11, Japan wept for a traveler returning to the stars." }
  }
};
