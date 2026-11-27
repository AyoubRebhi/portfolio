import { ArrowDown, ArrowRight, ExternalLink, RotateCcw, Wrench } from 'lucide-react';
import { Fragment } from 'react';
import { useI18n } from '../../content/LanguageProvider';
import { urls } from '../../content/shared';
import type { PipelineStage, StageTone } from '../../content/types';

/** Colour per stage family — mirrors the legend of the original architecture diagram. */
const tones: Record<StageTone, { badge: string; bar: string; chip: string }> = {
  user: { badge: 'bg-blue-500', bar: 'before:bg-blue-500', chip: 'border-blue-500/25 bg-blue-500/[0.07] text-blue-700 dark:text-blue-300' },
  orchestrator: { badge: 'bg-purple-500', bar: 'before:bg-purple-500', chip: 'border-purple-500/25 bg-purple-500/[0.07] text-purple-700 dark:text-purple-300' },
  analysis: { badge: 'bg-emerald-500', bar: 'before:bg-emerald-500', chip: 'border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-700 dark:text-emerald-300' },
  planning: { badge: 'bg-orange-500', bar: 'before:bg-orange-500', chip: 'border-orange-500/25 bg-orange-500/[0.07] text-orange-700 dark:text-orange-300' },
  dev: { badge: 'bg-sky-500', bar: 'before:bg-sky-500', chip: 'border-sky-500/25 bg-sky-500/[0.07] text-sky-700 dark:text-sky-300' },
  iac: { badge: 'bg-indigo-500', bar: 'before:bg-indigo-500', chip: 'border-indigo-500/25 bg-indigo-500/[0.07] text-indigo-700 dark:text-indigo-300' },
  cicd: { badge: 'bg-rose-500', bar: 'before:bg-rose-500', chip: 'border-rose-500/25 bg-rose-500/[0.07] text-rose-700 dark:text-rose-300' },
  execution: { badge: 'bg-amber-500', bar: 'before:bg-amber-500', chip: 'border-amber-500/30 bg-amber-500/[0.08] text-amber-800 dark:text-amber-300' },
  monitoring: { badge: 'bg-teal-500', bar: 'before:bg-teal-500', chip: 'border-teal-500/25 bg-teal-500/[0.07] text-teal-700 dark:text-teal-300' },
};

/** Stages whose errors are sent to the Corrector Agent */
const correctable: StageTone[] = ['dev', 'iac'];

function Chip({ children, tone }: { children: string; tone: StageTone }) {
  return <span className={`rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] leading-4 ${tones[tone].chip}`}>{children}</span>;
}

function Stage({ stage, correctorName }: { stage: PipelineStage; correctorName: string }) {
  const tone = tones[stage.tone];
  return (
    <li
      className={`relative overflow-hidden rounded-xl border border-line bg-surface p-3 pl-4 shadow-sm before:absolute before:inset-y-0 before:left-0 before:w-1 ${tone.bar}`}
    >
      <div className="flex items-center gap-2">
        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full font-mono text-[10px] font-semibold text-white ${tone.badge}`}>
          {stage.n}
        </span>
        <p className="text-[13.5px] font-semibold leading-tight">{stage.title}</p>
        {correctable.includes(stage.tone) && (
          <span
            className="ml-auto inline-flex items-center gap-1 rounded-full border border-dashed border-red-500/50 px-1.5 py-0.5 font-mono text-[9.5px] text-red-600 dark:text-red-400"
            title={correctorName}
          >
            <RotateCcw className="h-2.5 w-2.5" aria-hidden />
            <span className="sr-only">{correctorName}</span>
            <span aria-hidden>fix</span>
          </span>
        )}
      </div>

      {stage.note && <p className="mt-1.5 text-[12px] leading-snug text-muted">{stage.note}</p>}

      {stage.blocks && (
        <div className="mt-2 grid gap-1.5">
          {stage.blocks.map((b) => (
            <div key={b.name} className="rounded-lg border border-line bg-subtle/60 px-2 py-1.5">
              <p className="text-[11.5px] font-semibold">{b.name}</p>
              <p className="font-mono text-[10.5px] leading-snug text-muted">{b.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      )}

      {stage.options && (
        <div className="mt-2 flex flex-wrap gap-1">
          {stage.options.map((o) => (
            <Chip key={o} tone={stage.tone}>
              {o}
            </Chip>
          ))}
        </div>
      )}

      {stage.steps && (
        <ol className="mt-2 flex flex-wrap items-center gap-1">
          {stage.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-1">
              <span className="rounded-md border border-line bg-subtle/70 px-1.5 py-0.5 font-mono text-[10.5px] leading-4 text-ink/85">{s}</span>
              {i < stage.steps!.length - 1 && <ArrowRight className="h-3 w-3 text-muted/70" aria-hidden />}
            </li>
          ))}
        </ol>
      )}
    </li>
  );
}

function PhaseArrow({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center py-1 text-muted/60 lg:py-0 ${className}`}>
      <ArrowDown className="h-5 w-5 lg:hidden" />
      <ArrowRight className="hidden h-5 w-5 lg:block" />
    </div>
  );
}

