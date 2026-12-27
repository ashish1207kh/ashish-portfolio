import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { ReelSlider } from '@/components/ReelSlider';

export const metadata = sectionMeta('gallery');

export default function GalleryPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <main>
        <SectionInfo id="gallery" />
        <ReelSlider />
      </main>
    </div>
  );
}
