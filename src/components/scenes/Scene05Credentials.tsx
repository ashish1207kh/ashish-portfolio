'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export const Scene05Credentials: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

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
      className="py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06] space-y-10"
    >
      <div className="space-y-2">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="cyber-card rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">
            Certifications
          </h3>
          <ul className="space-y-3">
            {CONTENT.certifications.map((c) => (
              <li
                key={c.title}
                className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08] last:border-0"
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
    </section>
  );
};
