import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from './en';
import { fr } from './fr';
import type { Content, Lang } from './types';

const dictionaries: Record<Lang, Content> = { en, fr };

const meta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Ayoub Rebhi — AI Software Engineer · Full-Stack · Cloud & DevOps',
    description:
      'Ayoub Rebhi, AI Software Engineer (ESPRIT 2026). LLM-powered applications end to end: LangGraph multi-agent workflows, RAG, FastAPI, React/Next.js, Docker, CI/CD and AWS.',
  },
  fr: {
    title: 'Ayoub Rebhi — Ingénieur logiciel IA · Full-Stack · Cloud & DevOps',
    description:
      'Ayoub Rebhi, ingénieur logiciel IA (ESPRIT 2026). Applications basées sur les LLM de bout en bout : workflows multi-agents LangGraph, RAG, FastAPI, React/Next.js, Docker, CI/CD et AWS.',
  },
};

function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'fr') return fromUrl;
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

interface LanguageContextValue {
  lang: Lang;
  t: Content;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta[lang].description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem('lang', next);
    } catch {
      /* storage unavailable — language still applies for this visit */
    }
    setLangState(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: dictionaries[lang], setLang, toggle: () => setLang(lang === 'en' ? 'fr' : 'en') }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>');
  return ctx;
}
