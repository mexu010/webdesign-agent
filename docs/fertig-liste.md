# Fertig-Liste: das volle Programm

Eine Seite gilt erst als fertig, wenn `node scripts/pruefen.mjs <url>` «Alles erfüllt» meldet und die Punkte «von Hand» abgehakt sind.
Lokal prüfen mit `node scripts/vorschau.mjs <ordner>`: Diese Vorschau liefert Header und 404-Seite wie das Hosting.
Das Skript prüft jede Unterseite, die von der Startseite aus verlinkt ist. Meldet es `FEHLT`, wird der Punkt behoben und neu geprüft.

## Pflicht bei jeder Seite (prüft das Skript)

| Punkt | Was verlangt ist |
|---|---|
| Eigene 404-Seite | im Stil der Seite, Status 404, mit Link zurück. Darf ruhig etwas Charakter haben. |
| Favicon und App-Icons | `favicon.svg`, Apple-Touch-Icon 180×180. Kommt aus dem Skill `logo-maker`. |
| Titel und Beschreibung | jede Unterseite eigene, Titel 10–65 Zeichen, Beschreibung 50–165 |
| Vorschau beim Teilen | `og:title`, `og:description`, eigenes Bild 1200×630 mit voller https-Adresse |
| Weniger Bewegung | jede Animation beachtet `prefers-reduced-motion` |
| Sicherheits-Header | Note A+, siehe `docs/sicherheit.md` |
| Bilder | WebP oder AVIF, feste Masse, `alt`, weiter unten `loading="lazy"` |
| Schriften | selbst gehostet, woff2, `font-display` |
| Impressum und Datenschutz | verlinkt von jeder Seite |
| Ladezeit | Hauptinhalt nach höchstens 2.5 s, nichts springt, höchstens 1500 KB |

## Pflicht, wenn es zutrifft

| Wenn die Seite … | dann |
|---|---|
| ein Formular hat | Nachricht kommt per E-Mail an, Absender sieht eine Bestätigung, Fehler werden klar erklärt, Spam-Schutz. Von Hand testen. |
| Tracking oder fremde Einbettungen hat | Einwilligung vorher, Auswahl lässt sich später ändern. Ohne Tracking kein Banner. |
| Besucher messen soll | datenschutzfreundlich und ohne Cookies (z. B. Cloudflare Web Analytics, Plausible). Nur auf Wunsch des Inhabers. |
| Inhalte nachlädt oder eine App ist | Platzhalter beim Laden, sinnvolle leere Zustände, kurze Rückmeldungen nach Aktionen |

## Freiwillig (meldet das Skript nur als Hinweis)

`robots.txt`, `sitemap.xml`, `link rel="canonical"`. Kosten fünf Minuten, schaden nie.

## Bewusst weggelassen

Strukturierte Daten, Breadcrumbs und interne Verlinkung sind Suchmaschinen-Arbeit. Die gehört nicht zu diesem Agent.

## Von Hand, weil kein Skript es sieht

- Alle Texte gelesen: keine Platzhalter, keine erfundenen Kundenstimmen oder Zahlen.
- Alle Links und Buttons geklickt, auch auf dem Handy.
- Tastatur: mit Tab durch die Seite, der Fokus ist immer sichtbar.
- Formular wirklich abgeschickt und die E-Mail gesehen.
- Nach dem Deploy: Noten auf der echten Adresse nachgeprüft (`docs/sicherheit.md`).
