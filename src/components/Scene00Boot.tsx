'use client';

import React, { useEffect, useState } from 'react';

export const Scene00Boot: React.FC<{ ready: boolean; progress: number }> = ({
  ready,
  progress,
}) => {
  const [split, setSplit] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (ready) {
      const t1 = setTimeout(() => setSplit(true), 180);
      const t2 = setTimeout(() => setHidden(true), 850);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [ready]);

  if (hidden) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-50 pointer-events-none">
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#05070D] transition-transform duration-700 ease-in-out ${
          split ? '-translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#05070D] transition-transform duration-700 ease-in-out ${
          split ? 'translate-y-full' : 'translate-y-0'
        }`}
      />
      <div
        className={`relative z-10 h-full flex flex-col items-center justify-center gap-5 px-6 transition-opacity duration-300 ${
          split ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-text-main">
          ASHISH N<span className="text-cyan">.</span>
        </div>
        <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan to-violet transition-all duration-150"
            style={{ width: `${Math.min(100, Math.max(8, progress))}%` }}
          />
        </div>
      </div>
    </div>
  );
};
