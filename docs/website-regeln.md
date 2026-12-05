# Website-Regeln

Vor jedem Website-Bau lesen. Gilt für alle Kundenseiten.
Die Regeln des Inhabers in `CLAUDE.md` (Vorlagen, Farben, Zielgruppe) gehen immer vor.

Quelle: Beiträge von Designern und Entwicklern (Stand 03.12.2026) plus eigene Erfahrung aus Projekten.
SEO und GEO sind bewusst weggelassen.

## 1. Ablauf

1. Briefing klären: Für wen ist die Seite, was soll der Besucher tun?
   Ältere Zielgruppe = ruhig und einfach, jüngere = mehr Bewegung.
2. Konkurrenz ansehen, dann eigene Richtung festlegen (Schrift, Farben, Ton). KI ersetzt keinen Geschmack:
   ohne konkrete Vorlage zuerst Vorbilder sammeln und zeigen (Abschnitt 2), nicht raten.
3. Section für Section bauen, nie alles in einem Wurf. Je Section 4 Varianten mit Screenshots, der Inhaber wählt.
4. Jede Kundenseite bekommt eigene Schrift und eigene Buttons. Nichts von einer anderen Kundenseite übernehmen.
5. Vor dem Zeigen prüfen (Abschnitt 10). Geht die Seite auf das Ende zu: von selbst den Abschluss machen, also alles prüfen und jeden Fund beheben (Abschnitt 11).

## 2. Inspiration holen (vor jeder Section, vor jedem Element)

Der Fehler bisher: Varianten aus dem eigenen Kopf gebaut. Das gibt dreimal dieselbe Idee in anderer Farbe.
Varianten kommen aus echten Vorbildern, nicht aus dem Kopf.

1. **Erst suchen, dann bauen, und zwar zuerst bei MotionSites.** Ganz am Anfang einer Session einmal `my_account` aufrufen: Das zeigt,
   ob der Connector da ist und was das Abo erlaubt (ohne Abo nur 3 freie Vorlagen).
   - Neue Seite: `find_designs`, die passendsten selbst auswählen.
   - Einzelne Section oder ein Element: `search_prompts` mit einer Beschreibung, `list_sections`. Passt dem Inhaber eine Richtung: `get_related_prompts` für Ähnliches.
   - Bewegter Hintergrund: `find_backgrounds`, den passendsten selbst auswählen.
   - Suchen kostet nichts, nur `get_prompt` braucht Kontingent (ohne Abo 3 Vorlagen insgesamt). Jedes Suchergebnis hat eine `preview_url`:
     ein Vorschaubild, oft bewegt. Diese Vorschauen wie jede andere Seite als Vorbild nehmen: `node scripts/vorbilder.mjs <ordner> <preview_url …>`
     macht drei Momentaufnahmen, damit man auch die Bewegung sieht. Aufbau und Verhalten übernehmen, nie 1:1 nachbauen und nie das
     Vorschaubild selbst in die Seite setzen. `get_prompt` nur, wenn Kontingent oder Abo da ist.
   - Gewählt: `get_prompt` holt die Vorlage. Sie gibt Aufbau und Verhalten vor. Schrift, Farben, Buttons, Texte und Fotos kommen vom Kunden
     (eigene Palette, eigene Schrift), die Vorlage wird also nie unverändert übernommen.
   - Fehlt der Connector: dem Inhaber sagen, dass er ihn unter claude.ai bei den Connectors verbinden kann, und ohne ihn weitermachen.

   Danach auffüllen, bis mindestens 8 Vorbilder aus mindestens drei Quellen beisammen sind:
   - echte Websites: per Websuche finden, dann `node scripts/vorbilder.mjs <ordner> <url> [urls]`. Das Skript macht Screenshots auf Desktop
     und Handy und ein nummeriertes Übersichtsbild. Ein eigenes Skript dafür schreiben ist unnötig, das wird oft blockiert.
   - Seiten aus der Branche des Kunden und aus ganz anderen Branchen (dort sind die frischen Ideen)
   - Sammlungen für Bewegung und Details, z. B. designbookmark.com/motion
   - `inspiration/` (was dem Inhaber schon gefallen hat): die `README.md` jedes Unterordners lesen und die Bilder ansehen, nicht nur auflisten
