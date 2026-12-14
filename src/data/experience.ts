import type { Lang } from './i18n';

type Localized = Record<Lang, string>;

export interface ExperienceBlock {
  title: Localized;
  period: Localized;
  bullets: Localized[];
  tags?: string[];
  icon?: 'sparkles' | 'shopping-bag' | 'cloud';
  accent?: 'mauve' | 'yellow' | 'blue';
}

export interface ExperienceEntry {
  company: Localized;
  role: Localized;
  period: Localized;
  current?: boolean;
  blocks?: ExperienceBlock[];
  bullets?: Localized[];
  tags?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    company: { es: 'DINET', en: 'DINET' },
    role: {
      es: 'Practicante Preprofesional → Desarrollador Backend',
      en: 'Software Engineering Intern → Backend Developer',
    },
    period: { es: 'dic 2025 – presente', en: 'Dec 2025 – Present' },
    current: true,
    blocks: [
      {
        title: {
          es: 'Copilotos de IA y desarrollo full-stack',
          en: 'AI copilots & full-stack development',
        },
        period: { es: 'sep 2026 – presente', en: 'Sep 2026 – Present' },
        bullets: [
          {
            es: 'Diseñé e implementé un copiloto de conocimiento corporativo y lideré la migración de sus agentes de LangChain a LangGraph para mejorar el control de flujo y el estado conversacional.',
            en: 'Designed and implemented an enterprise knowledge copilot, and led the migration of its agents from LangChain to LangGraph to improve flow control and conversational state.',
          },
          {
            es: 'Orquesté subagentes especializados y construí un MCP Server con autenticación por API Key junto a su MCP Client para que el copiloto orqueste herramientas externas.',
            en: 'Orchestrated specialized subagents and built an MCP Server with API Key authentication together with its MCP Client so the copilot can orchestrate external tools.',
          },
          {
            es: 'Desarrollé un pipeline de indexación multimodal de videos en Qdrant con Azure AI Foundry (voz y visión) para búsqueda semántica, además de las interfaces en React de los copilotos de conocimiento y drones.',
            en: 'Built a multimodal video indexing pipeline in Qdrant with Azure AI Foundry (speech and vision) for semantic search, plus the React interfaces for the knowledge and drone copilots.',
          },
        ],
        tags: ['LangGraph', 'Qdrant', 'MCP', 'Azure AI Foundry', 'React'],
        icon: 'sparkles',
        accent: 'mauve',
      },
      {
        title: {
          es: 'Evolución de ecommerce',
          en: 'E-commerce platform evolution',
        },
        period: { es: 'jul 2026 – ago 2026', en: 'Jul 2026 – Aug 2026' },
        bullets: [
          {
            es: 'Desarrollé e integré nuevos módulos backend y endpoints críticos en C# / .NET Framework 4.8 para agilizar consultas de la operación diaria y la toma de decisiones.',
            en: 'Developed and integrated new backend modules and critical endpoints in C# / .NET Framework 4.8 to speed up daily operations queries and decision-making.',
          },
          {
            es: 'Integré el servicio de notificaciones con el proveedor WhatsApp (Indigitall) y di seguimiento a pedidos, integraciones e incidencias con consultas y procedimientos en Oracle (PL/SQL).',
            en: 'Integrated the notification service with the WhatsApp provider (Indigitall) and tracked orders, integrations and incidents with Oracle (PL/SQL) queries and stored procedures.',
          },
          {
            es: 'Implementé un servidor MCP sobre Oracle para buscar en la base de datos y resolver incidencias de la operación con consultas asistidas por IA.',
            en: 'Built an MCP server over Oracle to search the database and resolve operational incidents with AI-assisted queries.',
          },
        ],
        tags: ['C# / .NET', 'WhatsApp (Indigitall)', 'Oracle PL/SQL', 'MCP'],
        icon: 'shopping-bag',
        accent: 'yellow',
      },
      {
        title: {
          es: 'Microservicios y cloud',
          en: 'Microservices & cloud',
        },
        period: { es: 'dic 2025 – jun 2026', en: 'Dec 2025 – Jun 2026' },
        bullets: [
          {
            es: 'Desarrollé requerimientos y reglas de negocio con Java y Spring Boot bajo arquitectura hexagonal, incluida la fase de facturación, aplicando POO y SOLID.',
            en: 'Developed requirements and business rules with Java and Spring Boot under hexagonal architecture, including the billing phase, applying OOP and SOLID.',
          },
          {
            es: 'Desplegué microservicios en Kubernetes (AKS) con mensajería asíncrona en Azure Service Bus, almacenamiento en Blob Storage y despliegue continuo con Azure DevOps.',
            en: 'Deployed microservices on Kubernetes (AKS) with asynchronous messaging through Azure Service Bus, Blob Storage and continuous deployment with Azure DevOps.',
          },
          {
            es: 'Configuré observabilidad con Grafana, Prometheus, Loki y Tempo, y desarrollé reportes de WhatsApp con React en el frontend y Quarkus en el backend.',
            en: 'Configured observability with Grafana, Prometheus, Loki and Tempo, and built WhatsApp reports with React on the frontend and Quarkus on the backend.',
          },
          {
            es: 'Conecté servidores MCP a Azure, la base de datos y Grafana para consultar métricas, logs y trazabilidad de los microservicios con agentes de IA.',
            en: 'Connected MCP servers to Azure, the database and Grafana to query microservice metrics, logs and tracing with AI agents.',
          },
        ],
        tags: ['Java', 'Spring Boot', 'AKS', 'Azure Service Bus', 'Azure DevOps', 'Grafana'],
        icon: 'cloud',
        accent: 'blue',
      },
    ],
  },
  {
    company: {
      es: 'Desarrollo de Software Independiente',
      en: 'Independent Software Development',
    },
    role: {
      es: 'Desarrollador Full-Stack Independiente',
      en: 'Independent Full-Stack Developer',
    },
    period: { es: 'sep 2024 – nov 2025', en: 'Sep 2024 – Nov 2025' },
    bullets: [
      {
        es: 'Desarrollé y entregué aplicaciones full-stack con Angular y Spring Boot: una plataforma SaaS de gestión hotelera y un e-commerce de ropa urbana.',
        en: 'Developed and delivered full-stack applications with Angular and Spring Boot: a hotel management SaaS platform and an urban clothing e-commerce.',
      },
      {
        es: 'Diseñé la arquitectura multi-tenant de la plataforma hotelera, aislando los datos de cada hotel por inquilino, y aseguré las APIs con JWT.',
        en: 'Designed the multi-tenant architecture of the hotel platform, isolating each hotel\u2019s data per tenant, and secured the APIs with JWT.',
      },
      {
        es: 'Integré el e-commerce con WhatsApp para la recepción de pedidos y con una pasarela de pagos, además de un portal de administración de catálogo y permisos. Desplegué en AWS (EC2, S3, RDS).',
        en: 'Integrated the e-commerce with WhatsApp for order intake and with a payment gateway, plus an admin portal for catalog and permissions. Deployed on AWS (EC2, S3, RDS).',
      },
      {
        es: 'Construí un sistema de trading algorítmico con Python y FastAPI, orquestando análisis de datos y despliegue con Docker.',
        en: 'Built an algorithmic trading system with Python and FastAPI, orchestrating data analysis and deployment with Docker.',
      },
    ],
    tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'AWS', 'Python', 'FastAPI'],
  },
  {
    company: { es: 'Majorel · Soporte PedidosYa', en: 'Majorel · PedidosYa Support' },
    role: {
      es: 'Asesor de Soporte Técnico',
      en: 'Technical Support Advisor',
    },
    period: { es: 'ene 2024 – ago 2024', en: 'Jan 2024 – Aug 2024' },
    bullets: [
      {
        es: 'Resolví más del 95% de los casos a tiempo, gestionando más de 3 casos por hora.',
        en: 'Resolved more than 95% of cases on time, consistently handling more than 3 cases per hour.',
      },
      {
        es: 'Analicé logs y estructuras JSON de pedidos para diagnosticar incidencias técnicas y escalar errores de la plataforma con detalle técnico.',
        en: 'Analyzed logs and JSON order structures to diagnose technical incidents and escalate platform issues with technical detail.',
      },
    ],
    tags: ['Logs', 'JSON', 'Soporte técnico'],
  },
];

