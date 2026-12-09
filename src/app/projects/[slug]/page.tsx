'use client';

import { useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import { CONTENT } from '@/data/content';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const toSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const project = CONTENT.projects.find((p) => toSlug(p.title) === params.slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-bg text-text-main py-20 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 font-mono text-xs text-cyan hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <div className="cyber-card rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="font-mono text-xs text-cyan">SYSTEM {project.number}</div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-text-main">
            {project.title}
          </h1>
          <p className="font-sans text-base sm:text-lg text-text-muted leading-relaxed">
            {project.pitch}
          </p>

          <ul className="space-y-2.5 text-sm sm:text-base text-text-muted border-t border-white/10 pt-6">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="text-cyan">›</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-cyan"
              >
                {t}
              </span>
            ))}
          </div>

          {project.github !== '#' && (
            <div className="pt-4 border-t border-white/10">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan text-bg font-mono text-xs font-semibold uppercase tracking-wider"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
