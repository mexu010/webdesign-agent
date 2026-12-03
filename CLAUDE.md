# WebDesign Agent – Hinweise für Agents

Dieses Repo ist die Werkbank für alle Websites des Inhabers: Regeln, Skills, Vorbilder und Prüf-Skripte.
Die Websites selbst liegen in eigenen Repos. Vor der Arbeit das Repo der Seite zur Session hinzufügen.
In diesem Repo steht nichts über einzelne Kunden: Stand und Eigenheiten einer Seite gehören in deren eigenes Repo (`PROJEKT.md`).

## Zusammenarbeit

- Antworten kurz und einfach, Deutsch (Schweiz): ss statt ß, äöü verwenden. Ein Schritt nach dem anderen.
- Bei allem Sichtbaren Screenshots schicken, und zwar von der ganzen Seite.
- Varianten: immer 3, mit Screenshots. Der Inhaber wählt.
- Sagt der Inhaber «merk dir das»: sofort in diese Datei oder in `docs/website-regeln.md` eintragen.
- Nie nach Passwörtern, Schlüsseln oder Tokens im Chat fragen. Deploy läuft über `git push`.
- Repos bleiben privat. Keine Modellnamen in Commits oder Code.

## Design

- Sections nicht selbst neu erfinden (wirkt KI-haft). Nur nach konkreten Vorlagen bauen, die der Inhaber gibt
  oder aus gezeigten Vorbildern auswählt (Screenshots, MotionSites-Vorlagen). Keine eigenen «Plakat»-Experimente
  wie riesige Typo-Listen, Laufbänder oder Farbtafeln ohne Vorlage.
- Farben: Jede Seite bekommt eine eigene Palette, die zum Kunden passt (Logo, Material, Fotos, Wirkung). Nicht aus Gewohnheit immer Rot, Anthrazit und Weiss.
  Gibt es keinen Sinn, von guten Paletten ausgehen. Drei Paletten zeigen, der Inhaber wählt. Ablauf in `docs/website-regeln.md`, Abschnitt «Farben».
- Nie reines Schwarz (#000, #111) und nie reines Weiss: ein dunkler bzw. heller Ton, leicht in Richtung der Palette getönt.
- «Sei kreativer» heisst nicht nur Design: auch an Verhalten und Funktionen denken (z. B. Leuchten, Reaktion auf die Maus), nicht bloss an andere Formen und Farben.
- Keine harten Kanten. In Sections realistische Fotos statt Platzhalter.
- Jede Kundenseite bekommt eigene Schrift, eigene Farben und eigene Buttons. Nichts von einer anderen Kundenseite übernehmen.
- Zielgruppe beachten: ältere Besucher = ruhig und einfach, jüngere = mehr Bewegung.

## Website-Bau: gilt automatisch

Der Inhaber muss Skills nicht nennen. Bei jeder Arbeit an einer Website:

1. Zuerst `docs/website-regeln.md` lesen, dann `PROJEKT.md` im Repo der Seite (Zielgruppe, Design, Stand, Offenes).
   Fehlt die Datei: aus `docs/PROJEKT-vorlage.md` anlegen und die Lücken beim Inhaber erfragen.
2. Inspiration holen: Hat der Inhaber keinen Screenshot geschickt, mindestens 8 echte Vorbilder sammeln (MotionSites, echte Websites im Browser,
   `inspiration/`) und dem Inhaber zeigen, bevor gebaut wird. Varianten nie aus dem eigenen Kopf. Genauer Ablauf in `docs/website-regeln.md`.
3. Neue Seite oder Section: Skill `frontend-design` für die Richtung, `hallmark` für neue Seiten, `prototype` für die 3 Varianten.
   Logo, Wortmarke, Favicon oder App-Icon: Skill `logo-maker`.
4. Hover, Bewegung, kleine Details: Skill `emil-design-eng`.
5. Vor dem Zeigen: Skill `web-design-guidelines` über die geänderten Dateien, dann `node scripts/pruefen.mjs <url>` gegen die lokale Vorschau
   (`node scripts/vorschau.mjs <ordner>`), dann Screenshots.
6. Vor jedem Deploy: `node scripts/pruefen.mjs <url>` muss «Alles erfüllt» melden, Sicherheit mit Note A+ (`docs/sicherheit.md`),
   das volle Programm nach `docs/fertig-liste.md`. Hat die Seite Formulare, Login, Datenbank, API oder Zahlungen: Skill `security-audit`
   als gezielte Review, Funde beheben, erst dann deployen. Im Abschluss melden, was gemessen wurde und was noch offen ist.
   Nie eine Note nennen, die nicht gemessen wurde.
7. Bei Widerspruch gilt diese Reihenfolge: was der Inhaber im Chat sagt, dann diese Datei, dann freigegebene Designregeln des einzelnen Projekts
   (im Repo der Seite), dann `docs/website-regeln.md`, zuletzt die Skills. Einen echten Widerspruch dem Inhaber kurz melden.
8. Nach der Arbeit `PROJEKT.md` im Repo der Seite nachführen. Die Datei darf nicht mit der Website veröffentlicht werden:
   ausserhalb des veröffentlichten Ordners ablegen oder vom Hosting ausschliessen (z. B. `.assetsignore`).

## Kontingent schonen

- Höchstens 10 Skills in `.claude/skills/` (aktuell 10). Ein neuer kommt nur rein, wenn ein anderer rausfliegt.
- Einen Skill erst laden, wenn sein Schritt dran ist, nicht alle auf einmal.
- Breite Suchen und viel Lesen an einen Subagent abgeben. Befehlsausgaben kürzen (`head`, `cut`, `--jq`).
- Screenshots zur eigenen Kontrolle klein halten, gross nur für den Inhaber.
- Wird ein Chat sehr lang: dem Inhaber `/handoff` und eine neue Session vorschlagen.
