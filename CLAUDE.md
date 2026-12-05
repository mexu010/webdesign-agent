# WebDesign Agent – Hinweise für Agents

Dieses Repo ist die Werkbank für alle Websites des Inhabers: Regeln, Skills, Vorbilder und Prüf-Skripte.
Die Websites selbst liegen in eigenen Repos. Vor der Arbeit das Repo der Seite zur Session hinzufügen.
In diesem Repo steht nichts über einzelne Kunden: Stand und Eigenheiten einer Seite gehören in deren eigenes Repo (`PROJEKT.md`).

## Start jeder neuen Session

Die erste Antwort in einem neuen Chat beginnt so, egal was der Inhaber geschrieben hat:

1. **Werkzeuge prüfen, still.** `node scripts/startcheck.mjs` ausführen (meldet nur, was fehlt). Dann nachsehen, ob Tools von MotionSites,
   Canva und Figma verfügbar sind (Tool-Namen enthalten «MotionSites», «Canva», «Figma»; zurückgestellte Tools mit ToolSearch suchen).
   Ist alles da: nichts dazu sagen. Fehlt etwas: ganz oben ein kurzer Kasten «Bitte zuerst einrichten», pro Punkt eine Zeile, was es bringt und wie:
   - MotionSites (wichtig, Vorlagen): auf claude.ai unter Einstellungen, Connectors verbinden. Ist er verbunden, mit `my_account` das
     Kontingent prüfen: Sind die freien Vorlagen aufgebraucht, das ebenfalls in den Kasten schreiben, mit dem Link aus der Antwort.
     Suchen und die Vorschaubilder ansehen geht trotzdem, nur der fertige Prompt fehlt.
   - Figma (realitätsnahe Fotos über `generate_image`, kostet Figma-Credits): auf claude.ai unter Connectors verbinden.
   - Canva (Ersatz für Fotos, gibt erzeugte Bilder aber oft nur als kleine Vorschau heraus): auf claude.ai unter Connectors verbinden.
   - Playwright und Browser (Screenshots und Prüfungen): die Zeile aus `startcheck.mjs` wörtlich nennen.
   Connectors hängen am Claude-Konto und gelten erst in einem neuen Chat. Fehlt das Website-Repo in der Session, das auch sagen
   (`/add-dir C:\dev\<seite>` oder `--add-dir` beim Start).
2. **In drei bis vier Sätzen erklären, wie der Agent arbeitet:** Claude liest die Regeln und `PROJEKT.md`, holt Vorbilder (zuerst MotionSites),
   baut pro Section 4 verschiedene Varianten mit je einer eigenen Idee, prüft selbst und zeigt Screenshots, der Inhaber wählt.
   Gegen Ende prüft und behebt Claude alles von selbst und meldet nur, was den Inhaber braucht.
   Sagt der Inhaber «ohne Einleitung» oder «merk dir: keine Einleitung», diesen Punkt weglassen und das hier eintragen.
3. Dann erst auf die Nachricht des Inhabers eingehen.

## Zusammenarbeit

- Antworten kurz und einfach, Deutsch (Schweiz): ss statt ß, äöü verwenden. Ein Schritt nach dem anderen.
- Bei allem Sichtbaren Screenshots schicken, und zwar von der ganzen Seite.
- Varianten: immer 4, mit Screenshots. Der Inhaber wählt.
- Sagt der Inhaber «merk dir das»: sofort in diese Datei oder in `docs/website-regeln.md` eintragen.
- Nie nach Passwörtern, Schlüsseln oder Tokens im Chat fragen. Deploy läuft über `git push`.
- Repos bleiben privat. Keine Modellnamen in Commits oder Code.

## Design

- Sections nicht selbst neu erfinden (wirkt KI-haft). Nur nach konkreten Vorlagen bauen: solche, die der Inhaber gibt,
  oder echte Vorbilder, die Claude selbst sammelt und auswählt (MotionSites, echte Websites). Keine eigenen «Plakat»-Experimente
  wie riesige Typo-Listen, Laufbänder oder Farbtafeln ohne Vorlage.
