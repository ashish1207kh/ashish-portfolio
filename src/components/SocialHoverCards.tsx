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
          className="text-text-muted hover:text-cyan underline underline-offset-4"
        >
          GitHub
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
          className="text-text-muted hover:text-cyan underline underline-offset-4"
        >
          LinkedIn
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
          className="text-text-muted hover:text-cyan underline underline-offset-4"
        >
          Instagram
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
          className="text-text-muted hover:text-cyan underline underline-offset-4"
        >
          X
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
