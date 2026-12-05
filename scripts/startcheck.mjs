// Prüft beim Start einer Session, ob Playwright und der Browser da sind.
// Gibt nur aus, was fehlt. Alles da: keine Ausgabe.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const fehlt = [];

try {
  const { chromium } = require('playwright');
  // In der Cloud liegt der Browser fest unter /opt/pw-browsers/chromium (wie in browser-check.mjs).
  if (!existsSync('/opt/pw-browsers/chromium') && !existsSync(chromium.executablePath())) fehlt.push('Browser für Screenshots fehlt: npx playwright install chromium');
} catch {
  fehlt.push('Playwright fehlt: im Ordner webdesign-agent «npm install» und danach «npx playwright install chromium»');
}

if (fehlt.length) console.log(fehlt.join('\n'));
