'use client';

import React, { useEffect, useState } from 'react';

export const Scene00Boot: React.FC<{ ready: boolean; progress: number }> = ({
  ready,
  progress,
}) => {
  const [split, setSplit] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('boot_done') === '1') {
      setHidden(true);
      return;
    }
    if (ready) {
      const t1 = setTimeout(() => setSplit(true), 240);
      const t2 = setTimeout(() => {
        sessionStorage.setItem('boot_done', '1');
        setHidden(true);
      }, 950);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [ready]);

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top half curtain */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#05070D] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          split ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      {/* Bottom half curtain */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#05070D] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          split ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Content */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 transition-opacity duration-300 ${
          split ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Top-left monogram */}
        <div className="absolute top-6 left-6 sm:top-8 sm:left-10 font-display text-xl font-bold tracking-tighter text-[#00E5FF]">
          AN<span className="text-white">.</span>
        </div>

        {/* Subtle scattered cyan dots */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute top-[14%] left-[19%] h-2 w-2 rounded-full border border-[#00E5FF]/50" />
          <span className="absolute top-[16%] left-[26%] h-1.5 w-1.5 rounded-full bg-[#00E5FF]/80 shadow-[0_0_8px_#00E5FF]" />
          <span className="absolute top-[20%] left-[31%] h-1 w-1 rounded-full bg-[#00E5FF]/60" />
          <span className="absolute top-[22%] left-[34%] h-1 w-1 rounded-full bg-[#00E5FF]/70" />
          <span className="absolute bottom-[26%] right-[18%] h-1.5 w-1.5 rounded-full bg-[#00E5FF]/50" />
        </div>

        {/* Center hero-style title */}
        <div className="flex flex-col items-center text-center">
          <h1
            className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white"
            style={{
              textShadow:
                '0 0 24px rgba(0, 229, 255, 0.55), 0 0 60px rgba(0, 229, 255, 0.28)',
            }}
          >
            ASHISH N
          </h1>

          <p className="mt-4 font-mono text-xs sm:text-sm md:text-base tracking-wide text-[#00E5FF]">
            Full-Stack Developer &middot; Cyber Security Analyst &middot; Network Security Engineer
          </p>

          <p className="mt-3 font-mono text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#8A93A6]/80">
            BUILDING SECURE SYSTEMS
          </p>
        </div>

        {/* Bottom prompt + progress */}
        <div className="absolute bottom-8 flex flex-col items-center gap-2.5">
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#00E5FF]/70">
            &darr; SCROLL TO EXPLORE &middot; {Math.min(100, Math.round(progress))}%
          </span>
          <div className="h-[1px] w-36 bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#00E5FF] transition-all duration-150"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
