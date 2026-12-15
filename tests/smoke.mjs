// Pruebas de humo del portafolio: rutas, enlaces, i18n, interacciones, responsive y accesibilidad (axe).
// Uso: npm test  (requiere Google Chrome instalado; ejecuta el build estático de dist/)
import { chromium } from 'playwright-core';
import http from 'node:http';
import path from 'node:path';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(root, 'dist');
const PORT = Number(process.env.TEST_PORT || 4329);
const APP_BASE = '/portfolio';
const appPath = (pathname) => `${APP_BASE}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
const axeSource = readFileSync(path.join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');

if (!existsSync(DIST)) {
  console.error('No existe dist/. Ejecuta primero: npm run build');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

function resolveTarget(urlPath) {
  let rel = decodeURIComponent(urlPath.split('?')[0]);
  if (rel !== APP_BASE && !rel.startsWith(APP_BASE + '/')) return null;
  rel = rel.slice(APP_BASE.length) || '/';
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(DIST, rel));
  if (!file.startsWith(DIST)) return null;
  if (existsSync(file) && statSync(file).isFile()) return file;
  if (existsSync(file) && statSync(file).isDirectory()) {
    const index = path.join(file, 'index.html');
    if (existsSync(index)) return index;
  }
  return null;
}

const server = http.createServer((req, res) => {
  const found = resolveTarget(req.url || '/');
  if (found) {
    res.writeHead(200, {
      'content-type': MIME[path.extname(found).toLowerCase()] || 'application/octet-stream',
    });
    res.end(readFileSync(found));
  } else {
    const nf = path.join(DIST, '404.html');
    res.writeHead(404, { 'content-type': MIME['.html'] });
    res.end(existsSync(nf) ? readFileSync(nf) : 'Not found');
  }
});

await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${PORT}`;

let passed = 0;
const failures = [];
const check = (condition, message, detail = '') => {
  if (condition) {
    passed += 1;
  } else {
    failures.push(`${message}${detail ? ` — ${detail}` : ''}`);
    console.error(`  FAIL  ${message}${detail ? ` — ${detail}` : ''}`);
  }
};
const section = (name) => console.log(`\n# ${name}`);

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function openPage(pathname, width = 1440, height = 900, permissions = []) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    permissions,
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  page.setDefaultNavigationTimeout(15000);
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(String(err)));
  const response = await page.goto(base + appPath(pathname), { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  return { ctx, page, response, errors };
}

async function runAxe(page, label) {
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(async () => {
    // @ts-ignore
    return await window.axe.run(document, { resultTypes: ['violations'] });
  });
  const bad = result.violations.filter((v) => ['critical', 'serious'].includes(v.impact));
  check(
    bad.length === 0,
    `axe sin violaciones critical/serious: ${label}`,
    bad.map((v) => `${v.id} (${v.nodes.length})`).join(', '),
  );
  if (bad.length) {
    for (const v of bad) {
      console.error(`    ${v.id}: ${v.help}`);
      for (const n of v.nodes.slice(0, 20)) {
        console.error(`      - ${n.target.join(' ')} :: ${(n.failureSummary || '').split('\n').slice(0, 3).join(' ')}`);
      }
    }
  }
}

/* ------------------------------------------------------------------ */
section('Archivos estáticos y SEO');

const homeHtml = readFileSync(path.join(DIST, 'index.html'), 'utf8');
const enHtml = readFileSync(path.join(DIST, 'en/index.html'), 'utf8');
check(/<html lang="es"/.test(homeHtml), 'HTML ES declara lang="es"');
check(/<html lang="en"/.test(enHtml), 'HTML EN declara lang="en"');
const PUBLIC_BASE = 'https://jhon-alv.github.io/portfolio';
check(homeHtml.includes(`rel="canonical" href="${PUBLIC_BASE}/"`), 'Canonical ES correcto con base /portfolio');
check(enHtml.includes(`rel="canonical" href="${PUBLIC_BASE}/en/"`), 'Canonical EN correcto con base /portfolio');
check(homeHtml.includes(`hreflang="en" href="${PUBLIC_BASE}/en/"`), 'Alternate EN desde ES con base /portfolio');
check(enHtml.includes(`hreflang="es" href="${PUBLIC_BASE}/"`), 'Alternate ES desde EN con base /portfolio');
check(homeHtml.includes('data-page-skeleton'), 'Skeleton de carga presente en el HTML');
check(homeHtml.includes('data-skeleton-header'), 'Skeleton incluye cabecera espejo en el HTML');
check((homeHtml.match(/sk-nav-item/g) || []).length === 6, 'Skeleton de cabecera con 6 enlaces de navegación');
check((homeHtml.match(/sk-control--/g) || []).length === 4, 'Skeleton de cabecera con 4 controles');
check(homeHtml.includes('rel="preload"') && homeHtml.includes('type="font/woff2"'), 'Fuentes principales precargadas');
check(homeHtml.includes('<noscript><style>.page-skeleton'), 'Fallback sin JS oculta el skeleton');
check(homeHtml.includes(`property="og:image" content="${PUBLIC_BASE}/og.png"`), 'og:image absoluta con base /portfolio');
check(homeHtml.includes('rel="icon" type="image/svg+xml" href="/portfolio/favicon.svg"'), 'Favicon bajo /portfolio');
check(homeHtml.includes('rel="sitemap" href="/portfolio/sitemap-index.xml"'), 'Sitemap enlazado bajo /portfolio');
check(
  homeHtml.includes(`"url":"${PUBLIC_BASE}/"`) && homeHtml.includes(`"image":"${PUBLIC_BASE}/og.png"`),
  'JSON-LD con URL e imagen bajo /portfolio',
);
check(
  readFileSync(path.join(DIST, 'robots.txt'), 'utf8').includes(`Sitemap: ${PUBLIC_BASE}/sitemap-index.xml`),
  'robots.txt apunta al sitemap con base /portfolio',
);
check(existsSync(path.join(DIST, 'og.png')) && statSync(path.join(DIST, 'og.png')).size > 20_000, 'og.png generado');
check(existsSync(path.join(DIST, 'favicon.svg')), 'favicon.svg presente');
check(existsSync(path.join(DIST, 'robots.txt')), 'robots.txt presente');
check(existsSync(path.join(DIST, '404.html')), '404.html presente');
check(existsSync(path.join(DIST, 'sitemap-index.xml')), 'sitemap-index.xml presente');
check(existsSync(path.join(DIST, 'en/index.html')), 'EN home generada');

const sitemap = readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8');
check(sitemap.includes(`${PUBLIC_BASE}/en/`), 'sitemap incluye /portfolio/en/');
check(sitemap.includes(`${PUBLIC_BASE}/proyectos/roomiohub/`), 'sitemap incluye proyecto ES con base');
check(sitemap.includes(`${PUBLIC_BASE}/en/projects/roomiohub/`), 'sitemap incluye proyecto EN con base');
check(
  /<loc>https:\/\/jhon-alv\.github\.io\/portfolio\/proyectos\/roomiohub\/<\/loc><xhtml:link rel="alternate" hreflang="es" href="https:\/\/jhon-alv\.github\.io\/portfolio\/proyectos\/roomiohub\/"\/><xhtml:link rel="alternate" hreflang="en" href="https:\/\/jhon-alv\.github\.io\/portfolio\/en\/projects\/roomiohub\/"\/>/.test(sitemap),
  'sitemap con alternates ES/EN bajo /portfolio en ficha',
);

// Verifica enlaces internos, anclas y enlaces externos seguros.
const internalLinks = new Set();
const anchorTargets = [];
const htmlFiles = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (full.endsWith('.html')) htmlFiles.push(full);
  }
})(DIST);

