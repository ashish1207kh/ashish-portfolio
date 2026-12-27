'use client';

import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PCTS = [0, 10, 25, 50, 75, 90, 100];

export const AnimationDebugger: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [currentPct, setCurrentPct] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (process.env.NODE_ENV === 'development' || params.get('debug') === '1') {
      setVisible(params.get('debug') === '1');
    }
  }, []);

  if (!visible) return null;

  const scrubTimeline = (pct: number) => {
    setCurrentPct(pct);
    const p = pct / 100;
    if (activeId === 'hero') {
      const heroTl = gsap.getById('hero');
      if (heroTl) {
        heroTl.pause(heroTl.duration() * p);
      }
      return;
    }

    const triggers = ScrollTrigger.getAll();
    const match = triggers.find((st) => st.vars.id === activeId);
    if (match) {
      const targetY = match.start + (match.end - match.start) * p;
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      ScrollTrigger.update();
    }
  };

  const timelines = ['hero', 'work', 'experience', 'skills', 'map', 'footer'];

  return (
    <div
      id="anim-debugger"
      className="fixed bottom-4 right-4 z-[95] rounded-2xl border border-ink/20 bg-white/95 backdrop-blur-md p-3.5 shadow-2xl space-y-2.5 max-w-xs text-xs font-mono"
    >
      <div className="flex items-center justify-between">
        <span className="font-bold text-ink">ANIM DEBUGGER</span>
        <span className="text-accent">{currentPct}%</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {timelines.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveId(id)}
            className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
              activeId === id ? 'bg-ink text-white' : 'bg-bg text-muted'
            }`}
          >
            {id}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1">
        {PCTS.map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => scrubTimeline(pct)}
            className={`px-2 py-0.5 rounded border text-[10px] cursor-pointer ${
              currentPct === pct ? 'border-accent bg-accent-soft text-accent' : 'border-border text-ink'
            }`}
          >
            {pct}%
          </button>
        ))}
      </div>
    </div>
  );
};
