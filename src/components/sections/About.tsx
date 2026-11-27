import { useI18n } from '../../content/LanguageProvider';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function About() {
  const { t } = useI18n();
  const { profile } = t;

  return (
    <Section id="about" eyebrow={t.ui.about.eyebrow} title={t.ui.about.title}>
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal className="space-y-4 text-[1.02rem] leading-relaxed text-muted">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={100}>
          <dl className="grid grid-cols-2 gap-3">
            {profile.highlights.map((h) => (
              <div key={h.label} className="card p-5">
                <dt className="sr-only">{h.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold tracking-tight text-accent-ink">{h.value}</span>
                  <span className="mt-1.5 block text-[13px] leading-snug text-muted">{h.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {profile.focus.map((f, i) => (
          <Reveal as="li" key={f.title} delay={i * 80} className="card group p-6 transition-shadow hover:shadow-lift">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-ink transition-colors group-hover:bg-accent group-hover:text-white dark:group-hover:text-bg">
              <Icon name={f.icon} />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
