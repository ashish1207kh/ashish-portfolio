import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { Scene06Contact } from '@/components/scenes/Scene06Contact';

export const metadata = sectionMeta('contact');

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <main>
        <SectionInfo id="contact" />
        <Scene06Contact />
      </main>
    </div>
  );
}
