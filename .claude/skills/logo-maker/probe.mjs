// Probe-Blatt für ein Logo: verschiedene Grössen, heller und dunkler Grund, einfarbig, im Einsatz.
// Aufruf: node .claude/skills/logo-maker/probe.mjs <logo.svg> <ausgabe.png> [name-der-firma] [zeichen.svg]
// Mit zeichen.svg (nur das Zeichen) werden Browser-Tab und App-Icon damit gezeigt, sonst mit dem ganzen Logo.
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const [, , eingabe, ausgabe, name = 'Firma', zeichenDatei] = process.argv;
if (!eingabe || !ausgabe) {
  console.error('Aufruf: node probe.mjs <logo.svg> <ausgabe.png> [name-der-firma] [zeichen.svg]');
  process.exit(2);
}
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const svg = readFileSync(eingabe, 'utf8');
const alsBild = (text) => `data:image/svg+xml;base64,${Buffer.from(text).toString('base64')}`;
const bild = alsBild(svg);
const zeichen = zeichenDatei ? alsBild(readFileSync(zeichenDatei, 'utf8')) : bild;
const hell = '#f7f6f2';
const dunkel = '#2a2b30';
const reihe = (grund, filter = '') => [16, 32, 64, 160].map((g) =>
  `<figure><div class="feld" style="background:${grund}"><img src="${bild}" style="height:${g}px;${filter}"></div><figcaption>${g} px</figcaption></figure>`).join('');

const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:40px;background:#e9e7e1;color:${dunkel};font:15px/1.4 system-ui,sans-serif;min-width:1200px;width:max-content;box-sizing:border-box}
h2{font-size:13px;font-weight:600;margin:28px 0 10px}h2:first-child{margin-top:0}
.reihe{display:flex;gap:16px;align-items:flex-end;margin-bottom:12px}figure{margin:0;text-align:center}figcaption{font-size:11px;margin-top:6px;opacity:.6}
.feld{display:flex;align-items:center;justify-content:center;min-width:120px;height:200px;padding:0 28px;border-radius:14px}
.tab{display:inline-flex;align-items:center;gap:8px;background:${hell};border-radius:10px 10px 0 0;padding:9px 16px;font-size:13px}
.kopf{display:flex;align-items:center;justify-content:space-between;background:${hell};border-radius:14px;padding:18px 26px}
.kopf nav{display:flex;gap:22px;font-size:14px;opacity:.7}
.icon{width:120px;height:120px;border-radius:27px;display:flex;align-items:center;justify-content:center}
.einsatz{display:flex;gap:28px;align-items:flex-end}
</style>
<h2>Heller Grund</h2><div class="reihe">${reihe(hell)}</div>
<h2>Dunkler Grund (Logo unverändert: ist es lesbar? Sonst braucht es logo-hell.svg)</h2><div class="reihe">${reihe(dunkel)}</div>
<h2>Einfarbig (automatisch eingefärbt: verschwindet etwas, braucht es eine eigene einfarbige Version)</h2>
<div class="reihe">${reihe(hell, 'filter:brightness(0)')}</div><div class="reihe">${reihe(dunkel, 'filter:brightness(0) invert(1)')}</div>
<h2>Im Einsatz</h2><div class="einsatz">
<div><div class="tab"><img src="${zeichen}" style="height:16px;max-width:16px;object-fit:contain">${name}</div></div>
<div class="icon" style="background:${hell}"><img src="${zeichen}" style="max-width:76px;max-height:76px"></div>
<div class="icon" style="background:${dunkel}"><img src="${zeichen}" style="max-width:76px;max-height:76px"></div>
<div style="flex:1"><div class="kopf"><img src="${bild}" style="height:34px"><nav><span>Leistungen</span><span>Preise</span><span>Kontakt</span></nav></div></div>
</div>`;

const fest = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(fest) ? { executablePath: fest } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 });
await page.setContent(html);
await page.screenshot({ path: ausgabe, fullPage: true });
await browser.close();
console.log(`Probe-Blatt: ${ausgabe}`);
