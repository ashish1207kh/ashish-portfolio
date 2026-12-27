import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { sectionMeta, SectionInfo, pages } from '../seo';
import { Navbar } from '@/components/Navbar';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export const metadata = sectionMeta('contact');

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Navbar />
      <main className="pt-24">
        <SectionInfo id="contact" />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-6 space-y-3 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
          <h1
            className="font-display font-bold tracking-[-0.04em] text-ink"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}
          >
            {pages.contact[0]}
            <span className="text-accent">.</span>
          </h1>
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