const brokenLinks = [];
const unprefixedAssets = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const relFile = path.relative(DIST, file).replace(/\\/g, '/');
  const pageUrlPath =
    APP_BASE +
    (relFile.endsWith('index.html') ? '/' + relFile.replace(/index\.html$/, '') : '/' + relFile);
  for (const match of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const value = match[1];
    if (value !== APP_BASE && !value.startsWith(APP_BASE + '/')) {
      unprefixedAssets.push(`${relFile} -> ${value}`);
    }
  }
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('https://') || href.startsWith('http://')) continue;
    if (href.startsWith('#')) {
      anchorTargets.push({ page: pageUrlPath, id: href.slice(1), html });
      continue;
    }
    const [rawPath, hash] = href.split('#');
    const targetPath = rawPath.startsWith('/') ? rawPath : new URL(rawPath, 'http://x' + pageUrlPath).pathname;
    internalLinks.add(targetPath);
    if (!resolveTarget(targetPath)) brokenLinks.push(`${relFile} -> ${href}`);
    if (hash) anchorTargets.push({ page: targetPath, id: hash, html: '' });
  }
}
for (const target of internalLinks) {
  if (!resolveTarget(target)) brokenLinks.push(`destino inexistente: ${target}`);
}
for (const anchor of anchorTargets) {
  let html = anchor.html;
  if (!html) {
    const targetFile = resolveTarget(anchor.page);
    html = targetFile ? readFileSync(targetFile, 'utf8') : '';
  }
  if (!new RegExp(`id=["']${anchor.id}["']`).test(html)) {
    brokenLinks.push(`ancla inexistente #${anchor.id} en ${anchor.page}`);
  }
}
check(brokenLinks.length === 0, `Enlaces internos y anclas válidos (${internalLinks.size} destinos)`, brokenLinks.slice(0, 6).join(' | '));
check(
  unprefixedAssets.length === 0,
  'Todos los enlaces y assets internos llevan el base /portfolio',
  unprefixedAssets.slice(0, 6).join(' | '),
);

let unsafeBlank = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const tag of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) {
    if (!/rel="[^"]*noopener/.test(tag)) unsafeBlank += 1;
  }
}
check(unsafeBlank === 0, 'Todo target="_blank" lleva rel="noopener noreferrer"', `${unsafeBlank} enlaces sin rel`);

/* ------------------------------------------------------------------ */
section('Home ES y EN');

