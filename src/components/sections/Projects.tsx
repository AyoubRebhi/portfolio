import { Github } from 'lucide-react';
import { useI18n } from '../../content/LanguageProvider';
import { identity } from '../../content/shared';
import { FeaturedProjectCard, ProjectCard } from '../projects/ProjectCard';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Projects() {
  const { t } = useI18n();
  const { projects } = t;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow={t.ui.projects.eyebrow}
      title={t.ui.projects.title}
      intro={t.ui.projects.intro}
    >
      <div className="space-y-6">
        {featured.map((p) => (
          <Reveal key={p.name}>
            <FeaturedProjectCard project={p} />
          </Reveal>
        ))}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 80} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={identity.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent-ink"
        >
          <Github className="h-4 w-4" aria-hidden />
          {t.ui.projects.moreOnGithub} — github.com/AyoubRebhi
        </a>
      </Reveal>
    </Section>
  );
}
