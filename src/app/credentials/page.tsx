import { Navbar } from '@/components/Navbar';
import { Scene05Credentials } from '@/components/scenes/Scene05Credentials';

export default function CredentialsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <Scene05Credentials />
    </div>
  );
}
