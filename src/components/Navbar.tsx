'use client';

import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { CONTENT } from '@/data/content';

const LINKS = [
  { label: 'IDENTITY', href: '#identity' },
  { label: 'ARSENAL', href: '#arsenal' },
  { label: 'MISSIONS', href: '#missions' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CREDENTIALS', href: '#credentials' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#identity');
  const [subOpen, setSubOpen] = useState(false);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    setSubOpen(false);
    setActive(href);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string) => void } }).__lenis;
    if (lenis) lenis.scrollTo(href);
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[72px] bg-bg/70 backdrop-blur-md border-b border-white/[0.06]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4"
      >
        <a
          href="#identity"
          onClick={(e) => scrollTo(e, '#identity')}
          className="font-display font-bold text-lg tracking-tight text-text-main whitespace-nowrap shrink-0"
        >
          ASHISH N<span className="text-cyan">.</span>
        </a>

        {/* Segmented Pill Navigation */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-surface/80 border border-white/[0.08] backdrop-blur-md">
          {LINKS.map((l) => {
            const isAct = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] tracking-wider transition-all duration-200 ${
                  isAct
                    ? 'bg-cyan text-bg font-semibold shadow-[0_0_14px_rgba(0,229,255,0.35)]'
                    : 'text-text-muted hover:text-text-main'
                }`}
              >
                {l.label}
              </a>
            );
          })}

          {/* Nested Submenu Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSubOpen((s) => !s)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-mono text-[11px] text-text-muted hover:text-cyan transition-colors cursor-pointer"
            >
              <span>LINKS</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            {subOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl bg-surface/95 backdrop-blur-xl border border-white/10 p-1.5 shadow-2xl space-y-1">
                <a
                  href={CONTENT.resume}
                  download="Ashish_N_Resume.pdf"
                  onClick={() => setSubOpen(false)}
                  className="block px-3 py-2 rounded-lg font-mono text-xs text-text-main hover:bg-cyan/10 hover:text-cyan"
                >
                  Resume (PDF)
                </a>
                <a
                  href={CONTENT.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSubOpen(false)}
                  className="block px-3 py-2 rounded-lg font-mono text-xs text-text-main hover:bg-cyan/10 hover:text-cyan"
                >
                  GitHub ↗
                </a>
                <a
                  href={CONTENT.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSubOpen(false)}
                  className="block px-3 py-2 rounded-lg font-mono text-xs text-text-main hover:bg-cyan/10 hover:text-cyan"
                >
                  LinkedIn ↗
                </a>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 border border-white/15 text-xs font-mono text-text-main"
        >
          {open ? <X className="w-4 h-4 text-cyan" /> : <Menu className="w-4 h-4 text-cyan" />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </nav>

      {/* Mobile Floating Capsule Menu */}
      {open && (
        <div className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100vw-24px)] max-w-[380px] rounded-3xl bg-surface/95 backdrop-blur-xl border border-white/15 p-5 shadow-2xl z-50 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-display font-bold text-base text-text-main">
              ASHISH N<span className="text-cyan">.</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-text-main"
            >
              <X className="w-3.5 h-3.5 text-cyan" />
              <span>Close</span>
            </button>
          </div>

          <div className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-widest text-text-muted mb-1">
              Menu
            </span>
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className="block font-display text-2xl font-bold text-text-main hover:text-cyan transition-colors py-0.5"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="border-t border-white/10 pt-3 flex items-center justify-between font-mono text-xs text-text-muted">
            <a href={CONTENT.resume} download="Ashish_N_Resume.pdf" className="text-cyan">
              Resume (PDF)
            </a>
            <div className="flex gap-4">
              <a href={CONTENT.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
                GitHub
              </a>
              <a href={CONTENT.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
