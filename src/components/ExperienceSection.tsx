'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

const ORG_STYLES: Record<string, { bg: string; fg: string; tagline: string }> = {
  brandmotive: {
    bg: '#0057FF',
    fg: '#FFFFFF',
    tagline: 'Healthcare Full-Stack & Digital Growth',
  },
  'secure-worldz': {
    bg: '#EA580C',
    fg: '#FFFFFF',
    tagline: 'Automated BGP Fault Remediation',
  },
  aai: {
    bg: '#0F766E',
    fg: '#FFFFFF',
    tagline: 'Enterprise Airport WAN & Data-Centre Ops',
  },
  codebind: {
    bg: '#1E293B',
    fg: '#FFFFFF',
    tagline: 'Full-Stack Commerce Integration',
  },
  xploitx: {
    bg: '#101010',
    fg: '#FFFFFF',
    tagline: 'National Symposium & 24-Hour CTF',
  },
  pravrithi: {
    bg: '#3F3F46',
    fg: '#FFFFFF',
    tagline: 'Flagship Campus Event Operations',
  },
};

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftListRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const emblemRef = useRef<HTMLDivElement>(null);
  const lastIdxRef = useRef(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [svgMetrics, setSvgMetrics] = useState<{ height: number; ys: number[] }>({
    height: 430,
    ys: [36, 108, 180, 252, 324, 396],
  });

  const measureCurves = () => {
    const listEl = leftListRef.current;
    if (!listEl) return;
    const height = listEl.offsetHeight || 430;
    const ys = itemRefs.current.map((btn, i) => {
      if (!btn) return 36 + i * 72;
      return btn.offsetTop + btn.offsetHeight / 2;
    });
    setSvgMetrics({ height, ys });
  };

  useLayoutEffect(() => {
    measureCurves();
    const id = requestAnimationFrame(measureCurves);
    window.addEventListener('resize', measureCurves);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', measureCurves);
    };
  }, [activeIdx]);

  // Animate masked logo transition inside the SAME right slot whenever activeIdx changes
  useEffect(() => {
    if (!emblemRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    gsap.fromTo(
      emblemRef.current,
      { yPercent: 25, opacity: 0, scale: 0.92 },
      { yPercent: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' }
    );
  }, [activeIdx]);

  // Desktop: pinned scroll sequence cycling 0..N-1 organizations cleanly without moving diagram
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;
      if (!section) return;

      const st = ScrollTrigger.create({
        id: 'experience',
        trigger: section,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        start: 'top top',
        end: () => `+=${CONTENT.experience.length * 260}`,
        onUpdate: (self) => {
          const next = Math.min(
            CONTENT.experience.length - 1,
            Math.floor(self.progress * CONTENT.experience.length)
          );
          if (next !== lastIdxRef.current) {
            lastIdxRef.current = next;
            setActiveIdx(next);
          }
        },
      });

      triggerRef.current = st;
      return () => {
        st.kill();
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleSelect = (idx: number) => {
    lastIdxRef.current = idx;
    setActiveIdx(idx);
    const st = triggerRef.current;
    if (st) {
      const targetScroll =
        st.start + (st.end - st.start) * ((idx + 0.35) / CONTENT.experience.length);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
      if (lenis) lenis.scrollTo(targetScroll);
      else window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  const current = CONTENT.experience[activeIdx] || CONTENT.experience[0];
  const style = ORG_STYLES[current.id] || ORG_STYLES.brandmotive;
  const centerY = svgMetrics.height / 2;
  const activeY = svgMetrics.ys[activeIdx] ?? centerY;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full border-t border-border bg-bg lg:min-h-[100svh] lg:flex lg:items-center py-20 sm:py-24 lg:py-16 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
            03 &mdash; My Experience
          </p>
          <h2
            className="font-display font-bold tracking-[-0.04em] leading-[1.04] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)' }}
          >
            Where I&apos;ve worked,
            <br />
            <span className="text-muted font-semibold">and what I&apos;ve learned.</span>
          </h2>
        </div>

        {/* DESKTOP: Stable 3-Column SVG Branching Diagram */}
        <div className="hidden lg:grid grid-cols-[1.08fr_270px_0.92fr] items-center gap-0 relative">
          {/* LEFT: Compact Experience Descriptions */}
          <div ref={leftListRef} className="space-y-2.5 relative z-10">
            {CONTENT.experience.map((exp, idx) => {
              const isAct = idx === activeIdx;
              return (
                <button
                  key={exp.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left rounded-2xl p-3.5 sm:p-4 border transition-colors duration-200 cursor-pointer ${
                    isAct
                      ? 'bg-surface border-accent shadow-[0_8px_24px_rgba(0,87,255,0.08)]'
                      : 'bg-surface/70 border-border hover:border-ink/25 opacity-65 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display font-bold text-sm text-ink flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isAct ? 'bg-accent' : 'bg-border'
                        }`}
                      />
                      {exp.role}
                    </span>
                    <span className="font-mono text-[11px] text-accent shrink-0">
                      {exp.dates}
                    </span>
                  </div>
                  <div className="font-sans text-xs text-muted pl-3.5 mt-0.5">
                    {exp.company}
                  </div>
                  {isAct && (
                    <ul className="mt-2.5 pt-2.5 border-t border-border space-y-1 text-xs text-ink/85 leading-relaxed">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2">
                          <span className="text-accent font-mono">&rsaquo;</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              );
            })}
          </div>

          {/* CENTER: SVG Converging Bezier Curves + Fixed Circular Portrait */}
          <div
            className="relative flex items-center justify-center"
            style={{ height: `${svgMetrics.height}px` }}
          >
            <svg
              viewBox={`0 0 270 ${svgMetrics.height}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              {svgMetrics.ys.map((y, idx) =>
                idx === activeIdx ? null : (
                  <path
                    key={idx}
                    d={`M 0 ${y} C 60 ${y}, 74 ${centerY}, 135 ${centerY}`}
                    stroke="#D4D8DF"
                    strokeWidth="1"
                  />
                )
              )}

              {/* Single Active Connection to Center & Right */}
              <path
                d={`M 0 ${activeY} C 60 ${activeY}, 74 ${centerY}, 135 ${centerY}`}
                stroke="#0057FF"
                strokeWidth="2"
              />
              <path
                d={`M 135 ${centerY} L 270 ${centerY}`}
                stroke="#0057FF"
                strokeWidth="2"
              />
            </svg>

            {/* Fixed Circular Portrait (no spinning/excessive glow) */}
            <div className="relative z-10 h-20 w-20 rounded-full overflow-hidden border border-border shadow-md bg-surface">
              <img
                src="/images/ashish-avatar.png"
                alt="Ashish N"
                width={80}
                height={80}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT: Fixed Logo Transition Slot */}
          <div className="relative z-10 rounded-[28px] border border-border bg-surface p-8 shadow-[0_12px_36px_rgba(16,16,16,0.05)] overflow-hidden min-h-[260px] flex flex-col justify-between">
            <div ref={emblemRef} key={current.id} className="space-y-5">
              <div className="flex items-center justify-between">
                <div
                  className="h-16 w-16 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl tracking-tight shadow-sm"
                  style={{ backgroundColor: style.bg, color: style.fg }}
                >
                  {current.shortCode}
                </div>
                <span className="px-3 py-1 rounded-full bg-accent-soft text-accent font-mono text-[11px] font-medium">
                  {current.dates}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {current.location}
                </p>
                <h3 className="font-display font-bold text-2xl text-ink tracking-tight">
                  {current.company}
                </h3>
                <p className="text-sm font-medium text-accent">{style.tagline}</p>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-border flex items-center justify-between">
              <span className="font-mono text-xs text-muted">
                {String(activeIdx + 1).padStart(2, '0')} / {String(CONTENT.experience.length).padStart(2, '0')}
              </span>
              <Link
                href="/missions"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent transition-colors"
              >
                <span>Full Timeline</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* MOBILE: Compact Icon Selector Row + Vertically Arranged Details */}
        <div className="lg:hidden space-y-5">
          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-1">
            {CONTENT.experience.map((exp, idx) => {
              const isAct = idx === activeIdx;
              const s = ORG_STYLES[exp.id] || ORG_STYLES.brandmotive;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  aria-label={exp.company}
                  className={`shrink-0 h-12 w-12 rounded-2xl flex items-center justify-center font-display font-bold text-xs transition-all cursor-pointer ${
                    isAct
                      ? 'ring-2 ring-accent ring-offset-2 scale-105'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                  style={{ backgroundColor: s.bg, color: s.fg }}
                >
                  {exp.shortCode}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {CONTENT.experience.map((exp, idx) => {
              const isAct = idx === activeIdx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                    isAct ? 'bg-surface border-accent shadow-sm' : 'bg-surface/60 border-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-ink">{exp.role}</span>
                    <span className="font-mono text-[10px] text-accent shrink-0">{exp.dates}</span>
                  </div>
                  <div className="text-xs text-muted mt-0.5">{exp.company}</div>
                  {isAct && (
                    <ul className="mt-3 pt-3 border-t border-border space-y-1.5 text-xs text-ink/85 leading-relaxed">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2">
                          <span className="text-accent font-mono">&rsaquo;</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
