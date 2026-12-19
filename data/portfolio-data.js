import {
  Layers,
  Code2,
  Globe,
  Bike,
  Trees,
  Compass,
  Terminal,
  Cpu,
  Workflow,
} from 'lucide-react';
export const SERVICES_DATA = [
  {
    id: 'web-design',
    number: '01',
    slug: 'Bespoke Web Design',
    title: 'Web Design & Interactive UI Systems',
    tagline: 'Editorial clarity meets kinetic, curiosity-led interfaces.',
    accent: '#B8F34D',
    icon: Layers,
    summary:
      'We design expressive digital flagships and component-driven design systems that feel tactile, unhurried, and unmistakably yours—never stamped from agency templates.',
    deliverables: [
      'Brand-aligned Digital Art Direction & Editorial Grid Systems',
      'Interactive Figma Prototypes & Tokenized Design Systems',
      'Micro-interactions, Motion Choreography & Scroll Storytelling',
      'WCAG-Conscious Typography, Color Contrast & Responsive Breakpoints',
      'Conversion Architecture Built on Trust Rather Than Dark Patterns'
    ],
    stack: ['Figma', 'Design Tokens', 'Next.js UI', 'Tailwind CSS', 'SVG Motion'],
    idealFor: 'Founders, outdoor & lifestyle brands, and product teams seeking a distinct visual soul.'
  },
  {
    id: 'wordpress',
    number: '02',
    slug: 'Modern WordPress',
    title: 'Custom WordPress Engineering',
    tagline: 'Zero-bloat, block-native publishing built for speed and editorial joy.',
    accent: '#E58C4A',
    icon: Globe,
    summary:
      'Forget sluggish page-builders and tangled plugin stacks. We engineer bespoke Gutenberg block systems and headless WordPress architectures that score 98+ on Core Web Vitals.',
    deliverables: [
      'Custom Block Themes & Bespoke React/ACF Gutenberg Blocks',
      'Headless WordPress + Next.js Frontends via WPGraphQL / REST',
      'Clean Editorial Workflows Tailored for Content & Marketing Teams',
      'Technical SEO, Schema Markup & Sub-Second Asset Optimization',
      'Hardened Security, Automated Backups & Migration from Legacy Builds'
    ],
    stack: ['WordPress Core', 'Custom Gutenberg', 'PHP 8.3', 'WPGraphQL', 'Next.js'],
    idealFor: 'Content-rich publications, studios, and growing organizations needing effortless publishing.'
  },
  {
    id: 'laravel',
    number: '03',
    slug: 'Laravel Engineering',
    title: 'Laravel Web Applications & Platforms',
    tagline: 'Endurance-grade backend architecture for ambitious digital products.',
    accent: '#6EE7B7',
    icon: Cpu,
    summary:
      'Like a well-paced century ride, resilient software relies on rhythm and clean mechanics. We build custom SaaS platforms, portals, and APIs with Laravel and modern reactive frontends.',
    deliverables: [
      'Custom SaaS Platforms, Client Portals & Booking Engines',
      'RESTful & GraphQL API Architecture + Third-Party Integrations',
      'Full-Stack Laravel + Next.js, Inertia.js, or Livewire Interfaces',
      'Database Modeling, Queue Workers, Caching (Redis) & Test Suites',
      'Long-Term Refactoring, Performance Audits & Scaling Stewardship'
    ],
    stack: ['Laravel 11', 'PHP 8.3', 'PostgreSQL', 'Redis', 'Next.js / Inertia'],
    idealFor: 'Startups and established businesses building custom workflows off-the-shelf tools cannot handle.'
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'velotrail-atlas',
    title: 'VeloTrail Atlas',
    category: 'Laravel',
    secondaryTag: 'Next.js + Map Telemetry',
    year: '2026',
    client: 'VeloTrail Collective (Zurich / Remote)',
    url: 'velotrail.example.com',
    accent: '#B8F34D',
    summary:
      'A community-curated gravel & bikepacking route platform featuring GPX elevation parsing, surface ratios, and offline field notes.',
    challenge:
      'Riders needed an intuitive platform capable of ingesting 40,000+ raw GPX files, calculating real-time climb gradients, and serving interactive elevation maps under 300ms.',
    architecture:
      'Engineered a Laravel queue-driven geospatial pipeline backed by PostGIS and Redis, paired with a crisp Next.js frontend and custom interactive SVG elevation scrubber.',
    metrics: [
      { label: 'Route Load Time', value: '210ms' },
      { label: 'Indexed Gravel KM', value: '184,000 km' },
      { label: 'Active Riders', value: '32k / mo' }
    ],
    palette: ['#0E1714', '#1A2D25', '#B8F34D']
  },
  {
    id: 'pine-and-press',
    title: 'Pine & Press Quarterly',
    category: 'WordPress',
    secondaryTag: 'Custom Gutenberg System',
    year: '2026',
    client: 'Pine & Press Independent Journal',
    url: 'pineandpress.example.com',
    accent: '#E58C4A',
    summary:
      'An independent slow-journalism publication dedicated to ecology, craft, and alpine architecture—powered by a bespoke zero-plugin-bloat block theme.',
    challenge:
      'Their previous theme loaded 4.8MB of scripts per article and handcuffed editors to rigid layouts that stripped away the warmth of their print edition.',
    architecture:
      'Crafted 18 custom editorial Gutenberg blocks—including margin footnotes, audio field-recording embeds, and split photo essays—reducing payload size by 84%.',
    metrics: [
      { label: 'Lighthouse Perf', value: '99 / 100' },
      { label: 'Page Weight Drop', value: '-84%' },
      { label: 'Avg. Read Duration', value: '6m 42s' }
    ],
    palette: ['#181512', '#2C221B', '#E58C4A']
  },
  {
    id: 'kestrel-packs',
    title: 'Kestrel Ultralight Gear',
    category: 'Web Design',
    secondaryTag: 'Design System & Flagship',
    year: '2025',
    client: 'Kestrel Carry Co.',
    url: 'kestrelgear.example.com',
    accent: '#6EE7B7',
    summary:
      'Tactile digital flagship and interactive pack-volume configurator for a small-batch waterproof bikepacking bag maker.',
    challenge:
      'Translating technical ripstop fabrics, seam-welding craftsmanship, and frame-fit geometry into an online experience that minimized sizing returns.',
    architecture:
      'Designed an interactive SVG frame-triangle fit guide, material macro-inspection cards, and a calm dark-mode aesthetic inspired by dawn trailheads.',
    metrics: [
      { label: 'Sizing Return Drop', value: '-41%' },
      { label: 'Conversion Lift', value: '+34%' },
      { label: 'UI Components', value: '64 Tokens' }
    ],
    palette: ['#0D1417', '#16282B', '#6EE7B7']
  },
  {
    id: 'verdant-grid',
    title: 'Verdant Carbon Ledger',
    category: 'Laravel',
    secondaryTag: 'SaaS Portal & API',
    year: '2025',
    client: 'Verdant Reforestation Labs',
    url: 'verdantledger.example.com',
    accent: '#B8F34D',
    summary:
      'Transparent watershed and reforestation verification portal connecting field sensors, satellite snapshots, and conservation sponsors.',
    challenge:
      'Enterprise sponsors struggled with opaque spreadsheets; field ecologists needed offline-tolerant data entry from remote mountain basins.',
    architecture:
      'Built a multi-tenant Laravel 11 application with cryptographic audit trails, automated PDF impact dossiers, and clean real-time telemetry dashboards.',
    metrics: [
      { label: 'Hectares Tracked', value: '48,500 ha' },
      { label: 'API Uptime', value: '99.98%' },
      { label: 'Report Generation', value: '1.4 sec' }
    ],
    palette: ['#0F1912', '#1B3022', '#A3E635']
  },
  {
    id: 'solstice-roasters',
    title: 'Solstice Field Coffee',
    category: 'WordPress',
    secondaryTag: 'Headless WP + Woo',
    year: '2025',
    client: 'Solstice Micro-Roastery',
    url: 'solsticecoffee.example.com',
    accent: '#E58C4A',
    summary:
      'Story-driven commerce and roast-batch traceability platform pairing headless WordPress storytelling with frictionless subscriptions.',
    challenge:
      'Subscription management felt clinical and slow, disconnected from the origin stories of high-altitude smallholder farms.',
    architecture:
      'Decoupled WordPress editorial & batch logs into a Next.js storefront with instant harvest-lot lookup and tasting-note radar charts.',
    metrics: [
      { label: 'Recurring Subs', value: '+52%' },
      { label: 'TTFB Globally', value: '68ms' },
      { label: 'Mobile Checkout', value: '+29%' }
    ],
    palette: ['#1A1410', '#332419', '#F59E0B']
  },
  {
    id: 'cadence-ui',
    title: 'Cadence Design System',
    category: 'Web Design',
    secondaryTag: 'Multi-Brand UI Kit',
    year: '2026',
    client: 'Nordic Mobility Group',
    url: 'cadence.example.com',
    accent: '#38BDF8',
    summary:
      'Unified accessible design language spanning commuter e-bike companion apps, dealer portals, and public web experiences.',
    challenge:
      'Four engineering squads were shipping fragmented interfaces with inconsistent typography, contrast issues in bright sunlight, and duplicated CSS.',
    architecture:
      'Delivered a high-contrast outdoor-legible token architecture in Figma mirrored 1:1 with documented React components.',
    metrics: [
      { label: 'Dev Velocity', value: '2.3x Faster' },
      { label: 'Accessibility', value: 'AAA Core' },
      { label: 'Product Surfaces', value: '4 Unified' }
    ],
    palette: ['#0B131A', '#162635', '#38BDF8']
  }
];

