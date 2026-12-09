import { Navbar } from '@/components/Navbar';
import { Scene06Contact } from '@/components/scenes/Scene06Contact';

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg text-text-main pt-[72px]">
      <Navbar />
      <Scene06Contact />
    </div>
  );
}
