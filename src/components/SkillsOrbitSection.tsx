'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Shield,
  Network,
  Terminal,
  Code2,
  Lock,
  Radar,
  Globe,
  Cpu,
  Database,
  ArrowUpRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SkillTool {
  name: string;
  category: 'Cybersecurity' | 'Networking' | 'Development' | 'Tools & Technologies';
  side: 'right' | 'left';
  // Deterministic percentage offsets relative to the desktop stage container (center is 50%, 50%)
  posDesktop: { left: string; top: string };
  desc: string;
  logo?: string;
  fallbackIcon: React.ComponentType<{ className?: string }>;
}

const TOOLS: SkillTool[] = [
  // RIGHT SIDE (8 tools — revealed 0–25%)
  {
    name: 'Wireshark',
    category: 'Tools & Technologies',
    side: 'right',
    posDesktop: { left: '74%', top: '20%' },
    desc: 'Deep packet inspection, protocol anomaly triage and pcap forensic analysis.',
    logo: 'https://cdn.simpleicons.org/wireshark/1679A7',
    fallbackIcon: Network,
  },
  {
    name: 'Python',
    category: 'Development',
    side: 'right',
    posDesktop: { left: '84%', top: '26%' },
    desc: 'Security utilities, FastAPI services, Isolation Forest & LSTM pipelines.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    fallbackIcon: Code2,
  },
  {
    name: 'Burp Suite',
    category: 'Cybersecurity',
    side: 'right',
    posDesktop: { left: '77%', top: '38%' },
    desc: 'Web application proxy interception, auth testing and vulnerability checks.',
    logo: 'https://cdn.simpleicons.org/burpsuite/FF6633',
    fallbackIcon: Shield,
  },
  {
    name: 'React',
    category: 'Development',
    side: 'right',
    posDesktop: { left: '88%', top: '44%' },
    desc: 'Interactive SOC dashboards, telemetry UIs and responsive web apps.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    fallbackIcon: Code2,
  },
  {
    name: 'FastAPI',
    category: 'Development',
    side: 'right',
    posDesktop: { left: '75%', top: '57%' },
    desc: 'High-throughput Python APIs powering SOAR orchestration & telemetry.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
    fallbackIcon: Cpu,
  },
  {
    name: 'GitHub',
    category: 'Tools & Technologies',
    side: 'right',
    posDesktop: { left: '85%', top: '65%' },
    desc: 'Source repositories, security releases and collaborative engineering.',
    logo: 'https://cdn.simpleicons.org/github/101010',
    fallbackIcon: Code2,
  },
  {
    name: 'Cisco / BGP',
    category: 'Networking',
    side: 'right',
    posDesktop: { left: '72%', top: '75%' },
    desc: 'Routing & switching, VLANs, STP, ACLs, ExaBGP injection & fault recovery.',
    logo: 'https://cdn.simpleicons.org/cisco/1BA0D7',
    fallbackIcon: Globe,
  },
  {
    name: 'OpenSSL',
    category: 'Cybersecurity',
    side: 'right',
    posDesktop: { left: '82%', top: '81%' },
    desc: 'TLS inspection, certificate verification and AES cryptographic workflows.',
    logo: 'https://cdn.simpleicons.org/openssl/721412',
    fallbackIcon: Lock,
  },

  // LEFT SIDE (8 tools — revealed 50–80%)
  {
    name: 'Nmap',
    category: 'Tools & Technologies',
    side: 'left',
    posDesktop: { left: '16%', top: '22%' },
    desc: 'Automated host discovery, port scanning and service banner enumeration.',
    fallbackIcon: Radar,
  },
  {
    name: 'Linux',
    category: 'Tools & Technologies',
    side: 'left',
    posDesktop: { left: '26%', top: '28%' },
    desc: 'System hardening, log auditing, shell scripts and server operations.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
    fallbackIcon: Terminal,
  },
  {
    name: 'Snort / IDS',
    category: 'Networking',
    side: 'left',
    posDesktop: { left: '13%', top: '41%' },
    desc: 'Signature-based intrusion detection, packet rule analysis and alert triage.',
    logo: 'https://cdn.simpleicons.org/snort/E83A52',
    fallbackIcon: Shield,
  },
  {
    name: 'Node.js',
    category: 'Development',
    side: 'left',
    posDesktop: { left: '24%', top: '47%' },
    desc: 'Express REST APIs, JWT/RBAC authentication and WebSocket services.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    fallbackIcon: Cpu,
  },
  {
    name: 'JavaScript',
    category: 'Development',
    side: 'left',
    posDesktop: { left: '15%', top: '61%' },
    desc: 'Client-side engineering, async UI flows and DOM security controls.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    fallbackIcon: Code2,
  },
  {
    name: 'MySQL',
    category: 'Development',
    side: 'left',
    posDesktop: { left: '26%', top: '66%' },
    desc: 'Relational schemas, audit logging tables and clinical data integrity.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    fallbackIcon: Database,
  },
  {
    name: 'Git',
    category: 'Tools & Technologies',
    side: 'left',
    posDesktop: { left: '17%', top: '79%' },
    desc: 'Version control, branching discipline and rollback safety.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    fallbackIcon: Code2,
  },
  {
    name: 'VS Code',
    category: 'Tools & Technologies',
    side: 'left',
    posDesktop: { left: '28%', top: '82%' },
    desc: 'Primary engineering environment for TypeScript, Python and scripts.',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
    fallbackIcon: Terminal,
  },
];