/** Responsive version of the MultiMindOps global architecture diagram. */
export function MultiMindOpsDiagram() {
  const { t } = useI18n();
  const p = t.pipeline;
  const [a, b, c] = p.phases;
  const cols = ['lg:col-start-1', '', 'lg:col-start-5'];

  const phase = (ph: typeof a, i: number) => (
    <section
      key={ph.name}
      aria-label={ph.name}
      className={`rounded-2xl border border-line bg-subtle/50 p-3 ${cols[i] ? `lg:row-start-1 ${cols[i]}` : ''}`}
    >
      <p className="mb-2.5 px-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
        <span className="text-accent-ink">0{i + 1}</span> · {ph.name}
      </p>
      <ol className="space-y-2">
        {ph.stages.map((s, j) => (
          <Fragment key={s.n}>
            <Stage stage={s} correctorName={p.corrector.name} />
            {j < ph.stages.length - 1 && (
              <li aria-hidden className="flex justify-center text-muted/50">
                <ArrowDown className="h-3.5 w-3.5" />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </section>
  );

  return (
    <figure className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {p.title} <span className="hidden sm:inline">· {p.subtitle}</span>
        </span>
        <a
          href={urls.pipelineImage}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-accent-ink"
        >
          {p.original} <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </figcaption>

      <div className="grid gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-start lg:gap-x-2">
        {phase(a, 0)}
        <PhaseArrow className="lg:col-start-2 lg:row-start-1 lg:self-center" />
        <div className="lg:col-start-3 lg:row-start-1">
        {phase(b, 1)}

        {/* Corrector Agent — error loop for the Docker and Terraform agents */}
        <div>
          <div className="flex flex-col items-center py-1 text-red-500/70" aria-hidden>
            <span className="h-4 border-l-2 border-dashed border-current" />
            <span className="flex items-center gap-1 font-mono text-[10px]">
              <RotateCcw className="h-3 w-3" /> ↑↓
            </span>
            <span className="h-4 border-l-2 border-dashed border-current" />
          </div>
          <div className="rounded-xl border-2 border-dashed border-red-500/45 bg-red-500/[0.05] p-3">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-red-500 text-white">
                <Wrench className="h-3.5 w-3.5" aria-hidden />
              </span>
              <p className="text-[13.5px] font-semibold">{p.corrector.name}</p>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-red-700 dark:text-red-300">{p.corrector.trigger}</p>
            <ul className="mt-2 flex flex-wrap gap-1">
              {p.corrector.items.map((it) => (
                <li key={it} className="rounded-md border border-red-500/25 bg-surface px-1.5 py-0.5 font-mono text-[10.5px] text-red-700 dark:text-red-300">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>

        <PhaseArrow className="lg:col-start-4 lg:row-start-1 lg:self-center" />
        {phase(c, 2)}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-dashed border-line pt-3 font-mono text-[10.5px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0 w-6 border-t-2 border-muted/60" aria-hidden /> {p.legend.main}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0 w-6 border-t-2 border-dashed border-red-500/70" aria-hidden /> {p.legend.error}
        </span>
      </div>
    </figure>
  );
}
