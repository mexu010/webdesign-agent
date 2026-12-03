# Website-Regeln

Vor jedem Website-Bau lesen. Gilt für alle Kundenseiten (Liste in `docs/projekte.md`).
Die Regeln des Inhabers in `CLAUDE.md` (Vorlagen, Farben, Zielgruppe) gehen immer vor.

Quelle: zehn Instagram-Beiträge, die der Inhaber am 03.12.2026 geschickt hat, plus eigene Erfahrung aus den Projekten.
SEO und GEO sind bewusst weggelassen.

## 1. Ablauf

1. Briefing klären: Für wen ist die Seite, was soll der Besucher tun?
   Ältere Zielgruppe = ruhig und einfach, jüngere = mehr Bewegung.
2. Konkurrenz ansehen, dann eigene Richtung festlegen (Schrift, Farben, Ton). KI ersetzt keinen Geschmack:
   ohne konkrete Vorlage zuerst Vorbilder sammeln und zeigen (Abschnitt 2), nicht raten.
3. Section für Section bauen, nie alles in einem Wurf. Je Section 3 Varianten mit Screenshots, der Inhaber wählt.
4. Jede Kundenseite bekommt eigene Schrift und eigene Buttons. Nichts von einer anderen Kundenseite übernehmen.
5. Vor dem Zeigen prüfen (Abschnitt 8), vor dem Deploy Sicherheit prüfen (Abschnitt 9).

## 2. Inspiration holen (vor jeder Section, vor jedem Element)

Der Fehler bisher: Varianten aus dem eigenen Kopf gebaut. Das gibt dreimal dieselbe Idee in anderer Farbe.
Varianten kommen aus echten Vorbildern, nicht aus dem Kopf.

1. **Erst suchen, dann bauen.** Mindestens 8 echte Vorbilder für genau dieses Element sammeln, aus mindestens drei Quellen:
   - MotionSites (`search_prompts` mit einer Beschreibung, `find_designs`)
   - echte Websites: per Websuche finden, im Browser öffnen, das Element als Screenshot ausschneiden, auch im Hover-Zustand
   - Seiten aus der Branche des Kunden und aus ganz anderen Branchen (dort sind die frischen Ideen)
   - Sammlungen für Bewegung und Details, z. B. designbookmark.com/motion
   - `inspiration/` (was dem Inhaber schon gefallen hat)
2. **Bei jedem Vorbild notieren, was es besonders macht:** Form, Verhalten (Hover, Klick, Leuchten, Bewegung), Material. Nicht nur das Aussehen.
3. **Dem Inhaber zuerst die Vorbilder zeigen** (ein Bild mit allen, nummeriert), bevor etwas gebaut wird. Er wählt 1 bis 3.
4. **Drei Varianten heisst drei verschiedene Ideen.** Jede Variante geht auf ein anderes Vorbild zurück und unterscheidet sich
   im Verhalten, nicht nur in Farbe oder Form. Zu jeder Variante dazuschreiben, von welchem Vorbild sie kommt.
5. **Weiter denken als gefragt:** Ruhezustand, Hover, Klick, Handy. Was passiert, wenn man es berührt?
6. **Was dem Inhaber gefällt, aufbewahren:** Screenshot nach `inspiration/` mit einem Satz, was daran gefällt.
   Sagt der Inhaber «billig» oder «langweilig»: nicht nochmal aus dem Kopf variieren, sondern neue Vorbilder suchen.

## 3. Aufbau einer Landingpage

Reihenfolge, die in den ersten Sekunden Vertrauen aufbaut:

1. **Hero** – das Ergebnis, das der Kunde will, als Nutzen formuliert. Nicht mit Funktionen anfangen.
2. **Beweis** – Kundenstimmen, Zahlen, Logos. Nur echte, nie erfundene.
3. **Problem** – zeigen, dass man versteht, womit der Kunde kämpft und was es ihn kostet.
4. **Lösung** – 5 bis 8 Leistungen, jede mit Nutzen und Bild.
5. **So funktioniert es** – 3 bis 4 Schritte.
6. **Fragen** – die Ängste und Einwände beantworten.
7. **Abschluss** – Nutzen-Überschrift plus ein klarer Button, dann Footer mit allen Links.

## 4. Abstände und Schrift

- Eine Skala für alles: 4, 8, 16, 24, 32, 48 (auf dem 8er-Raster).
- Mit Abstand gruppieren: innerhalb einer Gruppe eng (8), zwischen Gruppen normal (16), zwischen Sections weit (32 und mehr).
- Pro Bildschirm höchstens drei Abstandswerte.
- Innenabstand richtet sich nach der Schriftgrösse (em statt fixe Pixel bei Buttons und Pills).
- Eine echte Schriftskala und ein einziger Kartenstil pro Seite. Zeilen kürzer als 80 Zeichen.

## 5. Was nach KI aussieht (vermeiden)

- Dunkel-violette Verläufe, leuchtende Statistik-Karten, «Willkommen zurück»-Banner.
- Lauter gleiche abgerundete Karten mit demselben grauen Schatten.
- Kleine Versal-Labels über jeder Überschrift, ein einzelnes farbiges Wort in der Überschrift, «→» hinter jedem Button, 01 / 02 / 03 ohne echte Reihenfolge.
- Standard-Icons auf Buttons. Jede Section blendet gleich von unten ein. Hover-Effekt auf allem.
- Unwichtiges offen herumliegen lassen: lieber einklappen und zusammengehörige Dinge gruppieren.