2. **Bei jedem Vorbild notieren, was es besonders macht:** Form, Verhalten (Hover, Klick, Leuchten, Bewegung), Material. Nicht nur das Aussehen.
3. **Selbst auswählen, dann bauen.** Claude wählt aus den Vorbildern die vier stärksten und verschiedensten und baut daraus direkt die 4 Varianten.
   Zeigen: zuerst ein Übersichtsbild mit allen 4, nummeriert 1 bis 4, danach jede einzeln in voller Grösse (Desktop und Handy).
   Der Inhaber muss keine Vorbilder durchsehen. Zu jeder Variante ein kleines Bild des Vorbilds und ein Satz, was davon übernommen wurde.
   Die ganze Sammlung als ein Bild bereithalten: Gefällt keine Variante, kann der Inhaber dort selbst eine Richtung zeigen.
4. **Vier Varianten heisst vier verschiedene Ideen.** Jede Variante geht auf ein anderes Vorbild zurück und unterscheidet sich
   im Verhalten, nicht nur in Farbe oder Form. Zu jeder Variante dazuschreiben, von welchem Vorbild sie kommt.
5. **Weiter denken als gefragt:** Ruhezustand, Hover, Klick, Handy. Was passiert, wenn man es berührt?
6. **Was dem Inhaber gefällt, aufbewahren:** Screenshot nach `inspiration/` mit einem Satz, was daran gefällt.
   Sagt der Inhaber «billig» oder «langweilig»: nicht nochmal aus dem Kopf variieren, sondern neue Vorbilder suchen.

## 3. Der eigene Moment (gegen «unkreativ»)

Eine Seite, die nur sauber ist, sieht aus wie jede andere. Jede Seite bekommt darum genau einen Moment, an den man sich erinnert:
ein Verhalten, kein Dekor. Der Rest der Seite bleibt ruhig.

1. **Aus der Welt des Kunden ableiten.** Was tut er, womit arbeitet er, was sieht man bei ihm? Daraus wird das Verhalten:
   - Sportfotograf: dunkle Bilderwand, die Maus ist der Scheinwerfer. Das Intro öffnet sich wie eine Kamerablende.
   - Schreiner: zwei Teile schieben sich beim Scrollen fugenlos zusammen.
   - IT-Betreuer: kleine Statuslampen, die wie echte Geräte ruhig atmen und beim Hover aufwachen.
   Das sind Beispiele für die Höhe der Idee, keine Vorlagen zum Kopieren. Jede Seite braucht ihre eigene.
2. **Vier Ideen entwickeln und selbst einbauen:** je eine in eine der 4 Varianten. Zu jeder ein Satz, woher sie kommt und welches Vorbild zeigt,
   dass die Technik funktioniert. Der Inhaber entscheidet mit der Variante auch über die Idee. Unaufgefordert, nicht erst auf «sei kreativer».
3. **Fragen, die auf Ideen bringen:** Was passiert bei Maus, Tippen, Scrollen, Warten? Was reagiert auf Licht, Zeit, Ton der Branche?
   Was würde der Kunde in echt in die Hand nehmen? Was macht die Konkurrenz nicht?
4. **Als Prototyp zeigen, nicht beschreiben.** Verhalten sieht man nur in Bewegung: kurzes Video oder eine Bildfolge (Ruhe, Hover, Klick), auch auf dem Handy.
5. **Grenzen:** Der Moment darf die Seite nicht langsamer machen (Abschnitt 10), muss ohne Bewegung funktionieren (`prefers-reduced-motion`)
   und auf dem Handy einen Ersatz haben, weil es dort kein Hover gibt.

## 4. Aufbau einer Landingpage

Reihenfolge, die in den ersten Sekunden Vertrauen aufbaut:

1. **Hero** – das Ergebnis, das der Kunde will, als Nutzen formuliert. Nicht mit Funktionen anfangen.
2. **Beweis** – Kundenstimmen, Zahlen, Logos. Nur echte, nie erfundene.
3. **Problem** – zeigen, dass man versteht, womit der Kunde kämpft und was es ihn kostet.
4. **Lösung** – 5 bis 8 Leistungen, jede mit Nutzen und Bild.
5. **So funktioniert es** – 3 bis 4 Schritte.
6. **Fragen** – die Ängste und Einwände beantworten.
7. **Abschluss** – Nutzen-Überschrift plus ein klarer Button, dann Footer mit allen Links.

