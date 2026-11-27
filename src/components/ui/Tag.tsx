import type { ReactNode } from 'react';

export function Tag({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' }) {
  const styles =
    tone === 'accent'
      ? 'border-accent/25 bg-accent-soft text-accent-ink'
      : 'border-line bg-subtle text-muted';
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11.5px] leading-5 ${styles}`}>
      {children}
    </span>
  );
}
