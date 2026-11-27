# Ayoub Rebhi — Portfolio

Personal portfolio of Ayoub Rebhi, **AI Software Engineer · Full-Stack Development · Cloud & DevOps**.

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS with CSS-variable design tokens (light / dark theme)
- lucide-react icons — no other runtime dependencies, no backend

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts: `npm run build` (type-check + production build into `dist/`), `npm run preview`, `npm run typecheck`.

## Editing content

The site is bilingual (English / French). Visitors switch with the EN | FR toggle in the header; the
choice is remembered, and `?lang=fr` or `?lang=en` in the URL forces a language.

- **`src/content/en.ts`** and **`src/content/fr.ts`**: all text — profile, about, experience, skills,
  projects, the MultiMindOps pipeline diagram, credentials and every UI label. Both files share one type,
  so TypeScript flags anything missing from one language.
- **`src/content/shared.ts`**: language-independent facts — name, email, phone, links, repo URLs, tech stacks.

Project options:
- `featured: true` gives a project the large flagship card; `diagram: 'multimindops'` shows the pipeline diagram.
- `flow` renders a small architecture strip on a regular card.
- `github` / `demo` render real link buttons; when neither exists, `privateNote` is shown instead.

CVs are served from `public/cv/` (English and French versions); the original architecture image lives in `public/img/`.

## Project structure

```
src/
  content/         en.ts, fr.ts, shared.ts, types.ts, LanguageProvider.tsx
  hooks/           useTheme, useInView, useActiveSection
  components/
    Navbar.tsx, SystemGraph.tsx (hero illustration)
    sections/      Hero, About, Experience, Skills, Projects, Credentials, Contact
    projects/      ProjectCard, MultiMindOpsDiagram, ProjectLinks
    ui/            Section, Reveal, Tag, Button, Icon
public/
  cv/              downloadable CVs (EN + FR)
  img/             MultiMindOps architecture diagram (original)
```

## Deploy

It's a static site — any static host works.

- **Vercel**: import the repo, framework preset “Vite”, build `npm run build`, output `dist`.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: build, then publish `dist/` (set `base` in `vite.config.ts` to `/<repo-name>/` if not using a custom domain).

After deploying, add `<link rel="canonical">`, `og:url` and an `og:image` in `index.html` with your real domain.
