// Ladezeit einer Seite auf einem langsamen Handy messen.
// Aufruf: node scripts/ladezeit.mjs http://localhost:4000/
// Grenzen: grösstes Element sichtbar (LCP) <= 2.5 s, Springen (CLS) <= 0.1, Gewicht <= 1500 KB.
// Misst dreimal mit leerem Cache und wertet den mittleren LCP: der erste Abruf nach einer Pause
// ist oft ein Ausreisser (Verbindung muss erst aufgebaut werden). Ausreisser werden trotzdem gemeldet.
// Nennt das grösste Element, damit klar ist, was zu beheben ist, wenn die Grenze gerissen wird.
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
const LAEUFE = 3;

// In der Cloud-Umgebung liegt der Browser fest unter /opt/pw-browsers/chromium.
const fest = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(fest) ? { executablePath: fest } : {});

async function lauf() {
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
  const adressen = new Map();
  cdp.on('Network.responseReceived', (e) => adressen.set(e.requestId, e.response.url));
  cdp.on('Network.loadingFinished', (e) => {
    bytes += e.encodedDataLength;
    anfragen += 1;
    if (e.encodedDataLength > 150 * 1024) gross.push([Math.round(e.encodedDataLength / 1024), adressen.get(e.requestId) ?? '?']);
  });

  await page.addInitScript(() => {
    window.__lcp = 0;
    window.__lcpWas = '';
    window.__lcpGeladen = 0;
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        window.__lcp = e.startTime;
        window.__lcpGeladen = e.loadTime || 0;
        const el = e.element;
        const name = el ? `<${el.tagName.toLowerCase()}${el.className ? ` class="${String(el.className).slice(0, 40)}"` : ''}>` : 'unbekannt';
        window.__lcpWas = e.url ? `${name} ${e.url.split('/').slice(-2).join('/')}` : `${name} (Text)`;
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });

  const start = Date.now();
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  const geladen = Date.now() - start;
  await page.waitForTimeout(3000);
  const werte = await page.evaluate(() => ({
    lcp: window.__lcp,
    was: window.__lcpWas,
    geladenBild: window.__lcpGeladen,
    cls: window.__cls,
    schrift: Math.max(0, ...performance.getEntriesByType('resource').filter((e) => /\.woff2?(\?|$)/.test(e.name)).map((e) => e.responseEnd)),
  }));
  await context.close();
  return { ...werte, kb: Math.round(bytes / 1024), anfragen, geladen, gross };
}

const laeufe = [];
for (let i = 0; i < LAEUFE; i += 1) laeufe.push(await lauf());
await browser.close();

// LCP: der mittlere Lauf zählt. Springen und Gewicht: der schlechteste Wert zählt.
const sortiert = [...laeufe].sort((a, b) => a.lcp - b.lcp);
const mitte = sortiert[Math.floor(LAEUFE / 2)];
const langsamster = sortiert[LAEUFE - 1];
const cls = Math.max(...laeufe.map((l) => l.cls));
const schwerster = laeufe.reduce((a, b) => (b.kb > a.kb ? b : a));

const zeile = (name, wert, grenze, text) =>
  console.log(`${wert <= grenze ? 'OK  ' : 'ZU VIEL'} ${name}: ${text} (Grenze ${grenze})`);

console.log(`Seite: ${url}`);
zeile('LCP ms', Math.round(mitte.lcp), GRENZEN.lcp, `${Math.round(mitte.lcp)} ms, mittlerer von ${LAEUFE} Läufen (${laeufe.map((l) => Math.round(l.lcp)).join(', ')})`);
console.log(`  Grösstes Element: ${mitte.was}`);
// Bild längst geladen, aber erst spät als sichtbar gezählt: dann bremst nicht das Bild selbst.
if (mitte.geladenBild && mitte.lcp - mitte.geladenBild > 500) {
  console.log(`  Das Bild ist nach ${Math.round(mitte.geladenBild)} ms geladen, als sichtbar gezählt erst nach ${Math.round(mitte.lcp)} ms.`);
  if (mitte.schrift > mitte.geladenBild && Math.abs(mitte.lcp - mitte.schrift) < 400) {
    console.log(`  Die Schrift kommt erst nach ${Math.round(mitte.schrift)} ms an: Mit dem Schriftwechsel zeichnet der Browser neu und zählt das Bild erst dann.`);
    console.log('  Beheben: Schrift-Datei verkleinern (nur genutzte Gewichte und Merkmale), weniger gleichzeitig laden.');
  } else {
    console.log('  Ursache suchen: Einblend-Animation mit Verzögerung, viel Rechenzeit beim Start oder eine spät ankommende Schrift.');
  }
}
zeile('CLS', Number(cls.toFixed(3)), GRENZEN.cls, cls.toFixed(3));
zeile('Gewicht KB', schwerster.kb, GRENZEN.kb, `${schwerster.kb} KB in ${schwerster.anfragen} Anfragen`);
console.log(`Fertig geladen nach ${mitte.geladen} ms`);
for (const [k, u] of schwerster.gross.sort((a, b) => b[0] - a[0]).slice(0, 5)) console.log(`  gross: ${k} KB ${u}`);

process.exit(mitte.lcp <= GRENZEN.lcp && cls <= GRENZEN.cls && schwerster.kb <= GRENZEN.kb ? 0 : 1);
