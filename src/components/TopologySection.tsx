'use client';

import React, { useState } from 'react';
import { Shield, Lock, Server, Database, Activity } from 'lucide-react';

type LayerId = 'network' | 'identity' | 'application' | 'data' | 'monitoring';

const LAYERS: Array<{
  id: LayerId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  controls: string[];
}> = [
  {
    id: 'network',
    label: 'Network',
    icon: Shield,
    title: 'Perimeter & BGP Routing Resilience',
    description:
      'Dual-ISP redundancy, VLAN segmentation, Spanning Tree hardening, ACL enforcement and automated ExaBGP route healing.',
    controls: ['VLAN Isolation', 'HA Firewalls & IDS/IPS', 'BGP Anomaly Mitigation'],
  },
  {
    id: 'identity',
    label: 'Identity',
    icon: Lock,
    title: 'Authentication & Role-Based Access',
    description:
      'Least-privilege enforcement with stateless JWT verification, salted bcrypt password hashing and audited permission boundaries.',
    controls: ['RBAC Policies', 'JWT & Salted Hashing', 'Audit Trail Binding'],
  },
  {
    id: 'application',
    label: 'Application',
    icon: Server,
    title: 'Hardened APIs & Client Boundaries',
    description:
      'Input validation, strict SPF/DKIM header verification workflows, rate-limited endpoints and WebSocket state telemetry.',
    controls: ['FastAPI / Express Validation', 'WebSocket Telemetry', 'OWASP Input Controls'],
  },
  {
    id: 'data',
    label: 'Data',
    icon: Database,
    title: 'Cryptographic Protection at Rest & Transit',
    description:
      'AES-256 CBC/GCM file encryption with PBKDF2 key derivation, OpenSSL TLS verification and structured MySQL persistence.',
    controls: ['AES-256 + PBKDF2', 'TLS Verification', 'Immutable Audit Tables'],
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: Activity,
    title: 'Detection, MITRE Mapping & SOAR',
    description:
      'Continuous telemetry correlated through Isolation Forest + LSTM anomaly detection, mapped to MITRE ATT&CK and automated playbooks.',
    controls: ['Isolation Forest + LSTM', 'MITRE ATT&CK', 'SOAR Playbooks'],
  },
];

const NODES: Array<{
  id: LayerId;
  x: number;
  y: number;
  label: string;
  sub: string;
}> = [
  { id: 'network', x: 130, y: 165, label: 'WAN / BGP Edge', sub: 'IDS/IPS · ExaBGP' },
  { id: 'identity', x: 315, y: 80, label: 'Identity Gate', sub: 'JWT · RBAC' },
  { id: 'application', x: 500, y: 165, label: 'API & App Mesh', sub: 'FastAPI · React' },
  { id: 'data', x: 315, y: 250, label: 'Encrypted Vault', sub: 'AES-256 · MySQL' },
  { id: 'monitoring', x: 690, y: 165, label: 'SOC Telemetry', sub: 'MITRE · SOAR' },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 3],
  [1, 2],
  [3, 2],
  [2, 4],
  [1, 4],
  [3, 4],
];

export const TopologySection: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<LayerId>('network');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const current = LAYERS.find((l) => l.id === activeLayer) || LAYERS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * 6 });
  };

  return (
    <section className="relative py-24 sm:py-32 px-5 sm:px-8 border-t border-border bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Heading + Layer Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent font-medium">
              06 &mdash; Defensive Architecture
            </span>
            <h2
              className="font-display font-bold tracking-[-0.04em] leading-[1.04] text-ink"
              style={{ fontSize: 'clamp(2.1rem, 4.8vw, 3.6rem)' }}
            >
              Understanding connections.
              <br />
              <span className="text-muted font-semibold">Protecting systems.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              const active = layer.id === activeLayer;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayer(layer.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-ink text-white border-ink shadow-sm'
                      : 'bg-surface text-muted border-border hover:text-ink'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{layer.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Minimalist Network Topology Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[28px] border border-border bg-surface p-5 sm:p-8 shadow-[0_12px_36px_rgba(16,16,16,0.04)]"
        >
          {/* SVG Topology Graph */}
          <div
            className="lg:col-span-8 relative rounded-2xl bg-bg border border-border p-3 sm:p-4 overflow-hidden transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
            }}
          >
            <svg viewBox="0 0 820 330" className="w-full h-auto" fill="none">
              <defs>
                <pattern id="topoGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" stroke="#E5E7EB" strokeWidth="0.6" opacity="0.6" />
                </pattern>
              </defs>
              <rect width="820" height="330" fill="url(#topoGrid)" rx="12" />

              {/* Edges + Animated Data Signals */}
              {EDGES.map(([a, b], i) => {
                const n1 = NODES[a];
                const n2 = NODES[b];
                const isLit = n1.id === activeLayer || n2.id === activeLayer;
                const d = `M ${n1.x} ${n1.y} L ${n2.x} ${n2.y}`;
                return (
                  <g key={i}>
                    <path
                      d={d}
                      stroke={isLit ? '#0057FF' : '#CBD5E1'}
                      strokeWidth={isLit ? 2 : 1.2}
                      strokeDasharray={isLit ? 'none' : '4 4'}
                      className="transition-all duration-300"
                    />
                    {isLit && (
                      <circle r="3.5" fill="#0057FF">
                        <animateMotion
                          dur={`${1.8 + i * 0.25}s`}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Interactive Nodes */}
              {NODES.map((node) => {
                const active = node.id === activeLayer;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setActiveLayer(node.id)}
                    className="cursor-pointer"
                  >
                    {active && (
                      <circle r="38" fill="#0057FF" fillOpacity="0.08" stroke="#0057FF" strokeOpacity="0.3" />
                    )}
                    <rect
                      x="-64"
                      y="-24"
                      width="128"
                      height="48"
                      rx="14"
                      fill={active ? '#101010' : '#FFFFFF'}
                      stroke={active ? '#0057FF' : '#E5E7EB'}
                      strokeWidth={active ? 2 : 1.2}
                    />
                    <circle
                      cx="-46"
                      cy="0"
                      r="4"
                      fill={active ? '#0057FF' : '#9CA3AF'}
                    />
                    <text
                      x="-34"
                      y="-3"
                      fill={active ? '#FFFFFF' : '#101010'}
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {node.label}
                    </text>
                    <text
                      x="-34"
                      y="12"
                      fill={active ? '#93C5FD' : '#777777'}
                      fontSize="9.5"
                      fontFamily="monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Layer Defense Explanation Panel */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-accent font-mono text-[11px] font-semibold uppercase tracking-wider">
              {current.label} Layer
            </div>

            <h3 className="font-display font-bold text-2xl text-ink tracking-tight leading-snug">
              {current.title}
            </h3>

            <p className="text-sm text-muted leading-relaxed">{current.description}</p>

            <ul className="space-y-2 pt-2 border-t border-border">
              {current.controls.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-xs font-mono text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
