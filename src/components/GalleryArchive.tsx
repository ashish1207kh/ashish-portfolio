'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { galleryCaptions, photoOrder } from '@/data/editorial';

const ALL_PHOTOS = photoOrder.map((n) => ({
  id: n,
  src: `/gallery/img-${n}.jpeg`,
  caption: galleryCaptions[n - 1] || `Campus event #${n}`,
}));

export const GalleryArchive: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((p) => (p === null ? null : (p + 1) % ALL_PHOTOS.length));
      if (e.key === 'ArrowLeft')
        setActive((p) => (p === null ? null : (p - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto space-y-10">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back Home</span>
        </Link>

        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Visual Archive &middot; {ALL_PHOTOS.length} Photographs
          </p>
          <h1
            className="font-display font-bold tracking-[-0.04em] text-ink"
            style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)' }}
          >
            Event Photography<span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl">
            Symposium talks, XploitX organizing teams, PALS technical sessions and campus events in Chennai.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALL_PHOTOS.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActive(i)}
            data-cursor="VIEW"
            className="group rounded-2xl border border-border bg-surface p-2.5 pb-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(16,16,16,0.08)] cursor-pointer"
          >
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-bg">
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-3 px-1 flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-ink leading-snug">{photo.caption}</span>
              <span className="font-mono text-[10px] text-muted shrink-0">
                #{String(photo.id).padStart(2, '0')}
              </span>
            </div>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl bg-white p-4 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-display font-bold text-base sm:text-lg text-ink">
                {ALL_PHOTOS[active].caption}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close gallery lightbox"
                className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-bg">
              <img
                src={ALL_PHOTOS[active].src}
                alt={ALL_PHOTOS[active].caption}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setActive((p) => (p === null ? null : (p - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-xs font-medium text-ink cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs text-muted">
                {active + 1} / {ALL_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActive((p) => (p === null ? null : (p + 1) % ALL_PHOTOS.length))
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
