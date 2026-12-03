// Prüft eine Seite vor dem Zeigen und vor dem Deploy: Sicherheit (Note), Vollprogramm, Ladezeit.
// Aufruf: node scripts/pruefen.mjs <url> [--ohne-ladezeit]
// Endet mit Fehlercode 1, sobald ein Punkt mit FEHLT gemeldet wird (dazu zählt alles, was die Note unter A+ drückt).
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
  console.error('Aufruf: node scripts/pruefen.mjs <url> [--ohne-ladezeit]');
  process.exit(2);
}
const basis = new URL(url);
const lokal = ['localhost', '127.0.0.1'].includes(basis.hostname);

let fehler = 0;
const ok = (t) => console.log(`  OK      ${t}`);
const fehlt = (t) => { fehler += 1; console.log(`  FEHLT   ${t}`); };
const hinweis = (t) => console.log(`  Hinweis ${t}`);

async function hole(pfad, opt = {}) {
  try {
    const r = await fetch(new URL(pfad, basis), { redirect: 'follow', ...opt });
    const text = opt.nurKopf ? '' : await r.text();
    return { status: r.status, headers: r.headers, text, url: r.url };
  } catch (e) {
    return { status: 0, headers: new Headers(), text: '', url: String(pfad), fehler: e.message };
  }
}