Stattdessen: eine Sache pro Seite darf auffallen, der Rest bleibt ruhig.

## 6. Verhalten und Bewegung

«Kreativ» heisst auch Verhalten, nicht nur Aussehen.

- Jedes klickbare Element reagiert: Hover, Gedrückt-Zustand, sichtbarer Fokus.
- Der Haupt-Button darf sich beim Hover wie ein Gewinn anfühlen (z. B. Text wechselt zum Nutzen).
- Eine grosse Bewegung in 2 bis 3 kurze Schritte teilen. Kurze Schritte wirken verspielt, eine lange Bewegung wirkt langsam.
- Was hinzugefügt wird, reist sichtbar von dort, wo es getippt wurde, dorthin, wo es bleibt.
- Auswahllisten öffnen sich beim Cursor, nicht in einer Ecke.
- Nur `transform` und `opacity` animieren. Nie von `scale(0)` starten. `prefers-reduced-motion` beachten.
- Auf Touch-Geräten gibt es kein Hover: Inhalte müssen auch per Tippen erreichbar sein.

## 7. Dunkles Design

- Kein reines Schwarz: dunkles Grau als Grund (bei uns Anthrazit `#2a2b30`).
- Höhe durch hellere Flächen zeigen, nicht durch Schatten.
- Text weicher: gebrochenes Weiss für Titel, Grau für den Rest.
- Markenfarbe im Dunkeln weniger gesättigt.
- Kontrast für Fliesstext mindestens 4.5:1.
- Alles über Farb-Variablen, keine verstreuten Hex-Werte.

## 8. Prüfen vor dem Zeigen

- Screenshots der ganzen Seite in 1515×800, 1920×1080, 2560×1440, 1440×900, 1366×650, 1280×720 und iPhone 14.
- Skill `web-design-guidelines` über die geänderten Dateien (Fokus, Formulare, Bilder, Barrierefreiheit).
- Lange Namen, leere Felder und sehr kurze Texte ausprobieren: nichts darf umbrechen oder überlaufen.
- Nichts springt beim Laden (Bilder mit festen Massen, Schrift mit `font-display: swap`).
- Ladezeit messen: `node scripts/ladezeit.mjs <url>` (langsames Handy, langsames 4G). Grenzen: grösstes Element sichtbar
  nach höchstens 2.5 s, kein Springen (CLS höchstens 0.1), erste Ansicht höchstens 1500 KB. Wird eine Grenze gerissen: beheben, dann zeigen.
  Übliche Ursachen: Hero-Bild zu gross oder nicht vorgeladen, Bilder unter dem ersten Bildschirm ohne `loading="lazy"`, zu viele Schriften.

## 9. Sicherheit vor jedem Deploy

Kurzliste für jede Seite, auch für rein statische:

- Keine Schlüssel im Browser-Code. Build-Ausgabe nach `sk-`, `sk_live`, `key`, `secret`, `token` durchsuchen.
- Variablen mit `VITE_` oder `NEXT_PUBLIC_` landen im Browser: dort nie etwas Geheimes.
- `https://domain/.env` und `/.git/config` müssen 404 geben. Bots testen das ständig.
- Bezahlte APIs nur vom Server oder einer Edge-Funktion aufrufen, nie aus dem Browser.
- Bei jedem bezahlten Dienst ein hartes Ausgabenlimit setzen, nicht nur eine Warnung.
- Ein einmal sichtbarer Schlüssel gilt als verloren: sofort ersetzen.
- Security-Header setzen: CSP, `frame-ancestors`, `X-Content-Type-Options`, `Referrer-Policy`, HSTS.
- Formulare: Prüfung auf dem Server, Rate-Limit, Spam-Schutz. Eingaben nie ungeprüft ausgeben (XSS) oder in Abfragen bauen (SQL-Injection).
- Login und Daten: Rechte auf dem Server prüfen, Row Level Security an, Cookies mit `HttpOnly`, `Secure`, `SameSite`, Tokens laufen ab.
- Datei-Uploads: Typ und Grösse prüfen, nie im Web-Ordner ausführbar ablegen.
- Abhängigkeiten: `npm audit` ohne kritische Funde.
- Konten des Inhabers (GitHub, Cloudflare, Vercel, Supabase): Zwei-Faktor an.
- Datenschutz: Impressum und Datenschutzerklärung vorhanden, Schriften selbst gehostet, kein Tracking ohne Einwilligung.

Sobald eine Seite Formulare, Login, Datenbank, API oder Zahlungen hat: zusätzlich den Skill `security-audit`
als gezielte Review laufen lassen und die Funde beheben, bevor deployt wird. Was geprüft wurde, im Repo der jeweiligen Seite festhalten.

## 10. Domain

- Die App auf eine Subdomain (`app.domain`), die Website auf die Hauptdomain.
- E-Mail getrennt: eine Subdomain für System-Mails, eine für Newsletter. So schadet ein Spam-Problem nicht der Hauptdomain.
- DNS bei Cloudflare.
