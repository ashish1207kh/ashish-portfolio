'use client';

import React, { useState } from 'react';
import {
  Shield,
  ShieldAlert,
  Bug,
  Crosshair,
  Radar,
  Cpu,
  Search,
  MailWarning,
  Network,
  Router,
  GitBranch,
  Lock,
  Globe,
  Flame,
  Terminal,
  Wifi,
  Eye,
  KeyRound,
  Unlock,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Zap,
  Server,
  Code2,
  Database,
  Plug,
  Radio,
  Brain,
  Activity,
  ScanEye,
  Sparkles,
  Megaphone,
  TrendingUp,
  Share2,
} from 'lucide-react';
import { CONTENT } from '@/data/content';

const SKILL_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    slug?: string;
  }
> = {
  // Security
  'Threat Detection': { icon: ShieldAlert, color: '#00E5FF' },
  'Incident Response': { icon: Activity, color: '#FF3B5C' },
  'Vulnerability Assessment': { icon: Bug, color: '#F59E0B' },
  'Penetration Testing': { icon: Crosshair, color: '#EF4444', slug: 'kalilinux' },
  'MITRE ATT&CK': { icon: Radar, color: '#8B5CF6' },
  SOAR: { icon: Cpu, color: '#06B6D4' },
  OSINT: { icon: Search, color: '#38BDF8' },
  'Phishing Analysis': { icon: MailWarning, color: '#F97316' },

  // Network
  'TCP/IP': { icon: Network, color: '#3B82F6' },
  'Routing & Switching': { icon: Router, color: '#0EA5E9', slug: 'cisco' },
  VLANs: { icon: GitBranch, color: '#2563EB' },
  STP: { icon: Share2, color: '#06B6D4' },
  ACLs: { icon: Lock, color: '#10B981' },
  BGP: { icon: Globe, color: '#F97316', slug: 'cloudflare' },
  'Firewall & IDS/IPS': { icon: Flame, color: '#EF4444', slug: 'paloaltonetworks' },
  'Cisco Packet Tracer': { icon: Network, color: '#38BDF8', slug: 'cisco' },

  // Tools
  Nmap: { icon: Radar, color: '#3B82F6' },
  Wireshark: { icon: Wifi, color: '#0EA5E9', slug: 'wireshark' },
  Snort: { icon: Shield, color: '#F43F5E', slug: 'snort' },
  'Burp Suite': { icon: Bug, color: '#F97316', slug: 'burpsuite' },
  Gobuster: { icon: Search, color: '#8B5CF6' },
  Hydra: { icon: KeyRound, color: '#EAB308' },
  'John the Ripper': { icon: Unlock, color: '#EC4899' },
  Hashcat: { icon: Terminal, color: '#F59E0B' },
  OpenSSL: { icon: Lock, color: '#10B981', slug: 'openssl' },
  Shodan: { icon: Eye, color: '#EF4444' },
  Linux: { icon: Terminal, color: '#FCC624', slug: 'linux' },

  // Development
  HTML5: { icon: FileCode2, color: '#E34F26', slug: 'devicon:html5/html5-original' },
  CSS3: { icon: Palette, color: '#1572B6', slug: 'devicon:css3/css3-original' },
  JavaScript: { icon: Braces, color: '#F7DF1E', slug: 'devicon:javascript/javascript-original' },
  React: { icon: Atom, color: '#61DAFB', slug: 'devicon:react/react-original' },
  Vite: { icon: Zap, color: '#646CFF', slug: 'devicon:vitejs/vitejs-original' },
  'Node.js': { icon: Server, color: '#339933', slug: 'devicon:nodejs/nodejs-original' },
  'Express.js': { icon: Code2, color: '#E6EAF2', slug: 'express/white' },
  Python: { icon: Code2, color: '#3776AB', slug: 'devicon:python/python-original' },
  FastAPI: { icon: Zap, color: '#009688', slug: 'devicon:fastapi/fastapi-original' },
  PHP: { icon: FileCode2, color: '#777BB4', slug: 'devicon:php/php-original' },
  'REST APIs': { icon: Plug, color: '#00E5FF', slug: 'postman' },
  WebSockets: { icon: Radio, color: '#7C3AED', slug: 'socketdotio/white' },
  MySQL: { icon: Database, color: '#4479A1', slug: 'devicon:mysql/mysql-original' },
  Git: { icon: GitBranch, color: '#F05032', slug: 'devicon:git/git-original' },

  // AI & Marketing
  'Isolation Forest': { icon: Brain, color: '#10B981', slug: 'scikitlearn' },
  LSTM: { icon: Activity, color: '#8B5CF6', slug: 'devicon:tensorflow/tensorflow-original' },
  'Computer Vision': { icon: ScanEye, color: '#00E5FF', slug: 'devicon:opencv/opencv-original' },
  'Amazon Bedrock': { icon: Sparkles, color: '#FF9900', slug: 'devicon:amazonwebservices/amazonwebservices-original-wordmark' },
  Branding: { icon: Sparkles, color: '#EC4899', slug: 'devicon:figma/figma-original' },
  'Website Promotion': { icon: TrendingUp, color: '#38BDF8', slug: 'googleanalytics' },
  'Event Marketing': { icon: Megaphone, color: '#F97316' },
  'Public Relations': { icon: Share2, color: '#A855F7' },
};

