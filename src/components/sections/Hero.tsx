import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useI18n } from '../../content/LanguageProvider';
import { identity } from '../../content/shared';
import { ButtonLink } from '../ui/Button';
import { SystemGraph } from '../SystemGraph';

const socials = [
  { label: 'GitHub', href: identity.github, icon: Github },
  { label: 'LinkedIn', href: identity.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${identity.email}`, icon: Mail },
];

export function Hero() {
  const { t } = useI18n();
  const { profile } = t;

  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted shadow-sm">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
            {profile.location}
            <span className="h-3 w-px bg-line" aria-hidden />
            {profile.badge}
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {identity.name}
          </h1>
          <p className="mt-4 font-display text-xl font-medium tracking-tight sm:text-2xl">
            <span className="bg-gradient-to-r from-accent-ink to-violet bg-clip-text text-transparent">{profile.title}</span>
          </p>
          <p className="mt-1.5 font-mono text-[13px] text-muted">{profile.tagline}</p>

          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">
              {t.ui.hero.viewProjects}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href={profile.cv.primary.href} download variant="secondary" icon={<Download className="h-4 w-4" aria-hidden />}>
              {profile.cv.primary.label}
            </ButtonLink>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label={t.ui.hero.profiles}>
            {socials.map(({ label, href, icon: I }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-ink"
                >
                  <I className="h-[18px] w-[18px]" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <SystemGraph title={t.ui.hero.graphTitle} description={t.ui.hero.graphDesc} />
        </div>
      </div>
    </section>
  );
}
