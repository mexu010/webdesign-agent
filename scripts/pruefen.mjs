// Prüft eine ganze Website vor dem Zeigen und vor dem Deploy:
// Sicherheit (Note), volles Programm auf jeder Unterseite, echter Browser, Ladezeit.
// Aufruf: node scripts/pruefen.mjs <url> [--schnell]
//   --schnell  ohne Browser und Ladezeit (nur Abrufe, ein paar Sekunden)
// Endet mit Fehlercode 1, sobald ein Punkt mit FEHLT gemeldet wird. Jeder FEHLT-Punkt wird behoben, nicht nur gemeldet.
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Hinter einem Proxy liest Nodes fetch die Proxy-Einstellung nur mit dieser Variable: einmal neu starten.
if ((process.env.HTTPS_PROXY || process.env.https_proxy) && !process.env.NODE_USE_ENV_PROXY) {
  const r = spawnSync(process.execPath, process.argv.slice(1), {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' },
  });
  process.exit(r.status ?? 1);
}

const url = process.argv[2];
if (!url) {
  console.error('Aufruf: node scripts/pruefen.mjs <url> [--schnell]');
  process.exit(2);
}
const schnell = process.argv.includes('--schnell') || process.argv.includes('--ohne-ladezeit');
const basis = new URL(url);
const lokal = ['localhost', '127.0.0.1'].includes(basis.hostname);
const hier = dirname(fileURLToPath(import.meta.url));

let fehler = 0;
const ok = (t) => console.log(`  OK      ${t}`);
const fehlt = (t) => { fehler += 1; console.log(`  FEHLT   ${t}`); };
const hinweis = (t) => console.log(`  Hinweis ${t}`);

async function hole(pfad) {
  try {
    const r = await fetch(new URL(pfad, basis), { redirect: 'follow' });
    return { status: r.status, headers: r.headers, text: await r.text() };
  } catch (e) {
    return { status: 0, headers: new Headers(), text: '', fehler: e.message };
  }
}
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')) ?? []).slice(2).find((x) => x !== undefined);
const gleicherUrsprung = (u, von = basis) => { try { return new URL(u, von).origin === basis.origin; } catch { return false; } };
const dateien = new Map();
const datei = async (u) => {
  if (!dateien.has(u)) dateien.set(u, (await hole(u)).text);
  return dateien.get(u);
};

