// Genera public/og.png (1200x630) con la tipografía y la foto del portafolio.
// Uso: npm run og  (requiere Google Chrome instalado; se puede indicar ruta con CHROME_PATH)
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fontMono = readFileSync(
  resolve(root, 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'),
).toString('base64');
const fontSans = readFileSync(
  resolve(root, 'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
).toString('base64');
const photo = readFileSync(resolve(root, 'src/assets/profile.jpg')).toString('base64');

const chips = ['Java', 'Spring Boot', 'Azure', 'Kubernetes', 'CI/CD', 'LangGraph'];

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'JBM'; src: url(data:font/woff2;base64,${fontMono}) format('woff2'); font-weight: 100 800; }
  @font-face { font-family: 'SG'; src: url(data:font/woff2;base64,${fontSans}) format('woff2'); font-weight: 300 700; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 52px 64px 40px;
    background: #0f0f18;
    color: #e6e6e6;
    font-family: 'SG', sans-serif;
  }
  .frame { position: relative; flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 40px; min-height: 0; }
  .copy { min-width: 0; flex: 1; }
  h1 { font-family: 'SG', sans-serif; font-weight: 700; font-size: 78px; line-height: 0.97; letter-spacing: -3.2px; color: #f7f8fc; }
  .role { margin-top: 20px; font-family: 'JBM', monospace; font-weight: 700; font-size: 29px; line-height: 1.2; letter-spacing: -0.6px; color: #f7f8fc; }
  .focus { margin-top: 9px; font-family: 'JBM', monospace; font-weight: 600; font-size: 23px; line-height: 1.3; color: #f38ba8; }
  .chips { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 28px; }
  .chip { padding: 7px 13px; border: 1px solid #2a2a3d; border-radius: 10px; background: #1b1b2b; font-family: 'SG', sans-serif; font-weight: 500; font-size: 17px; line-height: 1.3; color: #c5cbe0; }
  .visual { position: relative; flex-shrink: 0; width: 340px; display: flex; justify-content: center; }
  .photo { position: relative; z-index: 1; width: 320px; height: 408px; overflow: hidden; border: 1px solid #3b3d50; border-radius: 28px; background: #171724; }
  .photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 22%; }
  .foot { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-top: 24px; padding-top: 18px; border-top: 1px solid #2a2a3d; font-family: 'JBM', monospace; font-size: 14px; color: #a6adc8; white-space: nowrap; }
  .foot b { color: #f38ba8; font-weight: 600; }
</style>
</head>
<body>
  <div class="frame">
    <div class="copy">
      <h1>Jhon Alvarado<br>Espejo</h1>
      <div class="role">Software Engineer</div>
      <div class="focus">&gt; Backend &amp; DevOps (Cloud)</div>
      <div class="chips">${chips.map((chip) => `<span class="chip">${chip}</span>`).join('')}</div>
    </div>
    <div class="visual">
      <div class="photo"><img src="data:image/jpeg;base64,${photo}" alt="Jhon Alvarado Espejo" /></div>
    </div>
  </div>
  <div class="foot">
    <span><b>jhon-alv.github.io/portfolio</b> · Lima, Perú</span>
    <span>github.com/Jhon-Alv · linkedin.com/in/jhon-williams-alvarado-espejo</span>
  </div>
</body>
</html>`;

const executablePath = process.env.CHROME_PATH || undefined;
const browser = await chromium.launch({
  channel: executablePath ? undefined : 'chrome',
  executablePath,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(root, 'public/og.png'), type: 'png' });
await browser.close();
console.log('public/og.png generated (1200x630)');
