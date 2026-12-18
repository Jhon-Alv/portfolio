# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 en salida estática, TypeScript, CSS nativo con tokens, Content Collections y despliegue en GitHub Pages con GitHub Actions.

## Users

**Reclutadores y hiring managers** que revisan perfiles backend/cloud en Perú y remoto, y **clientes potenciales de desarrollo de software**. Llegan desde LinkedIn, GitHub o el CV, normalmente en desktop o móvil, y buscan en segundos: quién es Jhon, qué construyó, qué stack domina y cómo contactarlo.

## Product Purpose

Portafolio profesional personal que reúne perfil, stack, proyectos, experiencia, educación y contacto en un solo lugar verificable. El éxito es que un visitante entienda el enfoque **Backend y DevOps (Cloud)** y abra un proyecto o escriba, sin fricción.

## Positioning

Portafolio suave y compacto con tema oscuro por defecto y tema claro opcional, paleta derivada del tema Omarchy del autor, foto profesional real y trabajo real como protagonista: imágenes de producto cuando existen y portadas limpias 2×2 con logos oficiales cuando no. El detalle técnico aparece como guiño (command palette, mono puntual), no como simulador de escritorio.

## Operating Context

- Sitio público en `https://jhon-alv.github.io/portfolio/` (repo `portfolio`, GitHub Pages, `base: '/portfolio'`).
- Español por defecto (`/`) e inglés (`/en/`), sin redirección automática.
- Tema oscuro por defecto y tema claro con botón sol/luna en la cabecera; preferencia persistida en `localStorage` (`theme`) y aplicada antes del primer pintado. Sin preferencia guardada, inicia en oscuro.
- Contenido profesional basado en el CV real (`D:\Dinet.IA\CV\cv.yaml`) y en repositorios públicos de GitHub.
- Sin backend, base de datos ni autenticación: HTML estático + JS mínimo de interacción.
- Contacto por email (`mailto:`), WhatsApp, LinkedIn y GitHub. Sin fila de teléfono separada ni enlace `tel:`.

## Capabilities and Constraints

- 6 proyectos destacados con ficha propia y una lista de otros proyectos públicos. Orden: Hero → Proyectos → Stack → Sobre mí → Experiencia → Contacto.
- **Experiencia:** las 3 etapas de DINET (copilotos de IA, evolución de ecommerce, microservicios y cloud) se muestran como tarjetas diferenciadas con icono, periodo y tags. Desarrollo Independiente y Majorel tienen cabecera y panel propios.
- **Carga:** skeleton overlay al cargar y al navegar entre páginas o cambiar de idioma, con fuentes precargadas para evitar saltos de texto. Fallback sin JS oculta el skeleton.
- **Portadas:**
  - Las 6 usan portadas limpias 2×2 con logos oficiales y su nombre (sin fondos con puntos, sin nombre de proyecto en esquinas ni textos extra).
  - RoomioHub (**temporal** hasta capturar el dashboard): Java 21, Spring Boot, Angular, PostgreSQL. UrbanSoul (**temporal** hasta capturar la tienda/admin): Java 21, Spring Boot, Angular, MySQL. Los antiguos login/logo se retiraron del repo.
  - Copiloto de conocimiento (LangGraph, Qdrant, MCP, Azure AI Foundry), Copiloto de drones (**FastAPI, React, YOLO, Jetpack Compose**), Sistema Financiero Reactivo (Spring WebFlux, MongoDB, Auth0, Docker) y EMSD (Azure, Kubernetes, Azure DevOps, Grafana).
