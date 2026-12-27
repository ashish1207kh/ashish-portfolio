import { sectionMeta, SectionInfo } from '../seo';
import { Navbar } from '@/components/Navbar';
import { Scene05Credentials } from '@/components/scenes/Scene05Credentials';

export const metadata = sectionMeta('credentials');

export default function CredentialsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <main>
        <SectionInfo id="credentials" />
        <Scene05Credentials />
      </main>
    </div>
  );
}
