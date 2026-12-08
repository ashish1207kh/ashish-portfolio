'use client';

import React, { useEffect, useRef, useState } from 'react';

const SCENES = [
  { id: 'identity', label: '01 // IDENTITY' },
  { id: 'arsenal', label: '02 // ARSENAL' },
  { id: 'missions', label: '03 // MISSIONS' },
  { id: 'projects', label: '04 // PROJECTS' },
  { id: 'credentials', label: '05 // CREDENTIALS' },
  { id: 'contact', label: '06 // CONTACT' },
];

export const HudAndProgress: React.FC = () => {
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState(SCENES[0].label);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorLabel, setCursorLabel] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setPct(Math.round((window.scrollY / total) * 100));

      for (let i = SCENES.length - 1; i >= 0; i--) {
        const el = document.getElementById(SCENES[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          setActive(SCENES[i].label);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (window.innerWidth < 768) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      const target = e.target as HTMLElement | null;
      const card = target?.closest('[data-cursor]');
      setCursorLabel(card?.getAttribute('data-cursor') || '');
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      {/* Top 2px cyan progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] bg-cyan z-50 transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />

      {/* Bottom-left desktop HUD */}
      <div
        aria-hidden="true"
        className="hidden md:flex fixed bottom-6 left-6 z-40 items-center gap-3 font-mono text-xs text-text-muted bg-bg/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/[0.08]"
      >
        <span className="text-cyan">{active}</span>
        <span>·</span>
        <span>{pct}%</span>
      </div>

      {/* Custom cursor (desktop only) */}
      <div className="hidden md:block fixed inset-0 pointer-events-none z-50" aria-hidden="true">
        <div
          ref={dotRef}
          className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-cyan"
        />
        <div
          ref={ringRef}
          className={`fixed top-0 left-0 -ml-[18px] -mt-[18px] w-9 h-9 rounded-full border border-cyan/50 flex items-center justify-center text-[8px] font-mono text-cyan transition-transform duration-150 ${
            cursorLabel ? 'scale-150 bg-cyan/10' : ''
          }`}
        >
          {cursorLabel}
        </div>
      </div>
    </>
  );
};
