import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useI18n } from '../content/LanguageProvider';
import { identity, sectionIds } from '../content/shared';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import type { Lang } from '../content/types';

// 'top' (the hero) is observed too so no nav item is highlighted at the top of the page
const observed = ['top', ...sectionIds];

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  const options: Lang[] = ['en', 'fr'];
  return (
    <div role="group" aria-label={t.ui.switchLanguage} className="flex h-9 items-center rounded-lg border border-line bg-surface p-0.5">
      {options.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={l === 'en' ? 'English' : 'Français'}
          className={`h-full rounded-md px-2 font-mono text-[11.5px] font-medium uppercase transition-colors ${
            lang === l ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(observed);
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const navItems = sectionIds.map((id) => ({ id, label: t.ui.nav[id] }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line/80 bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-3">
        <a href="#top" className="group flex items-center gap-2.5" aria-label={`${identity.name}, ${t.ui.backToTop}`}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-display text-[13px] font-semibold text-bg transition-colors group-hover:bg-accent">
            {identity.initials}
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight xl:block">{identity.name}</span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  active === item.id ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-accent-ink"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={t.profile.cv.primary.href}
            download
            className="hidden items-center gap-2 rounded-lg bg-ink px-3.5 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-ink lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg shadow-card lg:hidden">
        <ul className="container-page flex flex-col py-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-[15px] ${
                  active === item.id ? 'bg-accent-soft text-accent-ink' : 'text-ink'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-2 px-3 pb-1">
            <a
              href={t.profile.cv.primary.href}
              download
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg"
            >
              <Download className="h-4 w-4" aria-hidden />
              {t.profile.cv.primary.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
