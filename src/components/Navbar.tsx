'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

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

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string) => void } }).__lenis;
    if (lenis) lenis.scrollTo(href);
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[72px] bg-bg/70 backdrop-blur-md border-b border-white/[0.06]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between"
      >
        <a
          href="#identity"
          className="font-display font-bold text-lg tracking-tight text-text-main"
        >
          ASHISH N<span className="text-cyan">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-6">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className="font-mono text-xs tracking-widest text-text-muted hover:text-cyan transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden p-2 rounded-lg border border-white/10 text-text-main"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-bg/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-7">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-lg tracking-widest text-text-main hover:text-cyan transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