export interface FocusArea {
  title: Localized;
  text: Localized;
  accent: 'pink' | 'green' | 'mauve';
  icon: 'server' | 'cloud' | 'sparkles';
}

export const focusAreas: FocusArea[] = [
  {
    title: { es: 'Backend y microservicios', en: 'Backend & microservices' },
    text: {
      es: 'APIs y servicios con Java, Spring Boot y arquitectura hexagonal, pensados para crecer sin romper contratos.',
      en: 'APIs and services with Java, Spring Boot and hexagonal architecture, built to grow without breaking contracts.',
    },
    accent: 'pink',
    icon: 'server',
  },
  {
    title: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
    text: {
      es: 'Despliegue en Azure y AWS con contenedores, CI/CD, mensajería asíncrona y observabilidad de punta a punta.',
      en: 'Deployment on Azure and AWS with containers, CI/CD, asynchronous messaging and end-to-end observability.',
    },
    accent: 'green',
    icon: 'cloud',
  },
  {
    title: { es: 'IA generativa aplicada', en: 'Applied generative AI' },
    text: {
      es: 'Agentes con LangGraph, RAG sobre Qdrant y servidores MCP conectados a sistemas reales.',
      en: 'Agents with LangGraph, RAG on Qdrant and MCP servers connected to real systems.',
    },
    accent: 'mauve',
    icon: 'sparkles',
  },
];

export interface EducationEntry {
  title: Localized;
  institution: string;
  period: Localized;
}

export const education: EducationEntry[] = [
  {
    title: { es: 'Ingeniería de Software', en: 'Software Engineering' },
    institution: 'Universidad Tecnológica del Perú',
    period: { es: '2021 – 2026', en: '2021 – 2026' },
  },
  {
    title: { es: 'Advanced Program of English', en: 'Advanced Program of English' },
    institution: 'ICPNA',
    period: { es: 'hasta 2023', en: 'through 2023' },
  },
];
