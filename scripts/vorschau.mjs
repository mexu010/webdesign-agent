// Lokale Vorschau, die sich wie das Hosting verhält:
// eigene 404-Seite, Header aus `_headers`, /seite statt /seite.html, keine versteckten Dateien.
// Aufruf: node scripts/vorschau.mjs <ordner> [port]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const ordner = resolve(process.argv[2] ?? '.');
const port = Number(process.argv[3] ?? 4000);

const TYPEN = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

// `_headers` im Format von Cloudflare lesen: Pfadzeile, darunter eingerückte Header.
function headerRegeln() {
  const datei = join(ordner, '_headers');
  if (!existsSync(datei)) return [];
  const regeln = [];
  let aktuell = null;
  for (const roh of readFileSync(datei, 'utf8').split('\n')) {
    if (!roh.trim() || roh.trim().startsWith('#')) continue;
    if (/^\s/.test(roh) && aktuell) {
      const i = roh.indexOf(':');
      if (i > 0) aktuell.header.push([roh.slice(0, i).trim(), roh.slice(i + 1).trim()]);
    } else {
      const muster = roh.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      aktuell = { test: new RegExp(`^${muster}$`), header: [] };
      regeln.push(aktuell);
    }
  }
  return regeln;
}

// `.assetsignore`: Dateien, die das Hosting nicht ausliefert.
function ignoriert() {
  const datei = join(ordner, '.assetsignore');
  if (!existsSync(datei)) return [];
  return readFileSync(datei, 'utf8').split('\n').map((z) => z.trim()).filter(Boolean);
}

function finde(pfad) {
  const sauber = normalize(decodeURIComponent(pfad)).replace(/^(\.\.[/\\])+/, '');
  const teile = sauber.split(/[/\\]/).filter(Boolean);
  if (teile.some((t) => t.startsWith('.') && t !== '.well-known') || teile[0] === '_headers') return null;
  if (ignoriert().includes(teile[0])) return null;
  const voll = join(ordner, sauber);
  if (!voll.startsWith(ordner)) return null;
  for (const kandidat of [voll, `${voll}.html`, join(voll, 'index.html')]) {
    if (existsSync(kandidat) && statSync(kandidat).isFile()) return kandidat;
  }
  return null;
}

createServer((req, res) => {
  const pfad = new URL(req.url, 'http://x').pathname;
  let datei = finde(pfad);
  let status = 200;
  if (!datei) {
    status = 404;
    const eigene = join(ordner, '404.html');
    datei = existsSync(eigene) ? eigene : null;
  }
  for (const regel of headerRegeln()) {
    if (regel.test.test(pfad)) for (const [name, wert] of regel.header) res.setHeader(name, wert);
  }
  if (!datei) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }
  res.writeHead(status, { 'Content-Type': TYPEN[extname(datei).toLowerCase()] ?? 'application/octet-stream' });
  res.end(readFileSync(datei));
}).listen(port, () => console.log(`Vorschau: http://localhost:${port}/  (Ordner ${ordner})`));
