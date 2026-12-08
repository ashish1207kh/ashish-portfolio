'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export const Scene03Missions: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const dist = track.scrollWidth - window.innerWidth + 80;
      if (dist <= 0) return;

      gsap.to(track, {
        x: -dist,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          end: () => `+=${dist}`,
          invalidateOnRefresh: true,
        },
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: () => `+=${dist}`,
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="missions"
      ref={sectionRef}
      className="relative min-h-[100svh] py-24 flex flex-col justify-center overflow-hidden border-t border-white/[0.06] bg-bg"
    >
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 mb-10 space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
          03 {'//'} MISSIONS
        </p>
        <h2
          className="font-display font-bold tracking-[-0.04em] text-text-main"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          Where I&apos;ve operated.
        </h2>
      </div>

      {/* Horizontal pinned track */}
      <div ref={trackRef} className="flex gap-6 px-5 sm:px-8 w-max">
        {CONTENT.experience.map((exp, i) => (
          <article
            key={i}
            className="cyber-card rounded-2xl p-6 sm:p-10 w-[88vw] md:w-[70vw] max-w-3xl shrink-0 space-y-4 relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display font-bold text-xl sm:text-3xl text-text-main">
                {exp.role}
              </h3>
              <span className="font-mono text-xs px-3 py-1 rounded-full bg-cyan/10 border border-cyan/30 text-cyan">
                {exp.dates}
              </span>
            </div>
            <p className="font-mono text-sm text-violet">{exp.company}</p>
            <ul className="space-y-2 text-sm sm:text-base text-text-muted">
              {exp.bullets.map((b, idx) => (
                <li key={idx}>• {b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Bottom cyan timeline line */}
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 mt-10">
        <div className="h-[2px] w-full bg-white/10 overflow-hidden">
          <div ref={lineRef} className="h-full bg-cyan origin-left scale-x-0" />
        </div>
      </div>
    </section>
  );
};
