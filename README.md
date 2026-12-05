# WebDesign Agent

Eine Werkbank für Claude Code: Regeln, Skills und Prüf-Skripte, mit denen Claude Websites baut,
die nicht nach KI aussehen, schnell laden und sicher sind.
Die Websites selbst liegen in eigenen Repos. Hier steht nichts über einzelne Kunden.

## Was drin ist

| Datei / Ordner | Inhalt |
|---|---|
| `CLAUDE.md` | Anweisungen für Claude. Werden automatisch geladen, wenn der Chat in diesem Repo startet. |
| `docs/website-regeln.md` | Ablauf, Inspiration, Aufbau, Abstände, Bewegung, Prüfen, Sicherheit, Domain |
| `docs/sicherheit.md` | wie eine Seite die Sicherheitsnote A+ erreicht |
| `docs/fertig-liste.md` | das volle Programm: 404-Seite, Favicon, Vorschau beim Teilen und mehr |
| `docs/PROJEKT-vorlage.md` | Vorlage für die Notizen zu einer Kundenseite |
| `.claude/skills/` | 10 Skills (Design, Logo, Sicherheit, Arbeit). Quellen in `.claude/skills/README.md` |
| `inspiration/` | Sammlung von Vorbildern, die gefallen haben |
| `scripts/pruefen.mjs` | prüft alle Unterseiten: Sicherheit mit Note, volles Programm, echter Browser, Ladezeit |
| `scripts/browser-check.mjs` | öffnet Seiten auf Desktop und Handy und meldet Fehler, Blockiertes und Überlauf |
| `scripts/vorschau.mjs` | lokale Vorschau mit Headern und 404-Seite wie beim Hosting |
| `scripts/ladezeit.mjs` | misst die Ladezeit auf einem langsamen Handy |
| `scripts/farben.mjs` | prüft den Kontrast einer Farbpalette |
| `scripts/startcheck.mjs` | meldet beim Start, ob Playwright und Browser fehlen |
| `scripts/vorbilder.mjs` | Screenshots von Vorbild-Seiten (Desktop und Handy) und ein nummeriertes Übersichtsbild |
| `vorlagen/` | fertige Sicherheits-Header für Cloudflare und Vercel |

## Was Claude damit automatisch macht

Man muss keinen Skill nennen. Bei jeder Arbeit an einer Website läuft dieser Ablauf:

| Schritt | Was passiert | Womit |
|---|---|---|
| 1 | Regeln und Notizen zur Seite lesen | `docs/website-regeln.md`, `PROJEKT.md` der Seite |
| 2 | Zuerst MotionSites, dazu echte Websites, bis 8 Vorbilder da sind. Claude wählt selbst die besten aus und entwickelt vier Ideen für den eigenen Moment der Seite | MotionSites, Browser, `inspiration/` |
| 3 | Richtung festlegen, 4 verschiedene Varianten bauen | `frontend-design`, `hallmark`, `prototype` |
| 4 | Hover, Bewegung, kleine Details | `emil-design-eng` |
| 5 | Kontrolle, Screenshots in allen Grössen | `web-design-guidelines`, `scripts/pruefen.mjs` |
| 6 | Gegen Ende, von selbst: alles prüfen und jeden Fund beheben, bis Sicherheit Note A+ und nichts mehr offen ist | `scripts/pruefen.mjs`, bei Formular/Login/API zusätzlich `security-audit` |
| 7 | Stand in `PROJEKT.md` der Seite nachführen | – |

## Installieren

Voraussetzung: Claude Code (App, Web oder Terminal) und ein GitHub-Konto.

### A. Claude Code im Web oder in der App

1. Dieses Repo in dein eigenes GitHub-Konto kopieren (Fork oder «Use this template»), privat lassen.
2. Neuen Chat in **deinem** Repo `webdesign-agent` starten.
3. Das Repo deiner Website dazunehmen (im Chat sagen: «Nimm das Repo `<name>/<seite>` dazu»).

Mehr braucht es nicht. Browser und Playwright sind dort schon vorhanden.

### B. Claude Code im Terminal

```bash
git clone https://github.com/<dein-konto>/webdesign-agent
```

