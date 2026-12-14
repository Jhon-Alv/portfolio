import type { Lang } from './i18n';

export type Accent = 'pink' | 'blue' | 'yellow' | 'green' | 'mauve' | 'cyan';

export interface StackGroup {
  id: string;
  title: Record<Lang, string>;
  accent: Accent;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    id: 'backend',
    title: { es: 'Backend', en: 'Backend' },
    accent: 'pink',
    items: [
      'Java',
      'Spring Boot',
      'Spring MVC',
      'Spring WebFlux',
      'Quarkus',
      'NestJS',
      'Node.js',
      'Python',
      'FastAPI',
      'REST APIs',
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    accent: 'blue',
    items: ['Angular', 'React', 'TypeScript', 'Tailwind CSS', 'Jetpack Compose'],
  },
  {
    id: 'data',
    title: { es: 'Datos', en: 'Data' },
    accent: 'yellow',
    items: ['Oracle (PL/SQL)', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'cloud',
    title: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
    accent: 'green',
    items: [
      'Azure (AKS, Container Apps, Key Vault, Blob Storage, Entra ID)',
      'AWS (EC2, S3, RDS)',
      'Docker',
      'Kubernetes',
      'Azure DevOps',
      'CI/CD',
      'Linux',
      'Git',
      'Ansible',
    ],
  },
  {
    id: 'ai',
    title: { es: 'IA generativa', en: 'Generative AI' },
    accent: 'mauve',
    items: [
      'LangGraph',
      'RAG',
      'Qdrant',
      'Azure AI Foundry',
      'MCP (Model Context Protocol)',
      'Claude Code',
      'Copilot',
      'Codex',
      'OpenCode',
      'YOLO',
    ],
  },
  {
    id: 'observability',
    title: { es: 'Arquitectura y observabilidad', en: 'Architecture & observability' },
    accent: 'cyan',
    items: [
      'Arquitectura Hexagonal',
      'Microservicios',
      'SOLID',
      'JWT',
      'Azure Service Bus',
      'RabbitMQ',
      'Grafana',
      'Prometheus',
      'Loki',
      'Tempo',
    ],
  },
];
