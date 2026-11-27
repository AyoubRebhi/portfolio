import { Navbar } from './components/Navbar';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Credentials } from './components/sections/Credentials';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { useI18n } from './content/LanguageProvider';
import { identity } from './content/shared';

export default function App() {
  const { t, lang } = useI18n();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        {lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <footer className="border-t border-line py-8">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-center font-mono text-xs text-muted sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {identity.name} · {t.profile.title}
          </p>
          <p>{t.ui.footer}</p>
        </div>
      </footer>
    </>
  );
}