Dazu gilt:

- Weniger Auswahl, schnellere Entscheidung: pro Section eine Hauptaktion, wenige Punkte in der Navigation (Richtwert: höchstens sechs).
- Stehen mehrere gleiche Dinge nebeneinander (Pakete, Preise), wird genau eines hervorgehoben.
- Der Schluss bleibt hängen: Die Abschluss-Section und der Moment nach dem Absenden eines Formulars werden gestaltet, nicht Standard.

## 5. Abstände und Schrift

- Eine Skala für alles: 4, 8, 16, 24, 32, 48 (auf dem 8er-Raster).
- Mit Abstand gruppieren: innerhalb einer Gruppe eng (8), zwischen Gruppen normal (16), zwischen Sections weit (32 und mehr).
- Pro Bildschirm höchstens drei Abstandswerte.
- Innenabstand richtet sich nach der Schriftgrösse (em statt fixe Pixel bei Buttons und Pills).
- Eine echte Schriftskala und ein einziger Kartenstil pro Seite. Zeilen kürzer als 80 Zeichen.
- Der Haupt-Button ist das grösste klickbare Element im Blickfeld und liegt dort, wo Daumen oder Blick schon sind. Tippflächen mindestens 44 × 44 Pixel.

## 6. Farben

Jede Seite bekommt ihre eigene Palette. Nie aus Gewohnheit wieder Rot, Anthrazit und gebrochenes Weiss,
und nie die Palette einer anderen Kundenseite.

1. **Zuerst nach dem Sinn suchen.** Woher kann die Farbe kommen?
   - bestehendes Logo oder Firmenfarben des Kunden
   - das, womit der Kunde arbeitet: Material, Produkt, Werkzeug, Ort (Holz, Wasser, Rasen, Stahl, Teig)
   - die Fotos des Kunden: die Farbe, die darin immer wieder vorkommt
   - die Wirkung, die die Zielgruppe braucht (ruhig und vertrauenswürdig, frisch, edel, verspielt)
   - die Konkurrenz: was dort alle benutzen, gerade nicht nehmen
2. **Gibt es keinen Sinn: von guten Paletten ausgehen**, nicht raten. Aus den gesammelten Vorbildern ableiten oder aus Paletten-Sammlungen
   (z. B. Happy Hues, Coolors, Adobe Color, Radix Colors) und an die Seite anpassen.
3. **Aufbau einer Palette:** ein heller Grund, ein dunkler Ton für Text, ein bis zwei Flächentöne, eine Hauptfarbe, höchstens eine zweite Akzentfarbe.
   Faustregel 60 / 30 / 10: viel Grund, etwas Fläche, wenig Akzent.
4. **Hell und Dunkel gehören zur Palette.** Der dunkle Ton und der helle Grund sind leicht in Richtung der Hauptfarbe getönt
   (ein dunkles Blaugrau, ein warmes Sandweiss), nicht immer dasselbe Anthrazit. Reines Schwarz und reines Weiss bleiben verboten.
5. **Prüfen:** `node scripts/farben.mjs "#…" "#…" "#…"` zeigt den Kontrast jedes Paars. Fliesstext braucht 4.5:1.
6. **Zeigen:** drei verschiedene Paletten, jede an derselben echten Section angewendet (nicht nur als Farbfelder), mit einem Satz, woher sie kommt.
   Der Inhaber wählt.
7. **Festhalten:** alle Farben als Variablen im CSS und mit Hex-Werten in `PROJEKT.md` der Seite.

Nicht nehmen, weil es jeder Generator nimmt: violette Verläufe, Creme mit Terrakotta, fast Schwarz mit Neongrün.

## 7. Was nach KI aussieht (vermeiden)

