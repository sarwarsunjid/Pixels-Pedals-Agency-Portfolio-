'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Compass,
  Code2,
  Bike,
  Trees,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  Globe,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Terminal,
  Mountain,
  Clock,
  MapPin,
  Mail,
  ChevronRight,
  Sliders,
  Activity,
  Gauge,
  BookOpen,
  Send,
  ExternalLink,
  Filter,
  Sun,
  Wind,
  Zap,
  ShieldCheck,
  Workflow
} from 'lucide-react';

// ============================================================================
// STUDIO DATA & EDITORIAL CONTENT (pixpedal.com)
// ============================================================================

const SERVICES_DATA = [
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

const PORTFOLIO_PROJECTS = [
  {
    id: 'velotrail-atlas',
    title: 'MedhaBase | School ERP & Academic Management Platform',
    image: 'https://myadmin.makgr.com/uploads/project/zowbOFneYCQuLwlkGa1HnTKxrVWNlKcoWVmRrJjK.jpg',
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
    id: 'pine-and-press',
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
    id: 'kestrel-packs',
    title: 'Kestrel Ultralight Gear',
    image: '/images/portfolio/placeholder-image.png',
    category: 'Web Design',
    // secondaryTag: 'Design System & Flagship',
    year: '2025',
    // client: 'Kestrel Carry Co.',
    url: 'kestrelgear.example.com',
    accent: '#6EE7B7',
    summary:
      'Tactile digital flagship and interactive pack-volume configurator for a small-batch waterproof bikepacking bag maker.',
    // challenge:
    //   'Translating technical ripstop fabrics, seam-welding craftsmanship, and frame-fit geometry into an online experience that minimized sizing returns.',
    // architecture:
    //   'Designed an interactive SVG frame-triangle fit guide, material macro-inspection cards, and a calm dark-mode aesthetic inspired by dawn trailheads.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    // metrics: [
    //   { label: 'Sizing Return Drop', value: '-41%' },
    //   { label: 'Conversion Lift', value: '+34%' },
    //   { label: 'UI Components', value: '64 Tokens' }
    // ],
    palette: ['#0D1417', '#16282B', '#6EE7B7']
  },
  {
    id: 'verdant-grid',
    title: 'Verdant Carbon Ledger',
    image: '/images/portfolio/placeholder-image.png',
    category: 'Laravel',
    // secondaryTag: 'SaaS Portal & API',
    year: '2025',
    // client: 'Verdant Reforestation Labs',
    url: 'verdantledger.example.com',
    accent: '#B8F34D',
    summary:
      'Transparent watershed and reforestation verification portal connecting field sensors, satellite snapshots, and conservation sponsors.',
    // challenge:
    //    'Enterprise sponsors struggled with opaque spreadsheets; field ecologists needed offline-tolerant data entry from remote mountain basins.',
    // architecture:
    //   'Built a multi-tenant Laravel 11 application with cryptographic audit trails, automated PDF impact dossiers, and clean real-time telemetry dashboards.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Next.js', 'REST API'],
    //   metrics: [
    //   { label: 'Hectares Tracked', value: '48,500 ha' },
    //   { label: 'API Uptime', value: '99.98%' },
    //   { label: 'Report Generation', value: '1.4 sec' }
    // ],
    palette: ['#0F1912', '#1B3022', '#A3E635']
  },
  {
    id: 'solstice-roasters',
    title: 'Solstice Field Coffee',
    image: '/images/portfolio/placeholder-image.png',
    category: 'WordPress',
    // secondaryTag: 'Headless WP + Woo',
    year: '2025',
    // client: 'Solstice Micro-Roastery',
    url: 'solsticecoffee.example.com',
    accent: '#E58C4A',
    summary:
      'Story-driven commerce and roast-batch traceability platform pairing headless WordPress storytelling with frictionless subscriptions.',
    // challenge:
    //   'Subscription management felt clinical and slow, disconnected from the origin stories of high-altitude smallholder farms.',
    // architecture:
    //   'Decoupled WordPress editorial & batch logs into a Next.js storefront with instant harvest-lot lookup and tasting-note radar charts.',
    stack: ['WordPress', 'PHP', 'MySQL', 'Next.js', 'REST API'],
    // metrics: [
    //   { label: 'Recurring Subs', value: '+52%' },
    //   { label: 'TTFB Globally', value: '68ms' },
    //   { label: 'Mobile Checkout', value: '+29%' }
    // ],
    palette: ['#1A1410', '#332419', '#F59E0B']
  },
  {
    id: 'cadence-ui',
    title: 'Cadence Design System',
    image: '/images/portfolio/placeholder-image.png',
    category: 'Web Design',
    // secondaryTag: 'Multi-Brand UI Kit',
    year: '2026',
    client: 'Nordic Mobility Group',
    url: 'cadence.example.com',
    accent: '#38BDF8',
    summary:
      'Unified accessible design language spanning commuter e-bike companion apps, dealer portals, and public web experiences.',
    // challenge:
    //   'Four engineering squads were shipping fragmented interfaces with inconsistent typography, contrast issues in bright sunlight, and duplicated CSS.',
    // architecture:
    //   'Delivered a high-contrast outdoor-legible token architecture in Figma mirrored 1:1 with documented React components.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Next.js', 'REST API'],  
    // metrics: [
    //   { label: 'Dev Velocity', value: '2.3x Faster' },
    //   { label: 'Accessibility', value: 'AAA Core' },
    //   { label: 'Product Surfaces', value: '4 Unified' }
    // ],
    palette: ['#0B131A', '#162635', '#38BDF8']
  }
];

const JOURNAL_POSTS = [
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

const RIDE_LOGS = [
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

const TICKER_ITEMS = [
  'Digital Experience Design',
  'Custom Web Development',
  'Frontend Engineering',
  'Backend Architecture',
  'Interactive UI Systems',
  'Performance & Technical SEO',
  'Creative Digital Solutions',
  'Website Maintenance & Support',
  'Scalable Web Applications',
  'Purposeful Design & Engineering',
  'Open Roads & Clean Code',
  'Curiosity-Driven Craft'
];

// ============================================================================
// CUSTOM PRELOADER COMPONENT (Feature #1)
// ============================================================================

function StudioPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1250; // Crisp ~1.25s load so it delights without blocking

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => {
          onComplete();
        }, 380);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 180);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#0B0F0E] text-[#F3F1EC] px-6 py-8 md:px-12 transition-all duration-500 ${
        exiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
      aria-label="Loading Pixels & Pedals Studio"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-[#9AA69F]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#B8F34D] animate-pulse" />
          pixpedal.com // initializing telemetry
        </span>
        <button
          onClick={handleSkip}
          className="text-[#9AA69F] hover:text-[#B8F34D] underline underline-offset-4 transition-colors cursor-pointer"
        >
          Skip Intro →
        </button>
      </div>

      {/* Center Minimalist Bicycle-Spoke + Pixel-Grid Emblem */}
      <div className="flex flex-col items-center justify-center my-auto">
        <div className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className="w-full h-full"
            style={{ transform: `rotate(${progress * 2.4}deg)`, transition: 'transform 60ms linear' }}
          >
            {/* Outer Rim */}
            <circle
              cx="70"
              cy="70"
              r="62"
              fill="none"
              stroke="#24302C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="70"
              cy="70"
              r="54"
              fill="none"
              stroke="#B8F34D"
              strokeWidth="2"
              strokeDasharray={339}
              strokeDashoffset={339 - (339 * progress) / 100}
              strokeLinecap="round"
            />
            {/* Bicycle Wheel Spokes */}
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <line
                key={deg}
                x1="70"
                y1="18"
                x2="70"
                y2="122"
                stroke="#2D3D37"
                strokeWidth="1"
                transform={`rotate(${deg} 70 70)`}
              />
            ))}
            {/* Center Hub */}
            <circle cx="70" cy="70" r="14" fill="#0B0F0E" stroke="#E58C4A" strokeWidth="2" />
          </svg>
          {/* Stationary Pixel Cluster Core */}
          <div className="absolute grid grid-cols-2 gap-1">
            <span className="w-2 h-2 bg-[#B8F34D] rounded-[1px]" />
            <span className="w-2 h-2 bg-[#E58C4A] rounded-[1px]" />
            <span className="w-2 h-2 bg-[#F3F1EC] rounded-[1px]" />
            <span className="w-2 h-2 bg-[#B8F34D]/40 rounded-[1px]" />
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-lg md:text-xl font-semibold tracking-tight text-[#F3F1EC]">
            Pixels <span className="text-[#B8F34D]">&amp;</span> Pedals
          </p>
          <p className="mt-1.5 text-xs md:text-sm font-mono text-[#9AA69F]">
            Curiosity, Clean Code &amp; Open Roads
          </p>
        </div>
      </div>

      {/* Bottom Progress Counter */}
      <div className="w-full max-w-xl mx-auto">
        <div className="flex items-end justify-between mb-2">
          <span className="text-xs font-mono text-[#9AA69F]">
            CALIBRATING ORBITAL &amp; STUDIO ROUTES
          </span>
          <span className="text-3xl md:text-4xl font-mono font-bold text-[#B8F34D]">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-1 w-full bg-[#1A2420] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#B8F34D] via-[#8CE563] to-[#E58C4A] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// FLOATING ORBITAL GRAPHIC + MOUSE INTERACTION (Feature #2)
// ============================================================================

function InteractiveOrbitalGraphic() {
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState('craft');

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    setMouse({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setMouse({ x: 0, y: 0 });
  };

  
const satellites = [
  {
    id: 'pixels',
    label: 'PIXELS // WORDPRESS & NEXT.JS',
    metric: 'DIGITAL EXPERIENCES',
    color: '#B8F34D',
    posClass: 'top-4 left-2 sm:left-6',
    factor: 18
  },
  {
    id: 'pedals',
    label: 'PEDALS // ROAD EXPLORATION',
    metric: 'RIDE • DISCOVER • REPEAT',
    color: '#E58C4A',
    posClass: 'bottom-8 right-2 sm:right-4',
    factor: -22
  },
  {
    id: 'craft',
    label: 'LARAVEL & PHP',
    metric: 'CLEAN ARCHITECTURE',
    color: '#6EE7B7',
    posClass: 'top-14 right-0 sm:right-2',
    factor: 14
  }
];


  const bearing = Math.round(((Math.atan2(mouse.y, mouse.x) * 180) / Math.PI + 360) % 360);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[500px] aspect-square mx-auto select-none flex items-center justify-center group"
    >
      {/* Ambient Radial Glow */}
      <div
        className="absolute inset-10 rounded-full blur-3xl opacity-25 pointer-events-none transition-transform duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(184,243,77,0.45) 0%, rgba(229,140,74,0.2) 55%, transparent 75%)',
          transform: `translate3d(${mouse.x * 24}px, ${mouse.y * 24}px, 0)`
        }}
      />

      {/* Parallax 3D-Tilted Orbital SVG */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(900px) rotateY(${mouse.x * 14}deg) rotateX(${-mouse.y * 14}deg)`
        }}
      >
        <svg viewBox="0 0 440 440" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="orbitLime" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8F34D" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#E58C4A" stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1B2823" />
              <stop offset="100%" stopColor="#0E1412" />
            </radialGradient>
          </defs>

          {/* Outer Compass Degree Ring */}
          <g
            style={{
              transform: `translate(${mouse.x * -8}px, ${mouse.y * -8}px)`,
              transition: 'transform 180ms ease-out'
            }}
          >
            <circle
              cx="220"
              cy="220"
              r="195"
              fill="none"
              stroke="#202C28"
              strokeWidth="1"
            />
            {Array.from({ length: 36 }).map((_, idx) => {
              const deg = idx * 10;
              const isMajor = deg % 90 === 0;
              return (
                <line
                  key={deg}
                  x1="220"
                  y1={isMajor ? '18' : '23'}
                  x2="220"
                  y2="28"
                  stroke={isMajor ? '#B8F34D' : '#354841'}
                  strokeWidth={isMajor ? '2' : '1'}
                  transform={`rotate(${deg} 220 220)`}
                />
              );
            })}
          </g>

          {/* Middle Rotating Telemetry Ring */}
          <g className="origin-center animate-[spin_38s_linear_infinite]">
            <circle
              cx="220"
              cy="220"
              r="158"
              fill="none"
              stroke="url(#orbitLime)"
              strokeWidth="1.5"
              strokeDasharray="10 8 2 8"
            />
            {/* Orbiting Pixel Satellite 1 */}
            <rect
              x="215"
              y="57"
              width="10"
              height="10"
              rx="2"
              fill="#B8F34D"
            />
            {/* Orbiting Trail Amber Satellite 2 */}
            <circle cx="378" cy="220" r="5" fill="#E58C4A" />
          </g>

          {/* Tilted Elliptical Orbit Path */}
          <g
            style={{
              transform: `translate(${mouse.x * 12}px, ${mouse.y * 12}px) rotate(-24deg)`,
              transformOrigin: '220px 220px',
              transition: 'transform 160ms ease-out'
            }}
          >
            <ellipse
              cx="220"
              cy="220"
              rx="176"
              ry="92"
              fill="none"
              stroke="#2E4039"
              strokeWidth="1.25"
            />
            <ellipse
              cx="220"
              cy="220"
              rx="176"
              ry="92"
              fill="none"
              stroke="#B8F34D"
              strokeWidth="1.75"
              strokeDasharray="70 420"
              className="animate-[pulse_4s_ease-in-out_infinite]"
            />
          </g>

          {/* Counter-Tilted Elliptical Orbit Path (Bicycle Cadence Wave) */}
          <g
            style={{
              transform: `translate(${mouse.x * -12}px, ${mouse.y * 10}px) rotate(32deg)`,
              transformOrigin: '220px 220px',
              transition: 'transform 160ms ease-out'
            }}
          >
            <ellipse
              cx="220"
              cy="220"
              rx="145"
              ry="76"
              fill="none"
              stroke="#E58C4A"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </g>

          {/* Inner Spoke Wheel & Elevation Wave Hub */}
          <g
            style={{
              transform: `translate(${mouse.x * 16}px, ${mouse.y * 16}px)`,
              transition: 'transform 140ms ease-out'
            }}
          >
            <circle
              cx="220"
              cy="220"
              r="96"
              fill="url(#coreGlow)"
              stroke="#2C3E37"
              strokeWidth="1.5"
            />
            {/* Delicate Bicycle Spokes */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="220"
                y1="126"
                x2="220"
                y2="168"
                stroke="#293A33"
                strokeWidth="1"
                transform={`rotate(${angle} 220 220)`}
              />
            ))}

            {/* Elevation Contour Line Across Core */}
            <path
              d="M 145 232 Q 170 205, 190 218 T 228 192 T 265 215 T 295 228"
              fill="none"
              stroke="#B8F34D"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 145 242 Q 175 225, 198 232 T 236 212 T 295 238"
              fill="none"
              stroke="#E58C4A"
              strokeWidth="1.25"
              strokeOpacity="0.7"
              strokeLinecap="round"
            />

            {/* Pixel Matrix Mark */}
            <g transform="translate(204, 162)">
              <rect x="0" y="0" width="8" height="8" rx="1.5" fill="#B8F34D" />
              <rect x="12" y="0" width="8" height="8" rx="1.5" fill="#F3F1EC" />
              <rect x="24" y="0" width="8" height="8" rx="1.5" fill="#E58C4A" />
            </g>

            {/* Live Coordinate Readout inside Orbital Core */}
            <text
              x="220"
              y="262"
              textAnchor="middle"
              fill="#9AA69F"
              fontSize="10"
              fontFamily="monospace"
              letterSpacing="1.8"
            >
              AZIMUTH {String(bearing).padStart(3, '0')}°
            </text>
          </g>
        </svg>
        

        {/* Interactive Floating Telemetry Pills */}
        {satellites.map((sat) => (
          <button
            key={sat.id}
            type="button"
            onMouseEnter={() => setActiveNode(sat.id)}
            onClick={() => setActiveNode(sat.id)}
            style={{
              transform: `translate3d(${mouse.x * sat.factor}px, ${mouse.y * sat.factor}px, 25px)`
            }}
            className={`absolute ${sat.posClass} px-3.5 py-2 rounded-xl border backdrop-blur-md text-left transition-all duration-200 cursor-pointer shadow-lg ${
              activeNode === sat.id
                ? 'bg-[#151F1C]/95 border-[#B8F34D]/60 scale-105'
                : 'bg-[#101715]/85 border-[#25332E] hover:border-[#3D534B]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: sat.color }}
              />
              <span className="text-[10px] font-mono tracking-wider text-[#9AA69F]">
                {sat.label}
              </span>
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#F3F1EC] font-mono">
              {sat.metric}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// MOVING SERVICES TICKER (Feature #3)
// ============================================================================

function ServicesTicker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative w-full overflow-hidden border-y border-[#1F2B27] bg-[#0E1412] py-4 select-none">
      <style>{`
        @keyframes pixpedalMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .pixpedal-marquee-track {
          display: flex;
          width: max-content;
          animation: pixpedalMarquee 32s linear infinite;
        }
        .pixpedal-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="pixpedal-marquee-track items-center">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="px-6 text-sm md:text-base font-medium tracking-wide text-[#E4E2DC] whitespace-nowrap">
              {item}
            </span>
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                idx % 2 === 0 ? 'bg-[#B8F34D]' : 'bg-[#E58C4A]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// BEYOND THE SCREEN — CYCLING & NATURE TELEMETRY SECTION (Feature #6)
// ============================================================================

function BeyondTheScreenSection({ onNavigate }) {
  const [selectedRideIdx, setSelectedRideIdx] = useState(0);
  const [hoverPoint, setHoverPoint] = useState(null);
  const activeRide = RIDE_LOGS[selectedRideIdx];

  // Build SVG path from elevation points
  const svgPath = useMemo(() => {
    const pts = activeRide.points;
    const width = 520;
    const height = 140;
    const step = width / (pts.length - 1);

    const coords = pts.map((val, i) => ({
      x: i * step,
      y: height - (val / 100) * (height - 24) - 12,
      val
    }));

    const line = coords
      .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L ${width} ${height} L 0 ${height} Z`;

    return { line, area, coords };
  }, [activeRide]);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl border border-[#22302B] bg-gradient-to-br from-[#111916] via-[#0E1412] to-[#151B16] p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        {/* Subtle Topographic Accent */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#202D28]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#192420] border border-[#2B3D36] text-xs font-mono text-[#E58C4A] mb-4">
              <Bike className="w-3.5 h-3.5" />
              <span>BEYOND THE SCREEN // CYCLING &amp; NATURE IDENTITY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F3F1EC] max-w-2xl leading-[1.12]">
              Better software begins miles away from a keyboard.
            </h2>
          </div>
          <p className="text-[#A5B0AA] max-w-md text-sm sm:text-base leading-relaxed">
            Pixels &amp; Pedals isn&apos;t a metaphor chosen in a boardroom. Morning gravel kilometers, quiet forest trails, and patient endurance shape how we architect systems and design calm interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-start">
          {/* Left: Ride Selector & Philosophy Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#8D9B94]">
              Recent Studio Field Logs (Select Route)
            </p>
            <div className="space-y-2.5">
              {RIDE_LOGS.map((ride, idx) => {
                const isSelected = idx === selectedRideIdx;
                return (
                  <button
                    key={ride.id}
                    type="button"
                    onClick={() => {
                      setSelectedRideIdx(idx);
                      setHoverPoint(null);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#17221E] border-[#B8F34D]/60 shadow-md'
                        : 'bg-[#0F1614]/70 border-[#1F2C27] hover:border-[#32463E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#F3F1EC]">
                        {ride.name}
                      </span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#B8F34D] text-[#0B0F0E] font-semibold'
                            : 'bg-[#1A2521] text-[#9AA69F]'
                        }`}
                      >
                        {ride.distance}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-3 text-xs font-mono text-[#8B9992]">
                      <span>↑ {ride.elevation}</span>
                      <span>•</span>
                      <span>{ride.duration}</span>
                      <span>•</span>
                      <span>{ride.cadence}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-[#121A17] border border-[#22312B] flex items-start gap-3">
              <Trees className="w-5 h-5 text-[#6EE7B7] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#B5C0BA] leading-relaxed">
                <strong className="text-[#F3F1EC]">Creative Clarity Note:</strong>{' '}
                {activeRide.insight}
              </div>
            </div>
          </div>

          {/* Right: Interactive Elevation Profile Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B100E] border border-[#22302B] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8D9B94]">
                  Interactive Elevation Telemetry
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-[#F3F1EC] mt-0.5">
                  {activeRide.surface}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#B8F34D] bg-[#15201B] px-3 py-1.5 rounded-lg border border-[#273B32]">
                <Activity className="w-3.5 h-3.5" />
                <span>
                  {hoverPoint !== null
                    ? `KM ${((hoverPoint / (activeRide.points.length - 1)) * parseFloat(activeRide.distance)).toFixed(1)} • Grade ${(activeRide.points[hoverPoint] * 0.11).toFixed(1)}%`
                    : 'Hover profile nodes to inspect climb'}
                </span>
              </div>
            </div>

            {/* SVG Elevation Chart */}
            <div className="relative w-full overflow-hidden">
              <svg viewBox="0 0 520 150" className="w-full h-36 sm:h-44 overflow-visible">
                <defs>
                  <linearGradient id="elevFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#B8F34D" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#B8F34D" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Guide Gridlines */}
                {[30, 70, 110].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="520"
                    y2={y}
                    stroke="#1B2622"
                    strokeDasharray="3 5"
                  />
                ))}

                <path d={svgPath.area} fill="url(#elevFill)" />
                <path
                  d={svgPath.line}
                  fill="none"
                  stroke="#B8F34D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Interactive Telemetry Points */}
                {svgPath.coords.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoverPoint === idx ? 6 : 3.5}
                      fill={hoverPoint === idx ? '#E58C4A' : '#0B100E'}
                      stroke={hoverPoint === idx ? '#F3F1EC' : '#B8F34D'}
                      strokeWidth="2"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoverPoint(idx)}
                      onClick={() => setHoverPoint(idx)}
                    />
                  </g>
                ))}
              </svg>
            </div>

            {/* Telemetry Metric Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 mt-4 border-t border-[#1C2824]">
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">DISTANCE</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#F3F1EC] mt-0.5">
                  {activeRide.distance}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">ELEV GAIN</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#B8F34D] mt-0.5">
                  {activeRide.elevation}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">MOVING TIME</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#F3F1EC] mt-0.5">
                  {activeRide.duration}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#111815]">
                <span className="text-[11px] font-mono text-[#8A9790]">AVG CADENCE</span>
                <p className="text-base sm:text-lg font-mono font-semibold text-[#E58C4A] mt-0.5">
                  {activeRide.cadence}
                </p>
              </div>
            </div>

            {onNavigate && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#8D9B94]">
                  Curious how endurance mindset shapes our code?
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#B8F34D] hover:text-[#d1ff7a] cursor-pointer"
                >
                  Read Cycling &amp; Code Essays <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CASE STUDY MODAL / DRAWER (Feature #5 Detail View)
// ============================================================================

function ProjectModal({ project, onClose, onInquire }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#101715] border border-[#293A34] text-[#F3F1EC] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#202E29]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                style={{ backgroundColor: project.accent }}
              >
                {project.category}
              </span>
              <span className="text-xs font-mono text-[#9AA69F]">
                {project.year}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {project.title}
              
            </h3>
            {/* <p className="text-sm text-[#9AA69F] mt-1">Partner: {project.client}</p> */}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[#18221F] border border-[#293933] text-[#A9B5AE] hover:text-white cursor-pointer"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Metrics Banner */}
        {/* <div className="grid grid-cols-3 gap-3 my-6">
          {project.metrics.map((m, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[#0B100E] border border-[#1E2B26]"
            >
              <p
                className="text-lg sm:text-2xl font-mono font-bold"
                style={{ color: project.accent }}
              >
                {m.value}
              </p>
              <p className="text-xs text-[#9AA69F] mt-1">{m.label}</p>
            </div>
          ))}
          
        </div> */}

        <div className="space-y-6 text-sm sm:text-base text-[#C6CFC9] leading-relaxed">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#8E9C95] mt-5 mb-2">
              Overview
            </h4>
            <p>{project.summary}</p>
          </div>
          {/* <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#E58C4A] mb-2">
              The Challenge
            </h4>
            <p>{project.challenge}</p>
          </div> */}
          {/* <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#B8F34D] mb-2">
              Studio Architecture &amp; Craft
            </h4>
            <p>{project.architecture}</p>
          </div> */}
        </div>

        <div className="mt-8 pt-6 border-t border-[#202E29] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono text-[#8A9891]">
            Domain Preview: {project.url}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#2A3A34] text-sm text-[#C8D0CA] hover:bg-[#192420] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#B8F34D] text-[#0B0F0E] text-sm font-semibold hover:bg-[#c8f772] inline-flex items-center gap-2 cursor-pointer"
            >
              Build Something Similar <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// JOURNAL ARTICLE READER MODAL (Feature #8 Full Reader)
// ============================================================================

function ArticleReaderModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#101715] border border-[#293A34] text-[#F3F1EC] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <span
            className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
            style={{ backgroundColor: post.accent }}
          >
            {post.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[#18221F] border border-[#293933] text-[#A9B5AE] hover:text-white cursor-pointer"
            aria-label="Close article"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs font-mono text-[#8E9C95] flex flex-wrap items-center gap-3 mb-3">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span>•</span>
          <span>{post.location}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-[#F3F1EC]">
          {post.title}
        </h2>

        <div className="mt-6 space-y-5 text-[#C9D2CC] text-base leading-relaxed border-t border-[#202E29] pt-6">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#202E29] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-[#16201D] border border-[#263630] text-xs font-mono text-[#9AA69F]"
              >
                #{tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1B2723] text-sm text-[#F3F1EC] hover:bg-[#253530] cursor-pointer"
          >
            ← Back to Journal
          </button>
        </div>
      </article>
    </div>
  );
}

// ============================================================================
// CONTACT FORM WITH FRONTEND VALIDATION (Feature #9)
// ============================================================================

function ValidatedContactForm({ compact = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Web Design',
    budget: '$5k – $12k',
    timeline: '1–2 Months',
    details: ''
  });

  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = [
    'Web Design',
    'WordPress',
    'Laravel',
    'Full Studio Partner'
  ];

  const budgetOptions = ['$3k – $5k', '$5k – $12k', '$12k – $25k', '$25k+'];

  const validate = (values) => {
    const errs = {};
    if (!values.name || values.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!values.email || !emailRegex.test(values.email.trim())) {
      errs.email = 'Please provide a valid email address (e.g., alex@studio.com).';
    }
    if (!values.service) {
      errs.service = 'Please choose a primary discipline.';
    }
    if (!values.details || values.details.trim().length < 20) {
      const remaining = Math.max(0, 20 - (values.details ? values.details.trim().length : 0));
      errs.details = `Tell us a bit more about your project (${remaining} more character${remaining === 1 ? '' : 's'} minimum).`;
    }
    return errs;
  };

  const errors = validate(formData);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      service: true,
      details: true
    });

    if (!isValid) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 850);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-[#101815] border border-[#B8F34D]/50 p-8 sm:p-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#B8F34D]/15 border border-[#B8F34D]/40 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7 text-[#B8F34D]" />
        </div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#B8F34D]">
          DISPATCH RECEIVED // PIXPEDAL.COM
        </span>
        <h3 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mt-2">
          Thank you, {formData.name.trim()}!
        </h3>
        <p className="text-[#A8B3AD] max-w-md mx-auto mt-3 text-sm sm:text-base leading-relaxed">
          Your inquiry regarding <strong className="text-[#F3F1EC]">{formData.service}</strong> ({formData.budget}) is in our studio logbook. We review every note personally—usually right after our morning ride—and reply within 1 business day.
        </p>
        <div className="mt-7 pt-6 border-t border-[#1F2C27] flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setTouched({});
              setFormData({
                name: '',
                email: '',
                company: '',
                service: 'Web Design',
                budget: '$5k – $12k',
                timeline: '1–2 Months',
                details: ''
              });
            }}
            className="px-5 py-2.5 rounded-xl bg-[#1A2621] border border-[#2C3E37] text-sm text-[#F3F1EC] hover:border-[#B8F34D] cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#101715] border border-[#22302B] p-6 sm:p-9 space-y-6"
    >
      {/* Service Discipline Pills */}
      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-3">
          01. What are we exploring together? *
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {serviceOptions.map((srv) => {
            const active = formData.service === srv;
            return (
              <button
                key={srv}
                type="button"
                onClick={() => handleChange('service', srv)}
                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold shadow-sm'
                    : 'bg-[#0C1210] text-[#C5CEC8] border-[#22312B] hover:border-[#3A5248]'
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      {/* Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2"
          >
            02. Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            placeholder="Ariana Rahman"
            className={`w-full px-4 py-3 rounded-xl bg-[#0B100E] border text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none transition-colors ${
              touched.name && errors.name
                ? 'border-[#F87171] focus:border-[#F87171]'
                : touched.name && !errors.name
                ? 'border-[#B8F34D]/60'
                : 'border-[#23322C] focus:border-[#B8F34D]'
            }`}
          />
          {touched.name && errors.name && (
            <p className="mt-1.5 text-xs text-[#F87171] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2"
          >
            03. Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            placeholder="ariana@company.com"
            className={`w-full px-4 py-3 rounded-xl bg-[#0B100E] border text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none transition-colors ${
              touched.email && errors.email
                ? 'border-[#F87171] focus:border-[#F87171]'
                : touched.email && !errors.email
                ? 'border-[#B8F34D]/60'
                : 'border-[#23322C] focus:border-[#B8F34D]'
            }`}
          />
          {touched.email && errors.email && (
            <p className="mt-1.5 text-xs text-[#F87171] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Optional Organization & Budget Selector */}
      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2"
            >
              04. Organization / Brand (Optional)
            </label>
            <input
              id="contact-company"
              type="text"
              value={formData.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="VeloTrail / Independent"
              className="w-full px-4 py-3 rounded-xl bg-[#0B100E] border border-[#23322C] focus:border-[#B8F34D] text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F] mb-2">
              05. Estimated Investment
            </label>
            <div className="grid grid-cols-2 gap-2">
              {budgetOptions.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => handleChange('budget', b)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono border transition-colors cursor-pointer ${
                    formData.budget === b
                      ? 'bg-[#1D2B25] border-[#E58C4A] text-[#F3F1EC]'
                      : 'bg-[#0B100E] border-[#23322C] text-[#9AA69F] hover:border-[#354B42]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Project Details */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="contact-details"
            className="block text-xs font-mono uppercase tracking-wider text-[#9AA69F]"
          >
            {compact ? '04.' : '06.'} Project Story, Goals &amp; Timeline *
          </label>
          <span
            className={`text-[11px] font-mono ${
              formData.details.trim().length >= 20 ? 'text-[#B8F34D]' : 'text-[#7C8A83]'
            }`}
          >
            {formData.details.trim().length} / 20+ chars
          </span>
        </div>
        <textarea
          id="contact-details"
          rows={4}
          value={formData.details}
          onChange={(e) => handleChange('details', e.target.value)}
          onBlur={() => handleBlur('details')}
          placeholder="Share what you're building, any current bottlenecks with WordPress, Laravel, or your UI, and when you'd love to launch..."
          className={`w-full px-4 py-3 rounded-xl bg-[#0B100E] border text-sm text-[#F3F1EC] placeholder-[#596660] focus:outline-none transition-colors resize-y ${
            touched.details && errors.details
              ? 'border-[#F87171] focus:border-[#F87171]'
              : touched.details && !errors.details
              ? 'border-[#B8F34D]/60'
              : 'border-[#23322C] focus:border-[#B8F34D]'
          }`}
        />
        {touched.details && errors.details && (
          <p className="mt-1.5 text-xs text-[#F87171] flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.details}</span>
          </p>
        )}
      </div>

      {/* Submit Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#8A9891] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B8F34D]" />
          Direct studio reply from <span className="font-mono text-[#D0D7D2]">hello@pixpedal.com</span>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-7 py-3.5 rounded-xl bg-[#B8F34D] hover:bg-[#c8f96b] disabled:opacity-60 text-[#0B0F0E] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#B8F34D]/10"
        >
          {isSubmitting ? (
            <>
              <span className="w-4 h-4 border-2 border-[#0B0F0E] border-t-transparent rounded-full animate-spin" />
              <span>Dispatching Note...</span>
            </>
          ) : (
            <>
              <span>Send Studio Inquiry</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

// ============================================================================
// PAGE 1: HOME PAGE
// ============================================================================

function HomePage({ onNavigate, onSelectProject, onSelectPost }) {
  return (
    <div>
      {/* 1. HERO SECTION + FLOATING ORBITAL GRAPHIC */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#121A17] border border-[#24342E]">
              <span className="w-2 h-2 rounded-full bg-[#B8F34D] animate-pulse" />
              <span className="text-xs font-mono tracking-wider text-[#D5DDD8]">
                PIXPEDAL.COM • LET'S BUILD SOMETHING GREAT 
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#F3F1EC] leading-[1.08]">
              A Creative Digital Studio for the Web, Built Around{' '}
              <span className="text-[#B8F34D]">Curiosity</span> and{' '}
              <span className="underline decoration-[#E58C4A]/70 decoration-2 underline-offset-8">
                Exploration
              </span>
              .
            </h1>

            <p className="text-base sm:text-lg text-[#A7B2AC] max-w-2xl leading-relaxed">
              Not a high-volume agency assembly line. <strong className="text-[#F3F1EC]">Pixels &amp; Pedals</strong> brings imagination, thoughtful design, and purposeful innovation together to create meaningful digital experiences, where creativity meets technology, ideas take shape, and every detail moves with intention.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="px-6 py-3.5 rounded-xl bg-[#B8F34D] hover:bg-[#c8f86d] text-[#0B0F0E] font-semibold text-sm inline-flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#B8F34D]/10"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl bg-[#131C19] hover:bg-[#1B2723] text-[#F3F1EC] border border-[#293A34] font-medium text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 text-[#E58C4A]" />
              </button>
            </div>

            {/* Studio Coordinates & Pillars Bar */}
            <div className="pt-6 max-w-full border-t border-[#1D2824]">
              <div>
                <p className="text-xs font-mono text-[#8A9791]">CORE CRAFT</p>
                <p className="text-sm font-medium text-[#F3F1EC] mt-0.5">Design • Code • Innovation</p>
              </div>
              {/* <div>
                <p className="text-xs font-mono text-[#8A9791]">PACE</p>
                <p className="text-sm font-medium text-[#F3F1EC] mt-0.5">Intentional &amp; Direct</p>
              </div> */}
              {/* <div>
                <p className="text-xs font-mono text-[#8A9791]">CADENCE</p>
                <p className="text-sm font-medium text-[#B8F34D] mt-0.5">99+ Web Vitals</p>
              </div> */}
            </div>
          </div>

          {/* Right Mouse-Reactive Orbital Centerpiece */}
          <div className="lg:col-span-5">
            <InteractiveOrbitalGraphic />
          </div>
        </div>
      </section>

      {/* 2. MOVING SERVICES TICKER */}
      <ServicesTicker />

      {/* 3. SERVICES PREVIEW (Web Design, WordPress, Laravel) */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8F34D]">
              01 // Studio Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F3F1EC] mt-2">
              Creative Thinking. Thoughtful Design. Meaningful Digital Experiences.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D6DDD9] hover:text-[#B8F34D] transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>Deep-dive into Services &amp; Process</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group rounded-3xl bg-[#101715] border border-[#212F2A] hover:border-[#395047] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#8B9891]">
                      {service.number} / {service.slug.toUpperCase()}
                    </span>
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${service.accent}14`,
                        borderColor: `${service.accent}40`
                      }}
                    >
                      <IconComponent
                        className="w-5 h-5"
                        style={{ color: service.accent }}
                      />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-[#F3F1EC] tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#A5B1AB] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#1D2A25] pt-5">
                    {service.deliverables.slice(0, 3).map((item, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#CBD3CE] flex items-start gap-2.5"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: service.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#1D2A25] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {service.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#16201D] text-[11px] font-mono text-[#95A39C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-xs font-mono uppercase tracking-wider text-[#F3F1EC] group-hover:text-[#B8F34D] inline-flex items-center gap-1 cursor-pointer"
                  >
                    Explore <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SELECTED PORTFOLIO SHOWCASE */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#1B2622]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
              02 // Selected Expeditions
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F3F1EC] mt-2">
              Crafted for curious brands &amp; enduring products.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D6DDD9] hover:text-[#B8F34D] transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>View All {PORTFOLIO_PROJECTS.length} Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PORTFOLIO_PROJECTS.slice(0, 4).map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group rounded-3xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/50 overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Generative Editorial Top Visual Banner */}
              <div
                className="relative h-52 sm:h-60 p-6 flex flex-col justify-between overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.palette[0]} 0%, ${project.palette[1]} 100%)`
                }}
              >
                {/* Decorative Grid & Telemetry Lines */}
                {/* <svg
                  viewBox="0 0 400 180"
                  className="absolute inset-0 w-full h-full opacity-35 group-hover:scale-105 transition-transform duration-500"
                >
                  <circle
                    cx="320"
                    cy="90"
                    r="85"
                    fill="none"
                    stroke={project.accent}
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="320"
                    cy="90"
                    r="50"
                    fill="none"
                    stroke={project.accent}
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 0 145 Q 90 95, 170 122 T 310 78 T 400 105"
                    fill="none"
                    stroke={project.accent}
                    strokeWidth="2"
                  />
                </svg> */}
                {/* Project Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.category}
                  </span>
                  {/* <span className="text-xs font-mono text-[#D0D8D3] bg-black/35 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    {project.secondaryTag}
                  </span> */}
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-mono text-[#B7C2BC]">{project.client}</p>
                    
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#0B0F0E]/80 border border-white/15 flex items-center justify-center text-[#F3F1EC] group-hover:bg-[#B8F34D] group-hover:text-[#0B0F0E] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-7">
                <h3 className="text-2xl font-semibold text-[#F3F1EC] mt-0.5 mb-2">
                      {project.title}
                    </h3>
                <p className="text-sm text-[#A9B5AF] leading-relaxed">
                  {project.summary}
                </p>
                {/* Technology Stack */}
                {project.stack?.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#B8F34D] mb-2 mt-3 pt-5 pb-2 border-t border-[#293A34]">
                      Technology Stack
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono
                          bg-[#18221E] border border-[#293A34] text-[#A9B5AF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {/* <div className="mt-5 pt-4 border-t border-[#1D2A25] grid grid-cols-3 gap-2">
                  {project.metrics.map((m, idx) => (
                    <div key={idx}>
                      <p className="text-sm sm:text-base font-mono font-semibold text-[#F3F1EC]">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-[#88968F]">{m.label}</p>
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BEYOND THE SCREEN — CYCLING & NATURE IDENTITY */}
      <BeyondTheScreenSection onNavigate={onNavigate} />

      {/* 6. STUDIO STORY SNIPPET + JOURNAL HIGHLIGHTS */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#1B2622]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Studio Ethos Snippet */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#101715] border border-[#23312C] p-7 sm:p-9">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
                03 // Studio Philosophy
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mt-3 leading-snug">
                Why we stay small, curious, and hands-on.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A5B1AB] leading-relaxed">
                Traditional agencies hand your vision to senior salespeople and pass the execution down a chain of stressed subcontractors. At Pixels &amp; Pedals, you collaborate directly with the craftsperson designing your system and writing your production WordPress or Laravel code.
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#A5B1AB] leading-relaxed">
                We take on a handful of expeditions at a time—giving every typography curve, database query, and micro-interaction room to breathe.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-[#1E2B26]">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8F34D] hover:text-[#d0ff7e] cursor-pointer"
              >
                <span>Read the Pixels &amp; Pedals Story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Journal Highlights (Programming, Cycling, Nature) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
                  04 // Field Notes &amp; Dispatches
                </span>
                <h3 className="text-2xl font-semibold text-[#F3F1EC] mt-1">
                  From the Journal: Code, Cycling &amp; Nature
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('journal')}
                className="text-xs font-mono uppercase tracking-wider text-[#C6CFC9] hover:text-[#B8F34D] cursor-pointer"
              >
                All Essays →
              </button>
            </div>

            <div className="space-y-4">
              {JOURNAL_POSTS.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  onClick={() => onSelectPost(post)}
                  className="group p-5 sm:p-6 rounded-2xl bg-[#101715] border border-[#202E29] hover:border-[#3A5248] transition-all cursor-pointer"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full text-[#0B0F0E]"
                      style={{ backgroundColor: post.accent }}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs font-mono text-[#8A9790]">
                      {post.date} • {post.readTime}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-[#F3F1EC] group-hover:text-[#B8F34D] transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-sm text-[#A2AEA8] mt-1.5 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING CTA BANNER */}
      <section className="py-16 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#131E1A] via-[#16231D] to-[#1D2218] border border-[#2C3F37] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#B8F34D]">
              READY TO CHART THE ROUTE?
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#F3F1EC] mt-2 tracking-tight">
              Have a thoughtful web project, WordPress publication, or Laravel platform in mind?
            </h2>
            <p className="text-[#A8B4AE] mt-3 text-sm sm:text-base">
              Share your coordinates. No pushy pitch decks—just an honest conversation about architecture, design, and scope.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-7 py-4 rounded-2xl bg-[#B8F34D] hover:bg-[#c8f86d] text-[#0B0F0E] font-semibold text-sm sm:text-base inline-flex items-center gap-2.5 shrink-0 cursor-pointer shadow-xl shadow-[#B8F34D]/10"
          >
            <span>Inquire at pixpedal.com</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 2: SERVICES PAGE (Feature #4 In-Depth)
// ============================================================================

function ServicesPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('web-design');

  const processSteps = [
    {
      step: '01',
      title: 'Reconnaissance & Route Mapping',
      desc: 'We explore your business goals, audience needs, content structure, and technical requirements, defining the project scope, technology direction, and measurable success criteria before drawing a single pixel.'
    },
    {
      step: '02',
      title: 'Editorial Direction & Interactive Prototypes',
      desc: 'We shape ideas into engaging digital experiences through thoughtful UX, creative direction, interactive prototypes, and responsive design systems, ensuring clarity, usability, and consistency before development begins.'
    },
    {
      step: '03',
      title: 'Clean-Cadence Engineering',
      desc: 'We transform approved designs and project requirements into reliable, scalable digital solutions, combining modern development practices, clean architecture, reusable components, seamless integrations, and structured, version-controlled engineering.'
    },
    {
      step: '04',
      title: 'Summit Check, Launch & Stewardship',
      desc: 'We refine every detail through comprehensive testing, performance optimization, technical SEO, and quality assurance, ensuring a smooth production launch, seamless handover, and reliable ongoing maintenance and technical support.'
    }
  ];

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8F34D]">
          /services // DEVELOPMENT &amp; DESIGN CRAFT
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
          Web craftsmanship engineered for longevity, speed, and human delight.
        </h1>
        <p className="mt-5 text-base sm:text-lg text-[#A6B2AC] leading-relaxed">
          We bring together thoughtful digital design, modern web development, frontend and backend engineering, performance optimization, and ongoing technical support. From intuitive interfaces and custom web applications to search visibility and long-term maintenance, we build complete digital solutions using the right technologies and approaches for every project.
        </p>
      </div>

      {/* Interactive Scope Switcher */}
      <div className="flex flex-wrap gap-2.5 border-b border-[#1E2B26] pb-6">
        {SERVICES_DATA.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveTab(s.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
              activeTab === s.id
                ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold'
                : 'bg-[#101715] text-[#C7D0CA] border-[#23322C] hover:border-[#3C534A]'
            }`}
          >
            {s.number}. {s.slug}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setActiveTab('all')}
          className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'bg-[#E58C4A] text-[#0B0F0E] border-[#E58C4A] font-semibold'
              : 'bg-[#101715] text-[#C7D0CA] border-[#23322C] hover:border-[#3C534A]'
          }`}
        >
          Explore All Services
        </button>
      </div>

      {/* Detailed Service Cards */}
      <div className="space-y-8">
        {SERVICES_DATA.filter((s) => activeTab === 'all' || s.id === activeTab).map(
          (service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="rounded-3xl bg-[#101715] border border-[#24332E] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10"
              >
                <div className="lg:col-span-5 space-y-5">
                  <div className="inline-flex items-center gap-3">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                      style={{ backgroundColor: service.accent }}
                    >
                      PILLAR {service.number}
                    </span>
                    <span className="text-xs font-mono text-[#94A19A]">
                      {service.slug}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon className="w-7 h-7 shrink-0" style={{ color: service.accent }} />
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC]">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-sm font-mono text-[#D2DAD5]">{service.tagline}</p>
                  <p className="text-sm sm:text-base text-[#A5B1AB] leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#0C110F] border border-[#1E2B26]">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C9992]">
                      BEST SUITED FOR
                    </span>
                    <p className="text-xs sm:text-sm text-[#D6DDD9] mt-1">
                      {service.idealFor}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-[#94A19A] mb-4">
                      Key Deliverables &amp; Architecture
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {service.deliverables.map((del, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl bg-[#0C1210] border border-[#1D2A25] flex items-center gap-3"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: service.accent }}
                          />
                          <span className="text-sm text-[#E0E5E1]">{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#1E2B26] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-[#8A9790] mr-1">STACK:</span>
                      {service.stack.map((st) => (
                        <span
                          key={st}
                          className="px-2.5 py-1 rounded-lg bg-[#16211D] border border-[#273832] text-xs font-mono text-[#C8D1CC]"
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="px-5 py-2.5 rounded-xl bg-[#B8F34D] text-[#0B0F0E] text-xs sm:text-sm font-semibold hover:bg-[#c9f871] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      Scope a {service.slug} Project <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* How We Work Process Timeline */}
      <div className="pt-8">
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
            EXPEDITION CADENCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mt-2">
            How a project moves from trailhead to launch
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((p) => (
            <div
              key={p.step}
              className="rounded-2xl bg-[#101715] border border-[#212F2A] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-mono font-bold text-[#B8F34D]">
                  {p.step}
                </span>
                <h3 className="text-lg font-semibold text-[#F3F1EC] mt-3">
                  {p.title}
                </h3>
                <p className="text-sm text-[#A2AEA8] mt-2 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 3: PORTFOLIO PAGE (Feature #5 Filterable Showcase)
// ============================================================================

function PortfolioPage({ onSelectProject, onNavigate }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Design', 'WordPress', 'Laravel'];

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
            /portfolio // SELECTED STUDIO ARCHIVE
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
            Digital products &amp; publications built to go the distance.
          </h1>
          <p className="mt-4 text-base text-[#A5B1AB]">
            Click any project card to inspect its architectural challenge, engineering stack, and live impact telemetry.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono border transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold'
                  : 'bg-[#101715] text-[#C4CDC7] border-[#22312B] hover:border-[#395047]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group rounded-3xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/60 overflow-hidden transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div
                className="h-44 p-5 flex flex-col justify-between relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.palette[0]} 0%, ${project.palette[1]} 100%)`
                }}
              >
                <div className="flex items-center justify-between relative z-10">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-[#C8D1CC]">
                    {project.year}
                  </span>
                </div>

                <div className="relative z-10">
                  <span className="text-[11px] font-mono text-[#B2BEB8]">
                    {project.secondaryTag}
                  </span>
                  <h2 className="text-xl font-semibold text-[#F3F1EC] group-hover:text-[#B8F34D] transition-colors">
                    {project.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-[#A5B1AB] leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-4 border-t border-[#1C2924] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#88958E]">
                  {/* {project.metrics[0].label} */}
                </span>
                <p
                  className="text-sm font-mono font-bold"
                  style={{ color: project.accent }}
                >
                  {/* {project.metrics[0].value} */}
                </p>
              </div>
              <span className="text-xs font-mono text-[#D6DDD9] group-hover:text-[#B8F34D] inline-flex items-center gap-1">
                Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Inquiry Prompt */}
      <div className="rounded-3xl bg-[#101715] border border-[#23322C] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-semibold text-[#F3F1EC]">
            Want to see private Laravel repositories or custom WordPress block demos?
          </h3>
          <p className="text-sm text-[#9FA9A3] mt-1">
            We gladly walk prospective partners through live editor experiences on a quick call.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 rounded-xl bg-[#B8F34D] text-[#0B0F0E] text-sm font-semibold hover:bg-[#c8f76e] shrink-0 cursor-pointer"
        >
          Request a Walkthrough
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 4: JOURNAL PAGE (Feature #8 Programming, Cycling, Nature)
// ============================================================================

function JournalPage({ onSelectPost }) {
  const [topic, setTopic] = useState('All');
  const topics = [
    { label: 'All', icon: BookOpen },
    { label: 'Programming', icon: Terminal },
    { label: 'Cycling', icon: Bike },
    { label: 'Nature', icon: Trees }
  ];

  const visiblePosts =
    topic === 'All'
      ? JOURNAL_POSTS
      : JOURNAL_POSTS.filter((p) => p.category === topic);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="max-w-3xl">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
          /journal // PROGRAMMING, CYCLING &amp; NATURE
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
          Field notes from the code editor and the open trail.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#A5B1AB] leading-relaxed">
          An ongoing logbook exploring clean Laravel &amp; WordPress architecture, long-distance gravel rides, and lessons in visual calm borrowed from the natural world.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2.5 border-b border-[#1E2B26] pb-6">
        {topics.map(({ label, icon: Icon }) => {
          const active = topic === label;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setTopic(label)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono inline-flex items-center gap-2 border transition-all cursor-pointer ${
                active
                  ? 'bg-[#B8F34D] text-[#0B0F0E] border-[#B8F34D] font-semibold'
                  : 'bg-[#101715] text-[#C8D1CC] border-[#23322C] hover:border-[#395047]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Articles List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            onClick={() => onSelectPost(post)}
            className="group rounded-3xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/60 p-7 sm:p-8 flex flex-col justify-between transition-all cursor-pointer"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                  style={{ backgroundColor: post.accent }}
                >
                  {post.category}
                </span>
                <span className="text-xs font-mono text-[#8B9891]">
                  {post.date} • {post.readTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-[#F3F1EC] group-hover:text-[#B8F34D] transition-colors leading-snug">
                {post.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-[#A4B0AA] leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#1D2A25] flex items-center justify-between">
              <span className="text-xs font-mono text-[#87958E] truncate max-w-[65%]">
                {post.location}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-[#F3F1EC] group-hover:text-[#B8F34D] inline-flex items-center gap-1">
                Read Essay <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 5: ABOUT PAGE (Feature #7 About the Studio)
// ============================================================================

function AboutPage({ onNavigate }) {
  const values = [
    {
      icon: Compass,
      title: 'Curiosity Before Templates',
      accent: '#B8F34D',
      desc: 'Every client problem has its own terrain. We ask deeper questions first instead of forcing your story into last month’s layout.'
    },
    {
      icon: Gauge,
      title: 'Endurance Over Burnout Sprints',
      accent: '#E58C4A',
      desc: 'Long-distance cyclists know smooth, consistent output beats erratic sprinting. Our codebases are documented, testable, and maintainable years later.'
    },
    {
      icon: Trees,
      title: 'Calm, Honest Digital Spaces',
      accent: '#6EE7B7',
      desc: 'No manipulative pop-ups, bloated trackers, or visual clutter. We respect your visitors’ attention and device battery.'
    },
    {
      icon: ShieldCheck,
      title: 'Direct Craftsperson Partnership',
      accent: '#38BDF8',
      desc: 'Zero account-manager telephone games. You speak directly with the studio builder shaping your design, WordPress theme, or Laravel app.'
    }
  ];

  const pairings = [
    { left: 'Primary Backend', right: 'Laravel 11 & Modern PHP 8.3' },
    { left: 'Editorial CMS', right: 'Custom Block-Native & Headless WordPress' },
    { left: 'Frontend & Motion', right: 'Next.js, React, Tailwind & Crisp SVG' },
    { left: 'Dawn Ride Setup', right: 'Steel Gravel Frame • 42c Tubeless Tires' },
    { left: 'Navigation & Logs', right: 'GPX Elevation Telemetry & Field Sketchbook' },
    { left: 'Fuel of Choice', right: 'Light-Roast Pour Over & Post-Ride Dates' }
  ];

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      {/* Intro Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8F34D]">
            /about // THE PIXELS &amp; PEDALS STORY
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] leading-[1.1]">
            Not an agency factory. An independent digital studio shaped by curiosity and the outdoors.
          </h1>
          <div className="space-y-4 text-base text-[#A8B4AE] leading-relaxed">
            <p>
              <strong className="text-[#F3F1EC]">Pixels &amp; Pedals (`pixpedal.com`)</strong> grew out of a simple realization: the best web engineering and visual thinking happen when craft isn&apos;t severed from real-world exploration.
            </p>
            <p>
              After years of watching traditional agencies prioritize billable headcount over code quality—shipping fragile WordPress sites weighed down by thirty plugins or over-engineered apps that lacked soul—we charted a quieter, more intentional route.
            </p>
            <p>
              Here, <strong className="text-[#B8F34D]">Pixels</strong> represent precision digital architecture: accessible typography, responsive interfaces, custom Gutenberg publishing, and resilient Laravel applications. <strong className="text-[#E58C4A]">Pedals</strong> represent the endurance mindset learned on two wheels: patience on steep climbs, lightweight minimalism, and staying endlessly curious about what lies around the next bend.
            </p>
          </div>
        </div>

        {/* Studio Spec & Pairing Card */}
        <div className="lg:col-span-5 rounded-3xl bg-[#101715] border border-[#24332E] p-7 sm:p-8">
          <div className="flex items-center justify-between pb-4 border-b border-[#1E2B26]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E58C4A]">
              STUDIO KIT // STACK &amp; SADDLE
            </span>
            <Sparkles className="w-4 h-4 text-[#B8F34D]" />
          </div>
          <div className="divide-y divide-[#1C2824] mt-2">
            {pairings.map((row) => (
              <div key={row.left} className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#8D9B94]">{row.left}</span>
                <span className="text-xs sm:text-sm font-medium text-[#F3F1EC] text-right">
                  {row.right}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
            GUIDING PRINCIPLES
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mt-2">
            Why cycling &amp; nature make us sharper builders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-3xl bg-[#101715] border border-[#22302B] p-7 flex items-start gap-5"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: `${v.accent}15`,
                    borderColor: `${v.accent}40`
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: v.accent }} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#F3F1EC]">{v.title}</h3>
                  <p className="text-sm text-[#A3AFA9] mt-2 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reuse Interactive Beyond The Screen Telemetry */}
      <BeyondTheScreenSection />

      {/* CTA */}
      <div className="text-center max-w-2xl mx-auto pt-4">
        <h3 className="text-2xl sm:text-3xl font-semibold text-[#F3F1EC]">
          Resonate with how we work?
        </h3>
        <p className="text-sm sm:text-base text-[#A3AFA9] mt-2">
          Whether you&apos;re launching a new flagship or refactoring an existing platform, let&apos;s explore it together.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="mt-6 px-7 py-3.5 rounded-xl bg-[#B8F34D] text-[#0B0F0E] font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#c8f76e] cursor-pointer"
        >
          <span>Start a Project Conversation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 6: CONTACT PAGE (Feature #9 Client Inquiries)
// ============================================================================

function ContactPage() {
  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Studio Coordinates & Availability */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8F34D]">
              /contact // CLIENT INQUIRIES
            </span>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#F3F1EC] mt-3 leading-[1.1]">
              Let&apos;s map out what you&apos;re building next.
            </h1>
            <p className="mt-4 text-base text-[#A5B1AB] leading-relaxed">
              Tell us about your vision, timeline, and where you need a thoughtful partner across Web Design, WordPress, or Laravel.
            </p>
          </div>

          {/* Live Availability Card */}
          <div className="rounded-2xl bg-[#101715] border border-[#24342E] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8F34D] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#B8F34D]">
                CURRENT AVAILABILITY: OPEN FOR NEW PROJECTS
              </span>
            </div>
            <p className="text-sm text-[#C6CFC9] leading-relaxed">
              Currently booking 1–2 dedicated studio partnerships. Typical response window is under 24 hours (Monday–Friday).
            </p>
          </div>

          {/* Direct Contact Details */}
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#121A17] border border-[#22312B] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#B8F34D]" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#8C9992]">DIRECT STUDIO EMAIL</p>
                <p className="text-sm sm:text-base font-medium text-[#F3F1EC]">
                  hello@pixpedal.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#121A17] border border-[#22312B] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 text-[#E58C4A]" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#8C9992]">WEB BASECAMP</p>
                <p className="text-sm sm:text-base font-medium text-[#F3F1EC]">
                  pixpedal.com • Working Worldwide (UTC+6 / Remote-First)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#121A17] border border-[#22312B] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#6EE7B7]" />
              </div>
              <div>
                <p className="text-xs font-mono text-[#8C9992]">STUDIO RHYTHM</p>
                <p className="text-sm text-[#A9B5AF]">
                  05:30 – 07:30 Dawn Ride • 09:00 – 18:00 Deep Design &amp; Engineering
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Validated Inquiry Form */}
        <div className="lg:col-span-7">
          <ValidatedContactForm />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APP SHELL WITH NEXT.JS-STYLE NAVIGATION & RESPONSIVE MOBILE DRAWER (#10)
// ============================================================================

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  const navItems = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'services', label: 'Services', path: '/services' },
    { id: 'portfolio', label: 'Portfolio', path: '/portfolio' },
    { id: 'journal', label: 'Journal', path: '/journal' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'contact', label: 'Contact', path: '/contact' }
  ];

  // Navigate between menu pages and add each page to browser history.
  const navigateTo = (pageId) => {
    const target = navItems.find((item) => item.id === pageId);

    if (!target) return;

    setMobileMenuOpen(false);

    if (pageId === currentPage) return;

    window.history.pushState({ page: pageId }, '', target.path);
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keep the custom page state synchronized with browser Back / Forward.
  useEffect(() => {
    const initialPage =
      navItems.find((item) => item.path === window.location.pathname) || navItems[0];

    window.history.replaceState(
      { ...window.history.state, page: initialPage.id },
      '',
      initialPage.path
    );
    setCurrentPage(initialPage.id);

    const handlePopState = (event) => {
      const pageFromState = event.state?.page;
      const pageFromPath = navItems.find(
        (item) => item.path === window.location.pathname
      )?.id;
      const nextPage = pageFromState || pageFromPath || 'home';

      setCurrentPage(nextPage);
      setMobileMenuOpen(false);
      setSelectedProject(null);
      setSelectedPost(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Lock background scroll when mobile menu or modal is open
  useEffect(() => {
    if (mobileMenuOpen || selectedProject || selectedPost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, selectedProject, selectedPost]);

  const activeRouteObj = navItems.find((n) => n.id === currentPage) || navItems[0];

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#F3F1EC] selection:bg-[#B8F34D] selection:text-[#0B0F0E] flex flex-col">
      {/* Custom Preloader */}
      {loading && <StudioPreloader onComplete={() => setLoading(false)} />}

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0B0F0E]/85 border-b border-[#1A2521]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4 py-3.5">
          {/* Brand Logo + Live Next.js Route Indicator */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 group cursor-pointer text-left"
            >
              {/* Emblem Mark */}
              <div className="w-10 h-10 rounded-xl bg-[#131C19] border border-[#283933] group-hover:border-[#B8F34D] flex items-center justify-center transition-colors relative">
                <Bike className="w-4 h-4 text-[#B8F34D]" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-[2px] bg-[#E58C4A]" />
              </div>
              <div>
                <span className="text-base sm:text-lg font-semibold tracking-tight text-[#F3F1EC] block leading-none">
                  Pixels <span className="text-[#B8F34D]">&amp;</span> Pedals
                </span>
                <span className="text-[11px] font-mono text-[#8A9891] hidden sm:inline-block mt-1">
                  pixpedal.com
                  <span className="text-[#B8F34D]">{activeRouteObj.path}</span>
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#111816] border border-[#1E2B26] rounded-2xl p-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`px-4 py-2 rounded-xl text-xs lg:text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1D2A25] text-[#B8F34D] shadow-sm'
                      : 'text-[#B9C3BD] hover:text-[#F3F1EC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Quick Inquiry CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#B8F34D] hover:bg-[#c8f86e] text-[#0B0F0E] font-semibold text-xs lg:text-sm transition-all cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle Button (#10) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-xl bg-[#131C19] border border-[#273832] text-[#F3F1EC] hover:border-[#B8F34D] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Animated Mobile Navigation Drawer (Feature #10) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col bg-[#0B0F0E]/98 backdrop-blur-xl px-6 py-6 overflow-y-auto">
          <div className="flex items-center justify-between pb-6 border-b border-[#1D2A25]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#131C19] border border-[#B8F34D]/50 flex items-center justify-center">
                <Bike className="w-4 h-4 text-[#B8F34D]" />
              </div>
              <span className="font-semibold text-[#F3F1EC]">
                Pixels <span className="text-[#B8F34D]">&amp;</span> Pedals
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-[#151F1C] border border-[#283933] text-[#F3F1EC] cursor-pointer"
              aria-label="Close mobile menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 flex-1 flex flex-col justify-between">
            <nav className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#88968F] mb-3">
                STUDIO NAVIGATION // PIXPEDAL.COM
              </p>
              {navItems.map((item, index) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#17231E] border-[#B8F34D]/60 text-[#B8F34D]'
                        : 'bg-[#101715] border-[#1E2B26] text-[#F3F1EC]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#7F8E87]">
                        0{index + 1}
                      </span>
                      <span className="text-lg font-medium">{item.label}</span>
                    </div>
                    <span className="text-xs font-mono text-[#8A9891]">{item.path}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-[#1D2A25] space-y-4">
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="w-full py-4 rounded-2xl bg-[#B8F34D] text-[#0B0F0E] font-semibold text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start a Studio Inquiry</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-between text-xs font-mono text-[#94A29B] pt-2">
                <span>hello@pixpedal.com</span>
                <div className="flex items-center gap-4">
                  <a
                    href="#github"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('portfolio');
                    }}
                    className="hover:text-[#B8F34D]"
                  >
                    GitHub
                  </a>
                  <a
                    href="#strava"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('about');
                    }}
                    className="hover:text-[#E58C4A]"
                  >
                    Strava
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Dynamic Next.js-Style Route Viewport */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProject={setSelectedProject}
            onSelectPost={setSelectedPost}
          />
        )}
        {currentPage === 'services' && <ServicesPage onNavigate={navigateTo} />}
        {currentPage === 'portfolio' && (
          <PortfolioPage
            onSelectProject={setSelectedProject}
            onNavigate={navigateTo}
          />
        )}
        {currentPage === 'journal' && (
          <JournalPage onSelectPost={setSelectedPost} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Studio Editorial Footer */}
      <footer className="border-t border-[#1A2521] bg-[#080C0B] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#18221F]">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#131C19] border border-[#293B35] flex items-center justify-center">
                  <Bike className="w-4 h-4 text-[#B8F34D]" />
                </div>
                <span className="text-lg font-semibold text-[#F3F1EC]">
                  Pixels <span className="text-[#B8F34D]">&amp;</span> Pedals
                </span>
              </div>
              <p className="text-sm text-[#9AA69F] max-w-sm leading-relaxed">
                A Creative Digital Studio Building Thoughtful Digital Experiences. Designing expressive interfaces, developing scalable web applications, and crafting digital solutions that bring ideas to life.
              </p>
              <p className="text-xs font-mono text-[#B8F34D]">
                pixpedal.com // hello@pixpedal.com
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-mono uppercase tracking-widest text-[#7E8C85] mb-3">
                Routes
              </p>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className="block text-sm text-[#B7C2BC] hover:text-[#B8F34D] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#7E8C85] mb-3">
                Disciplines &amp; Trailheads
              </p>
              <p className="text-sm text-[#B7C2BC]">Digital Product &amp; Interface Design</p>
              <p className="text-sm text-[#B7C2BC]">Web Development &amp; Engineering</p>
              <p className="text-sm text-[#B7C2BC]">Custom Digital Solutions &amp; Integrations</p>
              <div className="pt-3 flex items-center gap-3 text-xs font-mono text-[#8B9891]">
                <span className="px-2.5 py-1 rounded-md bg-[#111916] border border-[#1F2D28]">
                  GitHub
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#111916] border border-[#1F2D28]">
                  Strava Club
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#111916] border border-[#1F2D28]">
                  RSS
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#7C8A83]">
            <p>© {new Date().getFullYear()} Pixels &amp; Pedals Studio (pixpedal.com). All rights reserved.</p>
            <p>Built with curiosity, thoughtful design &amp; purposeful engineering.</p>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={() => navigateTo('contact')}
      />

      {/* Full Journal Article Reader Modal */}
      <ArticleReaderModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}