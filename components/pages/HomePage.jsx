'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Compass, Code2, Bike, Trees, ArrowUpRight, ArrowRight, Sparkles, Layers, Cpu, Globe, CheckCircle2, AlertCircle, Menu, X, Terminal, Mountain, Clock, MapPin, Mail, ChevronRight, Sliders, Activity, Gauge, BookOpen, Send, ExternalLink, Filter, Sun, Wind, Zap, ShieldCheck, Workflow } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_PROJECTS, JOURNAL_POSTS, RIDE_LOGS, TICKER_ITEMS } from '@/data/portfolio-data';
import { InteractiveOrbitalGraphic, ServicesTicker, BeyondTheScreenSection } from '@/components/shared/portfolio-shared';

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
              Built on curiosity, creativity, and a love for exploration. <strong className="text-[#F3F1EC]">Pixels &amp; Pedals</strong> is an independent creative digital studio crafting thoughtful experiences, solving meaningful problems, and bringing ideas to life beyond conventional boundaries.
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
              Three focused disciplines. Zero agency fluff.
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
                    {service.stack.slice(0, 3).map((tech) => (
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
                <svg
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
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-[#D0D8D3] bg-black/35 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    {project.secondaryTag}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-mono text-[#B7C2BC]">{project.client}</p>
                    <h3 className="text-2xl font-semibold text-[#F3F1EC] mt-0.5">
                      {project.title}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#0B0F0E]/80 border border-white/15 flex items-center justify-center text-[#F3F1EC] group-hover:bg-[#B8F34D] group-hover:text-[#0B0F0E] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-7">
                <p className="text-sm text-[#A9B5AF] leading-relaxed">
                  {project.summary}
                </p>
                <div className="mt-5 pt-4 border-t border-[#1D2A25] grid grid-cols-3 gap-2">
                  {project.metrics.map((m, idx) => (
                    <div key={idx}>
                      <p className="text-sm sm:text-base font-mono font-semibold text-[#F3F1EC]">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-[#88968F]">{m.label}</p>
                    </div>
                  ))}
                </div>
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

export default HomePage;