```bash
cd webdesign-agent
```

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
claude --add-dir ../<ordner-deiner-website>
```

Node 22 oder neuer. Die zwei mittleren Befehle braucht es nur für Screenshots und die Ladezeit-Messung.

### C. In ein bestehendes Projekt einbauen

Wenn du kein zweites Repo willst, kopiere diese Teile in dein Projekt:

- `.claude/skills/` nach `.claude/skills/`
- die Ordner `docs/`, `scripts/` und `vorlagen/`
- die Abschnitte aus `CLAUDE.md` in deine eigene `CLAUDE.md`

Am einfachsten sagst du deinem Claude:
«Lies die README im Repo webdesign-agent und baue den WebDesign Agent nach Weg C in dieses Projekt ein.»

## Benutzen

Chat im Repo `webdesign-agent` starten, Website-Repo dazunehmen, dann normal schreiben. Beispiele:

- «Bau die Section Preise für meine Seite. Zielgruppe sind ältere Leute.»
- «Zeig mir Vorbilder für einen Kontakt-Button, der nicht nach Standard aussieht.»
- «Prüf die Seite und behebe alles.» (Gegen Ende einer Seite macht Claude das auch von selbst.)
- «Mach ein Logo für die Firma. Zeig mir zuerst Vorbilder.»

Je früher du eine Vorlage schickst (Screenshot einer Seite, die dir gefällt), desto besser wird das Ergebnis.

## An dich anpassen

- **`CLAUDE.md`**: Sprache, Farben und Arbeitsweise sind die Hausregeln des ersten Benutzers (Deutsch Schweiz, kein reines Schwarz oder Weiss, eigene Palette pro Seite,
  immer 4 Varianten). Ändere, was für dich nicht passt.
- **`PROJEKT.md`**: Für jede Website legt Claude diese Datei im Repo der Website an. Dort stehen Zielgruppe, Schrift, Farben und der Stand.
- **Skills**: höchstens 10, damit das Kontingent nicht leidet. Ein neuer kommt nur rein, wenn ein anderer rausfliegt.
- **MotionSites** ist empfohlen: Damit beginnt jede neue Seite. Verbinde den Connector in deinem eigenen Claude-Konto (claude.ai, Einstellungen, Connectors),
  er hängt am Konto und kommt nicht mit dem Repo mit. Ohne Abo bei MotionSites gibt es nur 3 freie Vorlagen. Ohne Connector sucht Claude Vorbilder
  nur auf echten Websites und sagt dir das am Anfang.

## Für Claude: so baust du den Agent in ein anderes Projekt ein (Weg C)

1. Lies `CLAUDE.md`, `docs/website-regeln.md` und `.claude/skills/README.md` in diesem Repo.
2. Prüfe im Zielprojekt, was es schon gibt: `CLAUDE.md`, `.claude/skills/`, `docs/`, `scripts/`. Überschreibe nichts, ohne zu fragen.
3. Kopiere die zehn Skill-Ordner nach `.claude/skills/`. Gibt es dort schon einen Skill mit gleichem Namen, frag den Benutzer, welcher bleibt.
4. Kopiere den Ordner `docs/`, den Ordner `scripts/` und den Ordner `vorlagen/`. Passe die Pfade an, falls das Projekt andere Ordner nutzt.
5. Hänge die Abschnitte «Zusammenarbeit», «Design», «Website-Bau: gilt automatisch» und «Kontingent schonen» an die `CLAUDE.md` des Zielprojekts an.
   Widerspricht eine bestehende Regel dort einer neuen, zeig dem Benutzer beide und lass ihn wählen.
6. Lege `PROJEKT.md` aus der Vorlage an und erfrage die Lücken (Zielgruppe, Schrift, Farben, Hosting).
7. Teste: `node scripts/vorschau.mjs <ordner der seite>` starten, dann muss `node scripts/pruefen.mjs http://localhost:4000/` eine Note und eine Liste ausgeben.
8. Melde kurz, was kopiert wurde, was schon vorhanden war und was der Benutzer noch entscheiden muss.

## Lizenzen

Die Skills stammen von Dritten und stehen unter ihren eigenen Lizenzen (siehe `.claude/skills/README.md`).