const CATEGORIES = [
  'All',
  'Cybersecurity',
  'Networking',
  'Development',
  'Tools & Technologies',
] as const;

const MARKER_COUNT = 16;

const ToolTile: React.FC<{
  tool: SkillTool;
  isActive: boolean;
  isDimmed: boolean;
  onSelect: () => void;
  sizeClass?: string;
}> = ({ tool, isActive, isDimmed, onSelect, sizeClass = 'h-14 w-14' }) => {
  const [failed, setFailed] = useState(false);
  const Icon = tool.fallbackIcon;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      aria-label={`${tool.name}: ${tool.desc}`}
      className={`group flex flex-col items-center gap-1.5 cursor-pointer transition-all duration-200 ${
        isDimmed ? 'opacity-25 hover:opacity-80' : 'opacity-100'
      }`}
    >
      <div
        className={`${sizeClass} rounded-2xl border bg-surface flex items-center justify-center transition-all duration-200 ${
          isActive
            ? 'border-accent ring-4 ring-accent/15 shadow-[0_12px_28px_rgba(0,87,255,0.16)] scale-110'
            : 'border-border shadow-[0_6px_18px_rgba(16,16,16,0.06)] group-hover:border-accent group-hover:scale-105'
        }`}
      >
        {tool.logo && !failed ? (
          <img
            src={tool.logo}
            alt={tool.name}
            width={26}
            height={26}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-6 w-6 object-contain pointer-events-none"
          />
        ) : (
          <Icon className="h-5 w-5 text-ink" />
        )}
      </div>
      <span
        className={`font-mono text-[10px] tracking-tight px-2 py-0.5 rounded-full transition-colors ${
          isActive ? 'bg-accent text-white font-semibold' : 'text-muted group-hover:text-ink'
        }`}
      >
        {tool.name}
      </span>
    </button>
  );
};

