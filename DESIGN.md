---
world: soft-midnight-portfolio
seededFrom: Jhon-Alv/omarchy-jhon-theme
---

# Design — PortafolioWeb

Dirección vigente: **portafolio mate y compacto con tema oscuro por defecto y tema claro opcional**, paleta derivada de `omarchy-jhon-theme`, foto real, command palette y portadas honestas (imágenes reales o logos oficiales). Sin simulación de escritorio Omarchy ni ilustraciones generadas.

## Worlds (temas)

### Oscuro (por defecto)
- Fondo plano `#0f0f18` sin degradados, halos, grillas ni wallpapers.
- Superficies `#171724`, capas `#1c1c2d`/`#24243a`, bordes sólidos `#2a2a3d`/`#3b3d50`.
- Texto `#e6e6e6` / `#f7f8fc`; secundario `#a6adc8` / `#c5cbe0`.
- Acento rosa `#f38ba8` (hover `#f7a3ba`), texto sobre acento `#11111b`; apoyos verde, cian, azul, violeta, amarillo, naranja.
- Tarjetas mate `#171724` con borde 1px y sin sombras decorativas; scrim plano en overlays.

### Claro (`:root[data-theme='light']`)
- Fondo plano cálido `#f6f4f1` sin degradados ni halos; superficies blancas `#ffffff` y capas sólidas `#f8f6f3`/`#e8e4dd`.
- Texto `#2c2d3f` / `#14141f`; secundario `#575c73` / `#3c4055`.
- Acento rosa profundo `#b0214f` (hover `#941a42`) con texto blanco; apoyos verde `#1c7347`, azul `#1d55b3`, cian `#0a657c`, violeta `#6536b8`.
- Badges, estados, blockquotes y código tienen tokens semánticos sólidos propios para mantener contraste AA.
- Los iconos de tecnología calculan una variante más oscura (`--ti-light`) para leerse sobre blanco.

### Cambio de tema
- Botón sol/luna en la cabecera (`[data-theme-toggle]`) con `aria-label` dinámico (“Cambiar a tema claro/oscuro”) y `aria-pressed`.
- Persistencia en `localStorage.theme`; script inline en `<head>` aplica `data-theme="light"` antes del primer pintado (sin flash). Sin preferencia guardada inicia en oscuro. Actualiza `meta theme-color` (`#0f0f18` / `#f6f4f1`).
- `prefers-reduced-motion` desactiva todas las transiciones.

## Tipografía y layout

- **Space Grotesk Variable** para titulares, texto, chips y badges; **JetBrains Mono Variable** para rol, foco, metadatos y command palette.
- Hero 2 columnas (texto + foto 4:5 con marco sólido): nombre `clamp(2.25rem, 4.7vw, 3.5rem)`, `Software Engineer`, `> Backend y DevOps (Cloud)` en rosa, bio, CTA primaria + fantasma, meta (Lima, GitHub, LinkedIn).
- Cabecera sticky: solo `Jhon Alvarado Espejo` (sin iniciales ni monograma), 6 enlaces con estado activo, toggle de tema, `ES / EN`, `Ctrl K` y GitHub (≤520px se oculta GitHub para dejar espacio al toggle). En ≤900px dos filas con nav desplazable. En ≤420px el nombre reduce a 0.86rem y los controles compactan gaps para caber desde 360px.
- Orden: Hero → Proyectos destacados → Stack → Sobre mí → Experiencia → Contacto.
- Secciones limpias: títulos Space Grotesk + descripción; tarjetas con radio 16–22px, borde 1px, colores mate y sin sombras decorativas.

## Componentes

- **Proyectos:** filtros en pills; grid auto-ajustable de hasta 3 columnas con tarjetas de máx. 340px; tarjeta compacta con portada 16:9 (tiles 2×2 reducidas), badges, título, resumen de hasta 2 líneas y pie con enlace + repo (sin chips duplicados del stack). Hover: elevación 2px, borde rosado y zoom 2.5%. Otros proyectos en 2 columnas compactas.
- **Portadas:** las 6 usan `TechCover.astro` (HTML/CSS 2×2 con `TechIcon` + nombre de cada logo; fondo plano `--cover-bg`, tiles `--cover-tile-bg` y borde `--cover-tile-border` que se adaptan al tema). **Sin** fondo de puntos, sin nombre de proyecto en la esquina, sin texto arriba a la derecha ni caption inferior.
  - `roomiohub` (**temporal** hasta capturar el dashboard): Java 21, Spring Boot, Angular, PostgreSQL.
  - `urbansoul` (**temporal** hasta capturar la tienda/admin): Java 21, Spring Boot, Angular, MySQL.
  - `rag`: LangGraph, Qdrant, MCP, Azure AI Foundry.
  - `drones`: FastAPI, React, YOLO, Jetpack Compose.
  - `finance`: Spring WebFlux, MongoDB, Auth0, Docker.
  - `azure`: Azure, Kubernetes, Azure DevOps, Grafana.
