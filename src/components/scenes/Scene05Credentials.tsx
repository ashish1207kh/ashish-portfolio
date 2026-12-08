'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeDPaper } from '@designcodeio/threeui/lib-dist/shaders/3d-paper/ThreeDPaper';
import '@designcodeio/threeui/style.css';
import { CONTENT } from '@/data/content';
import { GridBeam } from '@/components/GridBeam';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Scene05Credentials: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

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
            Certifications (Click to Inspect 3D Certificate)
          </h3>
          <ul className="space-y-3">
            {CONTENT.certifications.map((c) => (
              <li
                key={c.title}
                onClick={() => setSelectedCert(c.title)}
                className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08] last:border-0 cursor-pointer hover:text-cyan transition-colors"
              >
                <span className="text-sm text-text-main">{c.title}</span>
                {c.status === 'in-progress' && (
                  <span className="shrink-0 font-mono text-[10px] px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-amber-300">
                    IN PROGRESS — JAN 2027
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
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
              <span className="font-mono text-xs text-cyan">{selectedCert}</span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate"
                className="p-1.5 rounded-lg bg-white/10 text-text-main hover:text-cyan cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="shader-frame w-full h-[460px] sm:h-[540px] rounded-2xl overflow-hidden">
              <ThreeDPaper variant="certificate" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
