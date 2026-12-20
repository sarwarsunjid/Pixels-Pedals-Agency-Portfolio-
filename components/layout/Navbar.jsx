
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  Menu,
  X,
  MoveUpRight,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#1D2824] bg-[#0B0F0E]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">

          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B8F34D] text-[#B8F34D] transition-transform group-hover:rotate-[-12deg]">
              <span className="text-lg font-bold">P</span>
            </div>

            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-[0.12em] text-[#F3F1EC]">
                PIXELS <span className="text-[#B8F34D]">&</span> PEDALS
              </span>
              <span className="mt-1 block text-[9px] tracking-[0.22em] text-[#78847E]">
                CREATIVE DIGITAL STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[13px] font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-[#B8F34D]'
                    : 'text-[#A5AEA9] hover:text-[#F3F1EC]'
                }`}
              >
                {item.label}

                {isActive(item.href) && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#B8F34D]" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden items-center gap-3 border border-[#B8F34D] px-5 py-3 text-xs font-semibold tracking-wide text-[#B8F34D] transition-all hover:bg-[#B8F34D] hover:text-[#0B0F0E] lg:flex"
          >
            START A PROJECT
            <ArrowUpRight size={15} />
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center border border-[#26332D] text-[#F3F1EC] transition-colors hover:border-[#B8F34D] hover:text-[#B8F34D] lg:hidden"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0B0F0E] px-6 pb-8 pt-28 lg:hidden">
          <nav className="flex flex-col">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between border-b border-[#1D2824] py-5 text-2xl font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-[#B8F34D]'
                    : 'text-[#F3F1EC] hover:text-[#B8F34D]'
                }`}
              >
                <span>
                  <span className="mr-4 text-xs text-[#66736C]">
                    0{index + 1}
                  </span>
                  {item.label}
                </span>
                <MoveUpRight size={20} />
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-10 flex w-full items-center justify-between bg-[#B8F34D] px-6 py-5 text-sm font-bold tracking-wide text-[#0B0F0E]"
          >
            START A PROJECT
            <ArrowUpRight size={20} />
          </Link>

          <p className="mt-10 text-xs tracking-widest text-[#66736C]">
            BUILT AROUND CURIOSITY & EXPLORATION.
          </p>
        </div>
      )}
    </>
  );
}
