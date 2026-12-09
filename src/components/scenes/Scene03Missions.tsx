'use client';

import React from 'react';
import { CONTENT } from '@/data/content';
import { GridBeam } from '@/components/GridBeam';

export const Scene03Missions: React.FC = () => {
  return (
    <section
      id="missions"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden border-t border-white/[0.06] bg-bg"
    >
      <GridBeam color="#00E5FF" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-12">
        <div className="scroll-reveal space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            03 {'//'} EXPERIENCE
          </p>
          <h2
            className="font-display font-bold tracking-[-0.04em] text-text-main"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Where I&apos;ve Worked.
          </h2>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {CONTENT.experience.map((exp, i) => (
            <article
              key={i}
              className="scroll-reveal py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start group"
            >
              {/* Left: Dates & Company */}
              <div className="md:col-span-4 space-y-1">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_10px_#00E5FF]" />
                  <span className="font-mono text-xs text-cyan">{exp.dates}</span>
                </div>
                <div className="font-mono text-sm text-text-muted group-hover:text-text-main transition-colors">
                  {exp.company}
                </div>
              </div>

              {/* Right: Role & Bullets */}
              <div className="md:col-span-8 space-y-3">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-text-main group-hover:text-cyan transition-colors">
                  {exp.role}
                </h3>
                <ul className="space-y-1.5 text-sm text-text-muted leading-relaxed">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-cyan shrink-0">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
