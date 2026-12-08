'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export const Scene02Arsenal: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>('.arsenal-marquee');
      rows.forEach((row, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          row,
          { xPercent: dir === -1 ? 0 : -25 },
          {
            xPercent: dir === -1 ? -25 : 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rows = CONTENT.skills.slice(0, 4);

  return (
    <section
      id="arsenal"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.06] bg-bg"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/posters/security-bg.png"
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
      >
        <source src="/videos/security-bg.webm" type="video/webm" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-bg via-bg/75 to-bg pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 mb-12 space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
          02 {'//'} ARSENAL
        </p>
        <h2
          className="font-display font-bold tracking-[-0.04em] text-text-main"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          Tools of the trade.
        </h2>
      </div>

      {/* 4 alternating marquee rows */}
      <div className="relative z-10 space-y-4">
        {rows.map((group) => (
          <div key={group.category} className="overflow-hidden">
            <div className="arsenal-marquee flex items-center gap-3 w-max px-5">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan px-3 py-1.5 rounded bg-cyan/10 border border-cyan/30 shrink-0">
                {group.category}
              </span>
              {[...group.items, ...group.items].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="font-mono text-xs px-4 py-2 rounded-lg cyber-card text-text-muted hover:text-cyan hover:border-cyan/60 transition-colors shrink-0"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
