'use client';

import React, { useState, useEffect } from 'react';
import { CONTENT } from '@/data/content';
import { Volume2, VolumeX } from 'lucide-react';

interface KeySkill {
  name: string;
  category: string;
  key: string;
  color: string;
}

const KEY_CHARS = '12345QWERASDFZXCVTYUIGHJKL';
const KEY_COLORS = [
  '#2563EB', '#0284C7', '#334155', '#EAB308', '#8B5CF6',
  '#0F172A', '#06B6D4', '#10B981', '#1E293B', '#38BDF8',
  '#1D4ED8', '#0369A1', '#0EA5E9', '#F97316', '#0F172A',
  '#7C3AED', '#2563EB', '#3B82F6', '#0284C7', '#DC2626',
  '#EA580C', '#111827', '#0284C7', '#EAB308', '#2563EB',
];

const KEY_SKILLS: KeySkill[] = CONTENT.skills
  .flatMap((g) => g.items.map((item) => ({ name: item, category: g.category })))
  .slice(0, 25)
  .map((item, i) => ({
    ...item,
    key: KEY_CHARS[i] || String(i + 1),
    color: KEY_COLORS[i % KEY_COLORS.length],
  }));

function playClick() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // ignore audio errors
  }
}

export const Scene02Arsenal: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [active, setActive] = useState<KeySkill>(KEY_SKILLS[0]);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  const categories = ['All', ...CONTENT.skills.map((s) => s.category)];

  const triggerKey = (skill: KeySkill) => {
    setActive(skill);
    setPressedKey(skill.key);
    if (soundOn) playClick();
    setTimeout(() => setPressedKey(null), 150);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      const match = KEY_SKILLS.find((s) => s.key === k);
      if (match) {
        setActive(match);
        setPressedKey(k);
        if (soundOn) playClick();
        setTimeout(() => setPressedKey(null), 150);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [soundOn]);

  return (
    <section
      id="arsenal"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden border-t border-white/[0.06] bg-bg"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Row: Title + Click Sound Toggle */}
        <div className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
              02 {'//'} ARSENAL
            </p>
            <h2
              className="font-display font-bold tracking-[-0.04em] text-text-main"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
            >
              Tools of the trade.
            </h2>
            <p className="font-mono text-xs text-text-muted">
              (hint: press a key or click any keycap)
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border font-mono text-xs cursor-pointer transition-colors ${
              soundOn
                ? 'bg-cyan/15 border-cyan text-cyan'
                : 'cyber-card text-text-muted hover:text-text-main'
            }`}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>Click Sound: {soundOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCat(cat);
                const first =
                  cat === 'All'
                    ? KEY_SKILLS[0]
                    : KEY_SKILLS.find((s) => s.category === cat) || KEY_SKILLS[0];
                setActive(first);
              }}
              className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-all cursor-pointer ${
                selectedCat === cat
                  ? 'bg-cyan text-bg font-semibold shadow-[0_0_16px_rgba(0,229,255,0.35)]'
                  : 'cyber-card text-text-muted hover:text-text-main'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Split Layout: Live HUD (Left) + 5x5 3D Tactile Macro-Pad (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2">
          {/* Left: Live HUD */}
          <div className="lg:col-span-5 relative rounded-2xl bg-[#0B1224] border border-cyan/35 p-6 sm:p-8 shadow-[0_0_40px_rgba(0,229,255,0.12)] space-y-6">
            {/* Top sensor dot */}
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#05070D] border-2 border-cyan flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-cyan" />
            </div>

            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="inline-flex items-center gap-2 text-cyan">
                <span className="w-2 h-2 rounded-full bg-warning" />
                {active.category.toUpperCase()} · KEY [{active.key}]
              </span>
              <span className="text-text-muted">LIVE HUD</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-text-main">
                {active.name}
              </h3>
              <p className="font-sans text-sm text-text-muted leading-relaxed">
                Core capability in <span className="text-cyan">{active.category}</span> — actively applied across security operations, network defense, and full-stack builds.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px]">
              <span className="text-emerald-400">● TELEMETRY READY</span>
              <span className="text-cyan">
                INDEX {String(KEY_SKILLS.indexOf(active) + 1).padStart(3, '0')} /{' '}
                {KEY_SKILLS.length}
              </span>
            </div>
          </div>

          {/* Right: Dark Matte 3D Tactile Macro-Pad */}
          <div className="lg:col-span-7 flex justify-center py-4">
            <div
              className="p-4 sm:p-6 rounded-3xl bg-[#1A1817] border-4 border-[#2C2826] shadow-[0_35px_80px_rgba(0,0,0,0.95)]"
              style={{
                transform: 'perspective(1100px) rotateX(28deg) rotateY(-18deg) rotateZ(8deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {KEY_SKILLS.map((skill) => {
                  const isSelected = active.name === skill.name;
                  const isDimmed = selectedCat !== 'All' && skill.category !== selectedCat;
                  const isPressed = pressedKey === skill.key;

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => triggerKey(skill)}
                      className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl p-1.5 flex flex-col justify-between text-left transition-all duration-100 cursor-pointer ${
                        isDimmed ? 'opacity-25' : 'opacity-100'
                      } ${isSelected ? 'ring-2 ring-white' : ''}`}
                      style={{
                        backgroundColor: skill.color,
                        transform: isPressed
                          ? 'translateY(4px) scale(0.96)'
                          : isSelected
                          ? 'translateY(-3px)'
                          : 'translateY(0)',
                        boxShadow: isPressed
                          ? '0 2px 0 rgba(0,0,0,0.6)'
                          : '0 6px 0 rgba(0,0,0,0.55)',
                      }}
                    >
                      <span className="font-mono text-[9px] text-white/80 font-bold">
                        {skill.key}
                      </span>
                      <span className="font-sans text-[9px] sm:text-[10px] font-bold text-white leading-tight line-clamp-2">
                        {skill.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
