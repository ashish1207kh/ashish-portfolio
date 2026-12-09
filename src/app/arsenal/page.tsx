import { Navbar } from '@/components/Navbar';
import { Scene02Arsenal } from '@/components/scenes/Scene02Arsenal';

export default function ArsenalPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <Scene02Arsenal />
    </div>
  );
}
