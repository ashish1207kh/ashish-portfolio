import { Navbar } from '@/components/Navbar';
import { ReelSlider } from '@/components/ReelSlider';

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-bg text-text-main pt-[72px]">
      <Navbar />
      <ReelSlider />
    </div>
  );
}
