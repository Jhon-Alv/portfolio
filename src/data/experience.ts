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
    company: { es: 'DINET, operador logístico', en: 'DINET, logistics operator' },
    role: {
      es: 'Ingeniero de Software Backend',
      en: 'Backend Software Engineer',
    },
    period: { es: 'dic 2025 – presente', en: 'Dec 2025 – Present' },
    current: true,
    blocks: [
      {
        title: {
          es: 'Área de Innovación Digital',
          en: 'Digital Innovation Area',
        },
        period: { es: 'sep 2026 – presente', en: 'Sep 2026 – Present' },
        bullets: [
          {
            es: 'Diseñé e implementé un copiloto de conocimiento corporativo y lideré la migración de sus agentes de LangChain a LangGraph, para tener más control del flujo y del estado conversacional.',
            en: 'Designed and implemented a corporate knowledge copilot and led the migration of its agents from LangChain to LangGraph to gain more control over flow and conversational state.',
          },
          {
            es: 'Construí un MCP Server con autenticación por API Key y un MCP Client con el que el copiloto orquesta herramientas externas.',
            en: 'Built an MCP Server with API Key authentication and an MCP Client through which the copilot orchestrates external tools.',
          },
          {
            es: 'Desarrollé en React las interfaces de los copilotos de conocimiento y de drones, integrando las APIs REST del backend de punta a punta.',
            en: 'Developed the React interfaces for the knowledge and drone copilots, integrating the backend REST APIs end to end.',
          },
          {
            es: 'Orquesté subagentes de IA en los copilotos de conocimiento y de drones, con agentes especializados que resuelven distintas partes del flujo.',
            en: 'Orchestrated AI subagents in the knowledge and drone copilots, with specialized agents handling different parts of the flow.',
          },
          {
            es: 'Desarrollé un pipeline de indexación multimodal de videos en Qdrant con Azure AI Foundry, usando modelos de voz y visión para búsqueda semántica.',
            en: 'Developed a multimodal video indexing pipeline in Qdrant with Azure AI Foundry, using speech and vision models for semantic search.',
          },
        ],
        tags: ['LangGraph', 'Qdrant', 'MCP', 'Subagentes', 'Azure AI Foundry', 'React'],
        icon: 'sparkles',
        accent: 'mauve',
      },
      {
        title: {
          es: 'Ecommerce AS-IS, sistema existente en producción',
          en: 'Ecommerce AS-IS, existing system in production',
        },
        period: { es: 'jul 2026 – ago 2026', en: 'Jul 2026 – Aug 2026' },
        bullets: [
          {
            es: 'Desarrollé e integré nuevos módulos backend y endpoints críticos en C# / .NET Framework 4.8 para agilizar las consultas de la operación diaria y la toma de decisiones.',
            en: 'Developed and integrated new backend modules and critical endpoints in C# / .NET Framework 4.8 to speed up daily operational queries and decision-making.',
          },
          {
            es: 'Integré el servicio de notificaciones con WhatsApp (Indigitall) para mejorar la comunicación operativa con los clientes.',
            en: 'Integrated the notifications service with WhatsApp (Indigitall) to improve operational communication with customers.',
          },
          {
            es: 'Di seguimiento al estado de pedidos, integraciones, configuraciones e incidencias mediante consultas y procedimientos en Oracle (PL/SQL).',
            en: 'Tracked order status, integrations, configurations and incidents through queries and stored procedures in Oracle (PL/SQL).',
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
          es: 'EMSD, ERP logístico: backend y cloud',
          en: 'EMSD, logistics ERP: backend & cloud',
        },
        period: { es: 'dic 2025 – jun 2026', en: 'Dec 2025 – Jun 2026' },
        bullets: [
          {
            es: 'Implementé requerimientos y reglas de negocio en Java y Spring Boot bajo Clean Architecture (hexagonal y DDD), incluida la fase de facturación, aplicando POO y SOLID.',
            en: 'Implemented business requirements and rules in Java and Spring Boot under Clean Architecture (hexagonal and DDD), including the billing phase, applying OOP and SOLID.',
          },
          {
            es: 'Desplegué microservicios en Kubernetes (AKS) con mensajería asíncrona en Azure Service Bus, almacenamiento en Azure Blob Storage y despliegue continuo con Azure DevOps.',
            en: 'Deployed microservices on Kubernetes (AKS) with asynchronous messaging in Azure Service Bus, storage in Azure Blob Storage and continuous deployment with Azure DevOps.',
          },
          {
            es: 'Desarrollé los reportes de WhatsApp del proyecto: frontend en React y backend en Quarkus.',
            en: 'Built the project\u2019s WhatsApp reports: React on the frontend and Quarkus on the backend.',
          },
          {
            es: 'Configuré la observabilidad y telemetría de microservicios con el stack Grafana, Prometheus, Loki y Tempo para métricas, logs y trazabilidad distribuida.',
            en: 'Configured microservice observability and telemetry with the Grafana, Prometheus, Loki and Tempo stack for metrics, logs and distributed tracing.',
          },
          {
            es: 'Desarrollé y probé el proyecto con agentes de IA (Claude Code, Copilot, Codex y OpenCode), conectando servidores MCP a Azure, la base de datos y Grafana para consultar métricas, logs y trazabilidad de los microservicios.',
            en: 'Developed and tested the project with AI agents (Claude Code, Copilot, Codex and OpenCode), connecting MCP servers to Azure, the database and Grafana to query metrics, logs and microservice tracing.',
          },
        ],
        tags: ['Java', 'Spring Boot', 'AKS', 'Azure Service Bus', 'Azure DevOps', 'Grafana'],
        icon: 'cloud',
        accent: 'blue',
      },
    ],
  },
  {
    company: { es: 'CSTI Consultora', en: 'CSTI Consultora' },
    role: {
      es: 'Desarrollador Full-Stack',
      en: 'Full-Stack Developer',
    },
    period: { es: 'ene 2024 – nov 2025', en: 'Jan 2024 – Nov 2025' },
    bullets: [
      {
        es: 'Entregué de punta a punta dos aplicaciones full-stack con Angular y Spring Boot para clientes de la consultora: un e-commerce de ropa urbana y una plataforma SaaS de gestión hotelera.',
        en: 'Delivered two full-stack applications end to end with Angular and Spring Boot for the consultancy\u2019s clients: an urban clothing e-commerce and a hotel management SaaS platform.',
      },
      {
        es: 'Diseñé la arquitectura multi-tenant de la plataforma hotelera, aislando los datos de cada hotel por inquilino dentro de una sola aplicación.',
        en: 'Designed the multi-tenant architecture of the hotel platform, isolating each hotel\u2019s data per tenant within a single application.',
      },
      {
        es: 'Desplegué ambas aplicaciones en AWS: EC2 para el cómputo, S3 para archivos y Amazon RDS para las bases de datos MySQL y PostgreSQL.',
        en: 'Deployed both applications on AWS: EC2 for compute, S3 for files and Amazon RDS for the MySQL and PostgreSQL databases.',
      },
      {
        es: 'Integré WhatsApp para la toma de pedidos y una pasarela de pagos en el e-commerce.',
        en: 'Integrated WhatsApp for order intake and a payment gateway in the e-commerce.',
      },
      {
        es: 'Implementé la seguridad de las APIs con autenticación y autorización mediante JWT, protegiendo los endpoints expuestos a los clientes.',
        en: 'Implemented API security with JWT authentication and authorization, protecting the endpoints exposed to clients.',
      },
      {
        es: 'Desarrollé un sistema de trading algorítmico con Python y FastAPI, exponiendo APIs REST y orquestando el análisis de datos y el despliegue con Docker.',
        en: 'Built an algorithmic trading system with Python and FastAPI, exposing REST APIs and orchestrating data analysis and deployment with Docker.',
      },
      {
        es: 'Desarrollé una API REST de productos con Node.js, NestJS y Prisma sobre MySQL, con operaciones CRUD y migraciones de base de datos.',
        en: 'Built a product REST API with Node.js, NestJS and Prisma on MySQL, with CRUD operations and database migrations.',
      },
    ],
    tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'AWS', 'Python', 'FastAPI'],
  },
  {
    company: { es: 'Majorel, cuenta PedidosYa', en: 'Majorel, PedidosYa account' },
    role: {
      es: 'Asesor de Soporte Técnico',
      en: 'Technical Support Advisor',
    },
    period: { es: 'ene 2024 – ago 2024', en: 'Jan 2024 – Aug 2024' },
    bullets: [
      {
        es: 'Resolví a tiempo más del 95% de los casos, con un promedio sostenido de más de 3 casos por hora.',
        en: 'Resolved more than 95% of cases on time, with a sustained average of more than 3 cases per hour.',
      },
      {
        es: 'Analicé logs y estructuras JSON de pedidos para diagnosticar incidencias técnicas y verificar el funcionamiento de la plataforma.',
        en: 'Analyzed logs and JSON order structures to diagnose technical incidents and verify platform behavior.',
      },
      {
        es: 'Identifiqué, documenté y escalé errores de la plataforma con detalles técnicos para su pronta resolución.',
        en: 'Identified, documented and escalated platform issues with technical detail for prompt resolution.',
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
