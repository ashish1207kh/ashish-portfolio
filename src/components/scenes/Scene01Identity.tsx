'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 79;
const frameSrc = (n: number) => `/frames/head/${String(n).padStart(3, '0')}.jpg`;

export const Scene01Identity: React.FC<{
  onProgress?: (pct: number) => void;
  onReady?: () => void;
}> = ({ onProgress, onReady }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particleRef = useRef<HTMLCanvasElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Rotating role typewriter
  useEffect(() => {
    const full = CONTENT.roles[roleIdx];
    const t = setTimeout(
      () => {
        if (!deleting) {
          setRoleText(full.slice(0, roleText.length + 1));
          if (roleText.length + 1 === full.length) setTimeout(() => setDeleting(true), 1200);
        } else {
          setRoleText(full.slice(0, roleText.length - 1));
          if (roleText.length === 0) {
            setDeleting(false);
            setRoleIdx((i) => (i + 1) % CONTENT.roles.length);
          }
        }
      },
      deleting ? 35 : 70
    );
    return () => clearTimeout(t);
  }, [roleText, deleting, roleIdx]);

  // Lightweight 2D particle field (max 120 desktop / 50 mobile)
  useEffect(() => {
    const pCanvas = particleRef.current;
    if (!pCanvas) return;
    const pCtx = pCanvas.getContext('2d');
    if (!pCtx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 50 : 120;
    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.0004,
      r: Math.random() * 1.4 + 0.5,
    }));

    let raf = 0;
    const render = () => {
      const w = (pCanvas.width = pCanvas.clientWidth);
      const h = (pCanvas.height = pCanvas.clientHeight);
      pCtx.clearRect(0, 0, w, h);
      pCtx.fillStyle = 'rgba(0, 229, 255, 0.35)';
      for (const d of dots) {
        d.x = (d.x + d.vx + 1) % 1;
        d.y = (d.y + d.vy + 1) % 1;
        pCtx.beginPath();
        pCtx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        pCtx.fill();
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Head sequence + GSAP ScrollTrigger choreography
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onProgress?.(100);
      onReady?.();
      return;
    }

    const canvas = canvasRef.current;
    const wrap = canvasWrapRef.current;
    const section = sectionRef.current;
    if (!canvas || !wrap || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bitmaps: (ImageBitmap | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const controller = new AbortController();
    let loaded = 0;
    let readyFired = false;
    const targetFrame = { current: 0 };
    let currentFrame = 0;
    let lastDrawn = -1;
    let raf = 0;

    const nearest = (idx: number) => {
      if (bitmaps[idx]) return bitmaps[idx];
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (idx - d >= 0 && bitmaps[idx - d]) return bitmaps[idx - d];
        if (idx + d < TOTAL_FRAMES && bitmaps[idx + d]) return bitmaps[idx + d];
      }
      return null;
    };

    const draw = (idx: number) => {
      const bmp = nearest(idx);
      if (!bmp) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const imgR = bmp.width / bmp.height;
      const canR = w / h;
      let dw = w;
      let dh = h;
      let ox = 0;
      let oy = 0;
      if (imgR > canR) {
        dw = h * imgR;
        ox = (w - dw) / 2;
      } else {
        dh = w / imgR;
        oy = w < 768 ? (h - dh) * 0.28 : (h - dh) / 2;
      }
      ctx.drawImage(bmp, ox, oy, dw, dh);
      ctx.restore();
    };

    const loadOne = async (i: number) => {
      try {
        const res = await fetch(frameSrc(i + 1), { signal: controller.signal });
        if (!res.ok) return;
        const bmp = await createImageBitmap(await res.blob());
        if (controller.signal.aborted) { bmp.close(); return; }
        bitmaps[i] = bmp;
        loaded++;
        onProgress?.(Math.min(100, Math.round((loaded / 10) * 100)));
        if (i === 0 && lastDrawn === -1) {
          draw(0);
          lastDrawn = 0;
        }
        if (!readyFired && loaded >= 10) {
          readyFired = true;
          onReady?.();
        }
      } catch {
        // ignore
      }
    };

    const fallback = window.setTimeout(() => {
      if (!readyFired) {
        readyFired = true;
        onProgress?.(100);
        onReady?.();
      }
    }, 2500);
    // Fetch a sparse preview first, then fill gaps without flooding the network.
    const queue = Array.from({ length: TOTAL_FRAMES }, (_, i) => i)
      .sort((a, b) => Number(a % 8 !== 0) - Number(b % 8 !== 0));
    const worker = async () => {
      while (!controller.signal.aborted && queue.length) await loadOne(queue.shift()!);
    };
    for (let i = 0; i < 5; i++) void worker();

    const loop = () => {
      currentFrame += (targetFrame.current - currentFrame) * 0.12;
      const r = Math.round(currentFrame);
      if (r !== lastDrawn) {
        draw(r);
        lastDrawn = r;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const gCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=500%',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            targetFrame.current = self.progress * (TOTAL_FRAMES - 1);
          },
        },
      });

      // 0-20% Hero -> fade out, face shifts right for About
      tl.to('.s1-hero', { opacity: 0, y: -24, duration: 0.06 }, 0.18)
        .to(wrap, { xPercent: window.innerWidth >= 768 ? 20 : 0, duration: 0.12 }, 0.18);
      // 20-40% Identity/About
      tl.fromTo('.s1-about', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.06 }, 0.20)
        .to('.s1-about', { opacity: 0, y: -24, duration: 0.06 }, 0.38);
      // 40-60% Stats
      tl.fromTo('.s1-stats', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.06 }, 0.40)
        .to('.s1-stats', { opacity: 0, y: -24, duration: 0.06 }, 0.58);
      // 60-80% What I Do
      tl.fromTo('.s1-what', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.06 }, 0.60)
        .to('.s1-w1', { opacity: 1, duration: 0.04 }, 0.63)
        .to('.s1-w2', { opacity: 1, duration: 0.04 }, 0.67)
        .to('.s1-w3', { opacity: 1, duration: 0.04 }, 0.71)
        .to('.s1-what', { opacity: 0, y: -24, duration: 0.06 }, 0.78);
      // 80-100% Canvas re-centers, darkens & scales to 0.92 with rounded corners
      tl.to(wrap, { xPercent: 0, scale: 0.92, borderRadius: '24px', opacity: 0.2, duration: 0.15 }, 0.82);
    }, sectionRef);

    return () => {
      cancelAnimationFrame(raf);
      controller.abort();
      window.clearTimeout(fallback);
      bitmaps.forEach(b => b?.close());
      gCtx.revert();
    };
  }, [onProgress, onReady]);

  return (
    <section id="identity" ref={sectionRef} className="relative w-full h-[100svh] overflow-hidden bg-bg">
      <div ref={canvasWrapRef} className="absolute inset-0 overflow-hidden will-change-transform">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Left-to-right dark gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[4] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,7,13,0.88) 0%, rgba(5,7,13,0.45) 38%, rgba(5,7,13,0) 60%)',
        }}
      />

      {/* Lightweight 2D particle field */}
      <canvas
        ref={particleRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-[6] pointer-events-none"
      />

      {/* Chapters on left (desktop) / bottom third (mobile) */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-5 sm:px-8 pt-[72px] flex items-end md:items-center pb-10 md:pb-0">
        {/* 0-20% HERO */}
        <div className="s1-hero absolute left-5 sm:left-8 right-5 md:right-auto max-w-2xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            01 {'//'} IDENTITY
          </p>
          <h1
            className="font-display font-bold tracking-[-0.04em] leading-none text-text-main"
            style={{ fontSize: 'clamp(3rem, 9vw, 7.5rem)' }}
          >
            {CONTENT.name}
          </h1>
          <p className="font-mono text-sm sm:text-lg text-text-main md:text-violet h-7">
            {roleText}
            <span className="inline-block w-0.5 h-4 bg-cyan ml-1 animate-pulse" />
          </p>
          <p className="font-sans text-sm sm:text-base text-text-muted max-w-xl">
            {CONTENT.tagline}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-lg bg-cyan text-bg font-mono text-xs font-semibold tracking-wider uppercase"
            >
              [View Projects]
            </a>
            <a
              href={CONTENT.resume}
              download="Ashish_N_Resume.pdf"
              className="px-5 py-2.5 rounded-lg cyber-card font-mono text-xs font-semibold tracking-wider uppercase text-text-main"
            >
              [Download Resume]
            </a>
          </div>
        </div>

        {/* 20-40% ABOUT */}
        <div className="s1-about opacity-0 absolute left-5 sm:left-8 right-5 md:right-auto max-w-xl space-y-3 pointer-events-none">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            01 {'//'} IDENTITY
          </p>
          <h2
            className="font-display font-bold tracking-[-0.03em] text-text-main"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Security-First Engineering.
          </h2>
          <p className="font-sans text-sm sm:text-base text-text-muted leading-relaxed">
            {CONTENT.about}
          </p>
        </div>

        {/* 40-60% STATS */}
        <div className="s1-stats opacity-0 absolute left-5 sm:left-8 right-5 md:right-auto max-w-lg w-auto sm:w-full pointer-events-none">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan mb-2">
            01 {'//'} METRICS
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-text-main tracking-[-0.03em] mb-4">
            By the numbers.
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {CONTENT.stats.map((s) => (
              <div key={s.label} className="cyber-card rounded-xl p-3.5 sm:p-5">
                <div className="font-display font-bold text-2xl sm:text-4xl text-cyan">
                  {s.value}
                  {s.suffix || ''}
                </div>
                <div className="font-mono text-[11px] sm:text-xs text-text-muted mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 60-80% WHAT I DO */}
        <div className="s1-what opacity-0 absolute left-5 sm:left-8 right-5 md:right-auto max-w-xl space-y-3 pointer-events-none">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            WHAT I DO
          </p>
          {CONTENT.whatIDo.map((line, i) => (
            <p
              key={line}
              className={`s1-w${i + 1} opacity-25 font-display text-lg sm:text-2xl text-text-main`}
            >
              <span className="text-cyan mr-2">&gt;</span>
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
