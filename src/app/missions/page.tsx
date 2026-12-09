import { Navbar } from '@/components/Navbar';
import { Scene03Missions } from '@/components/scenes/Scene03Missions';

export default function MissionsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <Scene03Missions />
    </div>
  );
}
