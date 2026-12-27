import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { CertificationsSection } from '@/components/CertificationsSection';
import { Footer } from '@/components/Footer';

export const metadata = sectionMeta('credentials');

export default function CredentialsPage() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Navbar />
      <main className="pt-20">
        <SectionInfo id="credentials" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
        </div>
        <CertificationsSection />
      </main>
      <Footer />
    </div>
  );
}