export const JOURNAL_POSTS = [
  {
    id: 'ultracycling-laravel-architecture',
    title: 'Clean Laravel Architecture Lessons Learned at Kilometer 160',
    category: 'Programming',
    date: 'Nov 28, 2026',
    readTime: '6 min read',
    location: '23.81° N, 90.41° E • Dawn Ride Notes',
    accent: '#B8F34D',
    excerpt:
      'Why bonking on a headwind climb and inheriting a monolithic controller share the exact same root cause: ignoring pacing, modularity, and energy conservation.',
    tags: ['Laravel', 'Software Craft', 'Endurance'],
    content: [
      'Around kilometer 160 of a long solo ride, every small mechanical inefficiency announces itself. A slightly misaligned cleat, an over-geared cadence early in the morning, or skipping hydration twenty kilometers back suddenly compounds into heavy legs. Software systems age the exact same way.',
      'In fast-moving agency sprints, teams often treat Laravel controllers like overstuffed handlebar bags—cramming validation, third-party API calls, notification dispatching, and domain mutations into a single 400-line method. It works for the first twenty kilometers. By month six, every feature change feels like pedaling through wet gravel.',
      'At Pixels & Pedals, we build Laravel applications around single-purpose Action classes, immutable Data Transfer Objects, and explicit queue boundaries. Each class holds a steady, predictable cadence. When an external webhook spikes or business logic evolves, you swap a cog rather than rebuilding the drivetrain.',
      'Endurance cycling teaches restraint: never burn matches just to look fast in the first hour. Clean architecture is simply pacing applied to codebases—saving cognitive watts so your team can still climb effortlessly three years after launch.'
    ]
  },
  {
    id: 'dawn-gravel-mental-debugging',
    title: 'Cadence Over Chaos: Why My Best Debugging Happens Before Sunrise',
    category: 'Cycling',
    date: 'Nov 12, 2026',
    readTime: '5 min read',
    location: 'Riverbend Backroads • 54.2 km Loop',
    accent: '#E58C4A',
    excerpt:
      'Stepping away from glowing monitors onto quiet country lanes resets working memory in ways another cup of espresso never will.',
    tags: ['Gravel Cycling', 'Focus', 'Creative Rhythm'],
    content: [
      'There is a stubborn myth in digital work that staring harder at a stack trace proves dedication. Yet almost every thorny state-synchronization bug or layout tension I have ever untangled resolved itself not in VS Code, but somewhere around kilometer twenty-five on an empty morning road.',
      'When you ride at dawn, sensory noise drops to essentials: tire hum on tarmac, wind direction, breathing rhythm, and shifting light across open fields. Psychologists call this involuntary attention—a gentle cognitive engagement that frees the default mode network to connect distant dots quietly in the background.',
      'Pixels & Pedals exists because separating screen craft from lived outdoor curiosity makes both poorer. A two-hour morning spin is not time stolen from client work; it is the calibration ritual that ensures when we sit down to architect a UI or database schema, every line is intentional.'
    ]
  },
  {
    id: 'bloat-free-wordpress-blocks',
    title: 'Designing Bloat-Free WordPress Block Systems Clients Actually Love',
    category: 'Programming',
    date: 'Oct 24, 2026',
    readTime: '7 min read',
    location: 'Studio Desk • Engineering Notes',
    accent: '#B8F34D',
    excerpt:
      'WordPress powers over forty percent of the web, yet most builds drown in DOM soup. Here is how we treat Gutenberg as a disciplined design-system canvas.',
    tags: ['WordPress', 'Gutenberg', 'Performance'],
    content: [
      'WordPress rarely deserves the performance reputation it gets—bloated ecosystems of 45 stacked plugins and heavy visual page builders do. When treated as a structured content engine with native block architecture, WordPress becomes remarkably swift and joyful to edit.',
      'Our approach starts with `theme.json` as a strict design token contract. Instead of exposing infinite font sliders and rainbow color pickers that break brand coherence within two weeks of handoff, we encode curated spacing scales, editorial type presets, and semantic surface palettes.',
      'Editors get composable blocks that snap together with confidence, and visitors experience semantic HTML, zero unused JavaScript, and sub-second page transitions. Constraints are what keep a publication looking timeless.'
    ]
  },
  {
    id: 'canopy-light-and-interface-calm',
    title: 'What Forest Canopies Teach Us About Visual Hierarchy & Calm UI',
    category: 'Nature',
    date: 'Oct 07, 2026',
    readTime: '4 min read',
    location: 'Sal Forest Trail • Field Sketchbook',
    accent: '#6EE7B7',
    excerpt:
      'Nature never shouts in #FF0000 banners across every square inch. Observing dappled light, moss textures, and negative space transforms how we compose screens.',
    tags: ['Nature', 'UI Design', 'Typography'],
    content: [
      'Walk beneath an old-growth canopy after rain and notice how effortlessly your eyes orient themselves. Thousands of complex organic details coexist—bark grain, fern fronds, filtered sunbeams—yet nothing feels overwhelming or frantic.',
      'Why? Because natural environments master contrast hierarchy. Ninety percent of the scene rests in muted, harmonious earth and shadow tones, allowing a single sunlit leaf or trail marker to guide attention without aggression.',
      'Modern web interfaces often fail by making every badge, button, pop-up, and gradient compete at maximum saturation. In our studio palette and client interfaces, we lean on quiet charcoal and warm stone foundations so a single electric-moss action cue carries unmistakable clarity.'
    ]
  },
  {
    id: 'bikepacking-minimalism-web-perf',
    title: 'Ultralight Bikepacking & the 100KB Web Page Mindset',
    category: 'Cycling',
    date: 'Sep 19, 2026',
    readTime: '5 min read',
    location: ' Ridgeway Overnighter • 1,140m Elev',
    accent: '#E58C4A',
    excerpt:
      'Pack every luxury "just in case" and you suffer on every switchback. Import every npm package "just in case" and your users pay the tax on mobile data.',
    tags: ['Web Performance', 'Bikepacking', 'Minimalism'],
    content: [
      'When everything you need for three days in the hills fits inside a 11-liter saddle pack and frame bag, every gram earns interrogation. Do you need three jackets, or one breathable shell that layers well? Every unnecessary item transforms directly into gravity on a twelve-percent climb.',
      'Frontend bundles suffer from the exact same "just in case" packing anxiety. Teams reach for 90KB animation libraries to fade in three headings, or load four font weights nobody notices.',
      'Counting kilobytes like grams on a climb fosters respect for the person on the other side of the screen—especially someone loading your site on a patchy 4G signal miles outside city limits.'
    ]
  },
  {
    id: 'listening-to-watersheds',
    title: 'Slow Observation: Field Notes from Three Days Offline by the River',
    category: 'Nature',
    date: 'Sep 02, 2026',
    readTime: '5 min read',
    location: 'Meghna Tributary • Offline Retreat',
    accent: '#6EE7B7',
    excerpt:
      'Why periodic disconnection from feeds and trend aggregators is the secret to building original web experiences that do not look like every SaaS clone.',
    tags: ['Exploration', 'Curiosity', 'Studio Philosophy'],
    content: [
      'When creative studios only consume inspiration from design galleries looking at other design galleries, the web flattens into an echo chamber of identical bento grids and purple glows.',
      'Spending seventy-two hours watching river currents braid around sandbars, sketching vernacular boat joinery, and noticing how twilight shifts color temperature builds an internal library of textures no template marketplace can sell.',
      'Curiosity requires unscheduled space. We bring those quiet observations back to `pixpedal.com` so every project carries genuine human warmth.'
    ]
  }
];

