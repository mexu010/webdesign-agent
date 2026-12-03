// Ladezeit einer Seite auf einem langsamen Handy messen.
// Aufruf: node scripts/ladezeit.mjs http://localhost:4000/
// Grenzen: grösstes Element sichtbar (LCP) <= 2.5 s, Springen (CLS) <= 0.1, Gewicht <= 1500 KB.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const url = process.argv[2];
if (!url) {
  console.error('Aufruf: node scripts/ladezeit.mjs <url>');
  process.exit(2);
}

const GRENZEN = { lcp: 2500, cls: 0.1, kb: 1500 };

// In der Cloud-Umgebung liegt der Browser fest unter /opt/pw-browsers/chromium.
const fest = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(fest) ? { executablePath: fest } : {});
const context = await browser.newContext({ ...devices['iPhone 14'] });
const page = await context.newPage();

// Langsames 4G und schwaches Handy nachstellen.
const cdp = await context.newCDPSession(page);
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (750 * 1024) / 8,
});
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

let bytes = 0;
let anfragen = 0;
const gross = [];
cdp.on('Network.loadingFinished', (e) => {
  bytes += e.encodedDataLength;
  anfragen += 1;
});
const groessen = new Map();
cdp.on('Network.responseReceived', (e) => groessen.set(e.requestId, e.response.url));
cdp.on('Network.loadingFinished', (e) => {
  if (e.encodedDataLength > 150 * 1024) {
    gross.push([Math.round(e.encodedDataLength / 1024), groessen.get(e.requestId) ?? '?']);
  }
});

await page.addInitScript(() => {
  window.__lcp = 0;
  window.__cls = 0;
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) window.__lcp = e.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
  }).observe({ type: 'layout-shift', buffered: true });
});

const start = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
const geladen = Date.now() - start;
await page.waitForTimeout(3000);
const { lcp, cls } = await page.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls }));
await browser.close();

const kb = Math.round(bytes / 1024);
const zeile = (name, wert, grenze, text) =>
  console.log(`${wert <= grenze ? 'OK  ' : 'ZU VIEL'} ${name}: ${text} (Grenze ${grenze})`);

console.log(`Seite: ${url}`);
zeile('LCP ms', Math.round(lcp), GRENZEN.lcp, `${Math.round(lcp)} ms`);
zeile('CLS', Number(cls.toFixed(3)), GRENZEN.cls, cls.toFixed(3));
zeile('Gewicht KB', kb, GRENZEN.kb, `${kb} KB in ${anfragen} Anfragen`);
console.log(`Fertig geladen nach ${geladen} ms`);
for (const [k, u] of gross.sort((a, b) => b[0] - a[0]).slice(0, 5)) console.log(`  gross: ${k} KB ${u}`);

process.exit(lcp <= GRENZEN.lcp && cls <= GRENZEN.cls && kb <= GRENZEN.kb ? 0 : 1);
