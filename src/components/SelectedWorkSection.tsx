'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { CONTENT } from '@/data/content';
import { toSlug } from '@/data/slug';
import { story } from '@/data/editorial';

gsap.registerPlugin(ScrollTrigger);

// Feature the 6 core cybersecurity & full-stack systems specified
const FEATURED_TITLES = [
  'SentinelGrid-SOC',
  'BGP Self-Healing System',
  'SentinelForge',
  'PromptSentinel',
  'EvidenceVault',
  'Organ Procurement & Transplant System',
];

const FEATURED = FEATURED_TITLES.map(
  (t) => CONTENT.projects.find((p) => p.title === t) || CONTENT.projects[0]
);

export const SelectedWorkSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastIdxRef = useRef(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length < 2) return;

      const getStep = () => {
        const first = cards[0];
        const second = cards[1];
        if (!first || !second) return 420;
        return second.offsetTop - first.offsetTop;
      };

      const applyCardStates = (progress: number) => {
        const fIdx = progress * (cards.length - 1);
        cards.forEach((card, i) => {
          const dist = Math.abs(i - fIdx);
          const clamped = Math.min(dist, 1);
          const scale = 1 - clamped * 0.1; // 1.0 -> 0.90
          const opacity = 1 - clamped * 0.52; // 1.0 -> 0.48
          const bright = 1 - clamped * 0.22;
          const zIndex = Math.round(30 - dist * 10);
          gsap.set(card, {
            scale,
            opacity,
            filter: `brightness(${bright})`,
            zIndex,
          });
        });

        const nextIdx = Math.min(cards.length - 1, Math.max(0, Math.round(fIdx)));
        if (nextIdx !== lastIdxRef.current) {
          lastIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
        }
      };

      applyCardStates(0);

      const tween = gsap.to(track, {
        y: () => -getStep() * (cards.length - 1),
        ease: 'none',
        scrollTrigger: {
          id: 'work',
          trigger: section,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${Math.max(1500, getStep() * (cards.length - 1) * 1.15)}`,
          onUpdate: (self) => applyCardStates(self.progress),
          onRefresh: (self) => {
            triggerRef.current = self;
            applyCardStates(self.progress);
          },
        },
      });

      triggerRef.current = tween.scrollTrigger || null;
      return () => {
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const jumpToCard = (idx: number) => {
    setActiveIdx(idx);
    lastIdxRef.current = idx;
    const st = triggerRef.current;
    if (st) {
      const targetScroll = st.start + (st.end - st.start) * (idx / (FEATURED.length - 1));
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
      if (lenis) lenis.scrollTo(targetScroll);
      else window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    } else {
      cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeProject = FEATURED[activeIdx] || FEATURED[0];
  const activeStory = story(activeProject);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full border-t border-border bg-surface lg:h-[100svh] lg:overflow-hidden"
    >
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 py-16 lg:py-0">
        {/* Mobile Header */}
        <div className="lg:hidden space-y-2 mb-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              02 &mdash; Selected Work
            </span>
            <Link href="/projects" className="font-mono text-xs text-ink underline underline-offset-4">
              View all {CONTENT.projects.length} &rarr;
            </Link>
          </div>
          <h2 className="font-display font-bold text-4xl tracking-[-0.04em] text-ink">
            Selected Work<span className="text-accent">.</span>
          </h2>
          <p className="text-sm text-muted">
            Core systems across SOC tooling, BGP automation, AI security and access governance.
          </p>
        </div>

        {/* Desktop Split: Left Vertical Reel (~29% center) | Right Pinned (~75% center) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 h-full items-center">
          {/* LEFT: Vertical Scrolling Reel Stage */}
          <div className="lg:col-span-6 relative lg:h-[100svh] lg:overflow-hidden flex flex-col lg:block">
            <div
              ref={trackRef}
              className="space-y-6 lg:space-y-8 lg:pt-[calc(50svh-195px)] lg:pb-[calc(50svh-195px)] will-change-transform"
            >
              {FEATURED.map((project, idx) => {
                const slug = toSlug(project.title);
                const info = story(project);
                return (
                  <div
                    key={project.number}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="group relative rounded-[28px] overflow-hidden border border-black/15 bg-[#101010] text-white shadow-[0_18px_48px_rgba(16,16,16,0.14)] origin-center will-change-transform lg:h-[390px] flex flex-col justify-between"
                  >
                    <Link
                      href={`/projects/${slug}`}
                      className="relative block flex-1 overflow-hidden bg-[#FAFAFA]"
                    >
                      <img
                        src={`/share/${slug}`}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>

                    <div className="px-6 py-4 sm:py-5 bg-[#101010] border-t border-white/10 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-white/50">
                          {project.number} &middot; {info.category}
                        </div>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-white truncate">
                          {project.title}
                        </h3>
                        <p className="text-xs text-white/65 truncate">{project.pitch}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {project.github !== '#' && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="h-9 w-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-white transition-colors"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <Link
                          href={`/projects/${slug}`}
                          aria-label={`Open ${project.title} case study`}
                          className="h-9 w-9 rounded-full bg-white text-ink flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Fixed Pinned Info & Selector Pill Column */}
          <aside className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pl-4 xl:pl-10">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
                  02 &mdash; Selected Work
                </span>
                <span className="font-mono text-xs text-muted">
                  <strong className="text-ink font-semibold">
                    {String(activeIdx + 1).padStart(2, '0')}
                  </strong>{' '}
                  / {String(FEATURED.length).padStart(2, '0')}
                </span>
              </div>

              <h2 className="font-display font-bold text-5xl xl:text-6xl tracking-[-0.04em] leading-[0.98] text-ink">
                Selected Work<span className="text-accent">.</span>
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-md leading-relaxed">
                Projects that reflect how I build, automate and defend infrastructure.
              </p>
            </div>

            {/* Interactive Selector List with Sliding Pill Active Style */}
            <div className="space-y-1 border-y border-border py-4">
              {FEATURED.map((project, i) => {
                const isAct = i === activeIdx;
                return (
                  <button
                    key={project.number}
                    type="button"
                    onClick={() => jumpToCard(i)}
                    className={`w-full flex items-center justify-between px-5 py-2.5 rounded-full text-left transition-all duration-300 cursor-pointer ${
                      isAct
                        ? 'bg-ink text-white shadow-[0_10px_28px_rgba(16,16,16,0.16)] translate-x-1'
                        : 'text-muted hover:text-ink hover:bg-bg'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isAct ? 'bg-accent' : 'bg-border'
                        }`}
                      />
                      <span className="font-display font-semibold text-sm xl:text-base">
                        {project.title}
                      </span>
                    </span>
                    <span className="font-mono text-xs opacity-70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <p className="text-sm text-ink leading-relaxed line-clamp-2">
                {activeStory.summary}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.tags.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-full bg-bg border border-border font-mono text-[11px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-1">
                <Link
                  href={`/projects/${toSlug(activeProject.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white text-xs font-semibold hover:bg-accent transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-border text-xs font-medium text-ink hover:border-ink transition-colors"
                >
                  <span>View all {CONTENT.projects.length} projects &rarr;</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Mobile Footer CTA */}
        <div className="mt-8 lg:hidden flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-white text-xs font-semibold"
          >
            <span>View All {CONTENT.projects.length} Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
