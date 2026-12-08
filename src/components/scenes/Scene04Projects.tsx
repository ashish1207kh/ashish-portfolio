'use client';

import React from 'react';
import { CONTENT } from '@/data/content';

export const Scene04Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative py-24 px-5 sm:px-8 border-t border-white/[0.06] bg-bg"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/posters/projects-bg.png"
        className="fixed inset-0 w-full h-full object-cover opacity-15 pointer-events-none -z-10"
      >
        <source src="/videos/projects-bg.webm" type="video/webm" />
      </video>

      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-2">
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

        {/* Sticky Card Stack */}
        <div className="space-y-8">
          {CONTENT.projects.map((p, idx) => (
            <article
              key={p.number}
              data-cursor="VIEW"
              style={{ top: `${96 + idx * 14}px` }}
              className="sticky cyber-card rounded-2xl p-6 sm:p-10 space-y-5 shadow-[0_-12px_40px_rgba(5,7,13,0.8)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl sm:text-4xl font-bold text-cyan">
                  {p.number}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-violet" />
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-text-main">
                {p.title}
              </h3>

              <p className="font-sans text-sm sm:text-base text-text-muted">
                {p.pitch}
              </p>

              <ul className="space-y-1.5 text-sm text-text-muted">
                {p.bullets.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-3 py-1 rounded bg-white/[0.04] border border-white/[0.08] text-text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(p.github !== '#' || p.live !== '#') && (
                <div className="flex gap-3 pt-2">
                  {p.github !== '#' && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs px-4 py-2 rounded-lg cyber-card text-text-main hover:text-cyan"
                    >
                      [GitHub]
                    </a>
                  )}
                  {p.live !== '#' && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs px-4 py-2 rounded-lg bg-cyan text-bg font-semibold"
                    >
                      [Live Demo]
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
