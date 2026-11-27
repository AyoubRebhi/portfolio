/** Language-independent facts: identity, contact details and URLs. */
export const identity = {
  name: 'Ayoub Rebhi',
  initials: 'AR',
  email: 'ayoubrebhi1230@gmail.com',
  phone: '+216 53 469 362',
  github: 'https://github.com/AyoubRebhi',
  linkedin: 'https://www.linkedin.com/in/ayoub-rebhi-257971200/',
  credly: 'https://www.credly.com/users/ayoub-rebhi.4d400d52/badges',
} as const;

export const urls = {
  multiMindOps: 'https://github.com/AyoubRebhi/MultiMindOps/tree/dev',
  natureLink: 'https://github.com/AyoubRebhi/Nature-Link-Project',
  awsBadge: 'https://www.credly.com/users/ayoub-rebhi.4d400d52/badges',
  scrumCert:
    'https://c46e136a583f7e334124-ac22991740ab4ff17e21daf2ed577041.ssl.cf1.rackcdn.com/Certificate/ScrumFundamentalsCertified-RebhiAyoub-905652.pdf',
  pipelineImage: 'img/Diag%20architecture%20globale.png',
} as const;

export const sectionIds = ['about', 'experience', 'skills', 'projects', 'credentials', 'contact'] as const;

/** Technology names are the same in every language. */
export const stacks = {
  talan: ['LangGraph', 'OpenAI GPT-5', 'RAG', 'Qdrant', 'FastAPI', 'React', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'AWS', 'Vault', 'LLM Guard', 'Trivy', 'Checkov', 'Bandit'],
  leophor: ['Next.js', 'Flask', 'Sentence-BERT', 'LLaMA-3', 'Groq', 'OAuth2', 'Jenkins', 'Docker', 'AWS EC2', 'Prometheus', 'Grafana', 'Trivy'],
  etc: ['Angular', 'Material Design', 'Symfony 6', 'PostgreSQL', 'JWT', 'PHPUnit', 'Karma', 'PHPStan', 'SonarQube'],
  multiMindOps: ['LangGraph', 'GPT-5 mini', 'Qdrant', 'FastAPI', 'React', 'Docker', 'Terraform', 'Kubernetes', 'GitHub Actions', 'AWS', 'Vault', 'LLM Guard'],
  opportunity: ['Next.js', 'Flask', 'Sentence-BERT', 'LLaMA-3', 'Groq', 'Jira API', 'Jenkins', 'AWS EC2'],
  natureLink: ['Spring Boot', 'Angular', 'Sentence-BERT', 'LLaMA-3', 'Transformers', 'OpenStack', 'Ansible', 'Kubernetes'],
  salesFlow: ['Angular', 'Symfony 6', 'PostgreSQL', 'PHPUnit', 'Karma', 'SonarQube'],
};
