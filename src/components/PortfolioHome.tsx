'use client';

import { useState, useCallback } from 'react';
import { Navbar } from '@/components/Navbar';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Scene00Boot } from '@/components/Scene00Boot';
import { HudAndProgress } from '@/components/HudAndProgress';
import { Scene01Identity } from '@/components/scenes/Scene01Identity';
import { Scene02Arsenal } from '@/components/scenes/Scene02Arsenal';
import { Scene03Missions } from '@/components/scenes/Scene03Missions';
import { Scene04Projects } from '@/components/scenes/Scene04Projects';
import { Scene05Credentials } from '@/components/scenes/Scene05Credentials';
import { ReelSlider } from '@/components/ReelSlider';
import { Scene06Contact } from '@/components/scenes/Scene06Contact';

export default function PortfolioHome() {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <SmoothScroll>
      <Scene00Boot ready={ready} progress={progress} />
      <HudAndProgress />
      <div className="min-h-screen bg-bg text-text-main">
        <Navbar />
        <main>
          <Scene01Identity onProgress={setProgress} onReady={handleReady} />
          <Scene02Arsenal />
          <Scene03Missions />
          <Scene04Projects />
          <Scene05Credentials />
          <ReelSlider />
          <Scene06Contact />
        </main>
      </div>
    </SmoothScroll>
  );
}
