/**
 * English content. fr.ts mirrors this file with the same structure.
 * Source of truth: Ayoub Rebhi's CVs (2026) and the MultiMindOps architecture diagram.
 */
import { stacks, urls } from './shared';
import type { Content } from './types';

export const en: Content = {
  lang: 'en',

  ui: {
    nav: {
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      credentials: 'Credentials',
      contact: 'Contact',
    },
    backToTop: 'back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    switchLanguage: 'Lire en français',
    hero: {
      viewProjects: 'View projects',
      profiles: 'Profiles',
      graphTitle: 'From interface to infrastructure',
      graphDesc:
        'A React and FastAPI application calls a LangGraph orchestrator that retrieves context from Qdrant, generates with an LLM and loops through a validator before deploying on Docker, Kubernetes and AWS.',
    },
    about: { eyebrow: 'About', title: 'Software that thinks, and ships.' },
    experience: {
      eyebrow: 'Experience',
      title: 'Professional experience',
      intro: 'Three internships that took me from full-stack web development to generative AI and DevOps automation.',
      techUsed: 'Technologies used',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical toolkit',
      intro: "The technologies I've used in internships and projects, grouped by where they sit in the stack.",
      aiSubtitle: 'Agents, retrieval and the guardrails around them.',
      appliedIn: 'Applied in',
      and: 'and',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Featured work',
      intro: 'AI-powered products built end to end — from agents and models to APIs, interfaces and deployment.',
      flagship: 'Flagship project',
      whatIBuilt: 'What I built',
      code: 'Code',
      liveDemo: 'Live demo',
      sourceOnGithub: 'source code on GitHub',
      moreOnGithub: 'More on GitHub',
    },
    credentials: {
      eyebrow: 'Background',
      title: 'Education & credentials',
      education: 'Education',
      certifications: 'Certifications',
      activities: 'Activities',
      languages: 'Languages',
      allBadges: 'All badges on Credly',
      viewCredential: 'View credential',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s build useful software with AI.',
      text: 'Recruiters and engineering teams: if you’re building LLM-powered products, agentic workflows or the platforms behind them, I’d be glad to talk.',
      emailMe: 'Email me',
      copyEmail: 'Copy email address',
      copied: 'Email address copied',
    },
    footer: 'Built with React, TypeScript & Tailwind CSS',
  },

  profile: {
    title: 'AI Software Engineer',
    tagline: 'Full-Stack Development · Cloud & DevOps',
    intro:
      'I build LLM-powered applications end to end — multi-agent workflows and RAG pipelines, FastAPI backends and React frontends, and the Docker, CI/CD and AWS infrastructure that ships them.',
    location: 'Ariana, Tunisia',
    badge: 'ESPRIT Engineer · 2026',
    cv: {
      primary: { label: 'Download CV', href: 'cv/Ayoub-Rebhi-CV-AI-FullStack.pdf' },
      secondary: { label: 'Cloud & DevOps CV', href: 'cv/Ayoub-Rebhi-CV-Cloud-DevOps.pdf' },
    },
    about: [
      'I’m a software engineer graduating from ESPRIT (2026) with an engineering degree in Computer Science, specialized in Cloud Computing & DevOps, after a bachelor’s in Business Intelligence.',
      'Across three internships — in web development, generative AI and DevOps — I’ve worked on every layer of a product: REST backends in FastAPI, Flask, Symfony and Spring Boot; React, Next.js and Angular frontends; and the pipelines, containers and cloud resources that put them in production.',
      'Today I focus on AI-powered software: agentic workflows with LangGraph, retrieval-augmented generation over vector stores, and the validation and security guardrails that make LLM output dependable. I use AI coding assistants like Claude Code and Codex daily, and I care about shipping complete, tested, deployable products — not demos.',
    ],
    highlights: [
      { value: '3', label: 'Internships — web, GenAI & DevOps' },
      { value: '100%', label: 'Agent-generated artifacts valid on the first attempt' },
      { value: '96%', label: 'Unit-test coverage requirement met on SalesFlow' },
      { value: '3', label: 'Working languages — AR · EN · FR' },
    ],
    focus: [
      {
        title: 'AI agents & RAG',
        icon: 'bot',
        description: 'Multi-agent orchestration with LangGraph, retrieval over Qdrant, embeddings, prompt engineering and LLM guardrails.',
      },
      {
        title: 'Full-stack products',
        icon: 'layers',
        description: 'FastAPI, Flask, Symfony and Spring Boot APIs with JWT/OAuth2, paired with React, Next.js and Angular interfaces.',
      },
      {
        title: 'Cloud & DevOps',
        icon: 'cloud',
        description: 'Docker, Kubernetes, Terraform and CI/CD with GitHub Actions or Jenkins, deployed on AWS and monitored with Prometheus & Grafana.',
      },
    ],
  },

  experiences: [
    {
      company: 'Talan Tunisia',
      role: 'Final-Year Engineering Intern',
      period: 'Feb 2026 — Jul 2026',
      location: 'Tunisia',
      project: 'MultiMindOps — Multi-agent AI platform for DevOps lifecycle automation',
      points: [
        'Built a multi-agent AI platform (LangGraph agents, RAG, LLMs) that analyzes a software project, recommends an AWS architecture and generates Dockerfiles, Terraform, GitHub Actions workflows and Kubernetes manifests.',
        'Developed the FastAPI backend (JWT authentication), the React frontend and a Qdrant vector store for embeddings and vector search, with workflow-oriented agent orchestration.',
        'Implemented a validation loop (terraform validate/plan, Docker build) that feeds errors back to the agent — 100% of generated artifacts passed validation on the first attempt (GPT-5 mini + RAG knowledge base).',
        'Integrated Trivy, Checkov and Bandit to flag vulnerabilities, IaC misconfigurations and hard-coded secrets in generated artifacts.',
        'Added LLM Guard input scanners against prompt injection and managed platform secrets with HashiCorp Vault.',
      ],
      stack: stacks.talan,
    },
    {
      company: 'Leophor Tech',
      role: 'Cloud & DevOps Intern',
      period: 'Jul 2025 — Sep 2025',
      location: 'Tunisia',
      project: 'Opportunity — AI-powered talent management platform',
      points: [
        'Developed AI features on a Next.js / Flask stack: a team-composition assistant (Sentence-BERT, LLaMA-3 via Groq API, prompt engineering) and a candidate–job matching engine ranking engineers against job descriptions.',
        'Implemented job and requirement extraction through the Gmail and Jira APIs, authenticating to Jira with OAuth2.',
        'Designed a CI/CD pipeline (Jenkins, Docker, GitHub) deploying to AWS EC2, with Prometheus & Grafana monitoring and Trivy scans for HIGH/CRITICAL image vulnerabilities.',
      ],
      stack: stacks.leophor,
    },
    {
      company: 'ETC Tunisia',
      role: 'Full-Stack Web Development Intern',
      period: 'Jun 2024 — Aug 2024',
      location: 'Kairouan',
      project: 'SalesFlow — Sales management application (Agile Scrum)',
      points: [
        'Built Angular / Material Design interfaces, Symfony 6 REST APIs (MVC, JWT authentication) and a PostgreSQL data model.',
        'Wrote unit tests with PHPUnit and Karma to meet a minimum 96% coverage requirement; used PHPStan and SonarQube for code quality, applying SOLID principles.',
      ],
      stack: stacks.etc,
    },
  ],

  skillGroups: [
    {
      title: 'AI & LLM Engineering',
      icon: 'bot',
      skills: ['AI agents (LangGraph)', 'RAG', 'Embeddings & vector search', 'OpenAI API', 'Groq API', 'Hugging Face Transformers', 'Sentence-BERT', 'Prompt engineering', 'LLM Guard'],
    },
    { title: 'Backend', icon: 'server', skills: ['Python', 'FastAPI', 'Flask', 'PHP · Symfony', 'Java · Spring Boot', 'REST APIs', 'JWT', 'OAuth2'] },
    { title: 'Frontend', icon: 'layout', skills: ['React', 'Next.js', 'Angular', 'JavaScript', 'Bootstrap', 'Material Design', 'JavaFX'] },
    {
      title: 'Cloud & DevOps',
      icon: 'cloud',
      skills: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'GitHub Actions', 'Jenkins', 'AWS (EC2, IAM, VPC, EKS)', 'OpenStack', 'Prometheus', 'Grafana'],
    },
    { title: 'Security & Quality', icon: 'shield', skills: ['Trivy', 'Checkov', 'Bandit', 'HashiCorp Vault', 'SonarQube', 'PHPStan', 'PHPUnit', 'Karma', 'SOLID'] },
    { title: 'Databases', icon: 'database', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Qdrant'] },
    { title: 'Tools & Workflow', icon: 'wrench', skills: ['Git', 'GitHub', 'GitLab', 'Linux (Ubuntu)', 'Bash', 'Jira', 'Scrum', 'Claude Code', 'Codex'] },
  ],

  projects: [
    {
      name: 'MultiMindOps',
      tagline: 'Multi-agent AI platform for DevOps lifecycle automation',
      context: 'Final-year engineering project · Talan Tunisia',
      period: '2026',
      problem:
        'Taking a software project to production means hand-writing Dockerfiles, Terraform and CI/CD pipelines, then deploying and monitoring them. MultiMindOps automates that whole lifecycle with specialized AI agents — from analyzing the repository to running the pipeline and observing the result.',
      contributions: [
        'An orchestrator coordinating specialized LangGraph agents: repository analysis, architecture planning, Docker, Terraform, CI/CD, execution and monitoring.',
        'Architecture planning that generates Low-cost, Balanced and High-performance templates, recommends one and lets the user choose.',
        'A Corrector Agent that analyzes generation or build errors and proposes fixes to the Docker and Terraform agents.',
        'Security Guard rule checks, Trivy / Checkov / Bandit scans, LLM Guard against prompt injection and secrets in HashiCorp Vault.',
        'FastAPI backend with JWT authentication, React frontend and a Qdrant RAG knowledge base.',
      ],
      stack: stacks.multiMindOps,
      github: urls.multiMindOps,
      metric: { value: '100%', label: 'of generated artifacts valid on the first attempt', note: 'GPT-5 mini + RAG knowledge base' },
      featured: true,
      diagram: 'multimindops',
    },
    {
      name: 'Opportunity',
      tagline: 'AI-powered talent management platform',
      context: 'Internship · Leophor Tech',
      period: '2025',
      problem:
        'Staffing teams means matching engineers to job requirements scattered across email and Jira. Opportunity extracts those requirements automatically and ranks engineers against them.',
      contributions: [
        'Candidate–job matching engine ranking engineers against job descriptions with Sentence-BERT embeddings.',
        'Team-composition assistant powered by LLaMA-3 through the Groq API, with prompt engineering.',
        'Requirement extraction from Gmail and Jira APIs (OAuth2), plus Jenkins CI/CD to AWS EC2 with monitoring.',
      ],
      stack: stacks.opportunity,
      privateNote: 'Internship project — source code not public',
      flow: [
        { label: 'Gmail · Jira', detail: 'OAuth2' },
        { label: 'Extraction', detail: 'jobs & requirements' },
        { label: 'Sentence-BERT', detail: 'matching & ranking' },
        { label: 'LLaMA-3', detail: 'team assistant' },
      ],
    },
    {
      name: 'NatureLink',
      tagline: 'Cloud & AI platform for sustainable tourism',
      context: 'Academic project · ESPRIT',
      period: 'Oct 2024 — May 2025',
      problem: 'A sustainable-tourism platform that uses an AI engine to generate tourism activities, running on a self-managed private cloud.',
      contributions: [
        'Spring Boot / Angular application with an AI engine (Sentence-BERT, LLaMA-3 via Groq, Hugging Face Transformers) for activity generation.',
        'Private cloud on OpenStack (Keystone, Nova, Neutron, Octavia, Heat) for identity, compute, networking, load balancing and orchestration.',
        'Deployments automated with Ansible, containerized with Docker, orchestrated with Kubernetes and monitored with Prometheus & Grafana.',
      ],
      stack: stacks.natureLink,
      github: urls.natureLink,
      flow: [
        { label: 'Angular', detail: 'frontend' },
        { label: 'Spring Boot', detail: 'REST API' },
        { label: 'AI engine', detail: 'SBERT · LLaMA-3' },
        { label: 'OpenStack', detail: 'K8s · Ansible' },
      ],
    },
    {
      name: 'SalesFlow',
      tagline: 'Sales management application',
      context: 'Internship · ETC Tunisia',
      period: '2024',
      problem: 'A sales management application built in Agile Scrum, with a strong emphasis on tested, maintainable code.',
      contributions: [
        'Angular / Material Design UI and Symfony 6 REST APIs with JWT authentication over PostgreSQL.',
        'PHPUnit and Karma test suites meeting a 96% minimum coverage requirement; PHPStan and SonarQube quality gates.',
      ],
      stack: stacks.salesFlow,
      privateNote: 'Internship project — source code not public',
    },
  ],

  pipeline: {
    title: 'MultiMindOps pipeline',
    subtitle: 'orchestrated · self-correcting',
    phases: [
      {
        name: 'Understand & plan',
        stages: [
          { n: 1, title: 'User', tone: 'user', note: 'Submits the project and its requirements' },
          { n: 2, title: 'Orchestrator', tone: 'orchestrator', note: 'Coordinates the whole workflow' },
          {
            n: 3,
            title: 'Repository analysis',
            tone: 'analysis',
            blocks: [
              { name: 'LLM Agent', items: ['Code analysis', 'Project understanding'] },
              { name: 'Security Guard', items: ['Rule checks', 'Risk detection', 'Best practices'] },
            ],
          },
          {
            n: 4,
            title: 'Planning & architecture',
            tone: 'planning',
            options: ['Low cost', 'Balanced', 'High performance'],
            steps: ['Recommendation', 'User choice'],
          },
        ],
      },
      {
        name: 'Generate & validate',
        stages: [
          { n: 5, title: 'Docker Agent', tone: 'dev', steps: ['Dockerfile', 'Validation', 'Image build', 'Push to registry'] },
          { n: 6, title: 'Terraform Agent', tone: 'iac', steps: ['TF files', 'terraform init', 'terraform validate', 'terraform plan'] },
          { n: 7, title: 'CI/CD Agent', tone: 'cicd', note: 'Generates the pipelines', options: ['deploy.yml', 'bootstrap.yml'] },
        ],
      },
      {
        name: 'Run & observe',
        stages: [
          { n: 8, title: 'Execution Agent', tone: 'execution', steps: ['Run pipeline', 'Deploy changes'] },
          { n: 9, title: 'Monitoring', tone: 'monitoring', options: ['Resource monitoring', 'Logs & alerts', 'Metrics & dashboards'] },
        ],
      },
    ],
    corrector: {
      name: 'Corrector Agent',
      trigger: 'Generation or build error from the Docker / Terraform agents',
      items: ['Analyzes errors', 'Recommends fixes', 'Proposes corrections'],
    },
    legend: { main: 'Main flow', error: 'Error flow' },
    original: 'Original diagram',
  },

  certifications: [
    { name: 'AWS Educate Cloud Foundations', issuer: 'Amazon Web Services', year: '2025', href: urls.awsBadge },
    { name: 'Scrum Fundamentals Certified', issuer: 'VMEdu / Vabro.ai', year: '2022', href: urls.scrumCert },
  ],

  education: [
    { degree: 'Engineering Degree in Computer Science', field: 'Cloud Computing & DevOps', school: 'ESPRIT', period: 'Sep 2023 — Jul 2026' },
    { degree: 'Bachelor’s Degree in Computer Science', field: 'Business Intelligence', school: 'ISIG Kairouan', period: 'Sep 2020 — Jun 2023' },
  ],

  activities: [
    { role: 'Vice President', organization: 'Google Developer Student Club', period: 'Sep 2021 — Sep 2022' },
    { role: 'Member', organization: 'ACMD, ESPRIT', period: 'Sep 2023 — Present' },
  ],

  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Professional working · B2' },
    { name: 'French', level: 'Professional working · B2' },
  ],
};
