'use client';

import React, { useState, useEffect } from 'react';
import { useSound } from 'react-sounds';
import { Volume2, VolumeX } from 'lucide-react';
import { CONTENT } from '@/data/content';
import { SkillsKeyboard3D, KeySkill3D } from '@/components/three/SkillsKeyboard3D';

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

export const Scene02Arsenal: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [active, setActive] = useState<KeySkill>(KEY_SKILLS[0]);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const { play } = useSound('ui/button_soft');

  const categories = ['All', ...CONTENT.skills.map((s) => s.category)];

  const triggerKey = (skill: KeySkill) => {
    setActive(skill);
    setPressedKey(skill.key);
    if (soundOn) play();
    setTimeout(() => setPressedKey(null), 150);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      const match = KEY_SKILLS.find((s) => s.key === k);
      if (match) {
        setActive(match);
        setPressedKey(k);
        if (soundOn) play();
        setTimeout(() => setPressedKey(null), 150);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [soundOn, play]);

  return (
    <section
      id="arsenal"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden border-t border-white/[0.06] bg-bg"
    >
      <div className="max-w-7xl mx-auto space-y-8">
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
            <span>SFX: {soundOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>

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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2">
          {/* Left: Live HUD */}
          <div className="lg:col-span-5 relative rounded-2xl bg-[#0B1224] border border-cyan/35 p-6 sm:p-8 shadow-[0_0_40px_rgba(0,229,255,0.12)] space-y-6">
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

          {/* Right: Real Three.js 3D Beveled Keycap Macro-Pad */}
          <div className="lg:col-span-7 flex justify-center">
            <SkillsKeyboard3D
              skills={KEY_SKILLS as KeySkill3D[]}
              activeName={active.name}
              pressedKey={pressedKey}
              selectedCat={selectedCat}
              onSelect={triggerKey}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
