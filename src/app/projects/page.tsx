import { Navbar } from '@/components/Navbar';
import { Scene04Projects } from '@/components/scenes/Scene04Projects';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <Scene04Projects />
    </div>
  );
}
