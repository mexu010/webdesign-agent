---
name: logo-maker
description: Entwirft Logos, Wortmarken, Signets und Favicons als saubere SVG-Dateien, mit Vorbildern, drei wirklich verschiedenen Konzepten und einem Probe-Blatt. Use when the user asks for a logo, Wortmarke, Signet, Markenzeichen, Favicon, App-Icon or a logo redesign.
---

# Logo-Maker

Ein Logo ist eine einzige Idee, die in 16 Pixeln noch erkennbar ist. Alles hier dient dazu, diese Idee zu finden und zu prüfen.
Die Regeln des Inhabers in `CLAUDE.md` gehen vor (Farben, immer 3 Varianten, erst Vorbilder zeigen).

## 1. Briefing

Aus `PROJEKT.md` der Seite lesen, nur Lücken erfragen:

- Name genau so, wie er geschrieben wird. Was macht die Firma in einem Satz?
- Zielgruppe. Drei Eigenschaftswörter, wie die Marke wirken soll.
- Wo erscheint das Logo zuerst: Website-Kopf, Schild, Auto, Instagram-Profilbild?
- Gibt es schon Farben, eine Schrift oder ein altes Logo?

Fertig, wenn diese vier Punkte in zwei Sätzen zusammengefasst und vom Inhaber bestätigt sind.

## 2. Vorbilder sammeln

Mindestens 8 echte Logos, bevor etwas gezeichnet wird:

- 4 aus der Branche des Kunden (damit das Logo nicht aussieht wie die Konkurrenz)
- 4 aus ganz anderen Branchen (dort kommen die frischen Ideen her)
- Quellen: echte Firmenseiten im Browser öffnen und das Logo ausschneiden, Logo-Sammlungen (z. B. logobook.com, logosystem.co), `inspiration/logos/`

Zu jedem Vorbild notieren: Art (Wortmarke, Bildmarke, Monogramm, Kombination, Emblem) und der eine Grund, warum es funktioniert.
Alle auf ein nummeriertes Blatt setzen und dem Inhaber zeigen. Er wählt 1 bis 3 Richtungen.

Vorbilder zeigen die Richtung. Formen werden nie übernommen.

## 3. Drei Konzepte

Drei verschiedene Ideen, nicht eine Idee in drei Farben. Üblich: eine reine Wortmarke, ein Zeichen mit Wort, ein Monogramm.
Jedes Konzept lässt sich in einem Satz sagen («das S ist ein Hausdach»). Geht das nicht, ist es noch keine Idee.

Zeichnen:

- Von Hand als SVG mit `viewBox`, auf einem Raster, aus einfachen Formen. Keine Bild-Generatoren für das fertige Logo
  (unscharf, nicht einzigartig, falsche Buchstaben). Sie taugen höchstens für Stimmungsbilder.
- Zuerst einfarbig in einem dunklen Ton. Funktioniert es ohne Farbe nicht, rettet Farbe es auch nicht.
- Höchstens zwei Farben, aus der Palette der Seite (`docs/website-regeln.md`, Abschnitt «Farben»). Gibt es noch keine, zuerst die Palette klären. Keine Verläufe, Schatten oder Effekte in der Grundversion.
- Striche so kräftig, dass sie bei 16 Pixeln nicht verschwinden.
- Wortmarke: eine Schrift mit freier Lizenz (z. B. OFL) wählen, Abstände von Hand ausgleichen, einen Buchstaben eigenständig machen.
  Für die Abgabe die Schrift in Pfade umwandeln, damit das Logo ohne Schriftdatei überall gleich aussieht.
- Verhalten mitdenken: Was macht das Zeichen beim Laden oder beim Hover? Eine ruhige Bewegung reicht, als Zusatz, nie als Voraussetzung.

Was nach Generator aussieht und nicht gebaut wird: Schwung-Bogen, Sechseck mit Verlauf, Funken und Sternchen, Buchstabe im Kreis ohne Idee,
Glühbirne, Zahnrad, Weltkugel, hauchdünne Linien, zwei Ideen in einem Zeichen.

## 4. Probe

Für jedes Konzept ein Probe-Blatt erzeugen und ansehen:

```bash
node .claude/skills/logo-maker/probe.mjs <logo.svg> <ausgabe.png> [name-der-firma] [zeichen.svg]
```

Das Blatt zeigt das Logo in 16, 32, 64 und 160 Pixeln, auf hellem und dunklem Grund, einfarbig, im Browser-Tab, im Website-Kopf und als App-Icon.

Ein Konzept besteht die Probe, wenn es bei 16 Pixeln erkennbar ist, einfarbig funktioniert, auf beiden Gründen lesbar ist
und neben den Logos der Konkurrenz nicht verwechselt wird. Was durchfällt, wird überarbeitet, bevor der Inhaber es sieht.

Dem Inhaber die drei Probe-Blätter zeigen, je mit dem einen Satz zur Idee und dem Vorbild, von dem die Richtung kommt.

## 5. Verfeinern

Zum gewählten Konzept drei feine Abstufungen zeigen (Strichstärke, Abstände, Farbe). Der Inhaber wählt wieder.
Sagt er «billig» oder «langweilig»: zurück zu Schritt 2 und neue Vorbilder suchen, nicht weiter am gleichen Zeichen drehen.

## 6. Abgabe

Ins Repo der Website:

| Datei | Zweck |
|---|---|
| `logo.svg` | ganzes Logo, Schrift als Pfade |
| `logo-zeichen.svg` | nur das Zeichen |
| `logo-hell.svg`, `logo-einfarbig.svg` | für dunklen Grund, für Stempel und Druck |
| `favicon.svg` | Zeichen, passt sich über `prefers-color-scheme` hell und dunkel an |
| `favicon.ico` oder `favicon-32.png` | für alte Browser |
| `apple-touch-icon.png` | 180×180, mit Grund, ohne Transparenz |
| `icon-192.png`, `icon-512.png`, `site.webmanifest` | App-Icon |
| `og.jpg` | 1200×630, Vorschau beim Teilen |
| `LOGO.md` | Farben als Hex, Schrift, kleinste Grösse, Freiraum, was man nicht tun darf |

Fertig, wenn `node scripts/pruefen.mjs <url>` Favicon, Apple-Touch-Icon und Vorschau beim Teilen mit OK meldet.

## 7. Ehrlich bleiben

Vor der Abgabe das Zeichen mit den Logos der Branche vergleichen und dem Inhaber sagen, was ähnlich sein könnte.
Das ist keine Markenprüfung. Will der Kunde das Logo als Marke eintragen, soll er vorher im Markenregister nachsehen (Schweiz: Swissreg).
