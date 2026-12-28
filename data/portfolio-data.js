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
    slug: 'Digital Experience Design',
    title: 'Web Design & Interactive UI Systems',
    tagline: 'Editorial clarity meets kinetic, curiosity-led interfaces.',
    accent: '#B8F34D',
    icon: Layers,
    summary:
      'We create engaging websites and intuitive interfaces through thoughtful UX, distinctive design, and interactive elements, delivering seamless digital experiences that look great and work beautifully.',
    deliverables: [
      'Custom Website UI/UX Design & Visual Direction',
      'User Journey Mapping, Wireframing & Interactive Prototyping',
      'Component-Based UI Design & Reusable Design Systems',
      'Responsive Layouts & Cross-Device Experiences',
      'Micro-interactions, Motion Design & Interactive Elements'
    ],
    stack: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'React.js', 'Next.js', 'Figma', 'SVG & Motion'],
    idealFor: 'Founders, outdoor & lifestyle brands, and product teams seeking a distinct visual soul.'
  },
  {
    id: 'Custom Web Development',
    number: '02',
    slug: 'Custom Web Development',
    title: 'Custom Website Development & CMS Solutions',
    tagline: 'Zero-bloat, block-native publishing built for speed and editorial joy.',
    accent: '#E58C4A',
    icon: Globe,
    summary:
      'We build responsive, scalable, and easy-to-manage websites tailored to your business goals, combining modern development practices with flexible content management solutions.',
    deliverables: [
      'Custom WordPress Website Development',
      'Custom Theme & Plugin Development',
      'Business Websites & Corporate Website Development',
      'Landing Pages & Portfolio Website Development',
      'CMS Integration & Dynamic Content Management',
      'Third-Party API & Custom Feature Integration'
    ],
    stack: ['WordPress', 'Laravel', 'PHP', 'React', 'Next.js', 'JavaScript', 'Python', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'MySQL', 'REST API', 'Git'],
    idealFor: 'Content-rich publications, studios, and growing organizations needing effortless publishing.'
  },
  {
    id: 'Frontend Development',
    number: '03',
    slug: 'Frontend Development',
    title: 'Responsive Frontend & Modern Web Interfaces',
    tagline: 'Endurance-grade backend architecture for ambitious digital products.',
    accent: '#6EE7B7',
    icon: Cpu,
    summary:
      'We transform designs into fast, responsive, and interactive web interfaces using modern frontend technologies, frameworks, and development approaches. Our focus is on clean architecture, reusable components, seamless interactions, and consistent experiences across devices and browsers.',
    deliverables: [
      'Pixel-Perfect Design-to-Code Implementation',
      'Responsive & Mobile-First Development',
      'Interactive UI Components & Dynamic Elements',
      'Modern Frontend Framework & Library Integration',
      'Cross-Browser & Cross-Device Compatibility',
      'Frontend Performance & Code Optimization'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Nuxt.js', 'Bootstrap', 'Tailwind CSS', 'Sass', 'jQuery', 'GSAP', 'Framer Motion', 'Inertia.js', 'Livewire', 'Vite', 'Webpack'],
    idealFor: 'Startups and established businesses building custom workflows off-the-shelf tools cannot handle.'
  },
  {
    id: 'Backend Development',
    number: '04',
    slug: 'Backend Development',
    title: 'Backend Engineering & Web Application Systems',
    tagline: 'Endurance-grade backend architecture for ambitious digital products.',
    accent: '#6EE7B7',
    icon: Cpu,
    summary:
      'We develop reliable backend systems that power websites and web applications, focusing on structured architecture, secure data handling, and efficient business logic.',
    deliverables: [
      'Custom Backend & Web Application Development',
      'RESTful, GraphQL & Custom API Development',
      'Database Architecture, Design & Management',
      'User Authentication, Authorization & Access Control',
      'Admin Dashboards & Backend Management Systems',
      'E-commerce Logic & Custom Business Functionality'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Nuxt.js', 'Bootstrap', 'Tailwind CSS', 'Sass', 'jQuery', 'GSAP', 'Framer Motion', 'Inertia.js', 'Livewire', 'Vite', 'Webpack'],
    idealFor: 'Startups and established businesses building custom workflows off-the-shelf tools cannot handle.'
  },
  {
    id: 'Performance & SEO',
    number: '05',
    slug: 'Performance & SEO',
    title: 'Website Speed Optimization & Technical SEO',
    tagline: 'Endurance-grade backend architecture for ambitious digital products.',
    accent: '#6EE7B7',
    icon: Cpu,
    summary:
      'We improve website performance, search visibility, and overall user experience through technical optimization, clean implementation, and search engine-friendly practices.',
    deliverables: [
      'Core Web Vitals Optimization',
      'Website Loading Speed & Performance Improvement',
      'Technical SEO Audits & Implementation',
      'On-Page SEO & Content Structure Optimization',
      'Image Compression & Asset Optimization',
      'Caching, Minification & Server-Side Optimization'
    ],
    stack: ['Google Search Console', 'Google Analytics', 'Google Lighthouse', 'PageSpeed Insights', 'GTmetrix', 'Screaming Frog', 'Ahrefs', 'SEMrush', 'Google Tag Manager', 'Bing Webmaster Tools', 'Cloudflare', 'Schema.org', 'Yoast SEO', 'Rank Math', 'WP Rocket', 'LiteSpeed Cache'],
    idealFor: 'Startups and established businesses building custom workflows off-the-shelf tools cannot handle.'
  },
  {
    id: 'Website Maintenance',
    number: '06',
    slug: 'Website Maintenance',
    title: 'Website Bug Fixing & Ongoing Maintenance',
    tagline: 'Endurance-grade backend architecture for ambitious digital products.',
    accent: '#6EE7B7',
    icon: Cpu,
    summary:
      'We troubleshoot website issues, resolve technical errors, and maintain existing websites to keep them stable, secure, and functioning smoothly as your needs evolve.',
    deliverables: [
      'Website Bug Fixing & Technical Error Resolution',
      'Frontend, Backend & Database Issue Troubleshooting',
      'Responsive Layout & Cross-Device Compatibility Fixes',
      'Plugin, Extension, Theme & Third-Party Conflict Resolution',
      'Website Updates, Security & Compatibility Maintenance',
      'Ongoing Website Maintenance & Technical Support'
    ],
    stack: ['WordPress', 'Laravel', 'PHP', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'MySQL', 'PostgreSQL', 'Git', 'GitHub', 'Chrome DevTools', 'Postman', 'cPanel', 'Cloudflare', 'Docker', 'Composer', 'npm'],
    idealFor: 'Startups and established businesses building custom workflows off-the-shelf tools cannot handle.'
  }
  
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'medha-base',
    title: 'MedhaBase | School ERP & Academic Management Platform',
    image: 'images/portfolio/medhabase-project-snapshot.webp',
    category: 'Laravel',
    // secondaryTag: 'Next.js + Map Telemetry',
    year: '2026',
    // client: 'VeloTrail Collective (Zurich / Remote)',
    url: 'velotrail.example.com',
    accent: '#B8F34D',
    summary:
      'MedhaBase is a comprehensive School Management ERP designed to simplify and centralize academic, administrative, financial, and HR operations.',
    // challenge:
    //   'Riders needed an intuitive platform capable of ingesting 40,000+ raw GPX files, calculating real-time climb gradients, and serving interactive elevation maps under 300ms.',
    // architecture:
    //   'Engineered a Laravel queue-driven geospatial pipeline backed by PostGIS and Redis, paired with a crisp Next.js frontend and custom interactive SVG elevation scrubber.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Bootstrap', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'JSON', 'REST API'],
    //   metrics: [
    //   { label: 'Route Load Time', value: '210ms' },
    //   { label: 'Indexed Gravel KM', value: '184,000 km' },
    //   { label: 'Active Riders', value: '32k / mo' }
    // ],
    palette: ['#0E1714', '#1A2D25', '#B8F34D']
  },
  {
    id: 'bmw-pet-shop',
    title: 'BMW Pet Shop | E-commerce Platform for Pet Supplies',
    image: '/images/portfolio/bmw-pet-shop-project-snapshot.webp',
    category: 'WordPress',
    // secondaryTag: 'Custom Gutenberg System',
    year: '2026',
    // client: 'Pine & Press Independent Journal',
    url: 'pineandpress.example.com',
    accent: '#E58C4A',
    summary:
      'A WooCommerce-powered online pet store offering an intuitive shopping experience with organized product catalogs, easy navigation, and essential e-commerce functionality.',
    // challenge:
    //   'Their previous theme loaded 4.8MB of scripts per article and handcuffed editors to rigid layouts that stripped away the warmth of their print edition.',
    // architecture:
    //   'Crafted 18 custom editorial Gutenberg blocks—including margin footnotes, audio field-recording embeds, and split photo essays—reducing payload size by 84%.',
    stack: ['WordPress', 'WooCommerce', 'PHP', 'Elementor', 'Besa Theme', 'Bootstrap', 'JavaScript', 'jQuery', 'Contact Form 7', 'YITH Wishlist', 'WOOF Filter', 'LiteSpeed Cache'],
    //   metrics: [
    //   { label: 'Lighthouse Perf', value: '99 / 100' },
    //   { label: 'Page Weight Drop', value: '-84%' },
    //   { label: 'Avg. Read Duration', value: '6m 42s' }
    // ],
    palette: ['#181512', '#2C221B', '#E58C4A']
  },
  {
    id: 'ecobuild-csl',
    title: 'EcoBuild CSL | Construction Chemicals & Solutions Website',
    image: '/images/portfolio/ecobuild-csl-project.webp',
    category: 'WordPress',
    // secondaryTag: 'Custom Gutenberg System',
    year: '2026',
    // client: 'Pine & Press Independent Journal',
    url: 'pineandpress.example.com',
    accent: '#E58C4A',
    summary:
      'EcoBuild CSL is a construction solutions company specializing in concrete admixtures and construction chemicals, providing innovative products to meet the evolving needs of the construction industry.',
    // challenge:
    //   'Their previous theme loaded 4.8MB of scripts per article and handcuffed editors to rigid layouts that stripped away the warmth of their print edition.',
    // architecture:
    //   'Crafted 18 custom editorial Gutenberg blocks—including margin footnotes, audio field-recording embeds, and split photo essays—reducing payload size by 84%.',
    stack: ['WordPress', 'PHP', 'Kadence', 'Elementor', 'Elementor Pro', 'HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Depicter', 'Contact Form 7', 'Fluent Forms', 'ElementsKit', 'Ultimate Post Kit'],
    //   metrics: [
    //   { label: 'Lighthouse Perf', value: '99 / 100' },
    //   { label: 'Page Weight Drop', value: '-84%' },
    //   { label: 'Avg. Read Duration', value: '6m 42s' }
    // ],
    palette: ['#181512', '#2C221B', '#E58C4A']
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