export const RIDE_LOGS = [
  {
    id: 'dawn-gravel',
    name: '01 / Dawn misty embankment loop',
    distance: '62.4 km',
    elevation: '480 m',
    duration: '2h 18m',
    cadence: '88 rpm',
    surface: '65% Tarmac • 35% Hardpack Gravel',
    insight: 'Solved a tricky Next.js hydration & headless WP caching architecture during the quiet return tailwind.',
    points: [18, 22, 25, 38, 52, 46, 64, 78, 70, 58, 84, 92, 74, 48, 35, 26, 20]
  },
  {
    id: 'ridge-climb',
    name: '02 / Northern forest ridge endurance',
    distance: '108.0 km',
    elevation: '1,340 m',
    duration: '4h 12m',
    cadence: '82 rpm',
    surface: '50% Rolling Hills • 50% Red-Earth Trail',
    insight: 'Mapped out the clean modular queue worker boundaries for a multi-tenant Laravel telemetry portal.',
    points: [15, 28, 44, 40, 62, 79, 95, 88, 72, 85, 98, 76, 60, 52, 38, 25, 18]
  },
  {
    id: 'twilight-spin',
    name: '03 / Golden-hour recovery & lake breeze',
    distance: '34.8 km',
    elevation: '190 m',
    duration: '1h 14m',
    cadence: '91 rpm',
    surface: '90% Smooth Greenway • 10% Park Path',
    insight: 'Refined editorial typographic scale and warm amber/moss palette harmony after watching sunset light on water.',
    points: [24, 28, 32, 30, 36, 42, 40, 35, 38, 44, 39, 31, 28, 26, 25, 23, 22]
  }
];

export const TICKER_ITEMS = [
  'Creative Web Design',
  'Custom WordPress Engineering',
  'Laravel Web Applications',
  'Interactive Design Systems',
  'Core Web Vitals & Speed',
  'Curiosity-Driven Craft',
  'Open Roads & Clean Code',
  'Next.js & Headless CMS'
];
