import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { GalleryArchive } from '@/components/GalleryArchive';
import { Footer } from '@/components/Footer';

export const metadata = sectionMeta('gallery');

export default function GalleryPage() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Navbar />
      <main className="pt-12">
        <SectionInfo id="gallery" />
        <GalleryArchive />
      </main>
      <Footer />
    </div>
  );
}
