'use client';
import { BeyondTheScreenSection } from '@/components/shared/portfolio-shared';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Compass, Code2, Bike, Trees, ArrowUpRight, ArrowRight, Sparkles, Layers, Cpu, Globe, CheckCircle2, AlertCircle, Menu, X, Terminal, Mountain, Clock, MapPin, Mail, ChevronRight, Sliders, Activity, Gauge, BookOpen, Send, ExternalLink, Filter, Sun, Wind, Zap, ShieldCheck, Workflow } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_PROJECTS, JOURNAL_POSTS, RIDE_LOGS, TICKER_ITEMS } from '@/data/portfolio-data';

function AboutPage({ onNavigate } = {}) {
  const router = useRouter();
  const navigate = onNavigate || ((page) => router.push({ contact: '/contact' }[page] || '/'));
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
          onClick={() => navigate('contact')}
          className="mt-6 px-7 py-3.5 rounded-xl bg-[#B8F34D] text-[#0B0F0E] font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#c8f76e] cursor-pointer"
        >
          <span>Start a Project Conversation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default AboutPage;
