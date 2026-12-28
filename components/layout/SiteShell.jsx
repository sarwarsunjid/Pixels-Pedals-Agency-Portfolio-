'use client';

import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

const footerLinks = [
  ['Home', '/'], ['Services', '/services'], ['Work', '/portfolio'],
  ['Journal', '/journal'], ['About', '/about'], ['Contact', '/contact'],
];

export default function SiteShell({ children }) {
  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#F3F1EC] selection:bg-[#B8F34D] selection:text-[#0B0F0E] flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-[#1A2521] bg-[#080C0B] pt-14 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#18221F]">
            <div className="md:col-span-5 space-y-4">
              <div className="text-lg font-semibold">Pixels <span className="text-[#B8F34D]">&amp;</span> Pedals</div>
              <p className="text-sm text-[#9AA69F] max-w-sm leading-relaxed">
                A Creative Digital Studio for the Web, Built Around Curiosity and Exploration.
              </p>
              <p className="text-xs font-mono text-[#B8F34D]">pixpedal.com // hello@pixpedal.com</p>
            </div>
            <div className="md:col-span-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#7E8C85] mb-4">Explore</p>
              <nav className="grid grid-cols-2 gap-3">
                {footerLinks.map(([label, href]) => (
                  <Link key={href} href={href} className="text-sm text-[#B7C2BC] hover:text-[#B8F34D] transition-colors">{label}</Link>
                ))}
              </nav>
            </div>
            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#7E8C85]">Disciplines</p>
              <p className="text-sm text-[#B7C2BC]">Bespoke Web Design &amp; UI Systems</p>
              <p className="text-sm text-[#B7C2BC]">Custom WordPress Engineering</p>
              <p className="text-sm text-[#B7C2BC]">Laravel Web Applications &amp; APIs</p>
            </div>
          </div>
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#7C8A83]">
            <p>© {new Date().getFullYear()} Pixels &amp; Pedals Studio. All rights reserved.</p>
            <p>Crafted with curiosity, clean code &amp; steady cadence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
