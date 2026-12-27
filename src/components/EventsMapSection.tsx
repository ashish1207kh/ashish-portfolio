'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { galleryCaptions } from '@/data/editorial';

gsap.registerPlugin(ScrollTrigger);

interface EventCard {
  src: string;
  caption: string;
  tag: string;
  location: string;
  featuredRot: number;
  settledDesktop: { xPct: number; yPct: number; scale: number; rot: number };
  settledMobile: { xPct: number; yPct: number; scale: number; rot: number };
}

const FEATURED_EVENTS: EventCard[] = [
  {
    src: '/gallery/img-1.jpeg',
    caption: galleryCaptions[0],
    tag: 'XploitX Symposium',
    location: 'Prathyusha Engineering College, Chennai',
    featuredRot: -2,
    settledDesktop: { xPct: -34, yPct: 12, scale: 0.44, rot: -6 },
    settledMobile: { xPct: -28, yPct: 18, scale: 0.42, rot: -5 },
  },
  {
    src: '/gallery/img-16.jpeg',
    caption: galleryCaptions[15],
    tag: 'Stage Honor',
    location: 'Chennai, Tamil Nadu',
    featuredRot: 2.5,
    settledDesktop: { xPct: -14, yPct: 24, scale: 0.42, rot: 4 },
    settledMobile: { xPct: 24, yPct: 15, scale: 0.42, rot: 5 },
  },
  {
    src: '/gallery/img-10.jpeg',
    caption: galleryCaptions[9],
    tag: 'Pravrithi Festival',
    location: 'Main Auditorium, PEC',
    featuredRot: -3,
    settledDesktop: { xPct: 14, yPct: 22, scale: 0.44, rot: -4 },
    settledMobile: { xPct: -22, yPct: 36, scale: 0.4, rot: -4 },
  },
  {
    src: '/gallery/img-5.jpeg',
    caption: galleryCaptions[4],
    tag: 'Technical Session',
    location: 'Chennai, India',
    featuredRot: 2,
    settledDesktop: { xPct: 34, yPct: 11, scale: 0.43, rot: 6 },
    settledMobile: { xPct: 26, yPct: 34, scale: 0.4, rot: 4 },
  },
  {
    src: '/gallery/img-4.jpeg',
    caption: galleryCaptions[3],
    tag: 'IIT Madras PALS',
    location: 'Chennai, India',
    featuredRot: -1.5,
    settledDesktop: { xPct: -24, yPct: -4, scale: 0.39, rot: -3 },
    settledMobile: { xPct: -4, yPct: 26, scale: 0.38, rot: -2 },
  },
  {
    src: '/gallery/img-29.jpeg',
    caption: galleryCaptions[28],
    tag: 'Awareness Talk',
    location: 'Prathyusha Engineering College',
    featuredRot: 3,
    settledDesktop: { xPct: 25, yPct: -5, scale: 0.39, rot: 5 },
    settledMobile: { xPct: 4, yPct: 44, scale: 0.38, rot: 3 },
  },
];

const CONTINENT_BLOCKS: Array<{ x0: number; x1: number; y0: number; y1: number; highlight?: boolean }> = [
  { x0: 4, x1: 14, y0: 4, y1: 10 },
  { x0: 7, x1: 13, y0: 10, y1: 14 },
  { x0: 13, x1: 18, y0: 15, y1: 23 },
  { x0: 24, x1: 32, y0: 4, y1: 9 },
  { x0: 24, x1: 33, y0: 10, y1: 20 },
  { x0: 33, x1: 50, y0: 4, y1: 14 },
  { x0: 36, x1: 42, y0: 12, y1: 17, highlight: true },
  { x0: 44, x1: 52, y0: 18, y1: 23 },
];

