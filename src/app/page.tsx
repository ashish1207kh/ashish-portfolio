import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { SkillsOrbitSection } from '@/components/SkillsOrbitSection';
import { EventsMapSection } from '@/components/EventsMapSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { AnimationDebugger } from '@/components/AnimationDebugger';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-bg text-ink">
      <Navbar />
      <main id="main">
        {/* Strict Reference Choreography Order (00:00 -> 00:24.66) */}
        <HeroSection />
        <SelectedWorkSection />
        <ExperienceSection />
        <SkillsOrbitSection />
        <EventsMapSection />
        <ContactSection />
      </main>
      <Footer />
      {process.env.NODE_ENV === 'development' && <AnimationDebugger />}
    </div>
  );
}