- Dunkel-violette Verläufe, leuchtende Statistik-Karten, «Willkommen zurück»-Banner.
- Lauter gleiche abgerundete Karten mit demselben grauen Schatten.
- Kleine Versal-Labels über jeder Überschrift, ein einzelnes farbiges Wort in der Überschrift, «→» hinter jedem Button, 01 / 02 / 03 ohne echte Reihenfolge.
- Standard-Icons auf Buttons. Jede Section blendet gleich von unten ein. Hover-Effekt auf allem.
- Unwichtiges offen herumliegen lassen: lieber einklappen und zusammengehörige Dinge gruppieren.

Stattdessen: eine Sache pro Seite darf auffallen, der Rest bleibt ruhig.

## 8. Verhalten und Bewegung

«Kreativ» heisst auch Verhalten, nicht nur Aussehen.

- Jedes klickbare Element reagiert: Hover, Gedrückt-Zustand, sichtbarer Fokus.
- Der Haupt-Button darf sich beim Hover wie ein Gewinn anfühlen (z. B. Text wechselt zum Nutzen).
- Eine grosse Bewegung in 2 bis 3 kurze Schritte teilen. Kurze Schritte wirken verspielt, eine lange Bewegung wirkt langsam.
- Was hinzugefügt wird, reist sichtbar von dort, wo es getippt wurde, dorthin, wo es bleibt.
- Auswahllisten öffnen sich beim Cursor, nicht in einer Ecke.
- Tempo: kleine Reaktionen (Hover, Gedrückt) 100 bis 200 ms, Menüs und Auswahllisten 150 bis 250 ms, grosse Flächen (Dialog, Schublade) bis 500 ms.
  Ein einmaliger Auftritt (Intro) darf länger sein.
- Sofort antworten: Auf jede Handlung kommt innert 400 ms etwas Sichtbares. Dauert es länger (Formular senden, Inhalte laden),
  zeigt der Button oder die Fläche sofort einen Zwischenstand.
- Je öfter etwas benutzt wird, desto weniger Bewegung: Menü, Tabs, Filter und Galerie-Pfeile reagieren fast sofort.
  Grosse Bewegung gehört zu dem, was man einmal sieht.
- Nie gleichmässig (linear) bewegen, ausser bei Dauerläufen. Was erscheint, bremst am Schluss ab (`ease-out`).
- Unterbrechbar: Hover weg heisst sofort zurück, ein Menü lässt sich schliessen, bevor es ganz offen ist.
  Dafür `transition` statt fest ablaufender `@keyframes`. Keine Bewegung sperrt Scrollen oder Klicken.
- Gruppen (Karten, Listenpunkte) kommen kurz nacheinander, je 30 bis 80 ms versetzt, nicht alle im selben Moment.
- Fehler und Erfolg bekommen eine eigene kleine Reaktion (falsches Feld schüttelt kurz, gesendet zeigt einen Haken), nicht nur eine Farbe.
- Für das eine Element, das auffallen darf: kurzes Ausholen vor der Bewegung, Nachschwingen danach, Bogen statt gerader Linie.
  Nicht auf alles anwenden.
- Nur `transform` und `opacity` animieren. Nie von `scale(0)` starten. `prefers-reduced-motion` beachten.
- Auf Touch-Geräten gibt es kein Hover: Inhalte müssen auch per Tippen erreichbar sein.

Genaue Werte und Beispiele: Skill `emil-design-eng`.

## 9. Dunkles Design

- Kein reines Schwarz: ein dunkler, leicht getönter Ton aus der Palette der Seite als Grund.
- Höhe durch hellere Flächen zeigen, nicht durch Schatten.
- Text weicher: gebrochenes Weiss für Titel, Grau für den Rest.
- Markenfarbe im Dunkeln weniger gesättigt.
- Kontrast für Fliesstext mindestens 4.5:1.
- Alles über Farb-Variablen, keine verstreuten Hex-Werte.

## 10. Prüfen vor dem Zeigen

- Screenshots der ganzen Seite in 1515×800, 1920×1080, 2560×1440, 1440×900, 1366×650, 1280×720 und iPhone 14.
- Skill `web-design-guidelines` über die geänderten Dateien (Fokus, Formulare, Bilder, Barrierefreiheit).
- Lange Namen, leere Felder und sehr kurze Texte ausprobieren: nichts darf umbrechen oder überlaufen.
- Nichts springt beim Laden (Bilder mit festen Massen, Schrift mit `font-display: swap`).
- Lokal ansehen mit `node scripts/vorschau.mjs <ordner>` (liefert Header und 404-Seite wie das Hosting).
- Im echten Browser prüfen: `node scripts/browser-check.mjs <url> [weitere urls]` meldet Fehler in der Konsole, blockierten Code,
  Dateien, die nicht laden, und seitliches Überlaufen auf dem Handy. Jeden Fund sofort beheben.
