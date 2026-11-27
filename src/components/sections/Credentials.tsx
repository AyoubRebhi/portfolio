import { Award, ExternalLink, GraduationCap, Languages, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { useI18n } from '../../content/LanguageProvider';
import { identity } from '../../content/shared';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

function Panel({ icon, title, children, className = '' }: { icon: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`card h-full p-6 ${className}`}>
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent-ink">{icon}</span>
        <h3 className="font-display text-base font-semibold tracking-tight">{title}</h3>
      </div>
      {children}
    </div>
  );
}

const iconCls = 'h-[18px] w-[18px]';

export function Credentials() {
  const { t } = useI18n();
  const { activities, certifications, education, languages } = t;
  const ui = t.ui.credentials;
  return (
    <Section id="credentials" eyebrow={ui.eyebrow} title={ui.title}>
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal className="h-full">
          <Panel icon={<GraduationCap className={iconCls} aria-hidden />} title={ui.education}>
            <ol className="relative space-y-6 border-l border-line pl-5">
              {education.map((e) => (
                <li key={e.school} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent" aria-hidden />
                  <p className="font-mono text-[11.5px] text-muted">{e.period}</p>
                  <p className="mt-1 font-semibold leading-snug">{e.degree}</p>
                  <p className="text-sm text-accent-ink">{e.field}</p>
                  <p className="mt-0.5 text-sm text-muted">{e.school}</p>
                </li>
              ))}
            </ol>
          </Panel>
        </Reveal>

        <Reveal delay={80} className="h-full">
          <Panel icon={<Award className={iconCls} aria-hidden />} title={ui.certifications}>
            <ul className="space-y-3">
              {certifications.map((c) => {
                const inner = (
                  <>
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">{c.name}</span>
                      <span className="block text-sm text-muted">
                        {c.issuer} · {c.year}
                      </span>
                    </span>
                    {c.href && <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent-ink" aria-hidden />}
                  </>
                );
                return (
                  <li key={c.name}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${ui.viewCredential}: ${c.name}`}
                        className="group flex items-start justify-between gap-4 rounded-xl border border-line bg-subtle/50 p-4 transition-colors hover:border-accent/40"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-start justify-between gap-4 rounded-xl border border-line bg-subtle/50 p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            {identity.credly && (
              <a
                href={identity.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:underline"
              >
                {ui.allBadges} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            )}
          </Panel>
        </Reveal>

        <Reveal className="h-full">
          <Panel icon={<Users className={iconCls} aria-hidden />} title={ui.activities}>
            <ul className="space-y-4">
              {activities.map((a) => (
                <li key={a.organization} className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <span>
                    <span className="font-semibold">{a.role}</span>
                    <span className="text-muted"> — {a.organization}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11.5px] text-muted">{a.period}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </Reveal>

        <Reveal delay={80} className="h-full">
          <Panel icon={<Languages className={iconCls} aria-hidden />} title={ui.languages}>
            <ul className="grid gap-3 sm:grid-cols-3">
              {languages.map((l) => (
                <li key={l.name} className="rounded-xl border border-line bg-subtle/50 p-4">
                  <p className="font-semibold">{l.name}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-muted">{l.level}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}
