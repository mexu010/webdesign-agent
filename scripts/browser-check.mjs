// Öffnet jede Seite in einem echten Browser (Desktop und Handy), scrollt und bewegt die Maus und meldet,
// was dabei kaputtgeht: Fehler in der Konsole, von der CSP blockierter Code, Dateien die nicht laden,
// Seiten die auf dem Handy seitlich überlaufen.
// Aufruf: node scripts/browser-check.mjs <url> [weitere urls …]
// Wichtig nach jeder Änderung an der CSP: eine zu strenge Regel macht die Seite still kaputt.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const urls = process.argv.slice(2);
if (!urls.length) {
  console.error('Aufruf: node scripts/browser-check.mjs <url> [weitere urls …]');
  process.exit(2);
}
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
const fest = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(fest) ? { executablePath: fest } : {});

const geraete = [
  ['Desktop', { viewport: { width: 1440, height: 900 } }],
  ['Handy', { ...devices['iPhone 14'] }],
];
let fehler = 0;
const gesperrt = new Set();

for (const url of urls) {
  for (const [name, optionen] of geraete) {
    const context = await browser.newContext(optionen);
    const page = await context.newPage();
    const funde = new Set();
    // «Failed to load resource» kommt unten genauer mit Adresse, darum hier auslassen.
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) funde.add(`Konsole: ${m.text().slice(0, 160)}`); });
    page.on('pageerror', (e) => funde.add(`Skriptfehler: ${String(e.message).slice(0, 160)}`));
    page.on('requestfailed', (r) => {
      const grund = r.failure()?.errorText ?? '';
      // Fremde Adresse, die das Netzwerk dieser Umgebung nicht durchlässt: kein Fehler der Seite, aber auch nicht geprüft.
      if (/ERR_TUNNEL_CONNECTION_FAILED/.test(grund) && new URL(r.url()).host !== new URL(url).host) {
        gesperrt.add(new URL(r.url()).host);
        return;
      }
      funde.add(`Lädt nicht: ${r.url().slice(0, 120)} (${grund})`);
    });
    page.on('response', (r) => { if (r.status() >= 400 && r.url() !== url) funde.add(`Status ${r.status()}: ${r.url().slice(0, 120)}`); });
    await page.addInitScript(() => {
      window.__csp = [];
      document.addEventListener('securitypolicyviolation', (e) => {
        window.__csp.push(`${e.violatedDirective} blockiert ${e.blockedURI || 'inline'}${e.sourceFile ? ` in ${e.sourceFile.split('/').pop()}:${e.lineNumber}` : ''}`);
      });
    });
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      // Einmal durch die Seite: scrollen, Maus bewegen, Tastatur. So laufen auch Effekte, die erst später starten.
      const hoehe = await page.evaluate(() => document.documentElement.scrollHeight);
      const fenster = page.viewportSize();
      for (let y = 0; y < hoehe; y += Math.round(fenster.height * 0.8)) {
        await page.evaluate((ziel) => window.scrollTo(0, ziel), y);
        await page.mouse.move(fenster.width * 0.3, fenster.height * 0.4);
        await page.mouse.move(fenster.width * 0.7, fenster.height * 0.6, { steps: 4 });
        await page.waitForTimeout(120);
      }
      await page.keyboard.press('Tab');
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(300);
      for (const v of await page.evaluate(() => window.__csp)) funde.add(`CSP: ${v}`);
      if (name === 'Handy') {
        const ueber = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (ueber > 2) funde.add(`Seite läuft auf dem Handy ${ueber}px seitlich über`);
      }
    } catch (e) {
      funde.add(`Seite lädt nicht: ${String(e.message).split('\n')[0].slice(0, 140)}`);
    }
    await context.close();
    const pfad = new URL(url).pathname;
    if (funde.size) {
      fehler += funde.size;
      for (const f of funde) console.log(`FEHLT   ${pfad} (${name}): ${f}`);
    } else {
      console.log(`OK      ${pfad} (${name}): keine Fehler, nichts blockiert`);
    }
  }
}
await browser.close();
if (gesperrt.size) {
  console.log(`Hinweis Nicht prüfbar: ${[...gesperrt].join(', ')}. Das Netzwerk dieser Umgebung lässt diese Adresse nicht durch.`);
  console.log('        Adresse für die Umgebung freigeben und erneut prüfen, oder dem Inhaber sagen, dass dieser Teil ungeprüft ist.');
}
process.exit(fehler ? 1 : 0);
