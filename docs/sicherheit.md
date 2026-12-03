# Sicherheit: Note A+

Ziel für jede Seite: Bestnote bei den öffentlichen Prüfseiten und kein offener Punkt in `node scripts/pruefen.mjs <url>`.
Lesen, bevor Header gesetzt oder eine Seite veröffentlicht wird.

## Die Noten, die zählen

| Prüfung | Ziel | Was sie misst |
|---|---|---|
| `node scripts/pruefen.mjs <url>` | A+, 0 offen | Header und CSP auf jeder Unterseite, offene Dateien, Schlüssel im Code, fremde Skripte, Code im HTML, den die CSP blockieren würde. Läuft lokal und auf der echten Adresse; dort holt es auch die Note von Mozilla Observatory. |
| securityheaders.com | A+ | die sechs Sicherheits-Header |
| Mozilla Observatory (developer.mozilla.org/observatory) | A+ | Header, CSP-Qualität, Cookies, Weiterleitung auf https |
| SSL Labs (ssllabs.com/ssltest) | A oder A+ | Verschlüsselung der Verbindung |

Das eigene Skript bewertet die CSP strenger als securityheaders.com. Die öffentlichen Noten gelten erst als erreicht,
wenn sie nach dem Deploy auf der echten Adresse nachgeprüft sind: vom Agent, falls die Prüfseiten erreichbar sind, sonst vom Inhaber im Browser.
Nie eine Note melden, die nicht gemessen wurde.

## Die Header

Vorlagen: `vorlagen/_headers` (Cloudflare) und `vorlagen/vercel.json` (Vercel).

| Header | Wert | Wozu |
|---|---|---|
| `Content-Security-Policy` | siehe unten | nur eigener Code darf laufen |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` | Browser nimmt nur noch https |
| `X-Content-Type-Options` | `nosniff` | Dateien werden nicht umgedeutet |
| `X-Frame-Options` | `DENY` | Seite lässt sich nicht in fremde Seiten einbetten |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | fremde Seiten sehen nur die Domain |
| `Permissions-Policy` | Kamera, Mikrofon, Standort usw. leer | Seite darf diese Geräte nicht ansprechen |
| `Cross-Origin-Opener-Policy` | `same-origin` | trennt die Seite von fremden Fenstern |

`preload` bei HSTS erst setzen, wenn der Inhaber zustimmt und alle Subdomains https können: Das lässt sich kaum zurücknehmen.

## Die CSP so bauen, dass A+ möglich ist

A+ gibt es nur ohne `'unsafe-inline'` und `'unsafe-eval'`. Das heisst für den Bau der Seite:

- CSS und JavaScript in eigene Dateien, nicht in `<style>` und `<script>` in der HTML-Datei.
- Keine `onclick="…"`-Attribute und keine `style="…"`-Attribute. Zustände über Klassen schalten.
- Lässt sich ein Inline-Block nicht vermeiden: seinen `sha256-…`-Hash in die CSP schreiben, nicht `'unsafe-inline'`.
- Start mit `default-src 'none'`, dann nur freigeben, was die Seite wirklich lädt (`script-src 'self'`, `style-src 'self'`, `img-src 'self' data:`, `font-src 'self'`).
- Immer dabei: `object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`.
- Fremde Skripte vermeiden. Geht es nicht anders: genaue Adresse freigeben und `integrity` am Skript setzen.
- Nach jeder Änderung an der CSP die Seite im Browser öffnen und die Konsole lesen: Eine zu strenge CSP macht die Seite kaputt, ohne dass es ein Test meldet.

## Was das Hosting von selbst einbaut

Manche Anbieter schieben erst auf der echten Adresse Code in die Seite. Lokal sieht man das nicht, darum nach jedem Deploy
`node scripts/pruefen.mjs <echte adresse>` laufen lassen: Der Browser-Test meldet es als «CSP blockiert …».

- Cloudflare Web Analytics: Cloudflare fügt ein Skript von `static.cloudflareinsights.com` ein. Eine strenge CSP blockiert es,
  die Konsole zeigt auf jeder Seite einen Fehler. Ob die Seite eine Besucher-Statistik haben soll, entscheidet der Inhaber:
  - Ja: in der CSP `script-src 'self' https://static.cloudflareinsights.com` und `connect-src 'self' https://cloudflareinsights.com`
    freigeben und die Statistik in der Datenschutzerklärung nennen. Die Note bleibt A+ (Cloudflare setzt `integrity` am Skript).
  - Nein: der Inhaber schaltet Web Analytics im Cloudflare-Dashboard aus.

## Was nie öffentlich sein darf

`/.env`, `/.git/`, `wrangler.jsonc`, `package.json`, `README.md`, `PROJEKT.md`. Das Skript ruft sie ab und meldet jede, die antwortet.
Veröffentlicht das Hosting den ganzen Repo-Ordner: Ausschlussliste führen (Cloudflare: `.assetsignore`).

## Schlüssel und bezahlte Dienste

- Kein Schlüssel im Browser-Code. Variablen mit `VITE_` oder `NEXT_PUBLIC_` sind öffentlich.
- Bezahlte APIs nur vom Server oder einer Edge-Funktion aufrufen.
- Bei jedem bezahlten Dienst ein hartes Ausgabenlimit setzen.
- Ein einmal sichtbarer Schlüssel gilt als verloren und wird ersetzt.

## Sobald die Seite mehr kann als anzeigen

Formular, Login, Datenbank, API oder Zahlung: Skill `security-audit` als gezielte Review, Funde beheben, dann erst deployen. Mindestens:

- Eingaben auf dem Server prüfen, Rate-Limit, Spam-Schutz ohne Tracking (z. B. Honeypot-Feld oder Cloudflare Turnstile).
- Rechte auf dem Server prüfen, Row Level Security an.
- Cookies mit `Secure`, `HttpOnly`, `SameSite`.
- `npm audit` ohne kritische Funde.

## Rund um die Domain (macht der Inhaber im Dashboard, der Agent erklärt die Schritte)

- «Immer HTTPS» an, TLS mindestens 1.2. Cloudflare: Domain wählen, SSL/TLS, Edge Certificates, «Always Use HTTPS» einschalten.
  Fehlt das, zieht Mozilla Observatory 20 Punkte ab («redirection») und die Note bleibt bei B+, auch wenn alle Header stimmen.
- Zwei-Faktor für GitHub, Hosting und Domain-Anbieter.
- Verschickt die Domain E-Mails: SPF, DKIM und DMARC setzen, damit niemand im Namen des Kunden Mails fälschen kann.
