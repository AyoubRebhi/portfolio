import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useI18n } from '../../content/LanguageProvider';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { Tag } from '../ui/Tag';

export function Experience() {
  const { t } = useI18n();
  const { experiences } = t;
  return (
    <Section
      id="experience"
      eyebrow={t.ui.experience.eyebrow}
      title={t.ui.experience.title}
      intro={t.ui.experience.intro}
    >
      <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-line before:to-line sm:before:left-[23px]">
        {experiences.map((exp, i) => (
          <Reveal as="li" key={exp.company} delay={i * 60} className="relative pl-12 sm:pl-16">
            <span
              className={`absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-xl border sm:h-12 sm:w-12 ${
                i === 0 ? 'border-accent/40 bg-accent text-white dark:text-bg' : 'border-line bg-surface text-accent-ink'
              }`}
              aria-hidden
            >
              <Briefcase className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>

            <article className="card p-6 transition-shadow hover:shadow-lift sm:p-7">
              <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                    {exp.role} <span className="text-muted">·</span>{' '}
                    <span className="text-accent-ink">{exp.company}</span>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink/80">{exp.project}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                    {exp.location}
                  </span>
                </div>
              </header>

              <ul className="mt-5 space-y-2.5">
                {exp.points.map((pt, j) => (
                  <li key={j} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                    <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-5" aria-label={t.ui.experience.techUsed}>
                {exp.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
