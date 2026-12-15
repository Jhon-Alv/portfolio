# Portafolio de Jhon Alvarado Espejo

Portafolio personal de **Jhon Alvarado Espejo**, Software Engineer (Backend y DevOps Cloud): un sitio suave y compacto con tema **oscuro por defecto y tema claro opcional**, paleta derivada de [`omarchy-jhon-theme`](https://github.com/Jhon-Alv/omarchy-jhon-theme), command palette y detalles técnicos sutiles. Construido con **Astro** estático y publicado en **GitHub Pages**:

**https://jhon-alv.github.io/portfolio/**

## Características

- Bilingüe: español (`/`) e inglés (`/en/`).
- **Cabecera:** solo el nombre completo `Jhon Alvarado Espejo`, navegación, toggle de tema, `ES | EN`, `Ctrl K` y GitHub (oculto en móviles pequeños).
- **Carga sin saltos:** skeleton overlay con shimmer mientras carga la página y al navegar entre páginas o cambiar de idioma. Las fuentes principales se precargan y el contenido se revela cuando están listas. Sin JS, un `<noscript>` oculta el skeleton.
- **Tema oscuro y tema claro:** botón sol/luna en la cabecera; la preferencia se guarda en `localStorage` (`theme`) y se aplica antes del primer pintado para evitar parpadeos. Sin preferencia guardada, inicia en oscuro.
- Diseño suave con foto real en el hero, sin ilustraciones generadas ni bloque de setup.
- **Experiencia clara:** las 3 etapas de DINET se muestran como tarjetas propias con icono, periodo y tags. Desarrollo Independiente y Majorel tienen cabecera y panel propios en la timeline.
- **Footer minimalista:** solo copyright, GitHub, LinkedIn y “Volver arriba”. Sin créditos de tecnología ni notas de cookies.
- **Proyectos con portadas tech tile limpias** (grid 2×2 con logo oficial y su nombre, sin fondos con puntos, sin nombre de proyecto en esquinas, sin textos extra). Las 6 usan tech tile por ahora:
  - RoomioHub (**temporal** hasta capturar el dashboard): Java 21, Spring Boot, Angular, PostgreSQL.
  - UrbanSoul (**temporal** hasta capturar la tienda/admin): Java 21, Spring Boot, Angular, MySQL.
  - Copiloto de conocimiento: LangGraph, Qdrant, MCP, Azure AI Foundry.
  - Copiloto de drones: **FastAPI, React, YOLO, Jetpack Compose**.
  - Sistema Financiero Reactivo: Spring WebFlux, MongoDB, Auth0, Docker.
  - EMSD — Backend empresarial en Azure: Azure, Kubernetes, Azure DevOps, Grafana.
- **Stack con 48 iconos reales** de marca (Simple Icons CC0 embebidos en `src/data/tech-icons.ts`) + iconos propios (tacita de café para Java, YOLO, RAG, REST, CI/CD, etc.). LangGraph usa la marca del pájaro con nodos en lugar del marco de esquinas. Los iconos adaptan su color al tema claro.
- 6 proyectos destacados con ficha propia y lista de otros proyectos; los proyectos corporativos no exponen cliente, repos ni capturas. **EMSD** se nombra con autorización del autor.
  - Copiloto de drones documentado con FastAPI, React, YOLO y Jetpack Compose (sin LangGraph).
  - RoomioHub y UrbanSoul con su stack verificado contra sus repos (Java 21, Spring Boot, Angular, Tailwind CSS, PostgreSQL/MySQL, JWT, Docker/Ansible, AWS, WhatsApp, etc.).
- Sobre mí compacto (bio + 3 focos), experiencia, educación e idiomas, y contacto (email como enlace `mailto`, WhatsApp con su número, LinkedIn y GitHub, sin fila de teléfono separada).
- Command palette con `Ctrl+K` / `Cmd+K`: navegación, proyectos, contacto e idioma.
- Sin cookies, sin analytics ni formularios de terceros. JS mínimo y fuentes autoalojadas.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor local en http://localhost:4321
npm run check     # astro check + TypeScript
npm run build     # build estático en dist/
npm run preview   # servir el build
npm test          # smoke + accesibilidad (requiere Google Chrome y dist/ construido)
npm run og        # regenerar public/og.png (requiere Google Chrome)
```

Requiere Node 22.23.4+ (Astro 7). El workflow de GitHub Pages usa Node 24. Las pruebas levantan un servidor estático propio sobre `dist/` y usan Playwright con el Chrome instalado en el sistema.

## Estructura

```text
├─ public/                          # favicon, og.png, robots.txt
├─ scripts/generate-og.mjs          # genera la imagen Open Graph
├─ src/
│  ├─ assets/profile.jpg            # foto profesional
│  ├─ components/                   # SiteHeader, Hero, ProjectMedia, TechCover, TechIcon, Stack, ProjectsSection, ProjectCard, About, Experience, Contact, CommandPalette, ProjectView, Footer, PageSkeleton, Icon, HomeView
│  ├─ content/projects/es|en/       # casos de estudio Markdown (Content Collection)
│  ├─ data/                         # site, i18n, stack, experience, other-projects, tech-icons
│  ├─ layouts/BaseLayout.astro      # head SEO, preload de fuentes, tema sin flash, skeleton, header, footer, palette
│  ├─ pages/                        # /, /en/, /proyectos/[slug], /en/projects/[slug], 404
│  └─ styles/                       # tokens.css (oscuro + claro) y global.css
├─ tests/smoke.mjs                  # 293 checks (incluye base /portfolio, tema, skeleton, experiencia, portadas, contacto y axe)
├─ .github/workflows/deploy.yml     # build + deploy a GitHub Pages
├─ PRODUCT.md · DESIGN.md
└─ astro.config.mjs                 # site, base '/portfolio' y sitemap con alternates
```

## Cómo editar contenido

- **Datos personales y enlaces:** `src/data/site.ts`.
- **Textos de interfaz (ES/EN):** `src/data/i18n.ts`.
- **Stack:** `src/data/stack.ts` (los iconos se resuelven en `src/data/tech-icons.ts` con `techIconMap`).
- **Experiencia, educación y focos:** `src/data/experience.ts`.
- **Otros proyectos:** `src/data/other-projects.ts`.
- **Proyecto destacado:** crea dos archivos Markdown con el mismo nombre, uno por idioma:
  - `src/content/projects/es/<slug>.md`
  - `src/content/projects/en/<slug>.md`

  Frontmatter: `title`, `tagline`, `categories` (lista con `ai`, `backend`, `cloud`, `fullstack`), `year`, `role`, `stack`, `cover` (`roomiohub`, `urbansoul`, `rag`, `drones`, `finance`, `azure`), `order`, `featured`, `confidential`, `anonymized` y `repo` (solo si es público). Un proyecto puede tener varias categorías (por ejemplo, EMSD usa `[backend, cloud]`). El cuerpo Markdown usa secciones `##`.

- **Portadas:** todas usan `TechCover.astro` (grid 2×2 con `TechIcon` y nombre de cada tecnología, sin textos adicionales). Las variantes `roomiohub` y `urbansoul` son **temporales** hasta tener capturas reales de sus apps.

### Reglas de contenido y confidencialidad

- Proyectos corporativos: sin nombre del cliente, repositorios, capturas ni métricas internas. Los copilotos se muestran anonimizados; EMSD se nombra porque el autor lo autorizó.
- **Pendiente temporal:** reemplazar los tech tiles temporales de RoomioHub y UrbanSoul por capturas reales cuando los proyectos estén levantados. Al hacerlo, añadir las imágenes a `src/assets/`, actualizar `ProjectMedia.astro` y las pruebas (hoy esperan 6 tech tiles y 0 imágenes). Los antiguos login/logo se quitaron del repo y siguen disponibles en sus repositorios públicos.

## Temas

- Tokens en `src/styles/tokens.css`: `:root` (oscuro) y `:root[data-theme='light']` (claro).
- `BaseLayout.astro` aplica `data-theme="light"` antes del primer pintado si `localStorage.theme === 'light'`.
- `SiteHeader.astro` gestiona el botón `[data-theme-toggle]` (iconos sol/luna, `aria-label` dinámico, `aria-pressed`, `meta theme-color`).
- `TechIcon.astro` calcula un color de marca más oscuro para el tema claro.

## Despliegue en GitHub Pages

El repositorio debe llamarse **`portfolio`** (sitio de proyecto, URL bajo `/portfolio/`) y ser público. `astro.config.mjs` define `site: 'https://jhon-alv.github.io'` y `base: '/portfolio'`.

1. Crear el repositorio vacío en GitHub y subir `main`:

   ```bash
   git remote add origin https://github.com/Jhon-Alv/portfolio.git
   git push -u origin main
   ```

2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` construye con `withastro/action` y publica con `actions/deploy-pages` en cada push a `main`.

## Créditos

- Iconos de marca: [Simple Icons](https://simpleicons.org/) (CC0) y el logotipo de LangGraph (`thesvg`) obtenidos vía Iconify y embebidos en `src/data/tech-icons.ts`; iconos propios para conceptos sin logo y la tacita de café de Java.
- Paleta y nombre del tema: [`Jhon-Alv/omarchy-jhon-theme`](https://github.com/Jhon-Alv/omarchy-jhon-theme).
