import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { Scene04Projects } from '@/components/scenes/Scene04Projects';

export const metadata = sectionMeta('projects');

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <main>
        <SectionInfo id="projects" />
        <Scene04Projects />
      </main>
    </div>
  );
}
