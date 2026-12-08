'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const TextReveal: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const chars = el.querySelectorAll('.tr-char');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { opacity: 0.2, filter: 'blur(2px)', color: '#00E5FF' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          color: '#E6EAF2',
          stagger: 0.02,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 40%',
            scrub: 0.5,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {text.split(' ').map((word, wi) => (
        <span key={wi} className="inline-block mr-[0.26em]">
          {word.split('').map((ch, ci) => (
            <span key={ci} className="tr-char inline-block">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
};