export const SkillsOrbitSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeTool, setActiveTool] = useState<SkillTool>(TOOLS[0]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const section = sectionRef.current;
      if (!section) return;

      const rightIcons = section.querySelectorAll('.skill-right');
      const markers = section.querySelectorAll('.skill-marker');
      const leftIcons = section.querySelectorAll('.skill-left');

      gsap.set(rightIcons, { opacity: 0, scale: 0.65, x: 28 });
      gsap.set(markers, { opacity: 0, scale: 0 });
      gsap.set(leftIcons, { opacity: 0, scale: 0.65, x: -28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'skills',
          trigger: section,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: '+=1400',
        },
      });

      // 0 -> 25%: Right-side icons reveal
      tl.to(
        rightIcons,
        {
          opacity: 1,
          scale: 1,
          x: 0,
          stagger: 0.04,
          duration: 0.25,
          ease: 'power2.out',
        },
        0
      );

      // 25% -> 55%: Circular black directional markers reveal clockwise around central heading
      tl.to(
        markers,
        {
          opacity: 1,
          scale: 1,
          stagger: 0.02,
          duration: 0.3,
          ease: 'back.out(1.6)',
        },
        0.24
      );

      // 55% -> 85%: Remaining left-side icons expand smoothly
      tl.to(
        leftIcons,
        {
          opacity: 1,
          scale: 1,
          x: 0,
          stagger: 0.04,
          duration: 0.28,
          ease: 'power2.out',
        },
        0.54
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const handleCategoryChange = (cat: (typeof CATEGORIES)[number]) => {
    setCategory(cat);
    if (cat !== 'All') {
      const first = TOOLS.find((t) => t.category === cat);
      if (first) setActiveTool(first);
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full border-t border-border bg-surface lg:h-[100svh] lg:flex lg:flex-col lg:justify-between py-20 lg:py-24 px-5 sm:px-8 overflow-hidden"
    >
      {/* Top Row: Eyebrow + Category Selector */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-20">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
          04 &mdash; Skills &amp; Ecosystem
        </span>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const isAct = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  isAct
                    ? 'bg-ink text-white border-ink'
                    : 'bg-bg text-muted border-border hover:text-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP STAGE: Polar Directional Marker Ring + Distributed Left/Right Icons */}
      <div className="hidden lg:block relative flex-1 w-full max-w-7xl mx-auto min-h-[540px]">
        {/* Circular Directional Black Markers via Polar Coordinates */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative w-[360px] h-[360px]">
            {Array.from({ length: MARKER_COUNT }, (_, i) => {
              const radius = 166;
              const angle = (i / MARKER_COUNT) * Math.PI * 2 - Math.PI / 2;
              const x = 180 + radius * Math.cos(angle);
              const y = 180 + radius * Math.sin(angle);
              const deg = (angle * 180) / Math.PI + 90;

              return (
                <div
                  key={i}
                  className="skill-marker absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}px`, top: `${y}px` }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    style={{ transform: `rotate(${deg}deg)` }}
                  >
                    <path d="M6 1L10.5 10L6 8L1.5 10L6 1Z" fill="#101010" />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fixed Central Typography */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <h2 className="font-display font-bold text-3xl xl:text-4xl tracking-[-0.04em] leading-[1.06] text-ink">
            My tools.
            <br />
            My skills.
            <br />
            <span className="text-accent">My approach.</span>
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted mt-3">
            {TOOLS.length} Verified Tools
          </p>
        </div>

        {/* Scattered Right & Left Technology Icons */}
        {TOOLS.map((tool) => {
          const dimmed = category !== 'All' && tool.category !== category;
          return (
            <div
              key={tool.name}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 ${
                tool.side === 'right' ? 'skill-right' : 'skill-left'
              }`}
              style={{ left: tool.posDesktop.left, top: tool.posDesktop.top }}
            >
              <ToolTile
                tool={tool}
                isActive={activeTool.name === tool.name}
                isDimmed={dimmed}
                onSelect={() => setActiveTool(tool)}
              />
            </div>
          );
        })}
      </div>

      {/* DESKTOP Active Tool Info Footer */}
      <div className="hidden lg:flex max-w-2xl mx-auto w-full items-center justify-between gap-4 rounded-2xl border border-border bg-bg px-5 py-3.5 relative z-20">
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-2 w-2 rounded-full bg-accent shrink-0" />
          <span className="font-display font-bold text-sm text-ink shrink-0">
            {activeTool.name}
          </span>
          <span className="text-xs text-muted truncate">{activeTool.desc}</span>
        </div>
        <Link
          href="/arsenal"
          className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent transition-colors"
        >
          <span>Full Matrix</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* MOBILE: Compact Scattered Circle + Black Selected-Tool Card Below */}
      <div className="lg:hidden space-y-6 pt-6">
        <div className="text-center space-y-1">
          <h2 className="font-display font-bold text-3xl tracking-[-0.04em] text-ink">
            My tools. My skills. <span className="text-accent">My approach.</span>
          </h2>
        </div>

        <div className="relative mx-auto w-[310px] h-[310px] flex items-center justify-center">
          {/* Polar Black Markers Ring */}
          {Array.from({ length: 12 }, (_, i) => {
            const radius = 84;
            const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
            const x = 155 + radius * Math.cos(angle);
            const y = 155 + radius * Math.sin(angle);
            const deg = (angle * 180) / Math.PI + 90;
            return (
              <div
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ left: `${x}px`, top: `${y}px` }}
              >
                <svg width="8" height="8" viewBox="0 0 12 12" style={{ transform: `rotate(${deg}deg)` }}>
                  <path d="M6 1L10.5 10L6 8L1.5 10L6 1Z" fill="#101010" />
                </svg>
              </div>
            );
          })}

          {/* Outer Scattered Circle Icons (10 core tools) */}
          {TOOLS.slice(0, 10).map((tool, i) => {
            const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
            const radius = 128;
            const x = 155 + radius * Math.cos(angle);
            const y = 155 + radius * Math.sin(angle);
            const dimmed = category !== 'All' && tool.category !== category;

            return (
              <div
                key={tool.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}px`, top: `${y}px` }}
              >
                <ToolTile
                  tool={tool}
                  isActive={activeTool.name === tool.name}
                  isDimmed={dimmed}
                  onSelect={() => setActiveTool(tool)}
                  sizeClass="h-11 w-11"
                />
              </div>
            );
          })}

          <div className="text-center pointer-events-none">
            <div className="font-display font-bold text-3xl text-ink">{TOOLS.length}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted">
              tools
            </div>
          </div>
        </div>

        {/* Black Selected-Tool Information Panel matching Mobile Reference */}
        <div className="rounded-2xl bg-[#101010] text-white p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-display font-bold text-base">{activeTool.name}</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
              {activeTool.category}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{activeTool.desc}</p>
        </div>
      </div>
    </section>
  );
};
