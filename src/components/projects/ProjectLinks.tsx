import { ExternalLink, Github, Lock } from 'lucide-react';
import { useI18n } from '../../content/LanguageProvider';
import type { Project } from '../../content/types';

/** Renders only links that exist; otherwise an honest note that the code is private. */
export function ProjectLinks({ project }: { project: Project }) {
  const { t } = useI18n();
  const { github, demo, privateNote, name } = project;

  if (!github && !demo) {
    return privateNote ? (
      <p className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-muted">
        <Lock className="h-3.5 w-3.5" aria-hidden />
        {privateNote}
      </p>
    ) : null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} — ${t.ui.projects.sourceOnGithub}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] font-medium transition-colors hover:border-accent/50 hover:text-accent-ink"
        >
          <Github className="h-4 w-4" aria-hidden />
          {t.ui.projects.code}
        </a>
      )}
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} — ${t.ui.projects.liveDemo}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[13px] font-medium text-bg transition-colors hover:bg-accent"
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          {t.ui.projects.liveDemo}
        </a>
      )}
    </div>
  );
}