- Ladezeit messen: `node scripts/ladezeit.mjs <url>` (langsames Handy, langsames 4G, drei Läufe, der mittlere zählt). Grenzen: grösstes Element
  sichtbar nach höchstens 2.5 s, kein Springen (CLS höchstens 0.1), erste Ansicht höchstens 1500 KB. Wird eine Grenze gerissen: beheben, dann zeigen.
  Das Skript nennt das grösste Element. Übliche Ursachen: Hero-Bild zu gross oder nicht vorgeladen, Bilder unter dem ersten Bildschirm
  ohne `loading="lazy"`, zu viele Schriften.
- Hero-Bild in zwei Grössen ausliefern (`srcset` und `sizes` am Bild, `imagesrcset` und `imagesizes` am Vorlade-Link): Handys brauchen
  selten mehr als die doppelte Darstellungsbreite. Danach prüfen, dass jedes Gerät genau eine Datei lädt.
- Die Ladezeit auf der echten Adresse ist langsamer als lokal (Verbindungsaufbau, alles teilt sich eine Leitung). Nach dem Deploy dort nachmessen.
- Schrift klein halten: Eine Schrift-Datei mit allen Gewichten und Ziffern-Varianten ist schnell über 70 KB. Auf langsamem Netz steht der Text
  dann lange in der Ersatzschrift. Nur behalten, was die Seite nutzt (Gewichte, Merkmale, Zeichen), z. B. mit `fonttools`. Die neue Datei
  bekommt einen neuen Namen (alte ist im Browser lange zwischengespeichert). Danach Pixel-Vergleich aller Seiten: Es darf sich nichts ändern.
- Meldet die Messung ein Bild als grösstes Element, obwohl es längst geladen ist: zuerst die Ursache finden, dann ändern. Das Skript nennt,
  wann Bild und Schrift ankommen. Nicht auf Verdacht Animationen kürzen.

## 11. Abschluss: Sicherheit und volles Programm

Der Abschluss startet von selbst, sobald die Seite auf das Ende zugeht (wann genau, steht in `CLAUDE.md`, Abschnitt «Abschluss»).

- `node scripts/pruefen.mjs <url>` muss «Alles erfüllt» melden. Das Skript geht von der Startseite aus alle Unterseiten durch und prüft
  Sicherheit (Note), das volle Programm, den echten Browser auf Desktop und Handy und die Ladezeit.
  `--schnell` lässt Browser und Ladezeit weg (für eine Zwischenkontrolle in ein paar Sekunden).
- Prüfen heisst beheben: jeden Punkt mit `FEHLT` beheben und erneut prüfen, bis nichts mehr offen ist. Nur was den Inhaber braucht
  (Inhalte, grössere Design-Entscheide, Konten, Geld), kommt als kurze Liste zu ihm.
- Nach dem Deploy mit der echten Adresse wiederholen und die gemessenen Noten melden.
- Sicherheit: Ziel ist Note A+. Wie man sie erreicht, steht in `docs/sicherheit.md`. Von Anfang an so bauen
  (CSS und JavaScript in eigenen Dateien, keine Inline-Attribute), nachträglich ist es teuer.
- Volles Programm: `docs/fertig-liste.md` (eigene 404-Seite, Favicon, Vorschau beim Teilen, Impressum, Datenschutz und mehr).
- Formular, Login, Datenbank, API oder Zahlung: zusätzlich Skill `security-audit` als gezielte Review. Funde beheben, dann erst deployen.
- Was gemessen wurde und was offen bleibt, in `PROJEKT.md` der Seite festhalten.

## 12. Domain

- Die App auf eine Subdomain (`app.domain`), die Website auf die Hauptdomain.
- E-Mail getrennt: eine Subdomain für System-Mails, eine für Newsletter. So schadet ein Spam-Problem nicht der Hauptdomain.
- DNS bei Cloudflare.
