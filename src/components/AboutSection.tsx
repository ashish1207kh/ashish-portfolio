'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  'I explore how systems work, where security fails, and how to build stronger defenses.';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = sectionRef.current!.querySelectorAll('.about-word');
      gsap.fromTo(
        words,
        { color: '#D1D5DB' },
        {
          color: '#101010',
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'center 42%',
            scrub: 0.6,
          },
        }
      );

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 68%',
            },
          }
        );
      }

      if (badgeRef.current) {
        gsap.to(badgeRef.current, {
          rotation: 360,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-36 px-5 sm:px-8 border-t border-border bg-bg"
    >
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Top Row: Eyebrow + Rotating Monogram */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
              01 &mdash; About
            </span>
            <div
              ref={lineRef}
              className="h-[1px] w-16 sm:w-28 bg-accent origin-left"
            />
          </div>

          <svg
            ref={badgeRef}
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            aria-hidden="true"
            className="text-ink shrink-0"
          >
            <circle cx="21" cy="21" r="20" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="21" cy="21" r="14" stroke="#0057FF" strokeOpacity="0.45" strokeWidth="1" />
            <text
              x="21"
              y="24.5"
              textAnchor="middle"
              fill="#101010"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              AN
            </text>
          </svg>
        </div>

        {/* Scroll-Scrubbed Editorial Statement */}
        <h2
          className="font-display font-bold tracking-[-0.035em] leading-[1.08] max-w-5xl"
          style={{ fontSize: 'clamp(2.1rem, 5.2vw, 4.4rem)' }}
        >
          {STATEMENT.split(' ').map((word, idx) => (
            <span key={idx} className="about-word inline-block mr-[0.26em] text-[#D1D5DB]">
              {word}
            </span>
          ))}
        </h2>

        {/* Verified Background & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 border-t border-border">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-sans text-base sm:text-lg text-ink leading-relaxed">
              {CONTENT.about}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {CONTENT.whatIDo.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs sm:text-[13px] text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  <span>{pillar}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 self-start">
            {CONTENT.stats.map((s) => (
              <div key={s.label} className="border-l border-border pl-4">
                <div className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink">
                  {s.value}
                  {s.suffix || ''}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-muted mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