{
  const { ctx, page, response, errors } = await openPage('/');
  check(response?.status() === 200, `GET ${APP_BASE}/ responde 200`);
  check((await page.locator('html').getAttribute('lang')) === 'es', 'Home por defecto en español');
  const h1 = (await page.locator('h1').innerText()).replace(/\s+/g, ' ').trim();
  check(h1.includes('Jhon Alvarado Espejo') && h1.includes('Software Engineer'), 'H1 con nombre y rol', h1);
  const focus = (await page.locator('.hero-focus').innerText()).replace(/\s+/g, ' ').trim();
  check(focus === '> Backend y DevOps (Cloud)', 'Enfoque del hero en español', focus);
  const brand = (await page.locator('[data-header] .brand-name').innerText()).trim();
  check(brand === 'Jhon Alvarado Espejo', 'Cabecera solo con el nombre completo, sin iniciales', brand);
  const navLabels = await page.locator('[data-header] [data-nav]').allInnerTexts();
  check(navLabels.join('|') === 'Inicio|Proyectos|Stack|Sobre mí|Experiencia|Contacto', 'Navegación en orden', navLabels.join('|'));
  check(
    await page.locator('[data-page-skeleton]').evaluate((el) => el.classList.contains('is-hidden')),
    'Skeleton oculto tras cargar la página',
  );

  const footerText = (await page.locator('footer').innerText()).replace(/\s+/g, ' ').trim();
  check(!/Astro|cookies|trackers|rastreadores|omarchy-jhon-theme/i.test(footerText), 'Footer sin créditos ni notas de cookies', footerText);
  check(footerText.includes('Jhon Alvarado Espejo') && footerText.includes('Volver arriba'), 'Footer con copyright y volver arriba', footerText);

  const stageTitles = (await page.locator('#experiencia .stage-card h4').allInnerTexts()).map((t) => t.trim());
  check(
    stageTitles.length === 3 &&
      stageTitles[0].includes('Copilotos') &&
      stageTitles[1].includes('ecommerce') &&
      stageTitles[2].includes('Microservicios'),
    'DINET con 3 etapas diferenciadas',
    stageTitles.join(' | '),
  );
  check((await page.locator('#experiencia .stage-card .stage-icon svg').count()) === 3, 'Cada etapa de DINET tiene icono propio');
  const jobCompanies = (await page.locator('#experiencia .job-company').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
  check(
    jobCompanies.length === 3 &&
      jobCompanies[0].startsWith('DINET') &&
      jobCompanies[1].includes('Independiente') &&
      jobCompanies[2].includes('Majorel'),
    '3 trabajos con cabecera propia en la timeline',
    jobCompanies.join(' | '),
  );
  check((await page.locator('#experiencia .panel-card').count()) === 2, 'Experiencia independiente y Majorel con panel propio');

  const bodyText = await page.locator('body').innerText();
  check(!/jhon@omarchy/i.test(bodyText), 'Sin marca/terminal jhon@omarchy en la interfaz');
  check(!bodyText.includes(';'), 'Textos visibles sin punto y coma (ES)');
  check((await page.locator('[data-ws], .waybar').count()) === 0, 'Sin waybar ni workspaces');
  check(!/descargar cv|download cv/i.test(bodyText), 'Sin CTA de CV descargable');

  const cards = await page.locator('[data-project-card]').count();
  check(cards === 6, '6 proyectos destacados visibles', String(cards));
  const mediaImg = await page.locator('[data-project-card] .project-media img').count();
  const mediaTiles = await page.locator('[data-project-card] .project-media .tech-cover').count();
  check(mediaImg === 0, 'Sin portadas de imagen temporales (login/logo) en las tarjetas', String(mediaImg));
  check(mediaTiles === 6, 'Las 6 tarjetas usan tech tile (RoomioHub y UrbanSoul temporales)', String(mediaTiles));
  check((await page.locator('main').getAttribute('tabindex')) === null, 'main sin atributo tabindex');
  check(bodyText.includes('EMSD — Backend empresarial en Azure'), 'Proyecto EMSD visible con su nombre');
  check(!bodyText.includes('Disponible para nuevas oportunidades'), 'Sin estado de disponibilidad en el hero (ES)');
  const emsdBadges = (await page.locator('[data-project-card]', { hasText: 'EMSD' }).locator('.badge').allInnerTexts()).map((t) => t.trim());
  check(
    emsdBadges.includes('Backend') && emsdBadges.includes('Cloud'),
    'EMSD muestra badges de Backend y Cloud',
    emsdBadges.join(' | '),
  );

  const droneCardText = (await page.locator('[data-project-card]', { hasText: 'Copiloto de drones' }).innerText()).replace(/\s+/g, ' ');
  check(
    !/LangGraph/i.test(droneCardText) && ['FastAPI', 'React', 'YOLO', 'Jetpack Compose'].every((s) => droneCardText.includes(s)),
    'Tarjeta de Copiloto de drones con FastAPI, React, YOLO y Jetpack Compose',
    droneCardText.slice(0, 160),
  );
  const tileLabels = await page.locator('.tech-cover .tc-label').allInnerTexts();
  check(tileLabels.length === 24, 'Tech tiles muestran 4 logos cada uno (24 en total)', String(tileLabels.length));
  check(tileLabels.includes('LangGraph') && tileLabels.includes('MCP'), 'Tech tile de conocimiento con LangGraph y MCP');

  const stackChips = await page.locator('#stack .chip').count();
  const stackIcons = await page.locator('#stack .chip svg').count();
  check(stackChips >= 40, 'Stack con al menos 40 tecnologías', String(stackChips));
  check(stackIcons === stackChips, 'Todas las tecnologías del stack tienen icono', `${stackIcons}/${stackChips}`);

  const aboutText = await page.locator('#sobre-mi').innerText();
  check(!/Hyprland|Alacritty|neofetch|Omarchy Linux/i.test(aboutText), 'Sobre mí sin bloque neofetch/setup');
  check(aboutText.includes('Backend y microservicios') && aboutText.includes('Cloud y DevOps'), 'Sobre mí con enfoque en 3 frentes');
  check(aboutText.includes('Me especializo en backend e infraestructura'), 'Sobre mí con presentación natural en español');

  const contact = await page.evaluate(() => ({
    emailBtn: document.querySelector('#contacto .contact-actions a[href^="mailto:"]')?.getAttribute('href'),
    emailRow: document.querySelector('#contacto .contact-list a[href^="mailto:"]')?.getAttribute('href'),
    emailRowArrow: Boolean(document.querySelector('#contacto .contact-list a[href^="mailto:"] .row-arrow svg')),
    whatsapp: document.querySelector('#contacto .contact-list a[href*="wa.me"]')?.getAttribute('href'),
    whatsappText: (document.querySelector('#contacto .contact-list a[href*="wa.me"]')?.textContent || '').replace(/\s+/g, ' ').trim(),
    telLinks: document.querySelectorAll('#contacto a[href^="tel:"]').length,
    rows: document.querySelectorAll('#contacto .contact-row').length,
    contactText: document.querySelector('#contacto')?.textContent || '',
    linkedin: document.querySelector('#contacto .contact-list a[href*="linkedin.com"]')?.getAttribute('href'),
    github: document.querySelector('#contacto .contact-list a[href*="github.com"]')?.getAttribute('href'),
  }));
  check(contact.emailBtn === 'mailto:jhon1_alvarado@outlook.com?subject=Hola%20Jhon', 'Botón de email con mailto correcto');
  check(
    contact.emailRow === 'mailto:jhon1_alvarado@outlook.com?subject=Hola%20Jhon' && contact.emailRowArrow,
    'Fila de email es enlace mailto con flecha como los demás',
    JSON.stringify({ emailRow: contact.emailRow, arrow: contact.emailRowArrow }),
  );
  check(
    contact.whatsapp === 'https://wa.me/51924577291' && contact.whatsappText.includes('+51 924 577 291'),
    'WhatsApp con enlace y número visible',
    contact.whatsappText,
  );
  check(
    contact.rows === 4 && contact.telLinks === 0 && !contact.contactText.includes('Teléfono') && !contact.contactText.includes('Phone'),
    'Contacto con 4 filas y sin teléfono separado',
    `rows=${contact.rows}, tel=${contact.telLinks}`,
  );
  check(contact.linkedin?.includes('linkedin.com/in/jhon-williams-alvarado-espejo'), 'LinkedIn correcto');
  check(contact.github === 'https://github.com/Jhon-Alv', 'GitHub correcto');
  await runAxe(page, '/');
  check(errors.length === 0, 'Sin errores de consola en /', errors.join(' | '));
  await ctx.close();
}

{
  const { ctx, page, response, errors } = await openPage('/en/');
  check(response?.status() === 200, `GET ${APP_BASE}/en/ responde 200`);
  check((await page.locator('html').getAttribute('lang')) === 'en', 'Home EN en inglés');
  const focus = (await page.locator('.hero-focus').innerText()).replace(/\s+/g, ' ').trim();
  check(focus === '> Backend & DevOps (Cloud)', 'Enfoque del hero en inglés', focus);
  const h2s = await page.locator('main h2').allInnerTexts();
  check(h2s.some((t) => t.includes('Featured projects')) && h2s.some((t) => t.includes('Tech stack')), 'Secciones traducidas al inglés');
  const bodyText = await page.locator('body').innerText();
  check(!bodyText.includes(';'), 'Textos visibles sin punto y coma (EN)');
  check(!/Hyprland|Alacritty|neofetch/i.test(await page.locator('#sobre-mi').innerText()), 'About EN sin neofetch/setup');
  check(bodyText.includes('EMSD — Enterprise backend on Azure'), 'Proyecto EMSD visible en inglés');
  check(!bodyText.includes('Open to new opportunities'), 'Sin estado de disponibilidad en el hero (EN)');
  const aboutEn = await page.locator('#sobre-mi').innerText();
  check(aboutEn.includes('I specialize in backend and infrastructure'), 'Sobre mí con presentación natural en inglés');
  await runAxe(page, '/en/');
  check(errors.length === 0, 'Sin errores de consola en /en/', errors.join(' | '));
  await ctx.close();
}

/* ------------------------------------------------------------------ */
section('Skeleton de navegación');

{
  const { ctx, page, errors } = await openPage('/', 1440, 900);
  check(
    (await page.locator('[data-page-skeleton]').getAttribute('aria-hidden')) === 'true',
    'Skeleton oculto para lectores de pantalla',
  );
  check(
    await page.locator('[data-page-skeleton]').evaluate((el) => el.classList.contains('is-hidden')),
    'Skeleton oculto tras la carga inicial',
  );

  await page.evaluate(() => {
    const link = document.querySelector('[data-header] .lang a[hreflang="en"]');
    if (!link) return;
    link.addEventListener('click', (event) => event.preventDefault(), { once: true });
    link.click();
  });
  await page.waitForTimeout(80);
  check(
    await page.locator('[data-page-skeleton]').evaluate((el) => !el.classList.contains('is-hidden')),
    'Skeleton aparece al iniciar una navegación interna',
  );
  check(
    (await page.locator('[data-page-skeleton]').evaluate((el) => getComputedStyle(el).pointerEvents)) !== 'none',
    'Skeleton cubre la pantalla durante la navegación',
  );

  const skeletonHeader = await page.evaluate(() => {
    const sk = document.querySelector('[data-skeleton-header]');
    const real = document.querySelector('[data-header]');
    if (!sk || !real) return null;
    const skRect = sk.getBoundingClientRect();
    const realRect = real.getBoundingClientRect();
    const skBrand = sk.querySelector('.sk-brand')?.getBoundingClientRect();
    const realBrand = real.querySelector('.brand')?.getBoundingClientRect();
    const skActions = sk.querySelector('.sk-header-actions')?.getBoundingClientRect();
    const realActions = real.querySelector('.actions')?.getBoundingClientRect();
    return {
      top: skRect.top,
      heightDiff: Math.abs(skRect.height - realRect.height),
      brandLeftDiff: skBrand && realBrand ? Math.abs(skBrand.left - realBrand.left) : null,
      actionsRightDiff: skActions && realActions ? Math.abs(skActions.right - realActions.right) : null,
      focusable: sk.querySelectorAll('a, button, [tabindex]').length,
      text: (sk.textContent || '').trim(),
      navItems: sk.querySelectorAll('.sk-nav-item').length,
      controls: sk.querySelectorAll('.sk-control').length,
    };
  });
  check(skeletonHeader?.top === 0, 'Cabecera del skeleton anclada arriba', JSON.stringify(skeletonHeader));
  check(skeletonHeader?.heightDiff <= 2, 'Altura de cabecera skeleton alineada con la real', JSON.stringify(skeletonHeader));
  check(skeletonHeader?.brandLeftDiff <= 2, 'Marca del skeleton alineada con la marca real', JSON.stringify(skeletonHeader));
  check(skeletonHeader?.actionsRightDiff <= 2, 'Acciones del skeleton alineadas con las reales', JSON.stringify(skeletonHeader));
  check(skeletonHeader?.navItems === 6 && skeletonHeader?.controls === 4, 'Skeleton de cabecera con nav y controles completos', JSON.stringify(skeletonHeader));
  check(skeletonHeader?.focusable === 0 && skeletonHeader?.text === '', 'Cabecera skeleton sin foco ni texto duplicado', JSON.stringify(skeletonHeader));
  const busyState = await page.evaluate(() => ({
    busy: document.body.getAttribute('aria-busy'),
    headerInert: document.querySelector('[data-header]').inert,
    mainInert: document.querySelector('main').inert,
  }));
  check(
    busyState.busy === 'true' && busyState.headerInert && busyState.mainInert,
    'Contenido real inerte mientras se muestra el skeleton',
    JSON.stringify(busyState),
  );

  await Promise.all([
    page.waitForURL('**/en/'),
    page.evaluate(() => document.querySelector('[data-header] .lang a[hreflang="en"]').click()),
  ]);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(380);
  check(new URL(page.url()).pathname === appPath('/en/'), 'Navegación de idioma completa con skeleton', page.url());
  check(
    await page.locator('[data-page-skeleton]').evaluate((el) => el.classList.contains('is-hidden')),
    'Skeleton se oculta al terminar la carga de la nueva página',
  );
  const restoredState = await page.evaluate(() => ({
    busy: document.body.getAttribute('aria-busy'),
    headerInert: document.querySelector('[data-header]').inert,
    mainInert: document.querySelector('main').inert,
  }));
  check(
    restoredState.busy === 'false' && !restoredState.headerInert && !restoredState.mainInert,
    'Contenido real interactivo tras ocultar el skeleton',
    JSON.stringify(restoredState),
  );
  check(errors.length === 0, 'Sin errores de consola en navegación con skeleton', errors.join(' | '));
  await ctx.close();
}

// Geometría responsive del skeleton de cabecera y prefers-reduced-motion
{
  const { ctx, page } = await openPage('/', 1440, 900);
  for (const width of [1440, 920, 901, 900, 520, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(60);
    const geometry = await page.evaluate(() => {
      const skeleton = document.querySelector('[data-page-skeleton]');
      skeleton?.classList.remove('is-hidden');
      const sk = document.querySelector('[data-skeleton-header]');
      const real = document.querySelector('[data-header]');
      if (!sk || !real) return null;
      const skRect = sk.getBoundingClientRect();
      const realRect = real.getBoundingClientRect();
      const github = sk.querySelector('.sk-control--github');
      return {
        heightDiff: Math.abs(skRect.height - realRect.height),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        githubDisplay: github ? getComputedStyle(github).display : null,
      };
    });
    check(geometry?.heightDiff <= 2, `Altura de cabecera skeleton alineada a ${width}px`, JSON.stringify(geometry));
    check(geometry?.overflow <= 0, `Skeleton sin overflow horizontal a ${width}px`, JSON.stringify(geometry));
    if (width <= 520) {
      check(geometry?.githubDisplay === 'none', `Skeleton oculta GitHub a ${width}px`, JSON.stringify(geometry));
    }
  }
  await ctx.close();

  const reducedCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const reducedPage = await reducedCtx.newPage();
  await reducedPage.goto(base + appPath('/'), { waitUntil: 'networkidle' });
  const motion = await reducedPage.evaluate(() => {
    const skeleton = document.querySelector('[data-page-skeleton]');
    const block = document.querySelector('.page-skeleton .sk');
    return {
      animation: block ? getComputedStyle(block).animationName : null,
      transition: skeleton ? getComputedStyle(skeleton).transitionDuration : null,
    };
  });
  check(
    motion.animation === 'none' && Number.parseFloat(motion.transition) <= 0.001,
    'Skeleton respeta prefers-reduced-motion',
    JSON.stringify(motion),
  );
  await reducedCtx.close();
}

/* ------------------------------------------------------------------ */
section('Tema oscuro / claro');

{
  const { ctx, page, errors } = await openPage('/', 1440, 900);
  const state = () =>
    page.evaluate(() => ({
      theme: document.documentElement.dataset.theme ?? 'dark',
      bg: getComputedStyle(document.body).backgroundColor,
      stored: localStorage.getItem('theme'),
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      label: document.querySelector('[data-theme-toggle]')?.getAttribute('aria-label'),
    }));

  let st = await state();
  check(st.theme === 'dark' && st.bg === 'rgb(15, 15, 24)', 'Tema oscuro por defecto', JSON.stringify(st));
  check(st.label === 'Cambiar a tema claro', 'Botón de tema anuncia cambio a claro', String(st.label));

  await page.locator('[data-theme-toggle]').click();
  await page.waitForTimeout(150);
  st = await state();
  check(st.theme === 'light' && st.bg === 'rgb(246, 244, 241)', 'Toggle cambia a tema claro', JSON.stringify(st));
  check(st.stored === 'light' && st.meta === '#f6f4f1', 'Persistencia y theme-color en claro', JSON.stringify(st));
  check(st.label === 'Cambiar a tema oscuro', 'Botón de tema anuncia cambio a oscuro', String(st.label));
  await runAxe(page, 'home ES tema claro');

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  st = await state();
  check(st.theme === 'light' && st.bg === 'rgb(246, 244, 241)', 'Tema claro persiste tras recargar', JSON.stringify(st));
  check(st.label === 'Cambiar a tema oscuro', 'Label del botón se sincroniza al recargar');

  await page.goto(base + appPath('/proyectos/roomiohub/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  st = await state();
  check(st.theme === 'light', 'Tema claro se mantiene en fichas');
  await runAxe(page, 'ficha RoomioHub tema claro');

  await page.locator('[data-palette-open]').click();
  await page.waitForTimeout(300);
  await runAxe(page, 'paleta abierta tema claro');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);

  await page.locator('[data-theme-toggle]').click();
  await page.waitForTimeout(150);
  st = await state();
  check(st.theme === 'dark' && st.stored === 'dark' && st.meta === '#0f0f18', 'Toggle vuelve a tema oscuro', JSON.stringify(st));
  check(errors.length === 0, 'Sin errores de consola con cambio de tema', errors.join(' | '));
  await ctx.close();
}

/* ------------------------------------------------------------------ */
section('Páginas de proyecto');

const projectSlugs = ['copiloto-conocimiento', 'copiloto-drones', 'roomiohub', 'sistema-financiero', 'urbansoul', 'backend-azure'];
const anonymizedSlugs = ['copiloto-conocimiento', 'copiloto-drones'];
const corporateSlugs = ['backend-azure'];
const publicRepos = {
  roomiohub: 'https://github.com/Jhon-Alv/roomiohub',
  'sistema-financiero': 'https://github.com/Jhon-Alv/springboot-sistema-financiero-microservicio',
  urbansoul: 'https://github.com/Jhon-Alv/urban-soul',
};

for (const lang of ['es', 'en']) {
  for (const slug of projectSlugs) {
    const route = lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
    const { ctx, page, response, errors } = await openPage(route);
    check(response?.status() === 200, `GET ${route} responde 200`);
    check((await page.locator('article.project-main h1').count()) === 1, `${route} tiene un h1`);
    const h2count = await page.locator('.prose h2').count();
    check(h2count >= 4, `${route} tiene secciones de caso de estudio`, String(h2count));
    const text = await page.locator('article.project-main').innerText();
    const articleHtml = await page.locator('article.project-main').innerHTML();
    const pageText = await page.locator('body').innerText();
    check(!pageText.includes(';'), `${route} sin punto y coma en textos visibles`);

    check((await page.locator('.article-cover .tech-cover').count()) === 1, `${route} usa tech tile con logos`);
    check((await page.locator('.article-cover img').count()) === 0, `${route} sin imagen de portada temporal`);

    if (slug === 'roomiohub' || slug === 'urbansoul') {
      const chips = (await page.locator('.sheet-stack').innerText()).replace(/\s+/g, ' ');
      check(
        chips.includes('Tailwind CSS') && chips.includes('JWT'),
        `${route} stack actualizado con Tailwind CSS y JWT`,
        chips,
      );
      const labels = await page.locator('.article-cover .tc-label').allInnerTexts();
      const expected = slug === 'roomiohub' ? 'Java 21|Spring Boot|Angular|PostgreSQL' : 'Java 21|Spring Boot|Angular|MySQL';
      check(labels.join('|') === expected, `${route} tech tile temporal con su stack base`, labels.join('|'));
    }

    if (slug === 'copiloto-drones') {
      const labels = await page.locator('.article-cover .tc-label').allInnerTexts();
      check(
        labels.join('|') === 'FastAPI|React|YOLO|Jetpack Compose',
        `${route} portada con FastAPI, React, YOLO y Jetpack Compose`,
        labels.join('|'),
      );
      check(!/LangGraph/i.test(articleHtml), `${route} no menciona LangGraph`);
      const chips = (await page.locator('.sheet-stack').innerText()).replace(/\s+/g, ' ');
      check(
        ['FastAPI', 'React', 'YOLO', 'Jetpack Compose'].every((item) => chips.includes(item)),
        `${route} stack actualizado`,
        chips,
      );
    }

    if (anonymizedSlugs.includes(slug)) {
      check(/anonimiz|anonymiz/i.test(text), `${route} marca la ficha como anonimizada`);
      check(!/DINET|EMSD|AS-IS/i.test(articleHtml), `${route} no filtra nombres internos`);
      const repos = await page.locator('article.project-main a[href*="github.com/Jhon-Alv/"]').count();
      check(repos === 0, `${route} no enlaza repositorios corporativos`);
      check((await page.locator('.confidential-note').count()) === 1, `${route} muestra nota de confidencialidad`);
    } else if (corporateSlugs.includes(slug)) {
      const h1 = (await page.locator('article.project-main h1').innerText()).trim();
      check(h1.includes('EMSD'), `${route} incluye EMSD en el título`, h1);
      const badges = (await page.locator('.article-badges .badge[data-cat]').allInnerTexts()).map((t) => t.trim());
      check(
        badges.includes('Backend') && badges.includes('Cloud'),
        `${route} muestra categorías Backend y Cloud`,
        badges.join(' | '),
      );
      check(!/DINET|AS-IS/i.test(articleHtml), `${route} no filtra cliente ni nombres AS-IS`);
      const repos = await page.locator('article.project-main a[href*="github.com/Jhon-Alv/"]').count();
      check(repos === 0, `${route} no enlaza repositorios corporativos`);
      check((await page.locator('.confidential-note').count()) === 1, `${route} muestra nota de confidencialidad`);
    } else {
      const repoHref = await page.locator('.project-aside a.btn--primary').getAttribute('href');
      check(repoHref === publicRepos[slug], `${route} enlaza su repositorio público`, String(repoHref));
    }
    if (slug === 'roomiohub' || slug === 'backend-azure') await runAxe(page, route);
    check(errors.length === 0, `Sin errores de consola en ${route}`, errors.join(' | '));
    await ctx.close();
  }
}

// Intercambio de idioma en ficha de proyecto
{
  const { ctx, page } = await openPage('/proyectos/copiloto-conocimiento/');
  await page.locator('[data-header] .lang a[hreflang="en"]').click();
  await page.waitForLoadState('networkidle');
  check(
    new URL(page.url()).pathname === appPath('/en/projects/copiloto-conocimiento/'),
    'Cambio ES→EN conserva la ficha',
    page.url(),
  );
  await page.locator('[data-header] .lang a[hreflang="es"]').click();
  await page.waitForLoadState('networkidle');
  check(
    new URL(page.url()).pathname === appPath('/proyectos/copiloto-conocimiento/'),
    'Cambio EN→ES conserva la ficha',
    page.url(),
  );
  await ctx.close();
}

/* ------------------------------------------------------------------ */
section('404');

{
  const response = await fetch(base + appPath('/ruta-que-no-existe/'));
  const html = await response.text();
  check(response.status === 404, 'Ruta inexistente responde 404');
  check(html.includes('Página no encontrada') && html.includes('Page not found'), '404 bilingüe con enlaces a ES y EN');
  const { ctx, page } = await openPage('/404.html');
  const nfLinks = await page.locator('.nf-actions a').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  check(
    nfLinks.join('|') === `${appPath('/')}|${appPath('/en/')}`,
    '404 enlaza a ES y EN bajo /portfolio',
    nfLinks.join(' | '),
  );
  await runAxe(page, '404');
  check(!(await page.locator('body').innerText()).includes(';'), '404 sin punto y coma en textos visibles');
  check((await page.locator('main').getAttribute('tabindex')) === null, 'main del 404 sin tabindex');
  await ctx.close();
}

/* ------------------------------------------------------------------ */
section('Interacciones: filtros, palette, copiar, scroll spy');

{
  const { ctx, page, errors } = await openPage('/', 1440, 900, ['clipboard-read', 'clipboard-write']);

  // Filtros de proyectos
  await page.locator('#proyectos').scrollIntoViewIfNeeded();
  await page.locator('[data-filter="ai"]').click();
  check((await page.locator('[data-project-card]:visible').count()) === 2, 'Filtro IA muestra 2 proyectos');
  check((await page.locator('[data-filter-status]').innerText()).trim() === 'Mostrando 2 de 6 proyectos', 'Contador de filtro actualizado');
  check((await page.locator('[data-filter="ai"]').getAttribute('aria-pressed')) === 'true', 'Filtro activo con aria-pressed');
  await page.locator('[data-filter="cloud"]').click();
  check((await page.locator('[data-project-card]:visible').count()) === 1, 'Filtro Cloud muestra 1 proyecto');
  check(
    (await page.locator('[data-project-card]:visible').innerText()).includes('EMSD'),
    'Filtro Cloud incluye EMSD',
  );
  await page.locator('[data-filter="backend"]').click();
  check((await page.locator('[data-project-card]:visible').count()) === 2, 'Filtro Backend muestra 2 proyectos');
  check((await page.locator('[data-filter-status]').innerText()).trim() === 'Mostrando 2 de 6 proyectos', 'Contador de Backend actualizado');
  check(
    (await page.locator('[data-project-card]:visible').allInnerTexts()).some((t) => t.includes('EMSD')),
    'Filtro Backend incluye EMSD',
  );
  await page.locator('[data-filter="all"]').click();
  check((await page.locator('[data-project-card]:visible').count()) === 6, 'Filtro Todos restaura 6 proyectos');

  // Scroll spy
  await page.evaluate(() => {
    const el = document.getElementById('contacto');
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'instant' });
  });
  await page.waitForTimeout(500);
  check((await page.locator('[data-nav="contacto"]').getAttribute('aria-current')) === 'location', 'Scroll spy activa Contacto');
  check((await page.locator('[data-nav="contacto"]').evaluate((el) => el.classList.contains('is-active'))), 'Enlace de Contacto marcado como activo');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
  check((await page.locator('[data-nav="inicio"]').getAttribute('aria-current')) === 'location', 'Scroll spy vuelve a Inicio');

  // Copiar email en contacto
  const copyBtn = page.locator('#contacto [data-copy-email]');
  await copyBtn.scrollIntoViewIfNeeded();
  await copyBtn.click();
  await page.waitForTimeout(150);
  check((await copyBtn.locator('.copy-label').innerText()).trim() === 'Correo copiado', 'Botón copiar muestra confirmación');
  check((await page.evaluate(() => navigator.clipboard.readText())) === 'jhon1_alvarado@outlook.com', 'Email copiado al portapapeles');
  await page.waitForTimeout(2200);
  check((await copyBtn.locator('.copy-label').innerText()).trim() === 'Copiar correo', 'Botón copiar se restaura');

  // Command palette: abrir con teclado
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await page.keyboard.press('Control+K');
  await page.waitForTimeout(300);
  check(await page.locator('dialog[data-palette]').evaluate((d) => d.open), 'Ctrl+K abre la paleta');
  check(await page.locator('[data-palette-input]').evaluate((el) => el === document.activeElement), 'Foco en el input de la paleta');
  const totalItems = await page.locator('[data-palette-item]:visible').count();
  check(totalItems === 18, 'Paleta lista secciones, proyectos, contacto e idioma', String(totalItems));
  await page.keyboard.type('roomio');
  await page.waitForTimeout(150);
  check((await page.locator('[data-palette-item]:visible').count()) === 1, 'Búsqueda filtra a un resultado');
  check((await page.locator('[data-palette-item]:visible').innerText()).includes('RoomioHub'), 'Resultado correcto para "roomio"');
  await page.keyboard.press('Enter');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
  check(new URL(page.url()).pathname === appPath('/proyectos/roomiohub/'), 'Enter en la paleta navega al proyecto', page.url());

  // Command palette: vacío, Esc y botón
  await page.keyboard.press('Control+K');
  await page.waitForFunction(() => document.activeElement?.matches('[data-palette-input]'));
  await page.locator('[data-palette-input]').fill('zzzzqq');
  await page.waitForTimeout(200);
  check(await page.locator('dialog[data-palette]').evaluate((d) => d.open), 'Paleta abierta tras navegar a la ficha');
  check(await page.locator('[data-palette-empty]').isVisible(), 'Estado vacío visible sin resultados');
  check((await page.locator('[data-palette-group]:visible').count()) === 0, 'Grupos ocultos sin resultados');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  check(!(await page.locator('dialog[data-palette]').evaluate((d) => d.open)), 'Esc cierra la paleta');
  await page.locator('[data-palette-open]').click();
  await page.waitForTimeout(250);
  check(await page.locator('dialog[data-palette]').evaluate((d) => d.open), 'Botón Ctrl K abre la paleta');
  await page.keyboard.press('ArrowDown');
  check(await page.locator('[data-palette-item]:visible').first().evaluate((el) => el === document.activeElement), 'Flecha abajo mueve el foco al primer resultado');

  // Acciones de la paleta: copiar email y cambiar idioma
  await page.locator('[data-palette-input]').fill('copiar');
  await page.waitForTimeout(150);
  const paletteCopy = page.locator('[data-palette-item][data-copy-email]:visible');
  check((await paletteCopy.count()) === 1, 'Acción copiar email en la paleta');
  await paletteCopy.click();
  await page.waitForTimeout(150);
  check((await paletteCopy.locator('.copy-label').innerText()).trim() === 'Correo copiado', 'Paleta confirma copia de email');
  await page.locator('[data-palette-input]').fill('english');
  await page.waitForTimeout(150);
  await page.locator('[data-palette-item]:visible').first().click();
  await page.waitForLoadState('networkidle');
  check(
    new URL(page.url()).pathname === appPath('/en/projects/roomiohub/'),
    'Paleta cambia a inglés manteniendo la ficha',
    page.url(),
  );

  await runAxe(page, 'ficha EN roomiohub');
  check(errors.length === 0, 'Sin errores de consola durante las interacciones', errors.join(' | '));
  await ctx.close();
}

// Paleta abierta: accesibilidad
{
  const { ctx, page } = await openPage('/en/');
  await page.keyboard.press('Control+K');
  await page.waitForTimeout(300);
  await runAxe(page, 'paleta abierta');
  const placeholder = await page.locator('[data-palette-input]').getAttribute('placeholder');
  check(placeholder === 'Search a section, project or action…', 'Paleta en inglés', String(placeholder));
  await ctx.close();
}

/* ------------------------------------------------------------------ */
section('Responsive / overflow horizontal');

for (const width of [1440, 1024, 820, 768, 390, 360]) {
  for (const route of ['/', '/en/', '/proyectos/backend-azure/', '/proyectos/roomiohub/', '/404.html']) {
    if (process.env.TEST_VERBOSE) console.log('  ->', width, route);
    const { ctx, page } = await openPage(route, width, 900);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(overflow <= 0, `Sin scroll horizontal a ${width}px en ${route}`, `overflow=${overflow}`);
    await ctx.close();
  }
}

await browser.close();
server.close();

console.log(`\n${passed} checks OK, ${failures.length} fallos`);
if (failures.length) {
  console.error('\nFallos:\n' + failures.map((f) => ` - ${f}`).join('\n'));
  process.exit(1);
}
