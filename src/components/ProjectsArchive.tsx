'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Code2, Search } from 'lucide-react';
import { CONTENT } from '@/data/content';
import { toSlug } from '@/data/slug';
import { story } from '@/data/editorial';

const FILTERS = [
  'All',
  'SOC & DFIR',
  'Network & Cloud',
  'AI & AppSec',
  'Web & Full-Stack',
  'Hardware & Vision',
] as const;

export const ProjectsArchive: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [query, setQuery] = useState('');

  const items = CONTENT.projects.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.pitch.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    if (!matchesQ) return false;
    if (filter === 'All') return true;
    const t = p.tags.join(' ').toLowerCase();
    if (filter === 'SOC & DFIR') return /soc|siem|dfir|incident|phishing|risk|privacy|sha-256/.test(t);
    if (filter === 'Network & Cloud') return /bgp|nmap|port|docker|kubernetes|ci\/cd|sbom|configuration/.test(t);
    if (filter === 'AI & AppSec') return /ai security|iam|web security|cryptography|aes|entropy|lstm|forest/.test(t);
    if (filter === 'Web & Full-Stack') return /react|next\.js|node|express|mysql|web|event/.test(t);
    if (filter === 'Hardware & Vision') return /iot|drone|embedded|pixhawk|yolo|vision|opencv/.test(t);
    return true;
  });

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto space-y-10">
      <div className="space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back Home</span>
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Complete Catalog &middot; {CONTENT.projects.length} Portfolio Entries
            </p>
            <h1
              className="font-display font-bold tracking-[-0.04em] text-ink"
              style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)' }}
            >
              Cybersecurity &amp; Software Projects<span className="text-accent">.</span>
            </h1>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tags..."
              aria-label="Search projects"
              className="w-full rounded-full border border-border bg-surface pl-10 pr-4 py-2 text-xs text-ink focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-ink text-white border-ink'
                    : 'bg-surface text-muted border-border hover:text-ink'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => {
          const slug = toSlug(p.title);
          const info = story(p);
          return (
            <article
              key={p.number}
              className="group rounded-3xl border border-border bg-surface overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_40px_rgba(16,16,16,0.08)]"
            >
              <div>
                <Link
                  href={`/projects/${slug}`}
                  className="block relative aspect-[1200/630] bg-[#FAFAFA] border-b border-border overflow-hidden"
                >
                  <img
                    src={`/share/${slug}`}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent font-semibold">
                      {p.number} &middot; {info.category}
                    </span>
                    <Link
                      href={`/projects/${slug}`}
                      aria-label={`View ${p.title}`}
                      className="text-muted group-hover:text-accent transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <h2 className="font-display font-bold text-xl text-ink group-hover:text-accent transition-colors">
                    <Link href={`/projects/${slug}`}>{p.title}</Link>
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">{p.pitch}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-bg border border-border font-mono text-[10px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                  <Link
                    href={`/projects/${slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  {p.github !== '#' && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-ink transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
