'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { CONTENT } from '@/data/content';

const LINKS = [
  { label: 'IDENTITY', href: '/' },
  { label: 'ARSENAL', href: '/arsenal' },
  { label: 'EXPERIENCE', href: '/missions' },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'CREDENTIALS', href: '/credentials' },
  { label: 'GALLERY', href: '/gallery' },
  { label: 'CONTACT', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[72px] bg-bg/75 backdrop-blur-md border-b border-white/[0.06]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-display font-bold text-lg tracking-tight text-text-main whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#05070D] border border-cyan/40 flex items-center justify-center font-display font-extrabold text-xs text-text-main">
            AN<span className="text-cyan">.</span>
          </span>
          <span>
            ASHISH N<span className="text-cyan">.</span>
          </span>
        </Link>

        {/* Desktop Social Icons + Pill Navigation */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 pr-1">
            <a href={CONTENT.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-text-muted hover:text-white transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
            </a>
            <a href={CONTENT.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[#0A66C2] hover:opacity-80 transition-opacity">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
            </a>
            <a href="https://www.instagram.com/ashish._.087" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#E1306C] hover:opacity-80 transition-opacity">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
            <a href="https://x.com/Ashish59681170" target="_blank" rel="noopener noreferrer" aria-label="X" className="text-text-muted hover:text-white transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-full bg-surface/80 border border-white/[0.08] backdrop-blur-md">
          {LINKS.map((l) => {
            const isAct = pathname === l.href || (l.href !== '/' && pathname?.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] tracking-wider transition-all duration-200 ${
                  isAct
                    ? 'bg-cyan text-bg font-semibold shadow-[0_0_14px_rgba(0,229,255,0.35)]'
                    : 'text-text-muted hover:text-text-main'
                }`}
              >
                {l.label}
              </Link>
            );
          })}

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
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="lg:hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 border border-white/15 text-xs font-mono text-text-main"
        >
          {open ? <X className="w-4 h-4 text-cyan" /> : <Menu className="w-4 h-4 text-cyan" />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </nav>

      {/* Mobile Floating Capsule Menu */}
      {open && (
        <div className="lg:hidden fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100vw-24px)] max-w-[380px] rounded-3xl bg-surface/95 backdrop-blur-xl border border-white/15 p-5 shadow-2xl z-50 space-y-5">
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
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block font-display text-2xl font-bold text-text-main hover:text-cyan transition-colors py-0.5"
              >
                {l.label}
              </Link>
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
