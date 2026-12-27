'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';
import { GridBeam } from '@/components/GridBeam';
import { X, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Scene05Credentials: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [selectedCert, setSelectedCert] = useState<{ title: string; image: string } | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cred-card', {
        rotateX: 25,
        opacity: 0,
        y: 24,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="credentials"
      ref={ref}
      className="relative py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06] space-y-10 overflow-hidden"
    >
      <GridBeam color="#7C3AED" />

      <div className="scroll-reveal space-y-2 relative z-10">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
          05 {'//'} CREDENTIALS
        </p>
        <h2
          className="font-display font-bold tracking-[-0.04em] text-text-main"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          Credentials &amp; Leadership.
        </h2>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="cyber-card rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">
            Certifications, courses &amp; workshops
          </h3>
          <ul className="space-y-3">
            {CONTENT.certifications.map((c) => (
              <li
                key={c.title}
                className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08] last:border-0"
              >
                <span className="text-sm text-text-main">{c.title}</span>
                {c.image && (
                  <button type="button" onClick={() => setSelectedCert({ title: c.title, image: c.image })}
                    className="shrink-0 font-mono text-[10px] text-cyan" aria-label={`Inspect ${c.title}`}>
                    Inspect ↗
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <section className="cred-card cyber-card rounded-xl p-4 space-y-3 text-sm text-text-muted">
            <h3 className="font-display text-lg text-text-main">Education</h3>
            {CONTENT.education.map(entry => <p key={entry}>{entry}</p>)}
            <p>Fluent in {CONTENT.languages}</p>
          </section>
          {CONTENT.leadership.map((l) => (
            <div key={l} className="cred-card cyber-card rounded-xl p-4 text-sm text-text-muted">
              <span className="text-violet mr-2">▸</span>
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* 3D Paper Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-surface border border-white/15 p-5 sm:p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-cyan">{selectedCert.title}</span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate"
                className="p-1.5 rounded-lg bg-white/10 text-text-main hover:text-cyan cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {selectedCert.image ? (
              <div className="rounded-2xl overflow-hidden border border-cyan/30 bg-black/40 flex items-center justify-center p-2">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[480px] w-auto object-contain rounded-xl"
                />
              </div>
            ) : (
              <div className="w-full rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#0B1020] to-[#05070D] border border-cyan/30 p-8 sm:p-12 text-center space-y-6">
                <div className="mx-auto w-12 h-12 rounded-full bg-cyan/10 border border-cyan/40 flex items-center justify-center text-cyan">
                  <Award className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
                  Credential
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-text-main">
                  {selectedCert.title}
                </h3>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
