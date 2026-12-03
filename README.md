# WebDesign Agent

Eine Werkbank für Claude Code: Regeln, Skills und Prüf-Skripte, mit denen Claude Websites baut,
die nicht nach KI aussehen, schnell laden und sicher sind.
Die Websites selbst liegen in eigenen Repos. Hier steht nichts über einzelne Kunden.

## Was drin ist

| Datei / Ordner | Inhalt |
|---|---|
| `CLAUDE.md` | Anweisungen für Claude. Werden automatisch geladen, wenn der Chat in diesem Repo startet. |
| `docs/website-regeln.md` | Ablauf, Inspiration, Aufbau, Abstände, Bewegung, Prüfen, Sicherheit, Domain |
| `docs/PROJEKT-vorlage.md` | Vorlage für die Notizen zu einer Kundenseite |
| `.claude/skills/` | 9 Skills (Design, Sicherheit, Arbeit). Quellen in `.claude/skills/README.md` |
| `inspiration/` | Sammlung von Vorbildern, die gefallen haben |
| `scripts/ladezeit.mjs` | misst die Ladezeit auf einem langsamen Handy |

## Was Claude damit automatisch macht

Man muss keinen Skill nennen. Bei jeder Arbeit an einer Website läuft dieser Ablauf:

| Schritt | Was passiert | Womit |
|---|---|---|
| 1 | Regeln und Notizen zur Seite lesen | `docs/website-regeln.md`, `PROJEKT.md` der Seite |
| 2 | Mindestens 8 echte Vorbilder sammeln und zeigen, du wählst | Browser, MotionSites (falls verbunden), `inspiration/` |
| 3 | Richtung festlegen, 3 verschiedene Varianten bauen | `frontend-design`, `hallmark`, `prototype` |
| 4 | Hover, Bewegung, kleine Details | `emil-design-eng` |
| 5 | Kontrolle, Ladezeit, Screenshots in allen Grössen | `web-design-guidelines`, `scripts/ladezeit.mjs` |
| 6 | Sicherheit vor jedem Deploy | Kurzliste, bei Formular/Login/API zusätzlich `security-audit` |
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
- `docs/website-regeln.md`, `docs/PROJEKT-vorlage.md`
- `scripts/ladezeit.mjs`
- die Abschnitte aus `CLAUDE.md` in deine eigene `CLAUDE.md`

Am einfachsten sagst du deinem Claude:
«Lies die README im Repo webdesign-agent und baue den WebDesign Agent nach Weg C in dieses Projekt ein.»

## Benutzen

Chat im Repo `webdesign-agent` starten, Website-Repo dazunehmen, dann normal schreiben. Beispiele:

- «Bau die Section Preise für meine Seite. Zielgruppe sind ältere Leute.»
- «Zeig mir Vorbilder für einen Kontakt-Button, der nicht nach Standard aussieht.»
- «Prüf die Seite vor dem Deploy.»

Je früher du eine Vorlage schickst (Screenshot einer Seite, die dir gefällt), desto besser wird das Ergebnis.

## An dich anpassen

- **`CLAUDE.md`**: Sprache, Farben und Arbeitsweise sind die Hausregeln des ersten Benutzers (Deutsch Schweiz, kein reines Schwarz oder Weiss,
  immer 3 Varianten). Ändere, was für dich nicht passt.
- **`PROJEKT.md`**: Für jede Website legt Claude diese Datei im Repo der Website an. Dort stehen Zielgruppe, Schrift, Farben und der Stand.
- **Skills**: höchstens 10, damit das Kontingent nicht leidet. Ein neuer kommt nur rein, wenn ein anderer rausfliegt.
- **MotionSites** ist freiwillig. Ohne den Connector sucht Claude Vorbilder direkt auf echten Websites.

## Für Claude: so baust du den Agent in ein anderes Projekt ein (Weg C)

1. Lies `CLAUDE.md`, `docs/website-regeln.md` und `.claude/skills/README.md` in diesem Repo.
2. Prüfe im Zielprojekt, was es schon gibt: `CLAUDE.md`, `.claude/skills/`, `docs/`, `scripts/`. Überschreibe nichts, ohne zu fragen.
3. Kopiere die neun Skill-Ordner nach `.claude/skills/`. Gibt es dort schon einen Skill mit gleichem Namen, frag den Benutzer, welcher bleibt.
4. Kopiere `docs/website-regeln.md`, `docs/PROJEKT-vorlage.md` und `scripts/ladezeit.mjs`. Passe die Pfade an, falls das Projekt andere Ordner nutzt.
5. Hänge die Abschnitte «Zusammenarbeit», «Design», «Website-Bau: gilt automatisch» und «Kontingent schonen» an die `CLAUDE.md` des Zielprojekts an.
   Widerspricht eine bestehende Regel dort einer neuen, zeig dem Benutzer beide und lass ihn wählen.
6. Lege `PROJEKT.md` aus der Vorlage an und erfrage die Lücken (Zielgruppe, Schrift, Farben, Hosting).
7. Teste: `node scripts/ladezeit.mjs <url der lokalen Seite>` muss drei Messwerte ausgeben.
8. Melde kurz, was kopiert wurde, was schon vorhanden war und was der Benutzer noch entscheiden muss.

## Lizenzen

Die Skills stammen von Dritten und stehen unter ihren eigenen Lizenzen (siehe `.claude/skills/README.md`).
