'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { CONTENT } from '@/data/content';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [chennaiTime, setChennaiTime] = useState('IST');
  const year = new Date().getFullYear();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setChennaiTime(`${formatted} IST`);
      } catch {
        setChennaiTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !wordmarkRef.current || !footerRef.current) return;

    const ctx = gsap.context(() => {
      const chars = wordmarkRef.current!.querySelectorAll('.footer-char');
      gsap.fromTo(
        chars,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.045,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            id: 'footer',
            trigger: footerRef.current,
            start: 'top 92%',
            end: 'bottom bottom',
            scrub: 0.35,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const titleChars = 'ASHISH N.'.split('');

  return (
    <footer
      ref={footerRef}
      className="relative bg-footer text-white pt-16 sm:pt-24 pb-6 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        {/* Top Multi-Column Metadata Grid matching Reference Video */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/10 pb-14">
          {/* Left: Email & Location/Time */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${CONTENT.contact.email}`}
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white hover:text-accent transition-colors break-all"
            >
              {CONTENT.contact.email}
            </a>
            <p className="font-mono text-xs text-white/55">
              {CONTENT.contact.location} &middot; {chennaiTime}
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={CONTENT.resume}
                download="Ashish_N_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-white hover:border-accent hover:text-accent transition-colors"
              >
                Download Resume &darr;
              </a>
              <button
                type="button"
                onClick={scrollTop}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-ink text-xs font-semibold hover:bg-accent hover:text-white transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Center: Quick Navigation */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">
                Navigation
              </div>
              <ul className="space-y-2 text-white/75">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white transition-colors">
                    Selected Work ({CONTENT.projects.length})
                  </Link>
                </li>
                <li>
                  <Link href="/missions" className="hover:text-white transition-colors">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/arsenal" className="hover:text-white transition-colors">
                    Skills Matrix
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">
                Archive
              </div>
              <ul className="space-y-2 text-white/75">
                <li>
                  <Link href="/credentials" className="hover:text-white transition-colors">
                    Credentials
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-white transition-colors">
                    Event Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Socials */}
          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">
              Elsewhere
            </div>
            <ul className="space-y-2 text-white/75">
              <li>
                <a
                  href={CONTENT.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={CONTENT.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={CONTENT.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={CONTENT.contact.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  X (Twitter)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] text-white/45 -mb-8 sm:-mb-12">
          <span>&copy; {year} Ashish N. Cybersecurity &amp; Networking Portfolio.</span>
          <span>ashishcybersec.site</span>
        </div>

        {/* Enormous Full-Width White Wordmark */}
        <div
          ref={wordmarkRef}
          className="w-full overflow-hidden select-none pt-2"
          aria-label="ASHISH N."
        >
          <div className="font-display font-extrabold tracking-[-0.06em] leading-[0.82] text-white text-center whitespace-nowrap text-[17.5vw] sm:text-[18vw] xl:text-[17.2vw]">
            {titleChars.map((ch, idx) => (
              <span key={idx} className="inline-block overflow-hidden align-bottom">
                <span
                  className={`footer-char inline-block transition-colors duration-200 hover:text-accent ${
                    ch === '.' ? 'text-accent' : ''
                  }`}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
