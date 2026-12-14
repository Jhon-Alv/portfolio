// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://jhon-alv.github.io';
const BASE = '/portfolio';
const baseSegment = BASE.replace(/^\/+|\/+$/g, '');

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  base: BASE,
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es',
          en: 'en',
        },
      },
      serialize(item) {
        const url = new URL(item.url);
        const parts = url.pathname.split('/').filter(Boolean);
        if (parts[0] === baseSegment) parts.shift();

        let es = '';
        let en = '';

        if (parts[0] === 'proyectos' && parts.length === 2) {
          es = `${BASE}/proyectos/${parts[1]}/`;
          en = `${BASE}/en/projects/${parts[1]}/`;
        } else if (parts[0] === 'en' && parts[1] === 'projects' && parts.length === 3) {
          es = `${BASE}/proyectos/${parts[2]}/`;
          en = `${BASE}/en/projects/${parts[2]}/`;
        }

        if (!es || !en) return item;

        return {
          ...item,
          links: [
            { lang: 'es', url: new URL(es, url.origin).href },
            { lang: 'en', url: new URL(en, url.origin).href },
          ],
        };
      },
    }),
  ],
});
