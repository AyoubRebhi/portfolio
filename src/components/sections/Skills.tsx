import { useI18n } from '../../content/LanguageProvider';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Skills() {
  const { t } = useI18n();
  const [primary, ...rest] = t.skillGroups;

  return (
    <Section
      id="skills"
      eyebrow={t.ui.skills.eyebrow}
      title={t.ui.skills.title}
      intro={t.ui.skills.intro}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* AI group gets emphasis — it's the core of my positioning */}
        <Reveal className="card relative overflow-hidden p-6 md:col-span-2 lg:col-span-1 lg:row-span-3">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-2xl" aria-hidden />
          <div className="relative flex h-full flex-col">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-white dark:text-bg">
              <Icon name={primary.icon} />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{primary.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{t.ui.skills.aiSubtitle}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {primary.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-lg border border-accent/25 bg-accent-soft px-2.5 py-1 text-[13px] font-medium text-accent-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 font-mono text-[11.5px] leading-relaxed text-muted lg:mt-auto">
              {t.ui.skills.appliedIn} <span className="text-ink">MultiMindOps</span>, <span className="text-ink">Opportunity</span>{' '}
              {t.ui.skills.and} <span className="text-ink">NatureLink</span>.
            </p>
          </div>
        </Reveal>

        {rest.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 60} className="card p-6 transition-shadow hover:shadow-lift">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent-ink">
                <Icon name={g.icon} className="h-[18px] w-[18px]" />
              </span>
              <h3 className="font-display text-base font-semibold tracking-tight">{g.title}</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.skills.map((s) => (
                <li key={s} className="rounded-md border border-line bg-subtle px-2 py-0.5 text-[13px] text-ink/85">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
