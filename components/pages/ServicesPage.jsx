'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Compass, Code2, Bike, Trees, ArrowUpRight, ArrowRight, Sparkles, Layers, Cpu, Globe, CheckCircle2, AlertCircle, Menu, X, Terminal, Mountain, Clock, MapPin, Mail, ChevronRight, Sliders, Activity, Gauge, BookOpen, Send, ExternalLink, Filter, Sun, Wind, Zap, ShieldCheck, Workflow } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_PROJECTS, JOURNAL_POSTS, RIDE_LOGS, TICKER_ITEMS } from '@/data/portfolio-data';
import { ServicesTicker } from '@/components/shared/portfolio-shared';

function ServicesPage({ onNavigate } = {}) {
  const router = useRouter();
  const navigate = onNavigate || ((page) => router.push({ contact: '/contact' }[page] || '/'));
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
          We focus deeply on three interconnected pillars—Bespoke Web Design, Modern WordPress, and Laravel Applications—so every project receives principal-level engineering rather than generalist guesswork.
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
          Compare All Three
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
                      onClick={() => navigate('contact')}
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

export default ServicesPage;