// Eine HTML-Seite zerlegen: Tags, eigenes CSS und JS (inline und Dateien vom selben Ursprung).
async function lies(pfad) {
  const r = await hole(pfad);
  const html = r.text;
  const ort = new URL(pfad, basis);
  const tags = (name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
  const meta = (k) => {
    const t = tags('meta').find((m) => [attr(m, 'name'), attr(m, 'property')].includes(k));
    return t ? attr(t, 'content') : undefined;
  };
  const scripts = (html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) ?? []).map((s) => ({ kopf: s.match(/<script\b[^>]*>/i)[0], ganz: s }));
  const inlineJs = scripts.filter((s) => !attr(s.kopf, 'src') && !/type\s*=\s*["']application\/(ld\+)?json/i.test(s.kopf));
  const scriptSrc = scripts.map((s) => attr(s.kopf, 'src')).filter(Boolean);
  const cssLinks = tags('link').filter((l) => /stylesheet/i.test(attr(l, 'rel') ?? '')).map((l) => attr(l, 'href')).filter(Boolean);
  const styleBloecke = html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) ?? [];
  let css = styleBloecke.join('\n');
  let js = inlineJs.map((s) => s.ganz).join('\n');
  for (const u of cssLinks.filter((x) => gleicherUrsprung(x, ort))) css += `\n${await datei(new URL(u, ort).href)}`;
  for (const u of scriptSrc.filter((x) => gleicherUrsprung(x, ort))) js += `\n${await datei(new URL(u, ort).href)}`;
  return { pfad, status: r.status, headers: r.headers, html, tags, meta, scripts, inlineJs, scriptSrc, styleBloecke, css, js, ort };
}

const start = await lies(basis.pathname);
if (start.status !== 200) {
  console.error(`Seite nicht erreichbar: ${url} (Status ${start.status})`);
  process.exit(2);
}

// Unterseiten einsammeln: alle Links der Startseite, die auf dieselbe Website zeigen.
const pfade = new Set([basis.pathname]);
for (const a of start.tags('a')) {
  const href = attr(a, 'href');
  if (!href || /^(mailto:|tel:|#|javascript:)/i.test(href) || !gleicherUrsprung(href)) continue;
  const p = new URL(href, basis).pathname;
  if (/\.(pdf|jpe?g|png|webp|avif|svg|zip|mp4|ics|vcf)$/i.test(p)) continue;
  if (pfade.size < 15) pfade.add(p);
}
const seiten = [start];
for (const p of [...pfade].slice(1)) {
  const s = await lies(p);
  if (s.status === 200 && /<html/i.test(s.html)) seiten.push(s);
  else fehlt(`Link führt ins Leere: ${p} (Status ${s.status})`);
}
const nichtDa = await lies(`/gibt-es-nicht-${Date.now()}`);

// Sammelt Mängel je Prüfpunkt über alle Seiten, damit die Ausgabe kurz bleibt.
const punkte = new Map();
const melde = (punkt, seite, text) => {
  if (!punkte.has(punkt)) punkte.set(punkt, []);
  if (text) punkte.get(punkt).push(`${seite.pfad}: ${text}`);
};
const ausgeben = (liste) => {
  for (const [punkt, maengel] of liste) {
    if (!maengel.length) ok(punkt);
    else for (const m of maengel) fehlt(`${punkt} – ${m}`);
  }
};

// ---------------------------------------------------------------- Sicherheit
console.log(`\nSicherheit – ${url} (${seiten.length} Seiten)`);
const cspVon = (s) => s.headers.get('content-security-policy') ?? '';
const direktive = (csp, name) => (csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) ?? '').slice(name.length).trim();
let schlechteste = 6;
let cspSchwach = false;
for (const s of [...seiten, nichtDa]) {
  const h = s.headers;
  const csp = cspVon(s);
  const hstsAlter = Number(((h.get('strict-transport-security') ?? '').match(/max-age=(\d+)/) ?? [])[1] ?? 0);
  const sechs = [
    ['Content-Security-Policy', Boolean(csp)],
    ['Strict-Transport-Security (mind. 1 Jahr)', hstsAlter >= 31536000],
    ['X-Frame-Options oder frame-ancestors', Boolean(h.get('x-frame-options')) || /frame-ancestors/.test(csp)],
    ['X-Content-Type-Options: nosniff', (h.get('x-content-type-options') ?? '').toLowerCase() === 'nosniff'],
    ['Referrer-Policy', Boolean(h.get('referrer-policy'))],
    ['Permissions-Policy', Boolean(h.get('permissions-policy'))],
  ];
  schlechteste = Math.min(schlechteste, sechs.filter(([, da]) => da).length);
  for (const [name, da] of sechs) melde(name, s, da ? '' : 'fehlt');
  const scriptRegel = direktive(csp, 'script-src') || direktive(csp, 'default-src');
  const styleRegel = direktive(csp, 'style-src') || direktive(csp, 'default-src');
  const locker = [];
  if (csp) {
    if (/'unsafe-inline'|'unsafe-eval'/.test(scriptRegel) || !scriptRegel) locker.push("script-src erlaubt 'unsafe-inline' oder 'unsafe-eval'");
    if (/'unsafe-inline'/.test(styleRegel)) locker.push("style-src erlaubt 'unsafe-inline'");
    if (/(^|\s)(\*|https?:)(\s|$)/.test(scriptRegel)) locker.push('script-src erlaubt beliebige Quellen');
    if (!/object-src\s+'none'/.test(csp) && !/default-src\s+'none'/.test(csp)) locker.push("object-src ist nicht 'none'");
    if (!/base-uri/.test(csp)) locker.push('base-uri fehlt');
    if (!/form-action/.test(csp)) locker.push('form-action fehlt');
  }
  if (locker.length) cspSchwach = true;
  melde('CSP streng genug für A+', s, locker.join('; '));

  // Was die CSP verbietet, darf nicht im HTML stehen: der Browser blockiert es still.
  const stilAttribute = (s.html.match(/<[a-z][^>]*\sstyle\s*=\s*["']/gi) ?? []).length;
  const handler = (s.html.match(/<[a-z][^>]*\son[a-z]+\s*=\s*["']/gi) ?? []).length;
  const blockiert = [];
  if (csp && !/'unsafe-inline'/.test(styleRegel) && !/'sha256-/.test(styleRegel)) {
    if (s.styleBloecke.length) blockiert.push(`${s.styleBloecke.length} <style>-Blöcke`);
    if (stilAttribute) blockiert.push(`${stilAttribute} style-Attribute`);
  }
  if (csp && !/'unsafe-inline'/.test(scriptRegel) && !/'sha256-/.test(scriptRegel)) {
    if (s.inlineJs.length) blockiert.push(`${s.inlineJs.length} Inline-Skripte`);
    if (handler) blockiert.push(`${handler} on…-Attribute`);
  }
  melde('Nichts im HTML, was die CSP blockiert', s, blockiert.length ? `${blockiert.join(', ')} (in Dateien auslagern)` : '');

  const ohneSri = s.scripts.filter((x) => attr(x.kopf, 'src') && !gleicherUrsprung(attr(x.kopf, 'src'), s.ort) && !attr(x.kopf, 'integrity'));
  melde('Fremde Skripte nur mit integrity', s, ohneSri.map((x) => attr(x.kopf, 'src')).join(', '));
  const unsicher = [...s.html.matchAll(/\s(?:src|href|action)\s*=\s*["']http:\/\/(?!localhost|127\.0\.0\.1)[^"']+/gi)].length;
  melde('Alle Adressen mit https', s, unsicher ? `${unsicher} Adressen mit http://` : '');
  const muster = [
    ['Stripe Live-Schlüssel', /sk_live_[0-9a-zA-Z]{10,}/], ['API-Schlüssel (sk-)', /\bsk-[A-Za-z0-9_-]{20,}/],
    ['AWS-Schlüssel', /AKIA[0-9A-Z]{16}/], ['Google-Schlüssel', /AIza[0-9A-Za-z_-]{35}/],
    ['GitHub-Token', /gh[pousr]_[A-Za-z0-9]{36,}/], ['Privater Schlüssel', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
    ['Supabase service_role', /service_role/],
  ];
  melde('Keine Schlüssel im Browser-Code', s, muster.filter(([, m]) => m.test(s.html) || m.test(s.js)).map(([n]) => n).join(', '));
  const cookies = h.getSetCookie?.() ?? [];
  const schwach = cookies.filter((c) => !/;\s*secure/i.test(c) || !/;\s*httponly/i.test(c) || !/;\s*samesite/i.test(c));
  melde('Cookies mit Secure, HttpOnly, SameSite', s, schwach.length ? `${schwach.length} Cookies ohne` : '');
}
const sicherheit = [...punkte];
punkte.clear();
ausgeben(sicherheit);

const geheim = ['/.env', '/.env.local', '/.git/config', '/.git/HEAD', '/wrangler.jsonc', '/wrangler.toml', '/package.json', '/.assetsignore', '/_headers', '/PROJEKT.md', '/README.md'];
const offen = [];
for (const p of geheim) {
  const r = await hole(p);
  if (r.status === 200 && r.text.length > 0 && !/<html/i.test(r.text.slice(0, 600))) offen.push(p);
}
if (offen.length) fehlt(`Öffentlich abrufbar, darf nicht sein: ${offen.join(', ')}`);
else ok('Keine internen Dateien abrufbar (.env, .git, Konfiguration, Notizen)');
if (start.headers.get('x-powered-by')) hinweis(`X-Powered-By verrät die Technik: ${start.headers.get('x-powered-by')}`);
if (!start.headers.get('cross-origin-opener-policy')) hinweis('Cross-Origin-Opener-Policy fehlt (empfohlen: same-origin)');
if (seiten.some((s) => s.tags('form').length)) hinweis('Seite hat ein Formular: Skill security-audit als gezielte Review laufen lassen');

const sauber = sicherheit.every(([, m]) => !m.length) && !offen.length;
let note = ['F', 'F', 'E', 'D', 'C', 'B', 'A'][schlechteste];
if (schlechteste === 6 && !cspSchwach && sauber) note = 'A+';
console.log(`  Note: ${note}   (Ziel A+; gleiche sechs Header wie securityheaders.com, CSP strenger bewertet)`);
if (lokal) hinweis('Lokale Prüfung. Nach dem Deploy mit der echten Adresse wiederholen: dann fragt das Skript auch Mozilla Observatory ab.');
else {
  try {
    const r = await fetch(`https://observatory-api.mdn.mozilla.net/api/v2/scan?host=${basis.hostname}`, { method: 'POST' });
    const d = await r.json();
    if (!d.grade) hinweis(`Mozilla Observatory gab keine Note: ${d.error ?? r.status}`);
    else if (d.grade === 'A+') ok(`Mozilla Observatory: A+ (${d.score} Punkte)`);
    else fehlt(`Mozilla Observatory: Note ${d.grade} (${d.score} Punkte, ${d.tests_failed} Tests nicht bestanden). Details: ${d.details_url}`);
  } catch {
    hinweis('Mozilla Observatory nicht erreichbar: Note im Browser nachprüfen (developer.mozilla.org/observatory)');
  }
  hinweis('securityheaders.com und ssllabs.com/ssltest zusätzlich im Browser nachprüfen.');
}

// -------------------------------------------------------------- Vollprogramm
console.log('\nVollprogramm');
if (nichtDa.status !== 404) fehlt(`404-Seite: unbekannte Adresse antwortet mit Status ${nichtDa.status} statt 404`);
else if (nichtDa.html.length < 300 || !/<a\b[^>]*href/i.test(nichtDa.html)) fehlt('404-Seite: Standardseite des Hostings statt eigener Seite mit Link zurück');
else if (nichtDa.tags('link').concat(nichtDa.tags('script'), nichtDa.tags('img')).some((t) => /^(?!\/|https?:|data:|#)/.test(attr(t, 'href') ?? attr(t, 'src') ?? '/')))
  fehlt('404-Seite: Dateien ohne / am Anfang eingebunden, sie fehlen bei Adressen wie /a/b');
else ok('Eigene 404-Seite mit Link zurück');

const titel = new Map();
const beschreibungen = new Map();
for (const s of seiten) {
  const imIndex = !/noindex/i.test(s.meta('robots') ?? '');
  const icons = s.tags('link').filter((l) => /icon/i.test(attr(l, 'rel') ?? ''));
  const favicon = icons.find((l) => /^(shortcut )?icon$/i.test(attr(l, 'rel')));
  const apple = icons.find((l) => /apple-touch-icon/i.test(attr(l, 'rel')));
  melde('Favicon', s, favicon && (await hole(new URL(attr(favicon, 'href'), s.ort).href)).status === 200 ? '' : 'fehlt oder lädt nicht');
  melde('Apple-Touch-Icon', s, apple && (await hole(new URL(attr(apple, 'href'), s.ort).href)).status === 200 ? '' : 'fehlt oder lädt nicht');

  const t = (s.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) ?? [])[1]?.trim() ?? '';
  const b = s.meta('description') ?? '';
  melde('Titel (10–65 Zeichen)', s, t.length >= 10 && t.length <= 65 ? '' : `${t.length} Zeichen`);
  if (imIndex) melde('Beschreibung (50–165 Zeichen)', s, b.length >= 50 && b.length <= 165 ? '' : `${b.length} Zeichen`);
  if (t) titel.set(t, [...(titel.get(t) ?? []), s.pfad]);
  if (b) beschreibungen.set(b, [...(beschreibungen.get(b) ?? []), s.pfad]);
  melde('Sprache am html-Element', s, attr(s.tags('html')[0] ?? '', 'lang') ? '' : 'lang fehlt');
  melde('Viewport für Handys', s, s.meta('viewport') ? '' : 'meta viewport fehlt');

  if (imIndex) {
    const ogBild = s.meta('og:image');
    let og = '';
    if (!s.meta('og:title') || !s.meta('og:description') || !ogBild) og = 'og:title, og:description oder og:image fehlt (Bild 1200×630)';
    else if (!/^https:\/\//.test(ogBild)) og = 'og:image braucht eine volle https-Adresse';
    else if (gleicherUrsprung(ogBild) && (await hole(ogBild)).status !== 200) og = 'og:image lädt nicht';
    else if (lokal && (await hole(new URL(ogBild).pathname)).status !== 200) og = `og:image: Datei ${new URL(ogBild).pathname} fehlt`;
    melde('Vorschau beim Teilen', s, og);
  }

  const bewegt = /(animation|transition)\s*:/.test(s.css) || /\.animate\(|requestAnimationFrame/.test(s.js);
  melde('Bewegung beachtet prefers-reduced-motion', s, !bewegt || /prefers-reduced-motion/.test(s.css + s.js) ? '' : 'Bewegung ohne Rücksicht darauf');

  // Bilder ohne src füllt erst ein Skript (z. B. Grossansicht): sie laden beim Start nichts.
  const bilder = s.tags('img').filter((x) => attr(x, 'src'));
  const alt = bilder.filter((x) => /\.(jpe?g|png|gif)(\?|$)/i.test(attr(x, 'src')));
  const ohneMasse = bilder.filter((x) => !attr(x, 'width') || !attr(x, 'height'));
  const spaet = bilder.slice(2).filter((x) => attr(x, 'loading') !== 'lazy');
  melde('Bilder als WebP, AVIF oder SVG', s, alt.length ? `${alt.length} in altem Format` : '');
  melde('Bilder haben feste Masse', s, ohneMasse.length ? `${ohneMasse.length} ohne width und height` : '');
  melde('Bilder haben alt', s, s.tags('img').some((x) => attr(x, 'alt') === undefined) ? 'alt fehlt' : '');
  melde('Bilder weiter unten laden erst bei Bedarf', s, spaet.length ? `${spaet.length} ohne loading="lazy"` : '');

  const schriften = s.css.match(/@font-face\s*{[^}]*}/gi) ?? [];
  let schrift = '';
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net/.test(s.html + s.css)) schrift = 'Schrift von fremdem Server (Datenschutz): selbst hosten';
  else if (schriften.some((f) => !/font-display/.test(f))) schrift = '@font-face ohne font-display';
  else if (schriften.some((f) => !/woff2/.test(f))) schrift = 'Schrift nicht als woff2';
  melde('Schriften selbst gehostet, woff2, font-display', s, schrift);

  const tracker = ['googletagmanager.com', 'google-analytics.com', 'connect.facebook.net', 'hotjar.com', 'clarity.ms', 'doubleclick.net', 'tiktok.com/i18n/pixel'];
  const gefunden = tracker.filter((x) => (s.html + s.js).includes(x));
  melde('Kein Tracking ohne Einwilligung', s, gefunden.length && !/cookie|consent|einwillig/i.test(s.html) ? gefunden.join(', ') : '');

  const links = s.tags('a').map((a) => (attr(a, 'href') ?? '').toLowerCase());
  melde('Link zum Impressum', s, links.some((l) => l.includes('impressum')) || /impressum/.test(s.pfad) ? '' : 'fehlt');
  melde('Link zur Datenschutzerklärung', s, links.some((l) => l.includes('datenschutz')) || /datenschutz/.test(s.pfad) ? '' : 'fehlt');
}
ausgeben([...punkte]);
const doppelt = [...titel].filter(([, p]) => p.length > 1).map(([, p]) => p.join(' = '));
if (doppelt.length) fehlt(`Gleicher Titel auf mehreren Seiten: ${doppelt.join('; ')}`); else ok('Jede Seite hat einen eigenen Titel');
const doppeltB = [...beschreibungen].filter(([, p]) => p.length > 1).map(([, p]) => p.join(' = '));
if (doppeltB.length) fehlt(`Gleiche Beschreibung auf mehreren Seiten: ${doppeltB.join('; ')}`);

for (const [pfad, name] of [['/robots.txt', 'robots.txt'], ['/sitemap.xml', 'sitemap.xml']]) {
  const r = await hole(pfad);
  if (r.status !== 200 || /<html/i.test(r.text.slice(0, 300))) hinweis(`${name} fehlt (freiwillig, 5 Minuten)`);
}
if (!start.tags('link').some((l) => /canonical/i.test(attr(l, 'rel') ?? ''))) hinweis('link rel="canonical" fehlt (freiwillig)');
if (seiten.some((s) => s.tags('form').length)) hinweis('Formular: von Hand testen, dass die Nachricht ankommt und der Absender eine Bestätigung sieht');

// ------------------------------------------------------- Browser und Ladezeit
if (!schnell) {
  const lauf = (skript, argumente) => {
    const r = spawnSync(process.execPath, [join(hier, skript), ...argumente], { encoding: 'utf8' });
    const zeilen = (r.stdout || r.stderr).trim().split('\n');
    console.log(zeilen.map((z) => `  ${z}`).join('\n'));
    fehler += zeilen.filter((z) => /^(FEHLT|ZU VIEL)/.test(z)).length || (r.status ? 1 : 0);
  };
  console.log('\nIm Browser (Desktop und Handy)');
  lauf('browser-check.mjs', [...seiten.map((s) => new URL(s.pfad, basis).href), new URL('/a/b/gibt-es-nicht', basis).href]);
  console.log('\nLadezeit');
  lauf('ladezeit.mjs', [url]);
}

console.log(fehler ? `\nNicht fertig: ${fehler} Punkte offen. Jeden beheben und erneut prüfen.` : '\nAlles erfüllt.');
process.exit(fehler ? 1 : 0);