const seite = await hole('');
if (seite.status !== 200) {
  console.error(`Seite nicht erreichbar: ${url} (Status ${seite.status} ${seite.fehler ?? ''})`);
  process.exit(2);
}
const html = seite.text;
const h = seite.headers;
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')) ?? []).slice(2).find((x) => x !== undefined);
const tags = (name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
const meta = (schluessel) => {
  const t = tags('meta').find((m) => [attr(m, 'name'), attr(m, 'property')].includes(schluessel));
  return t ? attr(t, 'content') : undefined;
};
const gleicherUrsprung = (u) => { try { return new URL(u, basis).origin === basis.origin; } catch { return false; } };

// Eigenes CSS und JS einsammeln (inline und Dateien vom selben Ursprung).
const scripts = html.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) ?? [];
const inlineJs = scripts.filter((s) => !attr(s.match(/<script\b[^>]*>/i)[0], 'src') && !/type\s*=\s*["']application\/(ld\+)?json/i.test(s));
const scriptSrc = scripts.map((s) => attr(s.match(/<script\b[^>]*>/i)[0], 'src')).filter(Boolean);
const cssLinks = tags('link').filter((l) => /stylesheet/i.test(attr(l, 'rel') ?? '')).map((l) => attr(l, 'href')).filter(Boolean);
const inlineCss = (html.match(/<style\b[^>]*>[\s\S]*?<\/style>/gi) ?? []).join('\n');
let css = inlineCss;
let js = inlineJs.join('\n');
for (const u of cssLinks.filter(gleicherUrsprung)) css += `\n${(await hole(u)).text}`;
for (const u of scriptSrc.filter(gleicherUrsprung)) js += `\n${(await hole(u)).text}`;

// ---------------------------------------------------------------- Sicherheit
console.log(`\nSicherheit – ${url}`);
const csp = h.get('content-security-policy') ?? '';
const direktive = (name) => (csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) ?? '').slice(name.length).trim();
const scriptRegel = direktive('script-src') || direktive('default-src');
const styleRegel = direktive('style-src') || direktive('default-src');
const hsts = h.get('strict-transport-security') ?? '';
const hstsAlter = Number((hsts.match(/max-age=(\d+)/) ?? [])[1] ?? 0);

const sechs = [
  ['Content-Security-Policy', Boolean(csp)],
  ['Strict-Transport-Security (mind. 1 Jahr)', hstsAlter >= 31536000],
  ['X-Frame-Options oder frame-ancestors', Boolean(h.get('x-frame-options')) || /frame-ancestors/.test(csp)],
  ['X-Content-Type-Options: nosniff', (h.get('x-content-type-options') ?? '').toLowerCase() === 'nosniff'],
  ['Referrer-Policy', Boolean(h.get('referrer-policy'))],
  ['Permissions-Policy', Boolean(h.get('permissions-policy'))],
];
let vorhanden = 0;
for (const [name, da] of sechs) {
  if (da) { vorhanden += 1; ok(name); } else fehlt(name);
}
const schwach = [];
if (csp) {
  if (/'unsafe-inline'|'unsafe-eval'/.test(scriptRegel) || !scriptRegel) schwach.push("script-src erlaubt 'unsafe-inline' oder 'unsafe-eval'");
  if (/'unsafe-inline'/.test(styleRegel)) schwach.push("style-src erlaubt 'unsafe-inline'");
  if (/(^|\s)(\*|https?:)(\s|$)/.test(scriptRegel)) schwach.push('script-src erlaubt beliebige Quellen');
  if (!/object-src\s+'none'/.test(csp) && !/default-src\s+'none'/.test(csp)) schwach.push("object-src ist nicht 'none'");
  if (!/base-uri/.test(csp)) schwach.push('base-uri fehlt');
  if (!/form-action/.test(csp)) schwach.push('form-action fehlt');
  for (const s of schwach) fehlt(`CSP zu locker: ${s}`);
}
if (h.get('x-powered-by')) hinweis(`X-Powered-By verrät die Technik: ${h.get('x-powered-by')}`);
if (!h.get('cross-origin-opener-policy')) hinweis('Cross-Origin-Opener-Policy fehlt (empfohlen: same-origin)');

// Dateien, die nie öffentlich sein dürfen.
const geheim = ['/.env', '/.env.local', '/.git/config', '/.git/HEAD', '/wrangler.jsonc', '/wrangler.toml', '/package.json', '/.assetsignore', '/PROJEKT.md', '/README.md'];
const offen = [];
for (const p of geheim) {
  const r = await hole(p);
  if (r.status === 200 && r.text.length > 0 && !/<html/i.test(r.text.slice(0, 600))) offen.push(p);
}
if (offen.length) fehlt(`Öffentlich abrufbar, darf nicht sein: ${offen.join(', ')}`);
else ok('Keine internen Dateien abrufbar (.env, .git, Konfiguration, Notizen)');

// Schlüssel im Browser-Code.
const muster = [
  ['Stripe Live-Schlüssel', /sk_live_[0-9a-zA-Z]{10,}/], ['API-Schlüssel (sk-)', /\bsk-[A-Za-z0-9_-]{20,}/],
  ['AWS-Schlüssel', /AKIA[0-9A-Z]{16}/], ['Google-Schlüssel', /AIza[0-9A-Za-z_-]{35}/],
  ['GitHub-Token', /gh[pousr]_[A-Za-z0-9]{36,}/], ['Privater Schlüssel', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['Supabase service_role', /service_role/],
];
const funde = muster.filter(([, m]) => m.test(html) || m.test(js)).map(([n]) => n);
if (funde.length) fehlt(`Mögliche Schlüssel im Browser-Code: ${funde.join(', ')}`);
else ok('Keine Schlüssel im Browser-Code gefunden');

// Fremde Skripte, unsichere Adressen, Cookies.
const fremd = scriptSrc.filter((u) => !gleicherUrsprung(u));
const ohneSri = scripts.map((s) => s.match(/<script\b[^>]*>/i)[0]).filter((t) => attr(t, 'src') && !gleicherUrsprung(attr(t, 'src')) && !attr(t, 'integrity'));
if (ohneSri.length) fehlt(`Fremde Skripte ohne integrity: ${ohneSri.map((t) => attr(t, 'src')).join(', ')}`);
else ok(fremd.length ? 'Fremde Skripte haben integrity' : 'Keine fremden Skripte');
const unsicher = [...html.matchAll(/\s(?:src|href|action)\s*=\s*["']http:\/\/(?!localhost|127\.0\.0\.1)[^"']+/gi)].length;
if (unsicher) fehlt(`${unsicher} Adressen mit http:// statt https://`);
const cookies = h.getSetCookie?.() ?? [];
const schwacheCookies = cookies.filter((c) => !/;\s*secure/i.test(c) || !/;\s*httponly/i.test(c) || !/;\s*samesite/i.test(c));
if (schwacheCookies.length) fehlt(`${schwacheCookies.length} Cookies ohne Secure, HttpOnly oder SameSite`);
if (inlineJs.length && csp && !/'unsafe-inline'/.test(scriptRegel)) hinweis(`${inlineJs.length} Inline-Skripte: laufen nur mit passendem Hash in der CSP`);
if (tags('form').length) hinweis('Seite hat ein Formular: Skill security-audit als gezielte Review laufen lassen');

let note = ['F', 'F', 'E', 'D', 'C', 'B', 'A'][vorhanden];
if (vorhanden === 6 && !schwach.length && !offen.length && !funde.length && !ohneSri.length) note = 'A+';
console.log(`  Note: ${note}   (Ziel A+; gleiche sechs Header wie securityheaders.com, CSP strenger bewertet)`);
if (lokal) hinweis('Lokale Prüfung. Nach dem Deploy mit der echten Adresse wiederholen: dann fragt das Skript auch Mozilla Observatory ab.');
else {
  // Offizielle Note von Mozilla Observatory für die echte Adresse.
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
const falsch = await hole(`/gibt-es-nicht-${Date.now()}`);
if (falsch.status !== 404) fehlt(`404-Seite: unbekannte Adresse antwortet mit Status ${falsch.status} statt 404`);
else if (falsch.text.length < 300 || !/<a\b[^>]*href/i.test(falsch.text)) fehlt('404-Seite: Standardseite des Hostings statt eigener Seite mit Link zurück');
else ok('Eigene 404-Seite mit Link zurück');

const icons = tags('link').filter((l) => /icon/i.test(attr(l, 'rel') ?? ''));
const favicon = icons.find((l) => /^(shortcut )?icon$/i.test(attr(l, 'rel')));
const apple = icons.find((l) => /apple-touch-icon/i.test(attr(l, 'rel')));
if (favicon && (await hole(attr(favicon, 'href'))).status === 200) ok('Favicon'); else fehlt('Favicon (link rel="icon") fehlt oder lädt nicht');
if (apple && (await hole(attr(apple, 'href'))).status === 200) ok('Apple-Touch-Icon'); else fehlt('Apple-Touch-Icon (180×180) fehlt oder lädt nicht');

const titel = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) ?? [])[1]?.trim() ?? '';
const beschreibung = meta('description') ?? '';
if (titel.length >= 10 && titel.length <= 65) ok(`Titel (${titel.length} Zeichen)`); else fehlt(`Titel fehlt oder unpassend lang (${titel.length} Zeichen, gut sind 10–65)`);
if (beschreibung.length >= 50 && beschreibung.length <= 165) ok(`Beschreibung (${beschreibung.length} Zeichen)`); else fehlt(`Beschreibung fehlt oder unpassend lang (${beschreibung.length} Zeichen, gut sind 50–165)`);
if (attr(tags('html')[0] ?? '', 'lang')) ok('Sprache am html-Element'); else fehlt('lang am html-Element fehlt');
if (meta('viewport')) ok('Viewport für Handys'); else fehlt('meta viewport fehlt');

const ogBild = meta('og:image');
if (meta('og:title') && meta('og:description') && ogBild) {
  if (!/^https:\/\//.test(ogBild)) fehlt('Vorschaubild og:image braucht eine volle https-Adresse');
  else if (gleicherUrsprung(ogBild) && (await hole(ogBild, { nurKopf: true })).status !== 200) fehlt('Vorschaubild og:image lädt nicht');
  else ok('Vorschau beim Teilen (og:title, og:description, og:image)');
} else fehlt('Vorschau beim Teilen: og:title, og:description oder og:image fehlt (Bild 1200×630)');

const bewegt = /(animation|transition)\s*:/.test(css) || /\.animate\(|requestAnimationFrame/.test(js);
if (!bewegt) ok('Keine Bewegung, reduced-motion nicht nötig');
else if (/prefers-reduced-motion/.test(css + js)) ok('Bewegung beachtet prefers-reduced-motion');
else fehlt('Bewegung ohne prefers-reduced-motion');

const bilder = tags('img');
const altesFormat = bilder.filter((b) => /\.(jpe?g|png|gif)(\?|$)/i.test(attr(b, 'src') ?? ''));
const ohneMasse = bilder.filter((b) => !attr(b, 'width') || !attr(b, 'height'));
const ohneAlt = bilder.filter((b) => attr(b, 'alt') === undefined);
const spaet = bilder.slice(2).filter((b) => attr(b, 'loading') !== 'lazy');
if (altesFormat.length) fehlt(`${altesFormat.length} Bilder nicht als WebP oder AVIF`); else ok('Bilder als WebP, AVIF oder SVG');
if (ohneMasse.length) fehlt(`${ohneMasse.length} Bilder ohne width und height (Seite springt beim Laden)`); else ok('Bilder haben feste Masse');
if (ohneAlt.length) fehlt(`${ohneAlt.length} Bilder ohne alt`); else ok('Bilder haben alt');
if (spaet.length) fehlt(`${spaet.length} Bilder weiter unten ohne loading="lazy"`); else ok('Bilder weiter unten laden erst bei Bedarf');

const schriften = css.match(/@font-face\s*{[^}]*}/gi) ?? [];
if (/fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net/.test(html + css)) fehlt('Schriften von fremdem Server (Datenschutz): selbst hosten');
else if (schriften.some((f) => !/font-display/.test(f))) fehlt('@font-face ohne font-display');
else if (schriften.some((f) => !/woff2/.test(f))) fehlt('Schrift nicht als woff2');
else ok(schriften.length ? 'Schriften selbst gehostet, woff2, font-display' : 'Keine eigenen Schriften');

const tracker = ['googletagmanager.com', 'google-analytics.com', 'connect.facebook.net', 'hotjar.com', 'clarity.ms', 'doubleclick.net', 'tiktok.com/i18n/pixel'];
const gefunden = tracker.filter((t) => (html + js).includes(t));
if (!gefunden.length) ok('Kein Tracking, kein Cookie-Banner nötig');
else if (/cookie|consent|einwillig/i.test(html)) hinweis(`Tracking gefunden (${gefunden.join(', ')}): prüfen, dass es erst nach Einwilligung lädt`);
else fehlt(`Tracking ohne Einwilligung: ${gefunden.join(', ')}`);

const links = tags('a').map((a) => (attr(a, 'href') ?? '').toLowerCase());
if (links.some((l) => l.includes('impressum'))) ok('Link zum Impressum'); else fehlt('Link zum Impressum fehlt');
if (links.some((l) => l.includes('datenschutz'))) ok('Link zur Datenschutzerklärung'); else fehlt('Link zur Datenschutzerklärung fehlt');

for (const [pfad, name] of [['/robots.txt', 'robots.txt'], ['/sitemap.xml', 'sitemap.xml']]) {
  const r = await hole(pfad);
  if (r.status !== 200 || /<html/i.test(r.text.slice(0, 300))) hinweis(`${name} fehlt (freiwillig, 5 Minuten)`);
}
if (!tags('link').some((l) => /canonical/i.test(attr(l, 'rel') ?? ''))) hinweis('link rel="canonical" fehlt (freiwillig)');
if (tags('form').length) hinweis('Formular: von Hand testen, dass die Nachricht wirklich ankommt und der Absender eine Bestätigung sieht');

// ------------------------------------------------------------------ Ladezeit
if (!process.argv.includes('--ohne-ladezeit')) {
  console.log('\nLadezeit');
  const r = spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), 'ladezeit.mjs'), url], { encoding: 'utf8' });
  console.log((r.stdout || r.stderr).trim().split('\n').map((z) => `  ${z}`).join('\n'));
  if (r.status !== 0) fehler += 1;
}

console.log(fehler ? `\nNicht fertig: ${fehler} Punkte offen.` : '\nAlles erfüllt.');
process.exit(fehler ? 1 : 0);
