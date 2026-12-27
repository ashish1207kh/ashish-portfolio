'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTENT } from '@/data/content';

const NAV_ITEMS = [
  { label: 'Home', id: 'home', href: '/' },
  { label: 'Skills', id: 'skills', href: '/arsenal' },
  { label: 'Experience', id: 'experience', href: '/missions' },
  { label: 'Projects', id: 'work', href: '/projects' },
  { label: 'Credentials', id: 'credentials', href: '/credentials' },
  { label: 'Gallery', id: 'gallery', href: '/gallery' },
  { label: 'Contact', id: 'contact', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);

      if (pathname === '/') {
        const ids = ['contact', 'events-map', 'skills', 'experience', 'work', 'home'];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45) {
              setActiveSection(id === 'events-map' ? 'gallery' : id);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    setMobileOpen(false);
    if (pathname === '/') {
      const targetId = item.id === 'gallery' ? 'events-map' : item.id === 'credentials' ? 'achievements' : item.id;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement | number, opts?: object) => void } }).__lenis;
        if (lenis) lenis.scrollTo(target, { offset: item.id === 'home' ? 0 : -64 });
        else target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isNavActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (pathname === '/') return activeSection === item.id;
    return pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      >
        <div className="h-full bg-accent transition-[width] duration-75" style={{ width: `${progress}%` }} />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3 px-4 sm:px-6' : 'py-4 px-4 sm:px-8'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto max-w-7xl flex items-center justify-between gap-4 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-surface/90 backdrop-blur-md border border-border shadow-[0_6px_28px_rgba(16,16,16,0.06)] px-4 sm:px-5 py-2'
              : 'bg-surface/80 backdrop-blur-sm border border-border/80 px-4 sm:px-5 py-2'
          }`}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display font-bold text-sm sm:text-base tracking-tight text-ink shrink-0 group"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-6"
            >
              <rect width="32" height="32" rx="9" fill="#101010" />
              <path
                d="M7.5 22L11.8 10H14L18.3 22H16L15 19H10.8L9.8 22H7.5ZM11.4 17H14.4L12.9 12.4L11.4 17Z"
                fill="#FAFAFA"
              />
              <path
                d="M19.8 22V10H22L25.6 17.6V10H27.7V22H25.5L21.9 14.3V22H19.8Z"
                fill="#0057FF"
              />
            </svg>
            <span>
              Ashish N<span className="text-accent">.</span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                      active ? 'text-accent bg-accent-soft font-semibold' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              onClick={(e) => {
                if (pathname === '/') {
                  const el = document.getElementById('contact');
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-white text-[13px] font-medium hover:bg-accent transition-all duration-200 hover:-translate-y-0.5 active:scale-95 group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink text-white text-xs font-medium cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-40 bg-bg/98 backdrop-blur-lg pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
        >
          <ul className="space-y-2">
            {NAV_ITEMS.map((item, i) => {
              const active = isNavActive(item);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`flex items-baseline justify-between py-3 border-b border-border font-display text-3xl font-bold tracking-tight transition-colors ${
                      active ? 'text-accent' : 'text-ink hover:text-accent'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="pt-8 space-y-4">
            <div className="flex flex-wrap gap-2">
              <a
                href={CONTENT.resume}
                download="Ashish_N_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border bg-surface text-xs font-medium text-ink"
              >
                Download Résumé &darr;
              </a>
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-ink text-white text-xs font-medium"
              >
                All {CONTENT.projects.length} Projects &rarr;
              </Link>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs text-muted">
              <a href={CONTENT.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                GitHub
              </a>
              <a href={CONTENT.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                LinkedIn
              </a>
              <a href={`mailto:${CONTENT.contact.email}`} className="hover:text-ink">
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
