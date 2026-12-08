'use client';

import React, { useEffect, useState } from 'react';

const LINES = [
  '> initializing ashish.sys',
  '> loading modules: security, fullstack, network',
  '> establishing secure connection…',
  '> access granted',
];

export const Scene00Boot: React.FC<{ ready: boolean; progress: number }> = ({
  ready,
  progress,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [split, setSplit] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setLineIndex((i) => (i < LINES.length - 1 ? i + 1 : i));
    }, 280);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (ready && lineIndex >= LINES.length - 1) {
      const t1 = setTimeout(() => setSplit(true), 220);
      const t2 = setTimeout(() => setHidden(true), 900);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [ready, lineIndex]);

  if (hidden) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-50 pointer-events-none">
      {/* Top half */}
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-black transition-transform duration-700 ease-in-out ${
          split ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      {/* Bottom half */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-black transition-transform duration-700 ease-in-out ${
          split ? 'translate-y-full' : 'translate-y-0'
        }`}
      />
      {/* Terminal text */}
      <div
        className={`relative z-10 h-full flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
          split ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="w-full max-w-md space-y-2 font-mono text-xs sm:text-sm text-cyan">
          {LINES.slice(0, lineIndex + 1).map((l) => (
            <div key={l}>{l}</div>
          ))}
          <div className="pt-3 text-text-muted">
            LOADING FRAMES: <span className="text-cyan">{Math.min(100, progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
