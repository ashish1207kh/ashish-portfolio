'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CONTENT } from '@/data/content';
import { ArrowUpRight } from 'lucide-react';

const toSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const FILTERS = ['ALL', 'Security', 'AI / ML', 'Full-Stack', 'Hardware'] as const;

const PALETTE = [
  { name: 'radium', hex: '#39FF14', text: '#05070D' },
  { name: 'blue', hex: '#3B82F6', text: '#FFFFFF' },
  { name: 'yellow', hex: '#EAB308', text: '#05070D' },
  { name: 'red', hex: '#EF4444', text: '#FFFFFF' },
  { name: 'green', hex: '#22C55E', text: '#05070D' },
  { name: 'white', hex: '#FFFFFF', text: '#05070D' },
];

export const Scene04Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('ALL');

  const items = CONTENT.projects.filter((p) => {
    if (filter === 'ALL') return true;
    const t = p.tags.join(' ').toLowerCase();
    if (filter === 'Security') return /soc|nmap|crypto|phishing|aes|bgp|security/.test(t);
    if (filter === 'AI / ML') return /lstm|forest|vision|ai security|yolo|openvino|bedrock/.test(t);
    if (filter === 'Full-Stack') return /react|node|express|mysql|web|solidity/.test(t);
    if (filter === 'Hardware') return /embedded|iot|drone|robotics|pixhawk/.test(t);
    return true;
  });

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-5 sm:px-8 border-t border-white/[0.06] bg-bg overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#39FF14]">
              04 {'//'} PROJECTS
            </p>
            <h2
              className="font-display font-bold tracking-[-0.04em] text-white"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
            >
              Things I&apos;ve built.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f, idx) => {
              const accent = PALETTE[idx % PALETTE.length];
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className="px-4 py-1.5 rounded-full font-mono text-xs whitespace-nowrap transition-all cursor-pointer border"
                  style={
                    active
                      ? {
                          backgroundColor: accent.hex,
                          color: accent.text,
                          borderColor: accent.hex,
                          boxShadow: `0 0 18px ${accent.hex}55`,
                          fontWeight: 600,
                        }
                      : {
                          backgroundColor: 'rgba(11,16,32,0.6)',
                          color: '#8A93A6',
                          borderColor: 'rgba(255,255,255,0.08)',
                        }
                  }
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, i) => {
            const accent = PALETTE[i % PALETTE.length];
            return (
              <Link
                key={p.number}
                href={`/projects/${toSlug(p.title)}`}
                data-cursor="VIEW"
                className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1020]/75 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between space-y-6 group hover:-translate-y-1.5 transition-all duration-300 ${
                  i === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${accent.hex}, transparent)`,
                  }}
                />
                {/* Subtle corner glow */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-300"
                  style={{ backgroundColor: accent.hex }}
                />

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: accent.hex,
                        borderColor: `${accent.hex}44`,
                        backgroundColor: `${accent.hex}12`,
                      }}
                    >
                      {p.number}
                    </span>
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-text-muted group-hover:text-white transition-all duration-300 group-hover:scale-110"
                      style={{
                        borderColor: 'rgba(255,255,255,0.1)',
                      }}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white transition-colors">
                    {p.title}
                  </h3>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    {p.pitch}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 relative z-10">
                  {p.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-text-muted group-hover:text-white/90 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
