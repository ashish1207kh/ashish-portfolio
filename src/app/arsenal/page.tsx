import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CONTENT } from '@/data/content';
import { sectionMeta, SectionInfo, pages } from '../seo';
import { Navbar } from '@/components/Navbar';
import { SkillsOrbitSection } from '@/components/SkillsOrbitSection';
import { TopologySection } from '@/components/TopologySection';
import { Footer } from '@/components/Footer';

export const metadata = sectionMeta('arsenal');

export default function ArsenalPage() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Navbar />
      <main className="pt-24">
        <SectionInfo id="arsenal" />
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
            {pages.arsenal[0]}
            <span className="text-accent">.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl">{pages.arsenal[1]}</p>
        </div>

        <SkillsOrbitSection />

        <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONTENT.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-3xl border border-border bg-surface p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-xl text-ink">{group.category}</h2>
                  <span className="font-mono text-xs text-accent">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-bg border border-border font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <TopologySection />
      </main>
      <Footer />
    </div>
  );
}
