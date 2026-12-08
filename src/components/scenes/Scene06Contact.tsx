'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export const Scene06Contact: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-title',
        { scale: 0.75, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 0.6,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  const scrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-28 px-5 sm:px-8 border-t border-white/[0.06] overflow-hidden bg-bg"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/posters/contact-bg.png"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      >
        <source src="/videos/contact-bg.webm" type="video/webm" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 text-center">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            06 {'//'} CONTACT
          </p>
          <h2
            className="contact-title font-display font-bold tracking-[-0.04em] text-text-main"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            Let&apos;s build something secure.
          </h2>
          <div className="pt-4">
            <a
              href={`mailto:${CONTENT.contact.email}`}
              className="inline-block px-8 py-4 rounded-xl bg-cyan text-bg font-mono text-xs font-semibold uppercase tracking-widest hover:shadow-[0_0_28px_rgba(0,229,255,0.45)] transition-shadow"
            >
              {CONTENT.contact.email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-text-muted">
          <a href={CONTENT.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
            LinkedIn
          </a>
          <a href={CONTENT.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
            GitHub
          </a>
          <span>{CONTENT.contact.phone}</span>
          <span>{CONTENT.contact.location}</span>
        </div>

        <footer className="pt-10 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-text-muted">
          <span>© 2026 Ashish N — Designed &amp; built by me.</span>
          <a href="#identity" onClick={scrollTop} className="text-cyan hover:underline">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
};
