import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import { projects, meta, Schema, crumbs, origin, person } from '../../seo';
import { story } from '@/data/editorial';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function lookup(slug: string) {
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: Props) {
  const p = lookup(params.slug);
  return meta('/projects/' + p.slug, p.title, p.pitch + ' ' + p.bullets[0] + '.');
}

export default function ProjectDetailPage({ params }: Props) {
  const project = lookup(params.slug);
  const path = '/projects/' + project.slug;
  const { category, summary, approach } = story(project);
  const score = (p: typeof project) => p.tags.filter((t) => project.tags.includes(t)).length;
  const related = projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  const next = projects[Number(project.number) % projects.length];

  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Schema
        graph={[
          crumbs([
            ['Projects', '/projects'],
            [project.title, path],
          ]),
          {
            '@type': project.github === '#' ? 'CreativeWork' : 'SoftwareSourceCode',
            name: project.title,
            url: origin + path,
            description: project.pitch,
            creator: { '@id': person },
            keywords: project.tags,
            codeRepository: project.github === '#' ? undefined : project.github,
          },
        ]}
      />
      <Navbar />

      <main className="pt-28 pb-24 px-5 sm:px-8 max-w-5xl mx-auto w-full space-y-12">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All {projects.length} Projects</span>
        </Link>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-accent-soft text-accent font-mono text-xs font-semibold">
              {project.number} &middot; {category}
            </span>
          </div>
          <h1
            className="font-display font-bold tracking-[-0.04em] leading-[1.02] text-ink"
            style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)' }}
          >
            {project.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted max-w-3xl leading-relaxed">{summary}</p>
        </div>

        <div className="rounded-[28px] overflow-hidden border border-border bg-[#FAFAFA] aspect-[1200/630]">
          <img
            src={`/share/${project.slug}`}
            alt={project.title}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-border pt-10">
          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display font-bold text-2xl text-ink">Architecture &amp; Details</h2>
              <p className="text-base text-ink/85 leading-relaxed">{approach}</p>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-muted border-t border-border pt-5">
              {project.bullets.map((b, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-accent font-mono">&rsaquo;</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
                Technologies
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-bg border border-border font-mono text-xs text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.github !== '#' && (
                <div className="pt-4 border-t border-border flex flex-wrap gap-2.5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white text-xs font-semibold hover:bg-accent transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>View on GitHub</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <nav aria-label="More projects" className="border-t border-border pt-10 space-y-4">
          <h2 className="font-display font-bold text-xl text-ink">More projects by Ashish N</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-2xl border border-border bg-surface p-4 hover:border-accent transition-colors flex flex-col justify-between gap-2"
              >
                <span className="font-mono text-[11px] text-accent">{p.number}</span>
                <span className="font-display font-bold text-base text-ink">{p.title}</span>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  Read case study <ArrowUpRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </nav>

        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between rounded-3xl border border-border bg-surface p-6 sm:p-8 hover:border-accent transition-colors"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              Next Case Study &middot; {next.number}
            </span>
            <div className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1 group-hover:text-accent transition-colors">
              {next.title}
            </div>
          </div>
          <span className="h-12 w-12 rounded-full bg-ink text-white flex items-center justify-center group-hover:bg-accent transition-colors">
            <ArrowRight className="w-5 h-5" />
          </span>
        </Link>
      </main>

      <Footer />
    </div>
  );
}
