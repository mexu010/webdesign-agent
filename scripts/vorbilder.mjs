// Vorbilder sammeln: macht von jeder Adresse einen Screenshot (Desktop und Handy) und legt ein Übersichtsbild an.
// Aufruf: node scripts/vorbilder.mjs <ordner> <url> [weitere urls]
// Ergebnis: <ordner>/01-desktop.png, 01-handy.png, … und <ordner>/uebersicht.png (alle nummeriert).
// Ist die Adresse ein Bild (z. B. eine bewegte MotionSites-Vorschau), entstehen statt Desktop und Handy drei Momentaufnahmen:
// 01-desktop.png (Anfang), 01-mitte.png, 01-ende.png. So sieht man auch die Bewegung.
import { mkdirSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium, devices } from 'playwright';

const [ordner, ...urls] = process.argv.slice(2);
if (!ordner || !urls.length) { console.log('Aufruf: node scripts/vorbilder.mjs <ordner> <url> [weitere urls]'); process.exit(1); }
const ziel = resolve(ordner); mkdirSync(ziel, { recursive: true });

// In der Cloud liegt der Browser fest unter /opt/pw-browsers/chromium.
const fest = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(fest) ? { executablePath: fest } : {});
const geschafft = [];

for (const [i, url] of urls.entries()) {
  const nr = String(i + 1).padStart(2, '0');
  try {
    const ctx0 = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const p0 = await ctx0.newPage();
    const antwort = await p0.goto(url, { waitUntil: 'load', timeout: 30000 });
    if ((antwort?.headers()['content-type'] || '').startsWith('image/')) {
      for (const [art, warten] of [['desktop', 300], ['mitte', 2500], ['ende', 2500]]) {
        await p0.waitForTimeout(warten); await p0.locator('img').screenshot({ path: `${ziel}/${nr}-${art}.png` });
      }
      await ctx0.close();
    } else {
      await ctx0.close();
      for (const [art, opt] of [['desktop', { viewport: { width: 1440, height: 900 } }], ['handy', { ...devices['iPhone 14'] }]]) {
        const ctx = await browser.newContext(opt); const p = await ctx.newPage();
        await p.goto(url, { waitUntil: 'load', timeout: 30000 }); await p.waitForTimeout(2500);
        await p.screenshot({ path: `${ziel}/${nr}-${art}.png` }); await ctx.close();
      }
    }
    geschafft.push({ nr, url }); console.log(`OK      ${nr} ${url}`);
  } catch (e) { console.log(`FEHLT   ${nr} ${url}: ${e.message.split('\n')[0]}`); }
}

// Übersichtsbild: alle Desktop-Screenshots nummeriert in einem Raster
if (geschafft.length) {
  const kacheln = geschafft.map(({ nr, url }) => {
    const b64 = readFileSync(`${ziel}/${nr}-desktop.png`).toString('base64');
    return `<figure><img src="data:image/png;base64,${b64}"><figcaption><b>${nr}</b> ${new URL(url).hostname}</figcaption></figure>`;
  }).join('');
  const p = await browser.newPage({ viewport: { width: 1800, height: 900 } });
  await p.setContent(`<style>body{margin:0;padding:20px;background:#ecebe6;font:15px system-ui;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
    figure{margin:0}img{width:100%;display:block;border-radius:6px}figcaption{padding:6px 2px}b{color:#c0392b}</style>${kacheln}`);
  await p.screenshot({ path: `${ziel}/uebersicht.png`, fullPage: true });
  console.log(`Übersicht: ${ziel}/uebersicht.png`);
}
await browser.close();
