import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { projects, meta, Schema, crumbs, origin, person } from '../../seo';

type Props = { params: { slug: string } };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
function lookup(slug: string) {
  return projects.find(p => p.slug === slug) ?? notFound();
}
export function generateMetadata({ params }: Props) {
  const p = lookup(params.slug);
  return meta('/projects/' + p.slug, p.title, p.pitch + ' ' + p.bullets[0] + '.');
}

export default function ProjectDetailPage({ params }: Props) {
  const project = lookup(params.slug);
  const path = '/projects/' + project.slug;
  const score = (p: typeof project) => p.tags.filter(t => project.tags.includes(t)).length;
  const related = projects.filter(p => p !== project).sort((a,b) => score(b) - score(a)).slice(0, 3);
  return (
    <main className="min-h-screen bg-bg text-text-main py-20 px-5 sm:px-8">
      <Schema graph={[crumbs([['Projects', '/projects'], [project.title, path]]), {
        '@type': project.github === '#' ? 'CreativeWork' : 'SoftwareSourceCode',
        name: project.title, url: origin + path, description: project.pitch,
        creator: { '@id': person }, keywords: project.tags,
        codeRepository: project.github === '#' ? undefined : project.github,
      }]} />
      <div className="max-w-3xl mx-auto space-y-8">
        <Link href="/projects" className="inline-flex items-center gap-2 font-mono text-xs text-cyan hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>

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
        <nav aria-label="More projects" className="space-y-3">
          <h2 className="text-xl font-display">More projects by Ashish N</h2>
          {related.map(p => <Link key={p.slug} href={'/projects/' + p.slug}
            className="block text-cyan hover:underline">{p.title}</Link>)}
        </nav>
        <Link className="inline-block text-text-muted hover:underline" href="/contact">Contact Ashish N</Link>
      </div>
    </main>
  );
}
