import { withBase } from './site';

export type Lang = 'es' | 'en';

export type SectionId =
  | 'inicio'
  | 'proyectos'
  | 'stack'
  | 'sobre-mi'
  | 'experiencia'
  | 'contacto';

export const sectionIds: SectionId[] = [
  'inicio',
  'proyectos',
  'stack',
  'sobre-mi',
  'experiencia',
  'contacto',
];

export const homePath = (lang: Lang): string => withBase(lang === 'es' ? '/' : '/en/');

export const projectPath = (lang: Lang, slug: string): string =>
  withBase(lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`);

export const langFromId = (id: string): Lang => (id.startsWith('en/') ? 'en' : 'es');

export const slugFromId = (id: string): string => id.replace(/^(es|en)\//, '');

export const categories = {
  es: {
    all: 'Todos',
    ai: 'IA generativa',
    backend: 'Backend',
    cloud: 'Cloud',
    fullstack: 'Full-stack',
  },
  en: {
    all: 'All',
    ai: 'Generative AI',
    backend: 'Backend',
    cloud: 'Cloud',
    fullstack: 'Full-stack',
  },
} as const;

export type Category = Exclude<keyof typeof categories.es, 'all'>;

export const ui = {
  es: {
    meta: {
      homeTitle: 'Jhon Alvarado Espejo · Software Engineer | Backend y DevOps (Cloud)',
      homeDescription:
        'Portafolio de Jhon Alvarado Espejo, Software Engineer en Lima, Perú. Backend con Java y Spring Boot, cloud en Azure y AWS, DevOps e IA generativa.',
    },
    skip: 'Saltar al contenido',
    nav: {
      label: 'Secciones',
      inicio: 'Inicio',
      proyectos: 'Proyectos',
      stack: 'Stack',
      'sobre-mi': 'Sobre mí',
      experiencia: 'Experiencia',
      contacto: 'Contacto',
    },
    header: {
      language: 'Idioma',
      openPalette: 'Abrir paleta de comandos (Ctrl K)',
      github: 'GitHub de Jhon Alvarado (se abre en una pestaña nueva)',
      toLight: 'Cambiar a tema claro',
      toDark: 'Cambiar a tema oscuro',
    },
    hero: {
      photoAlt: 'Retrato profesional de Jhon Alvarado Espejo',
      focus: 'Backend y DevOps (Cloud)',
      bio: 'Ingeniero de Software con foco en backend y cloud. Construyo APIs y microservicios con Java y Spring Boot, y los llevo a producción en Azure y AWS con Docker, Kubernetes, CI/CD y observabilidad. Sumo IA generativa donde aporta valor real: agentes, RAG y MCP.',
      status: 'Disponible para nuevas oportunidades',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Contacto',
    },
    stack: {
      title: 'Stack tecnológico',
      desc: 'Las herramientas con las que diseño, construyo, despliego y observo software.',
    },
    projects: {
      title: 'Proyectos destacados',
      desc: 'Proyectos en los que participé de punta a punta: producto, backend, cloud e IA generativa.',
      filterLabel: 'Filtrar proyectos por categoría',
      statusTemplate: 'Mostrando {shown} de {total} proyectos',
      confidentialBadge: 'Corporativo · Anonimizado',
      corporateBadge: 'Corporativo',
      viewProject: 'Ver proyecto',
      repoAria: 'Abrir repositorio en GitHub de',
      stackAria: 'Stack principal',
      othersTitle: 'Otros proyectos',
      allRepos: 'Ver todos en GitHub',
    },
    about: {
      title: 'Sobre mí',
      desc: 'Un poco de contexto sobre cómo trabajo y en qué me enfoco.',
      p1: 'Soy Jhon, ingeniero de software en Lima, Perú. Me muevo donde el backend se encuentra con la infraestructura: diseño APIs y microservicios, cuido los límites del dominio y me hago cargo de que lo que construyo llegue a producción de forma segura y observable.',
      p2: 'Trabajo a diario con Java, Spring Boot y arquitectura hexagonal. En cloud uso Azure y AWS con contenedores, CI/CD y monitoreo. También diseño copilotos y agentes con LangGraph, RAG y MCP, porque me gusta que la IA resuelva problemas concretos y no se quede en una demo.',
    },
    experience: {
      title: 'Experiencia y educación',
      desc: 'Dónde he trabajado, qué he construido y cómo me formé.',
      eduTitle: 'Educación',
      languagesLabel: 'Idiomas',
      languagesValue: 'Español · Inglés (ICPNA Advanced Program)',
      current: 'actual',
    },
    contact: {
      title: 'Contacto',
      desc: '¿Tienes un proyecto o una vacante que encaje con mi perfil? Hablemos.',
      statement: 'Construyamos algo útil.',
      text: '¿Un reto de backend, cloud o IA generativa en mente? Escríbeme y conversamos.',
      sendEmail: 'Enviar correo',
      copyEmail: 'Copiar correo',
      copied: 'Correo copiado',
      mailSubject: 'Hola Jhon',
      labels: {
        email: 'Email',
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      externalAria: 'se abre en una pestaña nueva',
    },
    footer: {
      backToTop: 'Volver arriba',
    },
    palette: {
      title: 'Paleta de comandos',
      placeholder: 'Busca una sección, proyecto o acción…',
      groups: {
        goto: 'Ir a',
        projects: 'Proyectos',
        contact: 'Contacto',
        language: 'Idioma',
      },
      actions: {
        sendEmail: 'Enviar correo',
        copyEmail: 'Copiar email',
        whatsapp: 'Abrir WhatsApp',
        linkedin: 'Abrir LinkedIn',
        github: 'Abrir GitHub',
      },
      emptyTitle: 'Sin resultados',
      emptyText: 'Prueba con otro término o comando.',
      hints: {
        navigate: 'navegar',
        open: 'abrir',
        close: 'cerrar',
      },
      launch: 'lanzador',
      langSwitch: 'Switch to English',
      langSwitchSub: 'English',
    },
    project: {
      back: 'Volver a proyectos',
      detailsTitle: 'Detalles del proyecto',
      role: 'Rol',
      year: 'Año',
      category: 'Categoría',
      stack: 'Stack',
      links: 'Enlaces',
      repo: 'Ver repositorio',
      confidentialTitle: 'Proyecto corporativo · Anonimizado',
      confidentialText:
        'Por confidencialidad, esta ficha no incluye el nombre del cliente, repositorio ni capturas. El contenido se limita a una descripción técnica anonimizada.',
      corporateTitle: 'Proyecto corporativo',
      corporateText:
        'Por confidencialidad, esta ficha no incluye el nombre del cliente, repositorio ni capturas. El contenido se limita a una descripción técnica del proyecto.',
      otherProjects: 'Más proyectos',
      prev: 'Proyecto anterior',
      next: 'Proyecto siguiente',
    },
    notFound: {
      title: '404 · Página no encontrada',
      heading: 'Página no encontrada',
      otherLang: 'Page not found',
      text: 'La página o el recurso que buscas no existe en este portafolio.',
      home: 'Volver al inicio',
      homeOther: 'Go to the English home',
    },
  },
  en: {
    meta: {
      homeTitle: 'Jhon Alvarado Espejo · Software Engineer | Backend & DevOps (Cloud)',
      homeDescription:
        'Portfolio of Jhon Alvarado Espejo, Software Engineer based in Lima, Peru. Backend with Java and Spring Boot, cloud on Azure and AWS, DevOps and generative AI.',
    },
    skip: 'Skip to content',
    nav: {
      label: 'Sections',
      inicio: 'Home',
      proyectos: 'Projects',
      stack: 'Stack',
      'sobre-mi': 'About',
      experiencia: 'Experience',
      contacto: 'Contact',
    },
    header: {
      language: 'Language',
      openPalette: 'Open command palette (Ctrl K)',
      github: 'Jhon Alvarado on GitHub (opens in a new tab)',
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
    },
    hero: {
      photoAlt: 'Professional portrait of Jhon Alvarado Espejo',
      focus: 'Backend & DevOps (Cloud)',
      bio: 'Software Engineer focused on backend and cloud. I build APIs and microservices with Java and Spring Boot, and ship them to production on Azure and AWS with Docker, Kubernetes, CI/CD and observability. I add generative AI where it earns its place: agents, RAG and MCP.',
      status: 'Open to new opportunities',
      ctaProjects: 'View projects',
      ctaContact: 'Contact',
    },
    stack: {
      title: 'Tech stack',
      desc: 'The tools I use to design, build, ship and observe software.',
    },
    projects: {
      title: 'Featured projects',
      desc: 'Projects I contributed to end to end: product, backend, cloud and generative AI.',
      filterLabel: 'Filter projects by category',
      statusTemplate: 'Showing {shown} of {total} projects',
      confidentialBadge: 'Enterprise · Anonymized',
      corporateBadge: 'Enterprise',
      viewProject: 'View project',
      repoAria: 'Open GitHub repository for',
      stackAria: 'Core stack',
      othersTitle: 'Other projects',
      allRepos: 'See all on GitHub',
    },
    about: {
      title: 'About me',
      desc: 'A little context on how I work and what I focus on.',
      p1: 'I am Jhon, a software engineer based in Lima, Peru. I work where backend meets infrastructure: I design APIs and microservices, take care of domain boundaries and make sure what I build reaches production safely and with observability.',
      p2: 'I work daily with Java, Spring Boot and hexagonal architecture. On cloud I use Azure and AWS with containers, CI/CD and monitoring. I also design copilots and agents with LangGraph, RAG and MCP, because I like AI to solve concrete problems rather than stay in a demo.',
    },
    experience: {
      title: 'Experience & education',
      desc: 'Where I have worked, what I have built and how I trained.',
      eduTitle: 'Education',
      languagesLabel: 'Languages',
      languagesValue: 'Spanish · English (ICPNA Advanced Program)',
      current: 'current',
    },
    contact: {
      title: 'Contact',
      desc: 'Have a project or a role that fits my profile? Let\u2019s talk.',
      statement: 'Let\u2019s build something useful.',
      text: 'Got a backend, cloud or generative AI challenge in mind? Write to me and let\u2019s talk.',
      sendEmail: 'Send email',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      mailSubject: 'Hello Jhon',
      labels: {
        email: 'Email',
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      externalAria: 'opens in a new tab',
    },
    footer: {
      backToTop: 'Back to top',
    },
    palette: {
      title: 'Command palette',
      placeholder: 'Search a section, project or action…',
      groups: {
        goto: 'Go to',
        projects: 'Projects',
        contact: 'Contact',
        language: 'Language',
      },
      actions: {
        sendEmail: 'Send email',
        copyEmail: 'Copy email',
        whatsapp: 'Open WhatsApp',
        linkedin: 'Open LinkedIn',
        github: 'Open GitHub',
      },
      emptyTitle: 'No results',
      emptyText: 'Try another term or command.',
      hints: {
        navigate: 'navigate',
        open: 'open',
        close: 'close',
      },
      launch: 'launcher',
      langSwitch: 'Cambiar a español',
      langSwitchSub: 'Español',
    },
    project: {
      back: 'Back to projects',
      detailsTitle: 'Project details',
      role: 'Role',
      year: 'Year',
      category: 'Category',
      stack: 'Stack',
      links: 'Links',
      repo: 'View repository',
      confidentialTitle: 'Enterprise project · Anonymized',
      confidentialText:
        'For confidentiality, this case study does not include the client\u2019s name, repository or screenshots. Content is limited to an anonymized technical description.',
      corporateTitle: 'Enterprise project',
      corporateText:
        'For confidentiality, this case study does not include the client\u2019s name, repository or screenshots. Content is limited to a technical description of the project.',
      otherProjects: 'More projects',
      prev: 'Previous project',
      next: 'Next project',
    },
    notFound: {
      title: '404 · Page not found',
      heading: 'Page not found',
      otherLang: 'Página no encontrada',
      text: 'The page or resource you are looking for does not exist in this portfolio.',
      home: 'Back to home',
      homeOther: 'Ir al inicio en español',
    },
  },
} as const;
