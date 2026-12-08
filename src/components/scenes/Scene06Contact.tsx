'use client';

import React, { useState } from 'react';
import { CONTENT } from '@/data/content';
import { TextReveal } from '@/components/TextReveal';
import { SocialHoverCards } from '@/components/SocialHoverCards';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export const Scene06Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${CONTENT.contact.email}?subject=${subject}&body=${body}`;
  };

  const scrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative py-28 px-5 sm:px-8 border-t border-white/[0.06] overflow-hidden bg-bg"
    >
      {/* Green corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)' }}
      />

      {/* Outsized ghost wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-14 left-1/2 -translate-x-1/2 font-display font-extrabold tracking-tight text-white/[0.04] leading-none whitespace-nowrap"
        style={{ fontSize: 'clamp(5rem, 16vw, 13rem)' }}
      >
        CONTACT
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Say hello + 3 linked contact rows */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-xs text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Say hello
            </span>

            <div className="space-y-2">
              <TextReveal
                text="Let's build something secure."
                className="font-display font-bold tracking-[-0.03em] text-text-main text-3xl sm:text-5xl leading-tight"
              />
              <p className="font-sans text-sm text-text-muted">
                Reach out for security engineering, full-stack builds, or collaboration.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={`tel:${CONTENT.contact.phone.replace(/\s+/g, '')}`}
                className="cyber-card rounded-xl p-4 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-text-muted group-hover:text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-sans text-sm font-medium text-text-main">Talk to me</div>
                    <div className="font-mono text-xs text-text-muted">{CONTENT.contact.phone}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-emerald-400" />
              </a>

              <a
                href={`mailto:${CONTENT.contact.email}`}
                className="cyber-card rounded-xl p-4 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-text-muted group-hover:text-emerald-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-sans text-sm font-medium text-text-main">Email me</div>
                    <div className="font-mono text-xs text-text-muted">{CONTENT.contact.email}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-emerald-400" />
              </a>

              <a
                href={CONTENT.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-card rounded-xl p-4 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-text-muted group-hover:text-emerald-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-sans text-sm font-medium text-text-main">Location</div>
                    <div className="font-mono text-xs text-text-muted">{CONTENT.contact.location}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-emerald-400" />
              </a>
            </div>
          </div>

          {/* Right: Glass message panel */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 cyber-card rounded-2xl p-6 sm:p-8 space-y-4 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-text-main placeholder:text-text-muted focus:border-emerald-400/60 focus:outline-none"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-text-main placeholder:text-text-muted focus:border-emerald-400/60 focus:outline-none"
            />
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-text-main placeholder:text-text-muted focus:border-emerald-400/60 focus:outline-none resize-none"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-white/80 hover:bg-white text-bg font-sans font-semibold text-sm transition-colors cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>

        <SocialHoverCards />

        <footer className="pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-text-muted">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#05070D] border border-cyan/40 flex items-center justify-center font-display font-extrabold text-[11px] text-text-main">
              AN<span className="text-cyan">.</span>
            </span>
            <span>© 2026 Ashish N — Designed &amp; built by me.</span>
          </div>
          <a href="#identity" onClick={scrollTop} className="text-cyan hover:underline">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
};
