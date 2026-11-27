export type Lang = 'en' | 'fr';

export interface Link {
  label: string;
  href: string;
}

export type IconName = 'bot' | 'server' | 'layout' | 'cloud' | 'database' | 'shield' | 'wrench' | 'layers';

export interface Profile {
  title: string;
  tagline: string;
  intro: string;
  location: string;
  badge: string;
  cv: { primary: Link; secondary: Link };
  about: string[];
  highlights: { value: string; label: string }[];
  focus: { title: string; description: string; icon: IconName }[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  project: string;
  points: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  skills: string[];
}

/** One node of a project's mini architecture flow */
export interface FlowStep {
  label: string;
  detail?: string;
}

export interface Project {
  name: string;
  tagline: string;
  context: string;
  period: string;
  problem: string;
  contributions: string[];
  stack: string[];
  github?: string;
  demo?: string;
  /** Shown instead of links when the code isn't public */
  privateNote?: string;
  metric?: { value: string; label: string; note?: string };
  flow?: FlowStep[];
  featured?: boolean;
  /** Render the detailed MultiMindOps pipeline diagram */
  diagram?: 'multimindops';
}

/** Colour family of a pipeline stage, matching the diagram legend */
export type StageTone = 'user' | 'orchestrator' | 'analysis' | 'planning' | 'dev' | 'iac' | 'cicd' | 'execution' | 'monitoring';

export interface PipelineStage {
  n: number;
  title: string;
  tone: StageTone;
  /** Short description line */
  note?: string;
  /** Sequential sub-steps, rendered with arrows */
  steps?: string[];
  /** Parallel options, rendered as chips (e.g. architecture templates) */
  options?: string[];
  /** Named sub-blocks (e.g. LLM Agent + Security Guard) */
  blocks?: { name: string; items: string[] }[];
}

export interface Pipeline {
  title: string;
  subtitle: string;
  phases: { name: string; stages: PipelineStage[] }[];
  corrector: { name: string; trigger: string; items: string[] };
  legend: { main: string; error: string };
  original: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  href?: string;
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  period: string;
}

export interface Activity {
  role: string;
  organization: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
}

export type SectionId = 'about' | 'experience' | 'skills' | 'projects' | 'credentials' | 'contact';

export interface Ui {
  nav: Record<SectionId, string>;
  backToTop: string;
  openMenu: string;
  closeMenu: string;
  themeToLight: string;
  themeToDark: string;
  switchLanguage: string;
  hero: { viewProjects: string; profiles: string; graphTitle: string; graphDesc: string };
  about: { eyebrow: string; title: string };
  experience: { eyebrow: string; title: string; intro: string; techUsed: string };
  skills: { eyebrow: string; title: string; intro: string; aiSubtitle: string; appliedIn: string; and: string };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    flagship: string;
    whatIBuilt: string;
    code: string;
    liveDemo: string;
    sourceOnGithub: string;
    moreOnGithub: string;
  };
  credentials: {
    eyebrow: string;
    title: string;
    education: string;
    certifications: string;
    activities: string;
    languages: string;
    allBadges: string;
    viewCredential: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    emailMe: string;
    copyEmail: string;
    copied: string;
  };
  footer: string;
}

export interface Content {
  lang: Lang;
  ui: Ui;
  profile: Profile;
  experiences: Experience[];
  skillGroups: SkillGroup[];
  projects: Project[];
  pipeline: Pipeline;
  certifications: Certification[];
  education: Education[];
  activities: Activity[];
  languages: Language[];
}