- Farben: Jede Seite bekommt eine eigene Palette, die zum Kunden passt (Logo, Material, Fotos, Wirkung). Nicht aus Gewohnheit immer Rot, Anthrazit und Weiss.
  Gibt es keinen Sinn, von guten Paletten ausgehen. Drei Paletten zeigen, der Inhaber wählt. Ablauf in `docs/website-regeln.md`, Abschnitt «Farben».
- Nie reines Schwarz (#000, #111) und nie reines Weiss: ein dunkler bzw. heller Ton, leicht in Richtung der Palette getönt.
- «Sei kreativer» heisst nicht nur Design: auch an Verhalten und Funktionen denken (z. B. Leuchten, Reaktion auf die Maus), nicht bloss an andere Formen und Farben.
- Jede Seite braucht einen eigenen Moment: ein Verhalten, das aus der Welt des Kunden kommt und das man nicht von jeder Seite kennt.
  Nicht warten, bis der Inhaber «sei kreativer» sagt: Claude entwickelt solche Ideen selbst und baut sie in die Varianten ein (`docs/website-regeln.md`, Abschnitt 3).
- Keine harten Kanten. In Sections realistische Fotos statt Platzhalter: echte Fotos des Kunden, wenn vorhanden. Sonst realitätsnahe Bilder
  erzeugen, passend zur Branche und zur Palette: zuerst mit Figma (`generate_image`, liefert volle Grösse), sonst mit Canva (`generate-image`,
  oft nur als kleine Vorschau). Beides kostet Guthaben: vorher den Inhaber einmal fragen, wie viele Bilder es sein dürfen. Solche Bilder in `PROJEKT.md` als «KI-Bild, durch echtes ersetzen»
  führen und nie als Beweis einsetzen: keine erfundenen Mitarbeiter, Kunden, Referenzen oder Arbeiten des Kunden.
- Jede Kundenseite bekommt eigene Schrift, eigene Farben und eigene Buttons. Nichts von einer anderen Kundenseite übernehmen.
- Zielgruppe beachten: ältere Besucher = ruhig und einfach, jüngere = mehr Bewegung.

## Website-Bau: gilt automatisch

Der Inhaber muss Skills nicht nennen. Bei jeder Arbeit an einer Website:

1. Zuerst `docs/website-regeln.md` lesen, dann `PROJEKT.md` im Repo der Seite (Zielgruppe, Design, Stand, Offenes).
   Fehlt die Datei: aus `docs/PROJEKT-vorlage.md` anlegen und die Lücken beim Inhaber erfragen.
2. Inspiration holen, MotionSites zuerst: Hat der Inhaber keinen Screenshot geschickt, beginnt jede neue Seite und jede neue Section bei MotionSites
   (`find_designs`, `search_prompts`). Dazu echte Websites mit `node scripts/vorbilder.mjs <ordner> <urls>` (Screenshots und Übersichtsbild)
   und `inspiration/` (jede `README.md` dort lesen und die Bilder ansehen), bis mindestens 8 Vorbilder beisammen sind.
   Claude wählt selbst die vier besten Vorbilder und Ideen und baut daraus direkt die 4 Varianten. Der Inhaber entscheidet erst bei den Varianten.
   Varianten nie aus dem eigenen Kopf. Kommen keine 8 Vorbilder zusammen (Kontingent leer, Seiten blockiert), nicht trotzdem bauen:
   dem Inhaber sagen, was fehlt und warum, und ihn um ein paar Links oder Screenshots bitten, die ihm gefallen.
   Fehlen die MotionSites-Tools: nicht still weitermachen, sondern dem Inhaber in einem Satz sagen, dass der Connector fehlt und die Auswahl dadurch
   kleiner wird, dann mit echten Websites arbeiten. Genauer Ablauf in `docs/website-regeln.md`, Abschnitt 2.
3. Neue Seite oder Section: Skill `frontend-design` für die Richtung, `hallmark` für neue Seiten, `prototype` für die 4 Varianten.
   Logo, Wortmarke, Favicon oder App-Icon: Skill `logo-maker`.
4. Hover, Bewegung, kleine Details: Skill `emil-design-eng`.
5. Vor dem Zeigen: Skill `web-design-guidelines` über die geänderten Dateien, dann `node scripts/pruefen.mjs <url>` gegen die lokale Vorschau
   (`node scripts/vorschau.mjs <ordner>`), dann Screenshots. Mitten im Bau dürfen Punkte offen bleiben, die erst am Schluss kommen
   (Sicherheits-Header, 404-Seite, Impressum). Kaputtes (Fehler im Browser, Überlauf auf dem Handy) wird sofort behoben.
6. Abschluss, von selbst: Sobald eine Seite auf das Ende zugeht, den ganzen Abschluss ohne Aufforderung starten (Abschnitt «Abschluss» unten).
   Der Inhaber muss nicht danach fragen. Hat die Seite Formulare, Login, Datenbank, API oder Zahlungen: zusätzlich Skill `security-audit`
   als gezielte Review. Nie eine Note nennen, die nicht gemessen wurde.
7. Bei Widerspruch gilt diese Reihenfolge: was der Inhaber im Chat sagt, dann diese Datei, dann freigegebene Designregeln des einzelnen Projekts
   (im Repo der Seite), dann `docs/website-regeln.md`, zuletzt die Skills. Einen echten Widerspruch dem Inhaber kurz melden.
8. Nach der Arbeit `PROJEKT.md` im Repo der Seite nachführen. Die Datei darf nicht mit der Website veröffentlicht werden:
   ausserhalb des veröffentlichten Ordners ablegen oder vom Hosting ausschliessen (z. B. `.assetsignore`).

## Abschluss: prüfen heisst beheben

Eine Seite geht auf das Ende zu, wenn eines davon zutrifft: alle geplanten Sections stehen und sind freigegeben; der Inhaber spricht von
online gehen, Domain oder «fertig»; es sind nur noch Kleinigkeiten offen; eine Seite, die schon online ist, wurde geändert.
Dann läuft dieser Ablauf von selbst:

1. `node scripts/pruefen.mjs <url>` gegen die lokale Vorschau. Das Skript prüft alle Unterseiten: Sicherheit mit Note, volles Programm
   (`docs/fertig-liste.md`), echter Browser auf Desktop und Handy, Ladezeit.
2. Jeden Punkt mit `FEHLT` beheben, nicht nur melden. Danach erneut prüfen. Das wiederholen, bis «Alles erfüllt» und Note A+ dastehen.
   Dasselbe gilt für Funde aus `web-design-guidelines`, `security-audit` und für alles, was beim Arbeiten auffällt: sehen heisst beheben.
3. Nach jeder Behebung sicherstellen, dass nichts kaputtging: Screenshots vorher und nachher vergleichen, `node scripts/browser-check.mjs <urls>`.
   Eine strengere CSP macht eine Seite still kaputt, wenn noch `<style>`, `style="…"` oder Inline-Skripte im HTML stehen (`docs/sicherheit.md`).
4. Deployen, dann `node scripts/pruefen.mjs <echte adresse>` wiederholen. Dort kommt die Note von Mozilla Observatory dazu.
5. Dem Inhaber kurz melden: was behoben wurde, welche Noten gemessen wurden, Screenshot von allem, was sichtbar anders ist.

Nur diese Dinge bleiben offen und kommen als kurze Liste «braucht dich» zum Inhaber:

- Inhalte, die nur er hat (Adresse fürs Impressum, Rechtstexte, echte Fotos).
- Entscheidungen, die das Aussehen deutlich ändern. Kleine Ergänzungen im bestehenden Stil selbst machen und per Screenshot zeigen.
- Konten, Domain, DNS, 2FA und alles, was Geld kostet.

Eine Prüfung nie lockern, damit sie besteht. Stimmt eine Meldung nicht (falscher Alarm), das Skript korrigieren und dem Inhaber sagen.

## Kontingent schonen

- Höchstens 10 Skills in `.claude/skills/` (aktuell 10). Ein neuer kommt nur rein, wenn ein anderer rausfliegt.
- Einen Skill erst laden, wenn sein Schritt dran ist, nicht alle auf einmal.
- Breite Suchen und viel Lesen an einen Subagent abgeben. Befehlsausgaben kürzen (`head`, `cut`, `--jq`).
- Screenshots zur eigenen Kontrolle klein halten, gross nur für den Inhaber.
- Wird ein Chat sehr lang: dem Inhaber `/handoff` und eine neue Session vorschlagen.
