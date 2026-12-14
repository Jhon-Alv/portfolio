export const siteOrigin = 'https://jhon-alv.github.io';
export const siteBase = '/portfolio';

export const withBase = (path = '/'): string => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `${siteBase}/` : `${siteBase}${normalized}`;
};

export const absoluteUrl = (path = '/'): string => new URL(withBase(path), siteOrigin).href;

export const site = {
  origin: siteOrigin,
  base: siteBase,
  url: `${siteOrigin}${siteBase}/`,
  name: 'Jhon Alvarado Espejo',
  shortName: 'Jhon Alvarado',
  role: 'Software Engineer',
  email: 'jhon1_alvarado@outlook.com',
  phoneDisplay: '+51 924 577 291',
  whatsapp: 'https://wa.me/51924577291',
  github: 'https://github.com/Jhon-Alv',
  githubHandle: '@Jhon-Alv',
  linkedin: 'https://www.linkedin.com/in/jhon-williams-alvarado-espejo-355690260/',
  linkedinHandle: 'jhon-williams-alvarado-espejo',
  themeRepo: 'https://github.com/Jhon-Alv/omarchy-jhon-theme',
  location: {
    es: 'Lima, Perú',
    en: 'Lima, Peru',
  },
  timezone: 'America/Lima',
  locale: {
    es: 'es-PE',
    en: 'en-US',
  },
} as const;
