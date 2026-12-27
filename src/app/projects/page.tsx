import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { ProjectsArchive } from '@/components/ProjectsArchive';
import { Footer } from '@/components/Footer';

export const metadata = sectionMeta('projects');

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink flex flex-col justify-between">
      <Navbar />
      <main className="pt-12">
        <SectionInfo id="projects" />
        <ProjectsArchive />
      </main>
      <Footer />
    </div>
  );
}
