'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    ScrollTrigger.normalizeScroll(true);

    const lenis = new Lenis({
      lerp: 0.08,
      syncTouch: false,
      smoothWheel: true,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Bidirectional scroll-scrubbed fade-in / fade-out for .scroll-reveal elements
    const revealCtx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.12, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'top 62%',
              scrub: 0.5,
            },
          }
        );
        gsap.to(el, {
          opacity: 0.25,
          y: -20,
          ease: 'power1.in',
          scrollTrigger: {
            trigger: el,
            start: 'bottom 32%',
            end: 'bottom 5%',
            scrub: 0.5,
          },
        });
      });
    });

    return () => {
      revealCtx.revert();
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};
