import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-bg hover:bg-accent hover:text-white dark:hover:text-bg shadow-sm hover:shadow-lift',
  secondary: 'border border-line bg-surface text-ink hover:border-accent/50 hover:text-accent-ink',
  ghost: 'text-muted hover:text-accent-ink',
};

/** Anchor styled as a button — every button on this site navigates somewhere real. */
export function ButtonLink({ variant = 'primary', icon, children, className = '', ...rest }: ButtonLinkProps) {
  return (
    <a
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {icon}
      {children}
    </a>
  );
}
