'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, X, ShieldCheck, GraduationCap } from 'lucide-react';
import { CONTENT } from '@/data/content';

export const CertificationsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const selected = selectedIdx !== null ? CONTENT.certifications[selectedIdx] : null;

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % CONTENT.certifications.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + CONTENT.certifications.length) % CONTENT.certifications.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx]);

  const scrollTrack = (dir: -1 | 1) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 px-5 sm:px-8 border-t border-border bg-bg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
              Credentials, Education &amp; Workshops
            </span>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-ink"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
            >
              Security+ Exam, Education &amp; Leadership<span className="text-accent">.</span>
            </h1>
            <p className="text-sm sm:text-base text-muted max-w-2xl">
              Passed CompTIA Security+ (SY0-701) in December 2026 (823/900), alongside CCNA coursework, NPTEL security courses and workshops.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll certificates left"
              className="h-10 w-10 rounded-full border border-border bg-surface flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll certificates right"
              className="h-10 w-10 rounded-full border border-border bg-surface flex items-center justify-center text-ink hover:border-ink transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Education Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONTENT.education.map((edu) => (
            <div
              key={edu}
              className="rounded-2xl border border-border bg-surface p-5 flex items-start gap-3.5"
            >
              <GraduationCap className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-sm font-medium text-ink leading-relaxed">{edu}</p>
            </div>
          ))}
        </div>

        {/* Interactive Certificate Track */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {CONTENT.certifications.map((cert, i) => {
            const isPassed = cert.status === 'passed';
            const isCourse = cert.status === 'course';
            return (
              <button
                key={cert.title}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className="group snap-start shrink-0 w-[280px] sm:w-[320px] rounded-3xl border border-border bg-surface p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_40px_rgba(16,16,16,0.08)] flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-bg border border-border flex items-center justify-center">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
                      {isPassed ? (
                        <ShieldCheck className="w-8 h-8 text-accent" />
                      ) : (
                        <Award className="w-8 h-8 text-ink" />
                      )}
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        {isPassed ? '823 / 900 · Passed Dec 2026' : isCourse ? 'Coursework Completed' : 'Verified Record'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted truncate">{cert.issuer}</span>
                    <span
                      className={`shrink-0 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                        isPassed
                          ? 'bg-accent-soft text-accent'
                          : 'bg-bg text-ink/70 border border-border'
                      }`}
                    >
                      {cert.date}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-base text-ink group-hover:text-accent transition-colors leading-snug line-clamp-2">
                    {cert.title}
                  </h2>
                </div>
              </button>
            );
          })}
        </div>

        {/* Leadership & Activities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CONTENT.leadership.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-border bg-surface px-4 py-3.5 text-xs sm:text-[13px] text-ink flex items-center gap-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[80] bg-ink/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl bg-surface border border-border p-5 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs text-accent">
                  {selected.issuer} &middot; {selected.date}
                </span>
                <h3 className="font-display font-bold text-xl text-ink mt-1">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close certificate viewer"
                className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-ink hover:bg-bg cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selected.image ? (
              <div className="rounded-2xl overflow-hidden border border-border bg-bg flex items-center justify-center p-2">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[62vh] w-auto object-contain rounded-xl"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-bg py-14 px-6 text-center space-y-2">
                {selected.status === 'passed' ? (
                  <>
                    <ShieldCheck className="w-10 h-10 text-accent mx-auto" />
                    <p className="font-display font-semibold text-lg text-ink">
                      CompTIA Security+ (SY0-701) Passed — 823/900
                    </p>
                    <p className="text-sm text-muted max-w-md mx-auto">
                      Exam passed in December 2026. Recorded directly from approved résumé credentials.
                    </p>
                  </>
                ) : (
                  <>
                    <Award className="w-10 h-10 text-ink mx-auto" />
                    <p className="font-display font-semibold text-lg text-ink">
                      Coursework Completed ({selected.issuer})
                    </p>
                    <p className="text-sm text-muted max-w-md mx-auto">
                      Course completion only (distinct from certification exam).
                    </p>
                  </>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + CONTENT.certifications.length) % CONTENT.certifications.length
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-xs font-medium text-ink cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs text-muted">
                {(selectedIdx ?? 0) + 1} / {CONTENT.certifications.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((prev) =>
                    prev === null ? null : (prev + 1) % CONTENT.certifications.length
                  )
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
