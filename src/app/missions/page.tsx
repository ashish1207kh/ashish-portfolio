import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { Scene03Missions } from '@/components/scenes/Scene03Missions';

export const metadata = sectionMeta('missions');

export default function MissionsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <main>
        <SectionInfo id="missions" />
        <Scene03Missions />
      </main>
    </div>
  );
}