const SkillTile: React.FC<{ item: string; index: number }> = ({
  item,
  index,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const meta = SKILL_META[item] ?? {
    icon: Terminal,
    color: '#00E5FF',
  };
  const Icon = meta.icon;
  const logoUrl =
    meta.slug && !imgFailed
      ? meta.slug.startsWith('devicon:')
        ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${meta.slug.replace('devicon:', '')}.svg`
        : `https://cdn.simpleicons.org/${meta.slug}`
      : null;

  return (
    <div
      className="group relative flex flex-col items-center justify-start gap-2.5 sm:gap-3 w-20 sm:w-28 py-2 px-1.5 sm:px-2 text-center transition-transform duration-300 hover:scale-110"
      style={{
        animation: `floatCircle 4.2s ease-in-out ${(index % 6) * 0.45}s infinite`,
      }}
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{
          color: meta.color,
          filter: `drop-shadow(0 0 12px ${meta.color}88)`,
        }}
      >
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={item}
            width={34}
            height={34}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-8 w-8 object-contain"
          />
        ) : (
          <Icon className="h-7 w-7" />
        )}
      </div>
      <span
        className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.1em] text-text-muted group-hover:text-white transition-colors leading-snug line-clamp-2"
        style={{ textShadow: `0 0 10px ${meta.color}44` }}
      >
        {item}
      </span>
    </div>
  );
};

export const Scene02Arsenal: React.FC = () => {
  return (
    <section
      id="arsenal"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden border-t border-white/[0.06] bg-bg"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header matching TECH STACK reference */}
        <div className="scroll-reveal flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#00E5FF]/50" />
            <div className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-[#00E5FF]/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
              <span className="h-1 w-1 rounded-full bg-[#00E5FF]/60" />
            </div>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#00E5FF]/50" />
          </div>

          <h2
            className="font-display font-bold tracking-[0.06em] uppercase text-[#00E5FF]"
            style={{
              fontSize: 'clamp(2.25rem, 5.5vw, 4rem)',
              textShadow: '0 0 28px rgba(0, 229, 255, 0.35)',
            }}
          >
            TECH STACK
          </h2>

          <p className="font-mono text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#00E5FF]/70 flex items-center gap-1.5">
            <span>INITIALIZING TECHNOLOGY ECOSYSTEM...</span>
            <span className="inline-block w-2 h-3.5 bg-[#00E5FF] animate-pulse" />
          </p>
        </div>

        {/* Categorized Square Icon Tiles */}
        <div className="space-y-14">
          {CONTENT.skills.map((group) => (
            <div key={group.category} className="scroll-reveal space-y-7">
              {/* Category Divider */}
              <div className="flex items-center justify-center gap-3">
                <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-r from-transparent to-[#00E5FF]/35" />
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                  <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-[#00E5FF]">
                    {group.category}
                  </span>
                </div>
                <span className="h-[1px] w-14 sm:w-28 bg-gradient-to-l from-transparent to-[#00E5FF]/35" />
              </div>

              {/* Floating Circles Grid */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                {group.items.map((item, idx) => (
                  <SkillTile key={item} item={item} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes floatCircle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
      `}</style>
    </section>
  );
};
