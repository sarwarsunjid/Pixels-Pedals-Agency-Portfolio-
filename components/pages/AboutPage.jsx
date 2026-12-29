'use client';

import { BeyondTheScreenSection } from '@/components/shared/portfolio-shared';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Compass,
  Gauge,
  Trees,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Workflow,
  Lightbulb,
  Terminal,
  Database,
  Palette,
  Globe2,
  Bike,
  Search,
  MoveUpRight
} from 'lucide-react';

function AboutPage({ onNavigate } = {}) {
  const router = useRouter();

  const navigate =
    onNavigate || ((page) => router.push({ contact: '/contact' }[page] || '/'));

  // What Drives Us
  const values = [
    {
      number: '01',
      icon: Compass,
      title: 'Curiosity Without Limits',
      accent: '#B8F34D',
      description:
        'We question assumptions, explore new possibilities, and approach every challenge with an open mind. Curiosity keeps our ideas fresh and our solutions thoughtful.'
    },
    {
      number: '02',
      icon: Sparkles,
      title: 'Craftsmanship in Every Detail',
      accent: '#E58C4A',
      description:
        'Good engineering is more than making things work. We care about the details, from clean interfaces and thoughtful interactions to maintainable code.'
    },
    {
      number: '03',
      icon: Gauge,
      title: 'Progress Through Endurance',
      accent: '#6EE7B7',
      description:
        'We believe meaningful progress comes from consistency. Like a long-distance ride, building great digital products requires patience, discipline, and direction.'
    }
  ];

  // Static Technology Directory
  const technologies = [
    {
      number: '01',
      icon: Code2,
      title: 'Backend Engineering',
      description: 'Server-side development, business logic and application architecture.',
      items: ['PHP', 'Laravel', 'Python', 'Django', 'Node.js', 'Express']
    },
    {
      number: '02',
      icon: Layers3,
      title: 'Frontend Technologies',
      description: 'Modern interfaces, responsive layouts and interactive experiences.',
      items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Bootstrap', 'Tailwind CSS']
    },
    {
      number: '03',
      icon: Globe2,
      title: 'CMS & Digital Platforms',
      description: 'Flexible content management and scalable publishing ecosystems.',
      items: ['WordPress', 'Elementor', 'WooCommerce', 'Gutenberg', 'Headless WordPress']
    },
    {
      number: '04',
      icon: Database,
      title: 'Data & Infrastructure',
      description: 'Structured data, development workflows and deployment environments.',
      items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Git', 'GitHub', 'Docker', 'Linux']
    },
    {
      number: '05',
      icon: Palette,
      title: 'Design & Creative Tools',
      description: 'Visual exploration, interface planning and digital craftsmanship.',
      items: ['Figma', 'Photoshop', 'Illustrator', 'UI/UX Design', 'SVG Animation']
    },
    {
      number: '06',
      icon: Terminal,
      title: 'Performance & Quality',
      description: 'Testing, optimization, technical SEO and reliable digital experiences.',
      items: ['Core Web Vitals', 'Google Lighthouse', 'PageSpeed Insights', 'Technical SEO', 'Accessibility', 'Chrome DevTools']
    }
  ];

  // How We Think
  const principles = [
    {
      number: '01',
      title: 'Understand Before Building',
      description:
        'We start by understanding the problem, the people using the product, and the outcome that actually matters.',
      icon: Search
    },
    {
      number: '02',
      title: 'Keep Architecture Intentional',
      description:
        'We prefer structured, reusable and maintainable systems over unnecessary complexity and shortcuts.',
      icon: Workflow
    },
    {
      number: '03',
      title: 'Performance Is Part of Design',
      description:
        'A beautiful interface should also be fast, accessible, responsive and comfortable to use.',
      icon: Gauge
    },
    {
      number: '04',
      title: 'Build for the Long Run',
      description:
        'We think beyond launch day, creating digital products that can evolve as businesses and technology change.',
      icon: ShieldCheck
    }
  ];

  return (
    <main className="bg-[#0B100E] text-[#F3F1EC] overflow-hidden">

      {/* 01 — OUR STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-20 md:pb-28">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          <div className="lg:col-span-8 space-y-7">

            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B8F34D]">
              01 // THE PIXELS & PEDALS STORY
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.08]">
              Independent by Nature.
              <span className="block text-[#B8F34D]">
                Curious by Design.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#A8B4AE] leading-relaxed max-w-3xl">
              Pixels & Pedals is an independent creative digital studio where
              imagination meets purposeful engineering. We believe meaningful
              digital experiences begin with curiosity, thoughtful decisions,
              and a genuine passion for building things well.
            </p>

            <div className="space-y-4 text-sm md:text-base text-[#8F9D95] leading-relaxed max-w-3xl">

              <p>
                <strong className="text-[#F3F1EC]">Pixels</strong> represent
                our appreciation for creativity, visual design, modern
                technology, and the precision behind every digital experience.
              </p>

              <p>
                <strong className="text-[#E58C4A]">Pedals</strong> represent
                something equally important: the mindset of exploration,
                endurance, independence, and the freedom to discover new
                possibilities.
              </p>

              <p>
                Together, they define how we approach our work — combining
                creative thinking with practical engineering to build
                thoughtful, purposeful digital products.
              </p>

            </div>

            <div className="flex flex-wrap gap-4 pt-3">

              <button
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#B8F34D] text-[#0B100E] text-sm font-semibold hover:bg-[#C9F779] transition-colors"
              >
                Let's Start a Conversation
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('work')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#2A3831] text-[#D6DDD8] text-sm font-medium hover:border-[#B8F34D] transition-colors"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </div>

          {/* Story Visual */}
          <div className="lg:col-span-4">

            <div className="relative rounded-[2rem] border border-[#29372F] bg-[#101815] p-7 md:p-9 overflow-hidden">

              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#B8F34D]/5 blur-3xl rounded-full" />

              <div className="relative">

                <div className="flex justify-between items-center border-b border-[#26332C] pb-5">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#8D9B94]">
                    STUDIO IDENTITY
                  </span>
                  <Sparkles className="w-4 h-4 text-[#B8F34D]" />
                </div>

                <div className="py-12 space-y-8">

                  <div>
                    <span className="text-xs font-mono text-[#B8F34D]">
                      THE CREATIVE SIDE
                    </span>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-5xl font-semibold tracking-tighter">
                        P
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold">Pixels</h3>
                        <p className="text-xs text-[#829088] mt-1">
                          Design. Creativity. Innovation.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-[#26332C]" />

                  <div>
                    <span className="text-xs font-mono text-[#E58C4A]">
                      THE EXPLORER'S SIDE
                    </span>
                    <div className="flex items-center gap-4 mt-3">
                      <Bike className="w-12 h-12 text-[#E58C4A]" />
                      <div>
                        <h3 className="text-xl font-semibold">Pedals</h3>
                        <p className="text-xs text-[#829088] mt-1">
                          Curiosity. Endurance. Exploration.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="border-t border-[#26332C] pt-5">
                  <p className="text-xs font-mono text-[#829088] leading-relaxed">
                    TWO DIFFERENT PERSPECTIVES.
                    <span className="block text-[#F3F1EC] mt-1">
                      ONE CREATIVE MINDSET.
                    </span>
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </section>


      {/* 02 — WHAT DRIVES US */}
      <section className="border-y border-[#202C25] bg-[#0E1511]">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">

          <div className="max-w-3xl mb-14">

            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
              02 // WHAT DRIVES US
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-tight">
              More Than Code.
              <span className="text-[#B8F34D]"> A Way of Thinking.</span>
            </h2>

            <p className="text-sm md:text-base text-[#8F9D95] mt-5 leading-relaxed">
              Our work is shaped by more than technology. These are the
              principles that influence how we explore, create, and solve
              problems.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.number}
                  className="group relative bg-[#121B16] border border-[#26352C] rounded-2xl p-7 md:p-8 hover:border-[#586C48] transition-colors"
                >

                  <div className="flex items-center justify-between mb-12">

                    <span className="text-xs font-mono text-[#78877E]">
                      {value.number} / PRINCIPLE
                    </span>

                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        color: value.accent,
                        borderColor: `${value.accent}40`,
                        backgroundColor: `${value.accent}10`
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                  </div>

                  <h3 className="text-xl font-semibold leading-snug">
                    {value.title}
                  </h3>

                  <p className="text-sm text-[#91A097] mt-4 leading-relaxed">
                    {value.description}
                  </p>

                  <div
                    className="h-0.5 w-10 mt-8 group-hover:w-20 transition-all duration-300"
                    style={{ backgroundColor: value.accent }}
                  />

                </div>
              );
            })}

          </div>

        </div>
      </section>


      {/* 03 — OUR TECHNOLOGY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">

          <div className="lg:col-span-7">

            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8F34D]">
              03 // OUR TECHNOLOGY
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-tight">
              The Tools Behind
              <span className="block text-[#B8F34D]">
                Thoughtful Engineering.
              </span>
            </h2>

          </div>

          <div className="lg:col-span-5 flex items-end">

            <p className="text-sm md:text-base text-[#8F9D95] leading-relaxed">
              Technology is a means to an end, not the destination. We explore
              and work with a broad ecosystem of tools, frameworks, and
              platforms to build reliable digital experiences.
            </p>

          </div>

        </div>

        {/* Technology Directory */}

        <div className="border-t border-[#29362F]">

          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 py-8 md:py-9 border-b border-[#29362F] group"
              >

                <div className="lg:col-span-4">

                  <div className="flex items-center gap-4">

                    <span className="text-xs font-mono text-[#B8F34D]">
                      {tech.number}
                    </span>

                    <Icon className="w-5 h-5 text-[#E58C4A]" />

                    <h3 className="text-lg font-semibold">
                      {tech.title}
                    </h3>

                  </div>

                  <p className="text-xs text-[#78877E] mt-3 ml-9 leading-relaxed max-w-sm">
                    {tech.description}
                  </p>

                </div>

                <div className="lg:col-span-8 flex flex-wrap gap-2 content-start">

                  {tech.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-2 rounded-lg border border-[#2A3830] bg-[#101713] text-xs sm:text-sm text-[#BAC5BE] hover:text-[#B8F34D] hover:border-[#647A4D] transition-colors"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>
            );
          })}

        </div>

        <div className="flex items-center gap-3 mt-7">

          <span className="w-2 h-2 rounded-full bg-[#B8F34D]" />

          <p className="text-xs font-mono text-[#829088]">
            ALWAYS LEARNING. ALWAYS EXPLORING. NEVER LIMITED TO ONE STACK.
          </p>

        </div>

      </section>


      {/* 04 — HOW WE THINK */}
      <section className="bg-[#101814] border-y border-[#26352C]">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            <div className="lg:col-span-5">

              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E58C4A]">
                04 // HOW WE THINK
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-tight">
                Thoughtful Decisions.
                <span className="block text-[#B8F34D]">
                  Better Digital Products.
                </span>
              </h2>

              <p className="text-sm md:text-base text-[#91A097] leading-relaxed mt-6 max-w-md">
                We don't believe in adding complexity just to make something
                look advanced. Our approach is grounded in clarity, structure,
                and decisions that make sense over time.
              </p>

              <div className="mt-10 p-6 rounded-2xl border border-[#304036] bg-[#0C120F]">

                <Lightbulb className="w-6 h-6 text-[#B8F34D] mb-4" />

                <p className="text-base font-medium leading-relaxed">
                  "The best solution isn't necessarily the most complicated.
                  It's the one that solves the right problem beautifully."
                </p>

                <span className="block text-[10px] font-mono text-[#7F8D84] mt-4 tracking-widest">
                  THE PIXELS & PEDALS MINDSET
                </span>

              </div>

            </div>

            <div className="lg:col-span-7">

              <div className="divide-y divide-[#29372F]">

                {principles.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.number}
                      className="group py-7 flex gap-5 md:gap-7"
                    >

                      <span className="text-xs font-mono text-[#B8F34D] pt-1">
                        {item.number}
                      </span>

                      <div className="flex-1">

                        <div className="flex items-center justify-between gap-4">

                          <h3 className="text-lg md:text-xl font-semibold group-hover:text-[#B8F34D] transition-colors">
                            {item.title}
                          </h3>

                          <Icon className="w-5 h-5 text-[#829088] shrink-0 group-hover:text-[#B8F34D] transition-colors" />

                        </div>

                        <p className="text-sm text-[#8F9D95] leading-relaxed mt-3 max-w-xl">
                          {item.description}
                        </p>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* 05 — BEYOND THE SCREEN */}
      {/* <section className="py-8 md:py-12">
        <BeyondTheScreenSection />
      </section> */}


      {/* 06 — OUR PERSPECTIVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-6">

            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#6EE7B7]">
              06 // OUR PERSPECTIVE
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-4 leading-tight">
              Technology Should
              <span className="block text-[#B8F34D]">
                Move Things Forward.
              </span>
            </h2>

            <p className="text-sm md:text-base text-[#A0ADA5] mt-6 leading-relaxed max-w-xl">
              We see the web as more than a collection of pages, platforms,
              and applications. It's a space where ideas become useful tools,
              businesses find new opportunities, and people connect with
              meaningful experiences.
            </p>

            <p className="text-sm md:text-base text-[#A0ADA5] mt-4 leading-relaxed max-w-xl">
              That's why we value purposeful design, thoughtful architecture,
              responsible technology choices, and genuine collaboration.
              Every project should have a reason to exist and room to grow.
            </p>

          </div>

          {/* Perspective Visual */}
          <div className="lg:col-span-6">

            <div className="relative rounded-3xl overflow-hidden bg-[#121C16] border border-[#2A3930] p-8 md:p-10">

              <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-[#6EE7B7]/5 blur-3xl" />

              <div className="relative">

                <span className="text-[10px] font-mono tracking-[0.2em] text-[#829088]">
                  BEYOND THE BUILD
                </span>

                <div className="space-y-8 mt-10">

                  {[
                    ['01', 'Purpose over trends', 'Technology should serve a real need.'],
                    ['02', 'Clarity over complexity', 'Simple systems are easier to understand and evolve.'],
                    ['03', 'People over pixels', 'Every digital experience starts with people.'],
                    ['04', 'Progress over perfection', 'Keep learning, refining, and moving forward.']
                  ].map(([number, title, description]) => (
                    <div key={number} className="flex gap-5 items-start">

                      <span className="text-xs font-mono text-[#B8F34D] pt-1">
                        {number}
                      </span>

                      <div>
                        <h3 className="text-base font-semibold">
                          {title}
                        </h3>
                        <p className="text-xs text-[#8F9D95] mt-1 leading-relaxed">
                          {description}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>

                <div className="border-t border-[#2A3930] mt-10 pt-6 flex justify-between items-center">

                  <span className="text-[10px] font-mono tracking-widest text-[#829088]">
                    THINK. CREATE. EXPLORE.
                  </span>

                  <MoveUpRight className="w-5 h-5 text-[#B8F34D]" />

                </div>

              </div>
            </div>

          </div>

        </div>

      </section>


      {/* 07 — FINAL CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 md:pb-28">

        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[2rem] border border-[#34432F] bg-[#111A14] px-7 py-16 md:px-16 md:py-20 text-center">

          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#B8F34D]/10 blur-[100px] rounded-full" />

          <div className="relative max-w-3xl mx-auto">

            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#B8F34D]">
              07 // READY TO EXPLORE WHAT'S NEXT?
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight mt-6 leading-tight">
              Let's Build Something
              <span className="block text-[#B8F34D]">
                Meaningful.
              </span>
            </h2>

            <p className="text-sm md:text-base text-[#A0ADA5] leading-relaxed mt-6 max-w-2xl mx-auto">
              Have an idea, a digital product, or a challenge worth solving?
              We'd love to hear about it. Let's explore the possibilities and
              find a thoughtful way forward.
            </p>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className="mt-9 inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#B8F34D] text-[#0B100E] font-semibold text-sm hover:bg-[#C9F779] transition-colors"
            >
              Start a Project Conversation
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] font-mono tracking-[0.2em] text-[#718076] mt-8">
              PIXELS & PEDALS • INDEPENDENT BY NATURE
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default AboutPage;
