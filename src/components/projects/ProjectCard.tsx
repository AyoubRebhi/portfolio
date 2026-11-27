import { ChevronRight } from 'lucide-react';
import { useI18n } from '../../content/LanguageProvider';
import type { Project } from '../../content/types';
import { Tag } from '../ui/Tag';
import { MultiMindOpsDiagram } from './MultiMindOpsDiagram';
import { ProjectLinks } from './ProjectLinks';

function Meta({ project }: { project: Project }) {
  return (
    <p className="font-mono text-[11.5px] text-muted">
      {project.context} <span aria-hidden>·</span> {project.period}
    </p>
  );
}

function Contributions({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((c, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
          <ChevronRight className="mt-[3px] h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((s) => (
        <li key={s}>
          <Tag>{s}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** Large card for the flagship project, with metric and architecture diagram. */
export function FeaturedProjectCard({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <article className="card relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-accent/60 to-violet" aria-hidden />

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{t.ui.projects.flagship}</Tag>
            <Meta project={project} />
          </div>
          <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
          <p className="mt-1 text-[15px] font-medium text-accent-ink">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
        </div>

        <div className="flex flex-col gap-5">
          {project.metric && (
            <div className="rounded-xl border border-transparent bg-[#0b1220] p-5 text-slate-100 dark:border-line">
              <p className="font-display text-4xl font-semibold tracking-tight text-cyan-400">{project.metric.value}</p>
              <p className="mt-1 text-sm opacity-80">{project.metric.label}</p>
              {project.metric.note && (
                <p className="mt-2 font-mono text-[10.5px] opacity-60">{project.metric.note}</p>
              )}
            </div>
          )}
          <Stack items={project.stack} />
        </div>
      </div>

      {project.diagram === 'multimindops' && (
        <div className="mt-8">
          <MultiMindOpsDiagram />
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{t.ui.projects.whatIBuilt}</h4>
          <Contributions items={project.contributions} />
        </div>
        <div className="lg:justify-self-end">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** Mini flow strip: a compact architecture sketch for regular project cards. */
function FlowStrip({ project }: { project: Project }) {
  if (!project.flow) return null;
  return (
    <ol className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-subtle/60 p-2.5" aria-label={`${project.name} architecture`}>
      {project.flow.map((step, i) => (
        <li key={step.label} className="flex items-center gap-1.5">
          <span className="rounded-md border border-line bg-surface px-2 py-1 leading-tight">
            <span className="block text-[12px] font-semibold">{step.label}</span>
            {step.detail && <span className="block font-mono text-[10px] text-muted">{step.detail}</span>}
          </span>
          {i < project.flow!.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-accent" aria-hidden />}
        </li>
      ))}
    </ol>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift">
      <Meta project={project} />
      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent-ink">
        {project.name}
      </h3>
      <p className="mt-0.5 text-sm font-medium text-ink/80">{project.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>

      {project.flow && (
        <div className="mt-4">
          <FlowStrip project={project} />
        </div>
      )}

      <div className="mt-4">
        <Contributions items={project.contributions} />
      </div>

      <div className="mt-auto space-y-4 pt-5">
        <Stack items={project.stack} />
        <div className="border-t border-line pt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
