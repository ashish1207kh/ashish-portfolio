'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

const WORD_ONE = 'ASHISH N.'.split('');
const WORD_TWO = 'PORTFOLIO'.split('');

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textMaskRef = useRef<HTMLDivElement>(null);
  const scrollTextRef = useRef<HTMLDivElement>(null);
  const exitWrapRef = useRef<HTMLDivElement>(null);
  const scrollPortraitRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLDivElement>(null);
  const word2Ref = useRef<HTMLDivElement>(null);
  const pillSliderRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<0 | 1>(0);
  const isScrolledAwayRef = useRef(false);
  const cycleTimerRef = useRef<number | null>(null);
  const controlsHiddenRef = useRef(false);

  const [activeTab, setActiveTab] = useState<0 | 1>(0);
  const [controlsHidden, setControlsHidden] = useState(false);

  const animateWordSwitch = (target: 0 | 1, immediateDelay = 0.26) => {
    const word1 = word1Ref.current;
    const word2 = word2Ref.current;
    const pillSlider = pillSliderRef.current;
    if (!word1 || !word2 || !pillSlider) return;

    const w1Chars = word1.querySelectorAll('.character');
    const w2Chars = word2.querySelectorAll('.character');

    gsap.killTweensOf([word1, word2, w1Chars, w2Chars, pillSlider]);
    activeTabRef.current = target;
    setActiveTab(target);

    gsap.to(pillSlider, {
      xPercent: target === 0 ? 0 : 100,
      duration: 0.38,
      ease: 'power3.inOut',
    });

    if (target === 1) {
      gsap.set(word1, { scale: 1, y: 0, opacity: 1 });
      gsap.to(word1, { scale: 1.14, y: -6, duration: 0.44, ease: 'power2.inOut' });
      gsap.to(w1Chars, {
        yPercent: -115,
        duration: 0.22,
        stagger: 0.015,
        ease: 'power3.in',
        delay: Math.max(0, immediateDelay - 0.1),
      });
      gsap.set(word2, { scale: 1, y: 0, opacity: 1 });
      gsap.fromTo(
        w2Chars,
        { yPercent: 115, filter: 'blur(0px)' },
        {
          yPercent: 0,
          filter: 'blur(0px)',
          duration: 0.44,
          stagger: 0.042,
          ease: 'power3.out',
          delay: immediateDelay,
        }
      );
    } else {
      gsap.set(word2, { scale: 1, y: 0, opacity: 1 });
      gsap.to(word2, { scale: 1.14, y: -6, duration: 0.44, ease: 'power2.inOut' });
      gsap.to(w2Chars, {
        yPercent: -115,
        duration: 0.22,
        stagger: 0.015,
        ease: 'power3.in',
        delay: Math.max(0, immediateDelay - 0.1),
      });
      gsap.set(word1, { scale: 1, y: 0, opacity: 1 });
      gsap.fromTo(
        w1Chars,
        { yPercent: 115, filter: 'blur(0px)' },
        {
          yPercent: 0,
          filter: 'blur(0px)',
          duration: 0.44,
          stagger: 0.042,
          ease: 'power3.out',
          delay: immediateDelay,
        }
      );
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    const clearCycleTimer = () => {
      if (cycleTimerRef.current !== null) {
        window.clearInterval(cycleTimerRef.current);
        cycleTimerRef.current = null;
      }
    };

    const startCycleTimer = () => {
      clearCycleTimer();
      cycleTimerRef.current = window.setInterval(() => {
        if (document.hidden || isScrolledAwayRef.current) return;
        const next: 0 | 1 = activeTabRef.current === 0 ? 1 : 0;
        animateWordSwitch(next, 0.26);
      }, 2600);
    };

    const setupHero = (isTouch: boolean) => {
      const section = sectionRef.current;
      const word1 = word1Ref.current;
      const word2 = word2Ref.current;
      const scrollText = scrollTextRef.current;
      const exitWrap = exitWrapRef.current;
      const scrollPortrait = scrollPortraitRef.current;
      const pillSlider = pillSliderRef.current;
      if (
        !section ||
        !word1 ||
        !word2 ||
        !scrollText ||
        !exitWrap ||
        !scrollPortrait ||
        !pillSlider
      ) {
        return;
      }

      const w1Chars = word1.querySelectorAll('.character');
      const w2Chars = word2.querySelectorAll('.character');
      const annotations = section.querySelectorAll('.hero-annotations');
      const sideControls = section.querySelectorAll('.hero-side-control');

      // Initial pose: ASHISH N. visible behind portrait, pill on tab 0
      gsap.set(word1, { scale: 1, y: 0, opacity: 1 });
      gsap.set(word2, { scale: 1, y: 0, opacity: 1 });
      gsap.set(w1Chars, { yPercent: 0 });
      gsap.set(w2Chars, { yPercent: 115, filter: 'blur(0px)' });
      gsap.set(pillSlider, { xPercent: 0 });
      gsap.set(exitWrap, { yPercent: 0, opacity: 1, filter: 'blur(0px)' });
      activeTabRef.current = 0;
      setActiveTab(0);

      // Quick opening switch after 0.6s, then continuous alternating loop every 2.6s
      const firstFlipTimer = window.setTimeout(() => {
        if (!isScrolledAwayRef.current && !document.hidden) {
          animateWordSwitch(1, 0.26);
        }
        startCycleTimer();
      }, 650);

      // 2. Reversible camera push-in pinned ScrollTrigger (normalized 0 -> 1)
      const scrollDistance = () =>
        Math.round(window.innerHeight * (isTouch ? 1.05 : 1.55));

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          id: 'hero-scroll',
          trigger: section,
          pin: true,
          scrub: isTouch ? 0.25 : 0.42,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: scrollDistance,
          onUpdate: (self) => {
            isScrolledAwayRef.current = self.progress > 0.35;
            const shouldHide = self.progress >= 0.72;
            if (shouldHide !== controlsHiddenRef.current) {
              controlsHiddenRef.current = shouldHide;
              setControlsHidden(shouldHide);
            }
          },
        },
      });

      // 0 -> 18%: Hold legibility, gentle ease
      scrollTl.to(
        scrollText,
        {
          scale: 1.035,
          y: '-1.5vh',
          duration: 0.18,
          ease: 'none',
        },
        0
      );
      scrollTl.to(
        scrollPortrait,
        {
          scale: 1.008,
          y: '-0.3vh',
          duration: 0.18,
          ease: 'none',
        },
        0
      );

      // 18% -> 55%: Controlled camera push-in (background lettering travels faster than foreground face)
      scrollTl.to(
        scrollText,
        {
          scale: 1.16,
          y: '-10vh',
          duration: 0.37,
          ease: 'none',
        },
        0.18
      );
      scrollTl.to(
        scrollPortrait,
        {
          scale: 1.045,
          y: '-2vh',
          duration: 0.37,
          ease: 'none',
        },
        0.18
      );

      // 55% -> 80%: Active word exits smoothly UP through mask regardless of which word is active
      scrollTl.to(
        exitWrap,
        {
          yPercent: -115,
          opacity: 0.12,
          filter: 'blur(1.5px)',
          duration: 0.2,
          ease: 'power2.in',
        },
        0.55
      );
      scrollTl.to(
        annotations,
        {
          opacity: 0,
          y: -12,
          stagger: 0.02,
          duration: 0.16,
          ease: 'none',
        },
        0.55
      );
      scrollTl.to(
        sideControls,
        {
          opacity: 0,
          y: 10,
          duration: 0.18,
          ease: 'none',
        },
        0.56
      );

      // 80% -> 100%: Portrait exits upward cleanly into Selected Work with zero blank gap
      scrollTl.to(
        scrollPortrait,
        {
          y: '-16vh',
          opacity: 0,
          duration: 0.2,
          ease: 'none',
        },
        0.8
      );

      return () => {
        window.clearTimeout(firstFlipTimer);
        clearCycleTimer();
        scrollTl.scrollTrigger?.kill();
        scrollTl.kill();
      };
    };

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => setupHero(false));
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => setupHero(true));

    // Reduced-motion fallback: static PORTFOLIO pose behind portrait, everything accessible
    mm.add('(prefers-reduced-motion: reduce)', () => {
      clearCycleTimer();
      if (word1Ref.current) gsap.set(word1Ref.current, { opacity: 0 });
      if (word2Ref.current) gsap.set(word2Ref.current.querySelectorAll('.character'), { yPercent: 0 });
      if (pillSliderRef.current) gsap.set(pillSliderRef.current, { xPercent: 100 });
      activeTabRef.current = 1;
      setActiveTab(1);
    });

    return () => {
      clearCycleTimer();
      mm.revert();
    };
  }, []);

  const switchWord = (target: 0 | 1) => {
    animateWordSwitch(target, 0.14);
    if (cycleTimerRef.current !== null) {
      window.clearInterval(cycleTimerRef.current);
      cycleTimerRef.current = window.setInterval(() => {
        if (document.hidden || isScrolledAwayRef.current) return;
        const next: 0 | 1 = activeTabRef.current === 0 ? 1 : 0;
        animateWordSwitch(next, 0.26);
      }, 2600);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero relative min-h-[100svh] h-[100svh] w-full overflow-hidden bg-bg pt-20 sm:pt-24 flex flex-col justify-between"
    >
      {/* Mobile Header Summary */}
      <div
        aria-hidden={controlsHidden}
        className="hero-side-control lg:hidden text-center px-5 pt-3 space-y-1 z-20"
      >
        <p className="font-display font-medium text-lg leading-tight text-ink">
          Cybersecurity &amp; Networking.
        </p>
        <p className="text-sm text-muted">
          CompTIA Security+ (823/900) · VAPT &amp; SOC.
        </p>
        <div className="inline-flex items-center gap-1.5 pt-0.5 font-mono text-[11px] text-ink/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>Chennai, India · Class of 2027</span>
        </div>
      </div>

      {/* Main 4-Layer Viewport Stage */}
      <div className="relative flex-1 flex items-end justify-center w-full max-w-[1600px] mx-auto px-2 sm:px-6 min-h-[58svh] sm:min-h-[76svh]">
        {/* Layer 2: Masked Typography (decorative background, strictly behind portrait z-0) */}
        <div
          ref={textMaskRef}
          aria-hidden="true"
          className="hero-text-mask pointer-events-none select-none overflow-hidden absolute inset-x-0 bottom-[285px] sm:bottom-[320px] md:bottom-auto md:top-[20%] h-[21vw] sm:h-[19vw] lg:h-[17.5vw] z-0 flex items-center justify-center"
        >
          {/* Outer scroll transform wrapper */}
          <div
            ref={scrollTextRef}
            className="relative w-full h-full flex items-center justify-center origin-center will-change-transform"
          >
            <div
              ref={exitWrapRef}
              className="relative w-full h-full flex items-center justify-center will-change-transform"
            >
              {/* Word 1: ASHISH N. */}
              <div
                ref={word1Ref}
                className="hero-word absolute inset-0 flex items-center justify-center overflow-hidden font-display font-extrabold uppercase tracking-[-0.055em] leading-none text-[#18181B] whitespace-nowrap origin-center will-change-transform text-[16.2vw] sm:text-[15.2vw] lg:text-[14.2vw]"
              >
                {WORD_ONE.map((ch, i) => (
                  <span key={i} className="inline-block overflow-hidden">
                    <span className="character inline-block will-change-transform">
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  </span>
                ))}
              </div>

              {/* Word 2: PORTFOLIO */}
              <div
                ref={word2Ref}
                className="hero-word absolute inset-0 flex items-center justify-center overflow-hidden font-display font-extrabold uppercase tracking-[-0.055em] leading-none text-[#18181B] whitespace-nowrap origin-center will-change-transform text-[16.2vw] sm:text-[15.2vw] lg:text-[14.2vw]"
              >
                {WORD_TWO.map((ch, i) => (
                  <span key={i} className="inline-block overflow-hidden">
                    <span className="character inline-block will-change-transform">{ch}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Annotations */}
        <div
          aria-hidden="true"
          className="hero-annotations hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-surface/95 border border-border shadow-sm absolute left-[24%] lg:left-[28%] bottom-[42%] z-20"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          <span className="font-mono text-[11px] text-ink">01 &mdash; Cybersecurity</span>
        </div>

        <div
          aria-hidden="true"
          className="hero-annotations hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-surface/95 border border-border shadow-sm absolute right-[20%] lg:right-[26%] bottom-[38%] z-20"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="font-mono text-[11px] text-ink">02 &mdash; Network Security</span>
        </div>

        <div
          aria-hidden="true"
          className="hero-annotations hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-surface/95 border border-border shadow-sm absolute right-[22%] bottom-[16%] z-20"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[11px] text-ink">03 &mdash; VAPT &amp; SOC</span>
        </div>

        {/* Layer 3: Portrait ABOVE Typography (z-10), origin near eyes */}
        <div
          ref={scrollPortraitRef}
          style={{ transformOrigin: '50% 28%' }}
          className="hero-portrait relative z-10 w-[82vw] max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] flex items-end justify-center pointer-events-none select-none will-change-transform"
        >
          <img
            src="/images/ashish-portrait-bw.png"
            alt="Ashish N — Cybersecurity & Networking Portfolio"
            width={953}
            height={1021}
            className="w-full h-auto object-contain block"
            style={{
              maskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
            }}
          />
        </div>

        {/* Layer 4: Accessible H1, Actions & Resume Links */}
        <div
          aria-hidden={controlsHidden}
          className={`hero-actions hero-side-control hidden lg:flex flex-col gap-3 absolute left-6 bottom-8 z-20 max-w-md ${
            controlsHidden ? 'pointer-events-none' : ''
          }`}
        >
          <h1 className="font-display font-medium text-2xl leading-snug tracking-tight text-ink">
            Ashish N &mdash; Cybersecurity &amp; Networking.
            <br />
            <span className="text-muted text-xl">VAPT, SOC &amp; Full-Stack Security.</span>
          </h1>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span>{CONTENT.contact.location} · Security+ SY0-701 (823/900)</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              tabIndex={controlsHidden ? -1 : 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink text-white text-xs font-medium hover:bg-accent transition-colors"
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={CONTENT.resume}
              download="Ashish_N_Resume.pdf"
              tabIndex={controlsHidden ? -1 : 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-medium text-ink hover:border-ink transition-colors"
            >
              <span>Download Résumé</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={CONTENT.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={controlsHidden ? -1 : 0}
              className="text-xs font-medium text-muted hover:text-ink underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={CONTENT.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={controlsHidden ? -1 : 0}
              className="text-xs font-medium text-muted hover:text-ink underline underline-offset-4"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Center-Bottom Capsule Pill with Sliding Active Indicator */}
        <div
          aria-hidden={controlsHidden}
          className={`hero-actions hero-side-control absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 xl:left-1/2 xl:-translate-x-1/2 z-30 ${
            controlsHidden ? 'pointer-events-none' : ''
          }`}
        >
          <div className="relative isolate grid grid-cols-2 w-[236px] sm:w-[256px] p-1 rounded-full bg-white border border-border shadow-[0_12px_32px_rgba(16,16,16,0.12)]">
            <div
              ref={pillSliderRef}
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#101010] pointer-events-none z-0"
            />
            <button
              type="button"
              tabIndex={controlsHidden ? -1 : 0}
              onClick={() => switchWord(0)}
              aria-pressed={activeTab === 0}
              className="relative z-10 py-2 rounded-full text-xs font-medium text-white mix-blend-difference cursor-pointer"
            >
              Ashish N.
            </button>
            <button
              type="button"
              tabIndex={controlsHidden ? -1 : 0}
              onClick={() => switchWord(1)}
              aria-pressed={activeTab === 1}
              className="relative z-10 py-2 rounded-full text-xs font-medium text-white mix-blend-difference cursor-pointer"
            >
              Portfolio
            </button>
          </div>
        </div>

        {/* Right Compact Verified Stats */}
        <div
          aria-hidden={controlsHidden}
          className="hero-actions hero-side-control hidden lg:flex flex-col items-end gap-4 absolute right-6 bottom-8 z-20 text-right"
        >
          {[CONTENT.stats[0], CONTENT.stats[3], CONTENT.stats[2]].map((s) => (
            <div key={s.label}>
              <div className="font-display font-bold text-2xl leading-none text-ink">
                {s.value}
                {s.suffix || ''}
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted mt-1">
                {s.label}
              </div>
            </div>
          ))}
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted pt-1">
            SCROLL &darr;
          </span>
        </div>
      </div>
    </section>
  );
};
