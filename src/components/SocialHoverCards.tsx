'use client';

import React, { useState, useEffect } from 'react';
import { CONTENT } from '@/data/content';

export const SocialHoverCards: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [commits, setCommits] = useState<{ date: string; count: number; level: number }[]>([]);

  useEffect(() => {
    fetch('https://github-contributions-api.jogruber.de/v4/ashish1207kh')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.contributions) setCommits(d.contributions.slice(-70));
      })
      .catch(() => {});
  }, []);

  const levels = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 pt-4 font-mono text-xs">
      {/* GitHub Hover Card */}
      <div
        className="relative"
        onMouseEnter={() => setHovered('gh')}
        onMouseLeave={() => setHovered(null)}
      >
        <a
          href={CONTENT.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-muted hover:text-cyan underline underline-offset-4"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
          <span>GitHub</span>
        </a>
        {hovered === 'gh' && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 rounded-2xl bg-surface/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl z-50 text-left space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="https://github.com/ashish1207kh.png"
                alt="Ashish N"
                className="w-10 h-10 rounded-full border border-white/15"
              />
              <div>
                <div className="font-sans font-semibold text-sm text-text-main">Ashish N</div>
                <div className="text-[11px] text-text-muted">@ashish1207kh</div>
              </div>
            </div>
            <div className="grid grid-flow-col grid-rows-7 gap-1 w-max mx-auto">
              {(commits.length ? commits : Array.from({ length: 70 }, () => ({ level: 0 }))).map(
                (d, i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-[2px]"
                    style={{ backgroundColor: levels[d.level || 0] }}
                  />
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* LinkedIn Hover Card */}
      <div
        className="relative"
        onMouseEnter={() => setHovered('li')}
        onMouseLeave={() => setHovered(null)}
      >
        <a
          href={CONTENT.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-muted hover:text-cyan underline underline-offset-4"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
          <span>LinkedIn</span>
        </a>
        {hovered === 'li' && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 rounded-2xl bg-surface/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl z-50 text-left space-y-2">
            <div className="font-sans font-semibold text-sm text-text-main">Ashish N</div>
            <div className="text-[11px] text-cyan">Full-Stack Developer &amp; Cyber Security Analyst</div>
            <div className="text-[11px] text-text-muted">{CONTENT.contact.location} · 500+ connections</div>
          </div>
        )}
      </div>

      {/* Instagram Hover Card */}
      <div
        className="relative"
        onMouseEnter={() => setHovered('ig')}
        onMouseLeave={() => setHovered(null)}
      >
        <a
          href="https://www.instagram.com/ashish._.087"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-muted hover:text-cyan underline underline-offset-4"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
          <span>Instagram</span>
        </a>
        {hovered === 'ig' && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 rounded-2xl bg-surface/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl z-50 text-left space-y-1.5">
            <div className="font-sans font-semibold text-sm text-text-main">@ashish._.087</div>
            <div className="text-[11px] text-text-muted">Security · Engineering · BrandMotive</div>
          </div>
        )}
      </div>

      {/* X Hover Card */}
      <div
        className="relative"
        onMouseEnter={() => setHovered('x')}
        onMouseLeave={() => setHovered(null)}
      >
        <a
          href="https://x.com/Ashish59681170"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-muted hover:text-cyan underline underline-offset-4"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          <span>X</span>
        </a>
        {hovered === 'x' && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 rounded-2xl bg-surface/95 backdrop-blur-xl border border-white/15 p-4 shadow-2xl z-50 text-left space-y-1.5">
            <div className="font-sans font-semibold text-sm text-text-main">@Ashish59681170</div>
            <div className="text-[11px] text-text-muted">Cybersecurity &amp; Full-Stack Builder</div>
          </div>
        )}
      </div>
    </div>
  );
};