export const EventsMapSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const buildTimeline = (isDesktop: boolean) => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = cardRefs.current.filter(Boolean) as HTMLButtonElement[];
      if (!cards.length) return;

      const vh = window.innerHeight || 850;
      const vw = window.innerWidth || 1280;

      // STATE 1 — ENTRY: centered horizontally, pushed below bottom of viewport
      cards.forEach((card, i) => {
        const entryRot = i % 2 === 0 ? -5 : 5;
        gsap.set(card, {
          left: '50%',
          top: '50%',
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: vh * 0.72,
          scale: 0.65,
          rotation: entryRot,
          opacity: 0,
          zIndex: 40 + i,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'map',
          trigger: section,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${cards.length * (isDesktop ? 420 : 340)}`,
        },
      });

      // Map location beacon gentle intro (0 -> 0.3)
      const beacon = section.querySelector('.map-beacon');
      if (beacon) {
        tl.fromTo(
          beacon,
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' },
          0
        );
      }

      // Sequential overlapping 3-state choreography matching 00:16.4 -> 00:21.6
      cards.forEach((card, i) => {
        const meta = FEATURED_EVENTS[i];
        const dest = isDesktop ? meta.settledDesktop : meta.settledMobile;
        const destX = (dest.xPct / 100) * Math.min(vw, 1280);
        const destY = (dest.yPct / 100) * vh;
        const enterStart = 0.25 + i * 0.62;
        const settleStart = enterStart + 0.45;

        // STATE 1 -> STATE 2 (FEATURED foreground center)
        tl.to(
          card,
          {
            x: 0,
            y: isDesktop ? 24 : 18,
            scale: 1,
            rotation: meta.featuredRot,
            opacity: 1,
            zIndex: 60 + i,
            duration: 0.42,
            ease: 'power3.out',
          },
          enterStart
        );

        // STATE 2 -> STATE 3 (SETTLED onto map position; stays visible)
        tl.to(
          card,
          {
            x: destX,
            y: destY,
            scale: dest.scale,
            rotation: dest.rot,
            zIndex: 15 + i,
            duration: 0.46,
            ease: 'power2.inOut',
          },
          settleStart
        );
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    };

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () =>
      buildTimeline(true)
    );
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () =>
      buildTimeline(false)
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (activePhoto === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowRight') {
        setActivePhoto((p) => (p === null ? null : (p + 1) % FEATURED_EVENTS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActivePhoto((p) =>
          p === null ? null : (p - 1 + FEATURED_EVENTS.length) % FEATURED_EVENTS.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto]);

  const dots: Array<{ cx: number; cy: number; india: boolean }> = [];
  for (let gx = 0; gx < 56; gx++) {
    for (let gy = 0; gy < 26; gy++) {
      const hit = CONTINENT_BLOCKS.find(
        (b) => gx >= b.x0 && gx <= b.x1 && gy >= b.y0 && gy <= b.y1
      );
      if (hit) {
        dots.push({
          cx: 16 + gx * 17.5,
          cy: 18 + gy * 17.5,
          india: Boolean(hit.highlight && gx >= 38 && gx <= 40 && gy >= 13 && gy <= 16),
        });
      }
    }
  }

  return (
    <section
      id="events-map"
      ref={sectionRef}
      className="relative h-[100svh] w-full border-t border-border bg-bg overflow-hidden flex flex-col justify-between py-20 sm:py-24 px-5 sm:px-8"
    >
      {/* Fixed Background World Dotted Map */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-85"
      >
        <svg viewBox="0 0 1000 470" className="w-full max-w-6xl h-auto">
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={d.cx}
              cy={d.cy}
              r={d.india ? 2.8 : 2}
              fill={d.india ? '#0057FF' : '#D5D9E2'}
              opacity={d.india ? 0.75 : 0.9}
            />
          ))}
          <g className="map-beacon" transform="translate(702, 268)">
            <circle r="14" fill="#0057FF" fillOpacity="0.14" />
            <circle r="4.5" fill="#0057FF" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      {/* Centered Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto space-y-2.5 pt-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-accent">
          <MapPin className="w-3 h-3" />
          <span>Chennai, India &mdash; Symposiums, CTFs &amp; Leadership</span>
        </div>
        <h2
          className="font-display font-bold tracking-[-0.04em] leading-[1.03] text-ink"
          style={{ fontSize: 'clamp(2rem, 4.8vw, 3.6rem)' }}
        >
          Beyond the screen.
          <br />
          <span className="text-muted font-semibold">Building communities.</span>
        </h2>
      </div>

      {/* Pinned Animation Stage for 6 Sequential Polaroids */}
      <div className="relative flex-1 w-full max-w-7xl mx-auto">
        {FEATURED_EVENTS.map((ev, idx) => (
          <button
            key={ev.src}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => setActivePhoto(idx)}
            data-cursor="OPEN"
            className="absolute w-[270px] sm:w-[320px] lg:w-[360px] bg-white rounded-2xl p-2.5 sm:p-3 pb-4 border border-border shadow-[0_22px_50px_rgba(16,16,16,0.14)] text-left cursor-pointer will-change-transform hover:border-accent"
          >
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-bg">
              <img
                src={ev.src}
                alt={ev.caption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-2.5 px-1 space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent font-semibold">
                  {ev.tag}
                </span>
                <span className="font-mono text-[9px] text-muted">{ev.location}</span>
              </div>
              <p className="font-sans text-xs sm:text-sm font-medium text-ink leading-snug line-clamp-1">
                {ev.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Archive CTA */}
      <div className="relative z-10 flex justify-center">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface border border-border text-ink text-xs font-semibold hover:border-ink transition-colors shadow-sm"
        >
          <span>Full Event Archive (29 Photos)</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl bg-white p-4 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent font-semibold">
                  {FEATURED_EVENTS[activePhoto].tag} &middot; {FEATURED_EVENTS[activePhoto].location}
                </span>
                <h3 className="font-display font-bold text-lg text-ink">
                  {FEATURED_EVENTS[activePhoto].caption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo viewer"
                className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-ink hover:bg-bg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-bg">
              <img
                src={FEATURED_EVENTS[activePhoto].src}
                alt={FEATURED_EVENTS[activePhoto].caption}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setActivePhoto((p) =>
                    p === null ? null : (p - 1 + FEATURED_EVENTS.length) % FEATURED_EVENTS.length
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-xs font-medium text-ink cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs text-muted">
                {activePhoto + 1} / {FEATURED_EVENTS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActivePhoto((p) => (p === null ? null : (p + 1) % FEATURED_EVENTS.length))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-xs font-medium text-ink cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
