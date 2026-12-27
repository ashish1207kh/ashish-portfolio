'use client';

import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GridBeam } from '@/components/GridBeam';

const ITEMS = Array.from({ length: 29 }, (_, i) => ({
  id: i + 1,
  image: `/gallery/img-${i + 1}.jpeg`,
  title: `Milestone #${String(i + 1).padStart(2, '0')}`,
}));

export const ReelSlider: React.FC = () => {
  const [active, setActive] = useState(0);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const prev = () => setActive((i) => (i - 1 + ITEMS.length) % ITEMS.length);
  const next = () => setActive((i) => (i + 1) % ITEMS.length);

  useEffect(() => {
    const thumb = thumbRefs.current[active];
    const dock = thumb?.parentElement;
    if (!thumb || !dock) return;
    const center = thumb.getBoundingClientRect().left + thumb.clientWidth / 2;
    dock.scrollTo({
      left: dock.scrollLeft + center - dock.getBoundingClientRect().left - dock.clientWidth / 2,
      behavior: 'smooth',
    });
  }, [active]);

  return (
    <section className="relative py-24 px-5 sm:px-8 border-t border-white/[0.06] bg-bg overflow-hidden">
      <GridBeam color="#00E5FF" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        <div className="scroll-reveal space-y-2 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            VISUAL ARCHIVE · {ITEMS.length} CAPTURES
          </p>
          <h2
            className="font-display font-bold tracking-[-0.04em] text-text-main"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
          >
            Events and milestones.
          </h2>
        </div>

        {/* Full-bleed Stage */}
        <div className="relative mx-auto max-w-4xl aspect-[4/3] rounded-3xl overflow-hidden bg-surface border border-white/10 shadow-2xl">
          <Image fill sizes="(max-width: 960px) 95vw, 896px"
            src={ITEMS[active].image}
            alt={ITEMS[active].title}
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

          {/* Floating Bottom Fluid Dock */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 max-w-[calc(100%-2rem)]">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="size-10 shrink-0 rounded-2xl bg-black/85 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:border-cyan hover:text-cyan transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-2xl bg-black/85 backdrop-blur-md border border-white/15 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {ITEMS.map((item, i) => {
                const isAct = i === active;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      thumbRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={item.title}
                    className={`shrink-0 rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${
                      isAct
                        ? 'w-14 h-12 ring-2 ring-cyan scale-105'
                        : 'w-9 h-9 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <Image width={56} height={48}
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="size-10 shrink-0 rounded-2xl bg-black/85 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:border-cyan hover:text-cyan transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