- **Stacks verificados:** el copiloto de drones usa FastAPI, React, YOLO y Jetpack Compose (no LangGraph); RoomioHub y UrbanSoul se actualizaron con sus stacks reales (Java 21, Spring Boot, Angular, Tailwind CSS, PostgreSQL/MySQL, JWT, Docker/Ansible, AWS, WhatsApp, pagos).
- **Privacidad:** copilotos anonimizados (sin cliente, nombres internos, repos, capturas ni métricas). **EMSD** se nombra por autorización explícita del autor; tampoco incluye cliente, repos, capturas ni detalles internos.
- Sin CV descargable, sin formularios de terceros, sin cookies ni analytics. El número de WhatsApp se muestra como dato de contacto. No hay fila de teléfono ni enlace de llamada.
- Sin datos inventados: el contenido público se contrasta con README/repos; el corporativo se limita al CV y lo autorizado.

## Brand Commitments

- Nombre: **Jhon Alvarado Espejo**. En la cabecera se muestra solo el nombre completo, sin iniciales ni monograma.
- Footer minimalista: solo copyright, GitHub, LinkedIn y “Volver arriba”. Sin créditos de tecnología ni notas de cookies visibles.
- Rol visible: **Software Engineer**; enfoque **Backend y DevOps (Cloud)**, sin puntos ni separadores.
- Estética: mate y compacta (colores sólidos, sin degradados ni halos); tema oscuro (`#0f0f18` + rosa `#f38ba8` y pasteles) y tema claro cálido (`#f6f4f1` + rosa profundo `#b0214f`); sin waybar, sin ventanas con rutas, sin wallpaper ilustrado, sin bloque neofetch ni tarjeta del tema.
- Foto profesional real en el hero y en la imagen Open Graph.
- Iconos reales de marca en el stack (48 tecnologías) y en las portadas técnicas; tacita de café para Java en lugar del icono de OpenJDK; LangGraph con la marca del pájaro y nodos en lugar del marco de esquinas.
- Copy sin punto y coma (`;`) en los textos visibles, en español e inglés.
- Tono profesional, directo, en primera persona; español neutro e inglés pulido.

## Evidence on Hand

- `D:\Dinet.IA\CV\cv.yaml`: perfil, experiencia, proyectos, educación y habilidades en ES/EN.
- Repos públicos: `Jhon-Alv/roomiohub` (logo + login), `Jhon-Alv/urban-soul` (logo + fotos de producto), `Jhon-Alv/springboot-sistema-financiero-microservicio`, `Jhon-Alv/n8n-estratega-traiding-bot`, `Jhon-Alv/NestJs-CrudProducts`, `Jhon-Alv/springboot-supermercado-api`, `Jhon-Alv/todo-fullstack`, `Jhon-Alv/omarchy-jhon-theme`.
- `src/assets/profile.jpg` (único asset de imagen local, además de `public/og.png`). Los antiguos login/logo de RoomioHub y UrbanSoul se retiraron y siguen disponibles en sus repos públicos.
- Iconos: Simple Icons (CC0) y LangGraph (`thesvg`) embebidos en `src/data/tech-icons.ts` + iconos propios (tacita de café para Java, YOLO, RAG, REST, CI/CD, entre otros).
- Stacks de RoomioHub y UrbanSoul verificados contra sus repositorios públicos (build.gradle, pom.xml, package.json) el 2026-12-14.
- Ausencias que no deben inventarse: testimonios, clientes, métricas, certificaciones, dominio propio, CV en PDF, capturas reales de RoomioHub/UrbanSoul (pendientes).

## Product Principles

1. **Trabajo real, no arte generado:** imágenes propias/logos reales; si no hay captura, un tech tile honesto con logos oficiales.
2. **Claridad en segundos:** rol, enfoque y prueba de trabajo visibles en el primer viewport.
3. **Confidencialidad primero:** ningún dato corporativo sensible se publica.
4. **Contenido verificable:** cada afirmación enlaza a una experiencia, un repo o el CV real.
5. **Rápido y accesible:** estático, sin rastreadores, contraste AA, teclado y móvil cuidados.

## Accessibility & Inclusion

- Objetivo WCAG 2.1 AA en contraste, foco visible, navegación por teclado y lectores de pantalla.
- Respeto por `prefers-reduced-motion`; sin animaciones esenciales.
- Bilingüe ES/EN con `lang` correcto y alternates `hreflang`.
