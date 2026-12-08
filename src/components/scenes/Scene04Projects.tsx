'use client';

import React from 'react';
import Link from 'next/link';
import { CONTENT } from '@/data/content';
import { ArrowUpRight } from 'lucide-react';

const toSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const Scene04Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06] bg-bg overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="scroll-reveal space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            04 {'//'} PROJECTS
          </p>
          <h2
            className="font-display font-bold tracking-[-0.04em] text-text-main"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Things I&apos;ve built.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONTENT.projects.map((p, i) => (
            <Link
              key={p.number}
              href={`/projects/${toSlug(p.title)}`}
              data-cursor="VIEW"
              className={`cyber-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 group hover:-translate-y-1 transition-all duration-300 ${
                i === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan">{p.number}</span>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-cyan transition-colors" />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-text-main group-hover:text-cyan transition-colors">
                  {p.title}
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed">
                  {p.pitch}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                {p.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
