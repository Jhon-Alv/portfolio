import type { Lang } from './i18n';

export interface OtherProject {
  name: string;
  description: Record<Lang, string>;
  stack: string[];
  repo: string;
  badge?: Record<Lang, string>;
}

export const otherProjects: OtherProject[] = [
  {
    name: 'Estratega Financiero Autónomo',
    description: {
      es: 'Sistema de trading algorítmico multicerebro que combina análisis técnico, sentimiento y machine learning, orquestado con n8n y Docker.',
      en: 'Multi-brain algorithmic trading system combining technical analysis, sentiment and machine learning, orchestrated with n8n and Docker.',
    },
    stack: ['Python', 'FastAPI', 'n8n', 'Docker', 'ML'],
    repo: 'https://github.com/Jhon-Alv/n8n-estratega-traiding-bot',
  },
  {
    name: 'API de Productos NestJS',
    description: {
      es: 'API RESTful de productos con NestJS 11, Prisma como ORM y persistencia en MySQL.',
      en: 'Product RESTful API built with NestJS 11, Prisma as ORM and MySQL persistence.',
    },
    stack: ['NestJS', 'TypeScript', 'Prisma', 'MySQL'],
    repo: 'https://github.com/Jhon-Alv/NestJs-CrudProducts',
  },
  {
    name: 'Supermercado API',
    description: {
      es: 'API REST para inventario, sucursales y ventas con Java 21, Spring Boot 3, MySQL y Docker.',
      en: 'REST API for inventory, branches and sales with Java 21, Spring Boot 3, MySQL and Docker.',
    },
    stack: ['Java 21', 'Spring Boot', 'MySQL', 'Docker'],
    repo: 'https://github.com/Jhon-Alv/springboot-supermercado-api',
  },
  {
    name: 'To-Do Full-stack',
    description: {
      es: 'Aplicación de tareas Angular 18 + Spring Boot, contenedorizada de punta a punta con Docker Compose.',
      en: 'Angular 18 + Spring Boot task app, containerized end to end with Docker Compose.',
    },
    stack: ['Angular', 'Spring Boot', 'Docker Compose'],
    repo: 'https://github.com/Jhon-Alv/todo-fullstack',
  },
  {
    name: 'omarchy-jhon-theme',
    description: {
      es: 'El tema personalizado de mi escritorio Omarchy (Alacritty, Waybar, btop, Neovim) y el origen de la paleta de este portafolio.',
      en: 'My custom Omarchy desktop theme (Alacritty, Waybar, btop, Neovim) and the source of this portfolio\u2019s palette.',
    },
    stack: ['Omarchy', 'Alacritty', 'Waybar', 'Neovim'],
    repo: 'https://github.com/Jhon-Alv/omarchy-jhon-theme',
    badge: { es: 'Open source', en: 'Open source' },
  },
];
