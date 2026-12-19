'use client';

import React, { useState, useEffect } from 'react';
import { Bike, ArrowUpRight, X, Menu } from 'lucide-react';
import HomePage from '@/components/pages/HomePage';
import ServicesPage from '@/components/pages/ServicesPage';
import PortfolioPage from '@/components/pages/PortfolioPage';
import JournalPage from '@/components/pages/JournalPage';
import AboutPage from '@/components/pages/AboutPage';
import ContactPage from '@/components/pages/ContactPage';
import { StudioPreloader, ProjectModal, ArticleReaderModal } from '@/components/shared/portfolio-shared';

export default function PortfolioApp() {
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

  const navigateTo = (pageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
                A Creative Digital Studio for the Web, Built Around Curiosity and Exploration. Crafting expressive interfaces, clean WordPress systems, and resilient Laravel applications.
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
              <p className="text-sm text-[#B7C2BC]">Bespoke Web Design &amp; UI Systems</p>
              <p className="text-sm text-[#B7C2BC]">Custom Block &amp; Headless WordPress</p>
              <p className="text-sm text-[#B7C2BC]">Laravel Web Applications &amp; APIs</p>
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
            <p>Crafted with curiosity, clean code &amp; steady cadence.</p>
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
