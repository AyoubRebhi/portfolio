/**
 * Contenu français — même structure que en.ts.
 * Source : CV d'Ayoub Rebhi (2026, versions FR) et le diagramme d'architecture MultiMindOps.
 */
import { stacks, urls } from './shared';
import type { Content } from './types';

export const fr: Content = {
  lang: 'fr',

  ui: {
    nav: {
      about: 'À propos',
      experience: 'Expérience',
      skills: 'Compétences',
      projects: 'Projets',
      credentials: 'Parcours',
      contact: 'Contact',
    },
    backToTop: 'retour en haut',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    themeToLight: 'Passer au thème clair',
    themeToDark: 'Passer au thème sombre',
    switchLanguage: 'Read in English',
    hero: {
      viewProjects: 'Voir les projets',
      profiles: 'Profils',
      graphTitle: 'De l’interface à l’infrastructure',
      graphDesc:
        'Une application React et FastAPI appelle un orchestrateur LangGraph qui récupère du contexte dans Qdrant, génère avec un LLM et passe par une boucle de validation avant le déploiement sur Docker, Kubernetes et AWS.',
    },
    about: { eyebrow: 'À propos', title: 'Des logiciels qui raisonnent, et qui sont livrés.' },
    experience: {
      eyebrow: 'Expérience',
      title: 'Expérience professionnelle',
      intro: 'Trois stages, du développement web full-stack à l’IA générative et à l’automatisation DevOps.',
      techUsed: 'Technologies utilisées',
    },
    skills: {
      eyebrow: 'Compétences',
      title: 'Compétences techniques',
      intro: 'Les technologies utilisées en stage et en projet, regroupées selon leur place dans la stack.',
      aiSubtitle: 'Agents, recherche augmentée et garde-fous.',
      appliedIn: 'Mis en pratique dans',
      and: 'et',
    },
    projects: {
      eyebrow: 'Projets',
      title: 'Projets phares',
      intro: 'Des produits intégrant l’IA, construits de bout en bout — des agents et modèles jusqu’aux APIs, interfaces et au déploiement.',
      flagship: 'Projet phare',
      whatIBuilt: 'Ce que j’ai réalisé',
      code: 'Code',
      liveDemo: 'Démo en ligne',
      sourceOnGithub: 'code source sur GitHub',
      moreOnGithub: 'Plus sur GitHub',
    },
    credentials: {
      eyebrow: 'Parcours',
      title: 'Formation & certifications',
      education: 'Formation',
      certifications: 'Certifications',
      activities: 'Vie associative',
      languages: 'Langues',
      allBadges: 'Tous les badges sur Credly',
      viewCredential: 'Voir la certification',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Construisons des logiciels utiles avec l’IA.',
      text: 'Recruteurs et équipes techniques : si vous développez des produits basés sur les LLM, des workflows agentiques ou les plateformes qui les portent, je serai ravi d’échanger.',
      emailMe: 'M’écrire',
      copyEmail: 'Copier l’adresse e-mail',
      copied: 'Adresse e-mail copiée',
    },
    footer: 'Réalisé avec React, TypeScript & Tailwind CSS',
  },

  profile: {
    title: 'Ingénieur logiciel IA',
    tagline: 'Développement Full-Stack · Cloud & DevOps',
    intro:
      'Je conçois des applications basées sur les LLM de bout en bout — workflows multi-agents et pipelines RAG, backends FastAPI et frontends React, ainsi que l’infrastructure Docker, CI/CD et AWS qui les met en production.',
    location: 'Ariana, Tunisie',
    badge: 'Ingénieur ESPRIT · 2026',
    cv: {
      primary: { label: 'Télécharger le CV', href: 'cv/Ayoub-Rebhi-CV-IA-FullStack-FR.pdf' },
      secondary: { label: 'CV Cloud & DevOps', href: 'cv/Ayoub-Rebhi-CV-Cloud-DevOps-FR.pdf' },
    },
    about: [
      'Je suis ingénieur logiciel diplômé de l’ESPRIT (2026), en informatique avec la spécialité Cloud Computing & DevOps, après une licence en Business Intelligence.',
      'Au fil de trois stages — en développement web, en IA générative et en DevOps — j’ai travaillé sur chaque couche d’un produit : backends REST en FastAPI, Flask, Symfony et Spring Boot ; frontends React, Next.js et Angular ; et les pipelines, conteneurs et ressources cloud qui les mettent en production.',
      'Aujourd’hui, je me concentre sur les logiciels intégrant l’IA : workflows agentiques avec LangGraph, génération augmentée par recherche (RAG) sur des bases vectorielles, et les garde-fous de validation et de sécurité qui rendent les sorties des LLM fiables. J’utilise au quotidien des assistants de codage IA comme Claude Code et Codex, et je tiens à livrer des produits complets, testés et déployables — pas des démos.',
    ],
    highlights: [
      { value: '3', label: 'Stages — web, IA générative & DevOps' },
      { value: '100%', label: 'Des artefacts générés par les agents valides dès la première tentative' },
      { value: '96%', label: 'Exigence de couverture de tests respectée sur SalesFlow' },
      { value: '3', label: 'Langues de travail — AR · EN · FR' },
    ],
    focus: [
      {
        title: 'Agents IA & RAG',
        icon: 'bot',
        description: 'Orchestration multi-agents avec LangGraph, recherche vectorielle sur Qdrant, embeddings, prompt engineering et garde-fous LLM.',
      },
      {
        title: 'Produits full-stack',
        icon: 'layers',
        description: 'APIs FastAPI, Flask, Symfony et Spring Boot avec JWT/OAuth2, associées à des interfaces React, Next.js et Angular.',
      },
      {
        title: 'Cloud & DevOps',
        icon: 'cloud',
        description: 'Docker, Kubernetes, Terraform et CI/CD avec GitHub Actions ou Jenkins, déployés sur AWS et supervisés avec Prometheus & Grafana.',
      },
    ],
  },

  experiences: [
    {
      company: 'Talan Tunisie',
      role: 'Stagiaire ingénieur (PFE)',
      period: 'Févr. 2026 — Juil. 2026',
      location: 'Tunisie',
      project: 'MultiMindOps — Plateforme IA multi-agents pour l’automatisation du cycle de vie DevOps',
      points: [
        'Conception d’une plateforme IA multi-agents (agents LangGraph, RAG, LLM) qui analyse un projet, recommande une architecture AWS et génère Dockerfiles, Terraform, workflows GitHub Actions et manifestes Kubernetes.',
        'Backend FastAPI (authentification JWT), frontend React et stockage vectoriel Qdrant (embeddings et recherche vectorielle pour le RAG), avec une orchestration d’agents orientée workflow.',
        'Boucle de validation (terraform validate/plan, build Docker) renvoyant les erreurs à l’agent — 100 % des artefacts générés valides dès la première tentative (GPT-5 mini + base de connaissances RAG).',
        'Intégration de Trivy, Checkov et Bandit pour détecter vulnérabilités, erreurs de configuration IaC et secrets codés en dur dans les artefacts générés.',
        'Scanners d’entrée LLM Guard contre le prompt injection et gestion des secrets de la plateforme avec HashiCorp Vault.',
      ],
      stack: stacks.talan,
    },
    {
      company: 'Leophor Tech',
      role: 'Stagiaire Cloud & DevOps',
      period: 'Juil. 2025 — Sept. 2025',
      location: 'Tunisie',
      project: 'Opportunity — Plateforme de gestion des talents intégrant l’IA',
      points: [
        'Fonctionnalités IA (Next.js, Flask) : assistant de composition d’équipes (Sentence-BERT, LLaMA-3 via Groq API, prompt engineering) et moteur de matching candidats–postes classant les ingénieurs selon les fiches de poste.',
        'Extraction des postes et de leurs exigences via les API Gmail et Jira, avec authentification OAuth2 pour Jira.',
        'Pipeline CI/CD (Jenkins, Docker, GitHub) avec déploiement sur AWS EC2, monitoring Prometheus & Grafana et scans Trivy des vulnérabilités HIGH/CRITICAL des images.',
      ],
      stack: stacks.leophor,
    },
    {
      company: 'ETC Tunisie',
      role: 'Stagiaire développement web Full-Stack',
      period: 'Juin 2024 — Août 2024',
      location: 'Kairouan',
      project: 'SalesFlow — Application de gestion commerciale (Agile Scrum)',
      points: [
        'Interfaces Angular / Material Design, APIs REST Symfony 6 (MVC, authentification JWT) et modèle de données PostgreSQL.',
        'Tests unitaires avec PHPUnit et Karma pour respecter une exigence de couverture minimale de 96 % ; PHPStan et SonarQube pour la qualité du code, dans le respect des principes SOLID.',
      ],
      stack: stacks.etc,
    },
  ],

  skillGroups: [
    {
      title: 'IA générative & LLM',
      icon: 'bot',
      skills: ['Agents IA (LangGraph)', 'RAG', 'Embeddings & recherche vectorielle', 'OpenAI API', 'Groq API', 'Hugging Face Transformers', 'Sentence-BERT', 'Prompt engineering', 'LLM Guard'],
    },
    { title: 'Backend', icon: 'server', skills: ['Python', 'FastAPI', 'Flask', 'PHP · Symfony', 'Java · Spring Boot', 'APIs REST', 'JWT', 'OAuth2'] },
    { title: 'Frontend', icon: 'layout', skills: ['React', 'Next.js', 'Angular', 'JavaScript', 'Bootstrap', 'Material Design', 'JavaFX'] },
    {
      title: 'Cloud & DevOps',
      icon: 'cloud',
      skills: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'GitHub Actions', 'Jenkins', 'AWS (EC2, IAM, VPC, EKS)', 'OpenStack', 'Prometheus', 'Grafana'],
    },
    { title: 'Sécurité & Qualité', icon: 'shield', skills: ['Trivy', 'Checkov', 'Bandit', 'HashiCorp Vault', 'SonarQube', 'PHPStan', 'PHPUnit', 'Karma', 'SOLID'] },
    { title: 'Bases de données', icon: 'database', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Qdrant'] },
    { title: 'Outils & méthodes', icon: 'wrench', skills: ['Git', 'GitHub', 'GitLab', 'Linux (Ubuntu)', 'Bash', 'Jira', 'Scrum', 'Claude Code', 'Codex'] },
  ],

  projects: [
    {
      name: 'MultiMindOps',
      tagline: 'Plateforme IA multi-agents pour l’automatisation du cycle de vie DevOps',
      context: 'Projet de fin d’études · Talan Tunisie',
      period: '2026',
      problem:
        'Mettre un projet en production implique d’écrire à la main Dockerfiles, Terraform et pipelines CI/CD, puis de les déployer et de les superviser. MultiMindOps automatise tout ce cycle de vie avec des agents IA spécialisés — de l’analyse du dépôt jusqu’à l’exécution du pipeline et au suivi du résultat.',
      contributions: [
        'Un orchestrateur coordonnant des agents LangGraph spécialisés : analyse du dépôt, planification d’architecture, Docker, Terraform, CI/CD, exécution et monitoring.',
        'Une planification d’architecture qui génère des templates Low cost, Balanced et High performance, en recommande un et laisse l’utilisateur choisir.',
        'Un Corrector Agent qui analyse les erreurs de génération ou de build et propose des corrections aux agents Docker et Terraform.',
        'Vérifications de règles par le Security Guard, scans Trivy / Checkov / Bandit, LLM Guard contre le prompt injection et secrets dans HashiCorp Vault.',
        'Backend FastAPI avec authentification JWT, frontend React et base de connaissances RAG sur Qdrant.',
      ],
      stack: stacks.multiMindOps,
      github: urls.multiMindOps,
      metric: { value: '100%', label: 'des artefacts générés valides dès la première tentative', note: 'GPT-5 mini + base de connaissances RAG' },
      featured: true,
      diagram: 'multimindops',
    },
    {
      name: 'Opportunity',
      tagline: 'Plateforme de gestion des talents intégrant l’IA',
      context: 'Stage · Leophor Tech',
      period: '2025',
      problem:
        'Constituer des équipes implique de rapprocher les ingénieurs d’exigences dispersées entre e-mails et Jira. Opportunity extrait automatiquement ces exigences et classe les ingénieurs en fonction de celles-ci.',
      contributions: [
        'Moteur de matching candidats–postes classant les ingénieurs selon les fiches de poste grâce aux embeddings Sentence-BERT.',
        'Assistant de composition d’équipes basé sur LLaMA-3 via l’API Groq, avec prompt engineering.',
        'Extraction des exigences depuis les API Gmail et Jira (OAuth2), et CI/CD Jenkins vers AWS EC2 avec monitoring.',
      ],
      stack: stacks.opportunity,
      privateNote: 'Projet de stage — code source non public',
      flow: [
        { label: 'Gmail · Jira', detail: 'OAuth2' },
        { label: 'Extraction', detail: 'postes & exigences' },
        { label: 'Sentence-BERT', detail: 'matching & classement' },
        { label: 'LLaMA-3', detail: 'assistant d’équipe' },
      ],
    },
    {
      name: 'NatureLink',
      tagline: 'Plateforme Cloud & IA pour le tourisme durable',
      context: 'Projet académique · ESPRIT',
      period: 'Oct. 2024 — Mai 2025',
      problem: 'Une plateforme de tourisme durable qui utilise un moteur d’IA pour générer des activités touristiques, hébergée sur un cloud privé autogéré.',
      contributions: [
        'Application Spring Boot / Angular avec un moteur d’IA (Sentence-BERT, LLaMA-3 via Groq, Hugging Face Transformers) pour la génération d’activités.',
        'Cloud privé sur OpenStack (Keystone, Nova, Neutron, Octavia, Heat) : identité, calcul, réseau, répartition de charge et orchestration.',
        'Déploiements automatisés avec Ansible, conteneurisation Docker, orchestration Kubernetes et monitoring Prometheus & Grafana.',
      ],
      stack: stacks.natureLink,
      github: urls.natureLink,
      flow: [
        { label: 'Angular', detail: 'frontend' },
        { label: 'Spring Boot', detail: 'API REST' },
        { label: 'Moteur IA', detail: 'SBERT · LLaMA-3' },
        { label: 'OpenStack', detail: 'K8s · Ansible' },
      ],
    },
    {
      name: 'SalesFlow',
      tagline: 'Application de gestion commerciale',
      context: 'Stage · ETC Tunisie',
      period: '2024',
      problem: 'Une application de gestion commerciale développée en Agile Scrum, avec une forte exigence de code testé et maintenable.',
      contributions: [
        'Interface Angular / Material Design et APIs REST Symfony 6 avec authentification JWT sur PostgreSQL.',
        'Suites de tests PHPUnit et Karma respectant une couverture minimale de 96 % ; contrôles qualité PHPStan et SonarQube.',
      ],
      stack: stacks.salesFlow,
      privateNote: 'Projet de stage — code source non public',
    },
  ],

  pipeline: {
    title: 'Pipeline MultiMindOps',
    subtitle: 'orchestré · auto-correctif',
    phases: [
      {
        name: 'Comprendre & planifier',
        stages: [
          { n: 1, title: 'Utilisateur', tone: 'user', note: 'Envoie le projet et ses exigences' },
          { n: 2, title: 'Orchestrateur', tone: 'orchestrator', note: 'Coordonne l’ensemble du workflow' },
          {
            n: 3,
            title: 'Analyse du dépôt',
            tone: 'analysis',
            blocks: [
              { name: 'Agent LLM', items: ['Analyse du code', 'Compréhension du projet'] },
              { name: 'Security Guard', items: ['Vérification des règles', 'Détection des risques', 'Bonnes pratiques'] },
            ],
          },
          {
            n: 4,
            title: 'Planification & architecture',
            tone: 'planning',
            options: ['Low cost', 'Balanced', 'High performance'],
            steps: ['Recommandation', 'Choix de l’utilisateur'],
          },
        ],
      },
      {
        name: 'Générer & valider',
        stages: [
          { n: 5, title: 'Docker Agent', tone: 'dev', steps: ['Dockerfile', 'Validation', 'Build de l’image', 'Push vers le registre'] },
          { n: 6, title: 'Terraform Agent', tone: 'iac', steps: ['Fichiers TF', 'terraform init', 'terraform validate', 'terraform plan'] },
          { n: 7, title: 'CI/CD Agent', tone: 'cicd', note: 'Génère les pipelines', options: ['deploy.yml', 'bootstrap.yml'] },
        ],
      },
      {
        name: 'Exécuter & superviser',
        stages: [
          { n: 8, title: 'Execution Agent', tone: 'execution', steps: ['Lancement du pipeline', 'Déploiement des changements'] },
          { n: 9, title: 'Monitoring', tone: 'monitoring', options: ['Surveillance des ressources', 'Logs & alertes', 'Métriques & tableaux de bord'] },
        ],
      },
    ],
    corrector: {
      name: 'Corrector Agent',
      trigger: 'Erreur de génération ou de build des agents Docker / Terraform',
      items: ['Analyse les erreurs', 'Recommande des correctifs', 'Propose les corrections'],
    },
    legend: { main: 'Flux principal', error: 'Flux d’erreur' },
    original: 'Diagramme original',
  },

  certifications: [
    { name: 'AWS Educate Cloud Foundations', issuer: 'Amazon Web Services', year: '2025', href: urls.awsBadge },
    { name: 'Scrum Fundamentals Certified', issuer: 'VMEdu / Vabro.ai', year: '2022', href: urls.scrumCert },
  ],

  education: [
    { degree: 'Diplôme d’ingénieur en informatique', field: 'Cloud Computing & DevOps', school: 'ESPRIT', period: 'Sept. 2023 — Juil. 2026' },
    { degree: 'Licence en informatique', field: 'Business Intelligence', school: 'ISIG Kairouan', period: 'Sept. 2020 — Juin 2023' },
  ],

  activities: [
    { role: 'Vice-président', organization: 'Google Developer Student Club', period: 'Sept. 2021 — Sept. 2022' },
    { role: 'Membre', organization: 'ACMD, ESPRIT', period: 'Sept. 2023 — Présent' },
  ],

  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Niveau professionnel · B2' },
    { name: 'Français', level: 'Niveau professionnel · B2' },
  ],
};
