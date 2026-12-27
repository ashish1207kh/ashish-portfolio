'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail, Phone, Send, ShieldCheck, GraduationCap } from 'lucide-react';
import { CONTENT } from '@/data/content';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTENT.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTENT.contact.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${CONTENT.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-5 sm:px-8 border-t border-border bg-bg overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-10">
        {/* Compact Verified Education, Security+ & Quick Links Strip */}
        <div
          id="achievements"
          className="rounded-3xl border border-border bg-surface p-5 sm:p-6 text-left grid grid-cols-1 md:grid-cols-2 gap-4 shadow-sm"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Security+ SY0-701 · 823/900</span>
            </div>
            <p className="text-xs sm:text-sm text-ink leading-relaxed">
              {CONTENT.certifications[0].title}. CCNA coursework completed; NPTEL Python &amp; Secure System Engineering.
            </p>
            <Link
              href="/credentials"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              <span>Inspect credentials &amp; workshops</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-1.5 border-t md:border-t-0 md:border-l border-border pt-3 md:pt-0 md:pl-5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted font-semibold">
              <GraduationCap className="w-3.5 h-3.5 text-ink" />
              <span>Prathyusha Engineering College</span>
            </div>
            <p className="text-xs sm:text-sm text-ink leading-relaxed">
              {CONTENT.education[0]}. {CONTENT.education[1]}. Languages: {CONTENT.languages}.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent"
            >
              <span>Explore all {CONTENT.projects.length} projects</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Small Circular Portrait */}
        <div className="flex justify-center pt-4">
          <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden border border-border bg-surface shadow-[0_12px_32px_rgba(16,16,16,0.08)]">
            <img
              src="/images/ashish-avatar.png"
              alt="Ashish N"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Oversized Centered Two-Line Typography matching Reference Video */}
        <div className="space-y-1">
          <h2
            className="font-display font-bold tracking-[-0.045em] leading-[1.02] text-ink"
            style={{ fontSize: 'clamp(2.3rem, 6vw, 4.75rem)' }}
          >
            Have something in mind?
          </h2>
          <p
            className="font-display font-bold tracking-[-0.045em] leading-[1.02] text-muted/60"
            style={{ fontSize: 'clamp(2.3rem, 6vw, 4.75rem)' }}
          >
            Let&apos;s make it <span className="text-accent">happen.</span>
          </p>
        </div>

        {/* Primary Action Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setFormOpen((p) => !p)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-accent transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href={CONTENT.resume}
            download="Ashish_N_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-border bg-surface text-ink text-sm font-medium hover:border-ink transition-colors"
          >
            <span>Download Résumé</span>
            <ArrowDownToLine className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-border bg-surface text-ink text-sm font-mono hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-accent" />
                <span>Copied {CONTENT.contact.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-muted" />
                <span>{CONTENT.contact.email}</span>
              </>
            )}
          </button>
        </div>

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto text-left rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-[0_20px_50px_rgba(16,16,16,0.08)] space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Direct Message &rarr; {CONTENT.contact.email}
              </span>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="font-mono text-xs text-muted hover:text-ink cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-[11px] text-muted mb-1">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Team"
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-mono text-[11px] text-muted mb-1">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block font-mono text-[11px] text-muted mb-1">
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the security role, VAPT collaboration, or engineering build..."
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-ink text-white text-sm font-medium hover:bg-accent transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Open Email Client</span>
            </button>
          </form>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted">
          <a
            href={`tel:${CONTENT.contact.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-accent" />
            <span>{CONTENT.contact.phone}</span>
          </a>
          <a
            href={`mailto:${CONTENT.contact.email}`}
            className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-accent" />
            <span>{CONTENT.contact.email}</span>
          </a>
          <a
            href={CONTENT.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors underline underline-offset-4 decoration-border hover:decoration-accent"
          >
            LinkedIn
          </a>
          <a
            href={CONTENT.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors underline underline-offset-4 decoration-border hover:decoration-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};
