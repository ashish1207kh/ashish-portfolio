import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CONTENT } from '@/data/content';
import { sectionMeta, SectionInfo, pages } from '../seo';
import { Navbar } from '@/components/Navbar';
import { ExperienceSection } from '@/components/ExperienceSection';
import { Footer } from '@/components/Footer';

export const metadata = sectionMeta('missions');

export default function MissionsPage() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Navbar />
      <main className="pt-24">
        <SectionInfo id="missions" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-8 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
          <h1
            className="font-display font-bold tracking-[-0.04em] text-ink"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
          >
            {pages.missions[0]}
            <span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl">{pages.missions[1]}</p>
        </div>

        <ExperienceSection />

        <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto border-t border-border space-y-6">
          <h2 className="font-display font-bold text-2xl text-ink">Leadership &amp; Competitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {CONTENT.leadership.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-surface px-4 py-3.5 text-sm text-ink flex items-center gap-2.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