- **Stack:** tarjeta con 6 grupos en 2 columnas; **48 chips con icono** (todos con icono): Backend 10, Frontend 5 (Angular, React, TypeScript, Tailwind CSS, Jetpack Compose), Datos 4, Cloud y DevOps 9, IA generativa 10 (incluye YOLO), Arquitectura y observabilidad 10. Java usa una **tacita de café** propia en lugar del icono de OpenJDK. LangGraph usa la marca del pájaro con nodos (`thesvg:langgraph`) en lugar del marco de cuatro esquinas.
- **Sobre mí:** bio en 2 párrafos + 3 focos con icono (Backend y microservicios, Cloud y DevOps, IA generativa aplicada). Sin neofetch, setup ni tarjeta del tema.
- **Experiencia:** timeline sobre el fondo (sin tarjeta contenedora) con 3 trabajos, cada uno con su punto, cabecera de empresa, rol y periodo. Las **3 etapas de DINET** son tarjetas propias (`.stage-card`) con icono de acento (sparkles mauve para copilotos de IA, shopping-bag amarillo para ecommerce, cloud azul para microservicios y cloud), título, pill de periodo, bullets y tags con mini-iconos. Desarrollo Independiente y Majorel usan panel propio (`.panel-card`). Tarjeta de educación/idiomas sticky en desktop.
- **Contacto:** tarjeta mate con borde, declaración, botones de enviar/copiar correo y lista de **4 contactos** con icono y flecha: Email (enlace `mailto:` con asunto, clicable como los demás), WhatsApp (enlace `wa.me` con el número visible), LinkedIn y GitHub. Sin fila de teléfono separada y sin enlace `tel:`.
- **Footer:** minimalista. Solo `© 2026 Jhon Alvarado Espejo`, iconos de GitHub/LinkedIn y botón “Volver arriba”. Sin créditos de tecnología ni texto de cookies.

## Carga, fuentes y skeleton

- **Fuentes:** `Space Grotesk` y `JetBrains Mono` (latin variable) se precargan con `<link rel="preload" as="font" type="font/woff2" crossorigin>` usando los assets hasheados de Vite.
- **Skeleton (`PageSkeleton.astro`):** overlay fijo a pantalla completa con bloques sólidos y pulso de opacidad que imitan la cabecera completa (marca, 6 enlaces de navegación y 4 controles) y su responsive, hero (texto + foto) y tarjetas de proyectos. Se renderiza visible en el HTML inicial y se oculta con `.is-hidden` (opacidad + visibility, `pointer-events: none`) cuando `window.load` y `document.fonts.ready` están listos, con mínimo visible de 220ms, fade de 240ms y tope de seguridad de 1400ms. Mientras está visible, `header`, `main`, `footer` y el skip link quedan `inert` con `aria-busy="true"` en `body`. En `prefers-reduced-motion` no hay pulso ni transición.
- **Navegación:** al hacer click en un enlace interno que cambia de página (incluido el selector de idioma), el script capture muestra el skeleton antes de salir. La nueva página arranca con su skeleton visible y lo oculta al estar lista, evitando el salto de texto. Enlaces externos, `mailto:`, `tel:`, `target="_blank"`, misma página con hash y clicks con modificadores no lo activan. `pageshow` con `event.persisted` lo oculta al volver desde bfcache.
- **Sin JS:** `<noscript><style>.page-skeleton { display: none !important; }</style></noscript>` evita que el skeleton tape el contenido.
- **Accesibilidad:** el overlay es `aria-hidden="true"` y no atrapa foco.
- **Command palette:** `<dialog>` mate con prompt `>`, grupos, atajos, búsqueda sin acentos y pie “Jhon Alvarado · lanzador”; scrim plano sin blur y colores por tokens en ambos temas.
- **Ficha de proyecto:** artículo + aside (detalles, stack con iconos, repo o nota de confidencialidad, más proyectos) + paginación; blockquotes y notas con tokens de aviso; código con tokens propios.
- **404:** tarjeta centrada con 404 delineado en rosa y salidas a ES/EN.
- **OG:** `public/og.png` 1200×630 con estilo mate (foto con marco sólido, nombre, rol, foco, chips, URL y redes).

