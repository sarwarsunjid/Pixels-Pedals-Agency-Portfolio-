'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Compass, Code2, Bike, Trees, ArrowUpRight, ArrowRight, Sparkles, Layers, Cpu, Globe, CheckCircle2, AlertCircle, Menu, X, Terminal, Mountain, Clock, MapPin, Mail, ChevronRight, Sliders, Activity, Gauge, BookOpen, Send, ExternalLink, Filter, Sun, Wind, Zap, ShieldCheck, Workflow } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_PROJECTS, JOURNAL_POSTS, RIDE_LOGS, TICKER_ITEMS } from '@/data/portfolio-data';
import { ValidatedContactForm } from '@/components/shared/portfolio-shared';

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

export default ContactPage;
