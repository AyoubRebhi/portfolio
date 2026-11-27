import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '../../content/LanguageProvider';
import { identity } from '../../content/shared';
import { Reveal } from '../ui/Reveal';

export function Contact() {
  const { t } = useI18n();
  const { profile } = t;
  const ui = t.ui.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${identity.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl bg-[#0b1220] px-6 py-12 text-slate-100 sm:px-12 sm:py-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.5] [--ink:255_255_255]" aria-hidden />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden />

          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">{ui.eyebrow}</p>
              <h2 id="contact-title" className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {ui.title}
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-slate-300">
                {ui.text}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${identity.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {ui.emailMe}
                </a>
                <a
                  href={identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  <Linkedin className="h-4 w-4" aria-hidden />
                  LinkedIn
                </a>
                <a
                  href={identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  <Github className="h-4 w-4" aria-hidden />
                  GitHub
                </a>
                <a
                  href={profile.cv.primary.href}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  CV
                </a>
              </div>
            </div>

            <ul className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm">
              <li className="flex items-center justify-between gap-3">
                <a href={`mailto:${identity.email}`} className="flex min-w-0 items-center gap-3 hover:text-cyan-200">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden />
                  <span className="truncate">{identity.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={ui.copyEmail}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:text-cyan-200"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-cyan-300" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </li>
              <li>
                <a href={`tel:${identity.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-cyan-200">
                  <Phone className="h-4 w-4 text-cyan-300" aria-hidden />
                  {identity.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-cyan-300" aria-hidden />
                {profile.location}
              </li>
              {profile.cv.secondary && (
                <li className="border-t border-white/10 pt-3">
                  <a href={profile.cv.secondary.href} download className="flex items-center gap-3 hover:text-cyan-200">
                    <Download className="h-4 w-4 text-cyan-300" aria-hidden />
                    {profile.cv.secondary.label}
                    <span className="font-mono text-[11px] text-slate-400">PDF</span>
                  </a>
                </li>
              )}
              <li className="sr-only" aria-live="polite">
                {copied ? ui.copied : ''}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