## Contenido actualizado (2026-12-14)

- **Copiloto de drones:** stack FastAPI, React, YOLO y Jetpack Compose (Android). Se eliminó toda mención a LangGraph en su contenido y portada. Nota de confidencialidad anonimizada.
- **RoomioHub:** stack Java 21, Spring Boot 4 (Spring Security + JWT, JPA, MapStruct), Angular 19, Tailwind CSS v4, Chart.js, PostgreSQL 16, Docker, AWS EC2, Ansible; landing en Astro. Sin capturas aún (portada temporal = login).
- **UrbanSoul:** stack Java 21, Spring Boot 3, Angular con SSR, Tailwind CSS, MySQL, Spring Security + JWT, WhatsApp, pagos en línea, AWS (EC2, S3). Sin capturas aún (portada temporal = logo).
- **EMSD:** título “EMSD — Backend empresarial en Azure” (ES/EN), categorías Backend y Cloud, badge “Corporativo”, nota de confidencialidad; sin cliente, repo ni capturas.
- **RoomioHub y UrbanSoul:** portada por tech tile temporal (antes login/logo, ya retirados del repo). Se reemplazarán por capturas reales cuando las apps estén levantadas.
- **Estilo de copy:** sin punto y coma (`;`) en los textos visibles (ES/EN) para que suene natural y no generado. Se reemplazaron por puntos seguidos, comas o reformulaciones. El `;` queda solo en código.
- **Accesibilidad:** `<main>` ya no lleva `tabindex`. El skip link apunta a `#contenido` sin hacer focusable al main.

## Assets y procedencia

- `src/assets/profile.jpg` (foto del usuario).
- Iconos en `src/data/tech-icons.ts`: 42 iconos de marca (Simple Icons CC0 vía Iconify, salvo LangGraph tomado de `thesvg:langgraph`) + 16 iconos propios (api, cicd, rag, hexagon, microservices, solid, servicebus, loki, tempo, codex, opencode, subagents, storage, yolo, payments, coffee). El stack mapea 48 tecnologías a icono.
- `public/og.png` generada con `scripts/generate-og.mjs` (Chrome + fuentes y foto embebidas).

## Responsive

- ≥901px: hero 2 columnas, 8/4 en experiencia y ficha; destacados en hasta 3 columnas de máx. 340px.
- ≤1040px: destacados en 3 columnas (~316px) o 2 columnas según ancho; header sigue en 1 fila hasta 900px.
- ≤980px: hero apilado, experiencia y ficha 1 columna.
- ≤900px: header 2 filas, `--header-h: 90px`.
- ≤820px: otros proyectos 1 columna; el grid de destacados pasa a 1 columna cuando no caben 2 tarjetas (≈600px).
- ≤680px: otros proyectos 1 columna, pager apilado.
- ≤520px: se oculta el icono GitHub de la cabecera.
- ≤420px: gutter 14px. Sin overflow horizontal desde 360px.

## Quality gates (verificados 2026-12-14)

- `astro check`: 0 errores, 0 warnings, 1 hint (fallback `execCommand`).
- `npm test`: **293 checks OK, 0 fallos**, incluyendo: publicación bajo `base: '/portfolio'` (canonical, hreflang, OG, JSON-LD, sitemap, robots, 404, favicon y todos los `href`/`src` internos con prefijo, servidor de pruebas solo bajo `/portfolio/`), cabecera solo con nombre completo, 3 etapas de DINET diferenciadas con icono y 3 trabajos con cabecera propia, skeleton presente/oculto y activado al navegar, preload de fuentes y fallback noscript, footer sin créditos ni cookies, tema oscuro/claro (persistencia, `theme-color`, labels, axe en ambos temas), 6 portadas tech tile (0 imágenes), RoomioHub/UrbanSoul temporales, LangGraph/MCP, drones con FastAPI/React/YOLO/Jetpack Compose, stacks actualizados, 48 chips con icono, contacto de 4 filas con email mailto y sin teléfono, main sin `tabindex`, textos visibles sin `;`, filtros, palette (18 acciones), copiar email, scroll spy, idioma, responsive 360–1440 y axe sin violaciones critical/serious.
- `impeccable detect src`: 0 hallazgos.
- Revisión visual: capturas en `.impeccable/review/v3/`, `v4/`, `v5/` y `v6/` (oscuro, claro, skeleton y home bajo `/portfolio/` en 1440×900, 390×844 y 360×800; ignorado por git). `public/og.png` revisada con la URL `jhon-alv.github.io/portfolio`.
