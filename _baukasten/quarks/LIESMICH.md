# Quarks Geheimlabor – Werkzeuge

Das fertige Spiel liegt in `/quarks-geheimlabor/` und wird dort **direkt** bearbeitet (nicht mit `build.py` gebaut):
`index.html` = Oberfläche und Rätsel der Räume 1–3, `scene.js` = 3D-Szene (Three.js r149), `rooms.js` = 3D der Räume 4–8 (wird vor `scene.js` geladen), `raetsel.js` = Rätsel, Tipps und Lösungen der Räume 4–8.

Hier liegen nur die Helfer, mit denen Licht und Texturen berechnet wurden. Die Pfade darin sind alt und müssen vor Benutzung angepasst werden.

Reihenfolge, wenn sich Möbel oder Wände ändern (sonst passt das Licht nicht mehr):
0. `conv.py` – eingescannte Möbel (glTF, CC0, Poly Haven) verkleinern; `pano.py` – echte 360°-Winterfotos (HDRI, CC0) → `out_dusk/night/dawn.webp` für Fenster und Ausgang
1. `hi.py`, `pack.py` – Fotos und Modelle (CC0, Poly Haven) → `tex/`, `props.json`, `props.bin` (`props.bin` braucht nur `dump.js`, nicht hochladen)
2. `dump.js` – Szene → `dump.json`
3. `unwrap.py <1…8> AABB` – Licht-UVs je Raum (`uw5.sh` macht die Räume 4–8 auf einmal)
4. `final.sh` (Räume 1–3) bzw. `bake5.sh 2048 28` (Räume 4–8) – Licht mit Blender (`bpy`) berechnen, danach `emit.py` → `light_*.webp`, `lab.json`. Lampen stehen in `lights.json`, Helligkeit je Raum in `mix.json`.

Wichtig: Die Räume 1–3 kommen in `dump.json` zuerst und dürfen sich nicht ändern, sonst passen ihre Licht-UVs nicht mehr. Neue Sachen deshalb nur in `rooms.js` anhängen. Bewegliche Rätselteile bekommen `free(...)`-Material (kein vorberechnetes Licht).

Nur Farben, Fenster (Shader `view`) oder Spiegelungen geändert → kein neues Licht nötig.

Tests: `D=<Spielordner> node full.js <1a|1b|2|3> 360 780` und `node full5.js <3e|4|5|6|7|8> 360 780` spielen den jeweiligen Teil komplett durch (alle Lösungen stehen darin).

Räume 4–8 (seit 27.12.2026, absichtlich sehr schwer): 4 Laser-Labor (Zauberquadrat, Laser mit 6 Spiegeln), 5 Archiv (Scheibenturm mit 5 Scheiben, Logikrätsel mit 8 Hinweisen, Geheimscheibe → KOMET), 6 Lager (9 Zellen mit 2× wiegen, Kisten-Schieberätsel), 7 Schaltzentrale (Leitungen 6×6, Kugelspiel gegen die Rechenmaschine), 8 Reaktor (Kristallgitter, Code-Knacker, Schluss-Code aus den vier Siegeln ◆4 ●2 ▲6 ■9). `sc5.py`/`ix5.py` sind die Umbau-Skripte von damals (nur zum Nachlesen).

Aufbau seit 27.12.2026: Fenster/Ausgang = Fotos auf Kugel + Boden gelegt (Shader `view`, `eye` = Standpunkt des Fotografen), Steinwände/Ziegel/Böden mit echter Tiefe (`userData.pom`, Höhe steckt im Rotkanal von `tex/*_r.webp`), Teppiche mit Flor (`furs`, 8 Schichten), Kerzenflammen `flames`.
Nach jeder Änderung an Dateien die Versionsnummer `QV` in `index.html` erhöhen, sonst mischt der Browser alte und neue Dateien.

Kamera und Maus (seit 27.12.2026, Wunsch Isajah): Knopf „Sicht“ (Taste C) wechselt Ich → Hinten → Links → Rechts (`Lab.view(n)`, Figur `hero` in `scene.js`, Kamera-Arm `boom()` stoppt an Wänden und Möbeln). „Maus: frei“ (Taste M, nur an Geräten mit Maus, Standard) dreht die Kamera schon beim Bewegen der Maus, am Bildrand dreht es weiter (`Lab.hover`); das Rechtsklick-Menü ist abgeschaltet. Beides wird in `quarklabor-opt` gemerkt. Test: `node maus.js 1280 720`.

Maus festhalten (seit 27.12.2026, Wunsch Isajah, weil die Maus sonst aus dem Spiel läuft): Bei „Maus: schauen“ hält ein Klick ins Spiel die Maus fest (Pointer Lock, `lock()` in `scene.js`). Gezielt wird dann mit dem Punkt `#kreuz` in der Bildmitte, Esc gibt die Maus frei. In Rätsel-Fenstern und im Nah-Blick wird sie von allein frei (`Lab.hold`) und danach wieder gefangen. Tasten: T = Tipp, C = Sicht, M = Maus-Art, 1–9 = Tasche. Wo der Browser das Festhalten nicht erlaubt (z. B. eingebettet), bleibt das Umschauen durch Bewegen mit Weiterdrehen am Rand. Test: `node lock.js 1280 720`.

Tiefenlabor, Räume 9–13 (seit 27.12.2026 abends, Wunsch Isajah: „extrem schwer, fast unmöglich, aber möglich“): 9 Rangierhalle (13 Container auf 6×6 Feldern, der goldene muss rechts hinaus; kürzeste Lösung 27 Züge), 10 Kugelkammer (Kugel-Solitär mit 32 Kugeln, die letzte muss in der Mitte liegen), 11 Springersaal (der Springer betritt jedes der 36 Felder genau einmal), 12 Lichterraum (25 Lampen, jede schaltet sich und ihre Nachbarn um; 15 Mal drücken), 13 Tresorhalle (Schiebebild 4×4, kürzeste Lösung 52 Züge; danach Schluss-Code ♣8 ★7 ♠5 ♥3 aus den Siegeln über den Toren). Alle Lösungen stehen als letzter Tipp im Spiel und in `full9.js`. Die Rätsel wurden mit `r9.js` (Container, Solitär, Springer, Lampen) und `p15.js` (Schiebebild) ausgesucht und nachgerechnet.

Die fünf Räume liegen in der Szene weit weg von den anderen (z > 24, `RB` in `scene.js`); man kommt mit dem Aufzug hin, sobald das Tor in Raum 8 offen ist. Damit das Spiel nicht langsamer startet, stecken ihre Formen in einer eigenen Datei `lab2.json` und ihr Licht in `light_j…n.webp`; beides lädt `Lab.deep()` erst, wenn man in Raum 8 steht oder einen Raum ab 9 wählt. `lab.json` und `light_a…i.webp` bleiben dabei unverändert.

Ablauf für die Räume 9–13: `rooms9.js` (3D) und `raetsel9.js` (Rätsel) ändern → `ro8.py`, `ra8.py`, `sc8.py`, `ix8.py` bauen daraus die Spieldateien (jeweils `<quelle> <ziel>`, Quelle = Stand davor) → `node dump.js` → `uw9.sh` → `bake9.sh 2048 28` (ruft am Ende `emit9.py`). Helligkeit je Raum in `mix.json` (Platz 9–13), Lampen in `lights.json` (Sätze `r9`…`r13`). Bilder zur Kontrolle: `node raum.js 1100 680`.

Raumwahl (Wunsch Isajah): Der Knopf „Räume“ oben rechts (früher „Neu“) zeigt alle 13 Räume. `springe(n)` in `index.html` fängt in Raum n neu an und setzt alle Flaggen der Räume davor (`VOR`). Test: `node full9.js wahl 360 780`, Durchlauf der neuen Räume: `node full9.js <8e|9|10|11|12|13> <breite> <höhe>`.

## Haken-Regel, Finale und Feier (28.12.2026, Wunsch Isajah)

- Quellen: `ix9.py`, `ra9.py`, `sc9.py` (jeweils `<quelle> <ziel>`, Quelle ist der Stand nach `ix8.py`/`ra8.py`/`sc8.py`) und `feier.js` im Spielordner.
- Haken: `S.ok[n]` = Raum n selbst geschafft, `S.sk[n]` = durch die Raumwahl übersprungen. `haken()` läuft in `draw()` und setzt den Haken, sobald die Tor-Flagge des Raums (`ZIELE`) gesetzt ist und der Raum nicht übersprungen wurde. Raum 13 bekommt seinen Haken beim richtigen Code (`ziel()`).
- `springe(n)` behält Haken, Zeit und Tipps. Nach einem Sieg beginnt ein Sprung ein neues Spiel. „Alles neu“ fragt nach, wenn schon Haken da sind.
- Letztes Tor: Fehlen Räume, bleibt es zu und zeigt Knöpfe zu den fehlenden Räumen. Kommt der letzte Haken in einem anderen Raum, öffnet `finale()` ein Fenster, und `zumTor()` bringt die Spielfigur zum offenen Tor.
- Alte Spielstände ohne `S.ok`: Räume vor `S.ab` gelten als übersprungen, alle anderen fertigen als selbst geschafft.
- Feier: `feier({sek, tone, ende})` legt eine Zeichenfläche über das Spiel. Sie startet in `win()`, wenn `S.t<3600`. Antippen, Esc, Enter oder Leertaste beenden sie. Im Sieg-Fenster gibt es dann den Knopf „Feier ansehen“.
- Blätter: Der alte Shader ließ Pflanzen weit weg von den drei Mittelpunkten (`SWC`) riesig ausschlagen. `r` ist jetzt auf 0,45 begrenzt, der Ausschlag liegt bei höchstens etwa 6 mm.
- Tests: `node feier_t.js w h` (nur die Feier), `node blatt2.js <name> x z drehung` (Bilder einer Pflanze in Raum 10). Die Tests der Haken-Regel stehen seit dem 29.12.2026 in `full14.js` (`sprung`, `finale`, `feier`, `lang`, `alt`), weil das Spiel jetzt 18 Räume hat.

## Raumstation (Räume 14–18), 18 Haken und Grafik-Stufen (29.12.2026, Wunsch Isajah)

Wunsch: „noch 5 Räume, noch schwieriger, dass man wirklich lange Zeit braucht“, das Spiel soll erst enden, wenn wirklich alle Räume fertig sind, und Handys sollen eine schwächere Grafik wählen können, weil manche hängen bleiben oder abstürzen.

- Geschichte: Das Tor in Raum 13 ist nicht mehr das Ende (Flagge `t13` statt `ziel`). Dahinter steht eine Rakete, sie fliegt zu Quarks Raumstation. Erst die Luke zur Rettungskapsel in Raum 18 beendet das Spiel (`ziel`).
- 14 Rechenkern: Zahlengitter 9×9 mit 24 festen Zahlen, eindeutig lösbar ohne Raten. 15 Bildersaal: Bilderrätsel 12×12 (zeigt eine Rakete), mit Wischen und „Sicher dunkel“. 16 Farblabor: 10 Farben in 12 Röhren sortieren (Lösung mit 37 Zügen). 17 Eiskammer: Roboter rutscht bis zum nächsten Hindernis, 3 Zellen holen, dann aufs Ziel (kürzeste Lösung 32 Züge). 18 Kommandobrücke: acht Schalter, Schalter 1 geht immer, jeder andere nur, wenn der direkt links AN ist und alle weiter links AUS sind (170 Züge), danach Schluss-Code Σ1 Ω4 Δ6 π9 aus den Siegeln über den vier Toren.
- Die Rätsel wurden von kleinen Suchprogrammen erzeugt und nachgerechnet (nicht im Repo); die Daten stehen als `window.QST` oben in `rooms.js`, die Lösungen in `raetsel.js` (`SUL`, `BIL`, `ROL`, `EIW`). Der Stand der langen Rätsel wird in `S.p` gespeichert, damit nach einem Absturz nichts weg ist. „Von vorne“ fragt bei ihnen einmal nach.
- Ablauf: `rooms14.js` (3D) und `raetsel14.js` (Rätsel) ändern → `ro10.py`, `ra10.py`, `sc10.py`, `ix10.py` (jeweils `<quelle> <ziel>`, Quelle = Stand nach den 9er-Skripten; `ro10.py` braucht `qst.json` daneben) → `node dump.js` → `uw14.sh` → `bake14.sh 2048 28` (ruft am Ende `emit14.py`). Lampen in `lights.json` (Sätze `r14`…`r18`), Helligkeit in `mix.json` (Platz 14–18). Bilder: `node raum14.js 900 620`.
- Nachladen: `lab3.json` und `light_o…s.webp` kommen erst, wenn man in Raum 13 steht oder einen Raum ab 14 wählt. `Lab.need(n)` lädt das Gebiet zu Raum n, `Lab.has(n)` fragt, ob es da ist. `lab.json`, `lab2.json` und `light_a…n.webp` bleiben unverändert (die ersten 559 Formen im Dump sind gleich geblieben).
- Haken-Regel: wie bisher, aber für 18 Räume. `ZIELE` hat jetzt 17 Tor-Flaggen, Raum 18 bekommt seinen Haken beim richtigen Code. Alte Spielstände mit Sieg (oder richtigem Code) nach 13 Räumen bekommen beim Laden `t13` und landen in Raum 14 (Hinweis `S.neu18`); neue Spielstände tragen `r18`.
- Feier: jetzt bei unter zwei Stunden (`S.t<7200`, Schrift über `zeile` an `feier()`), weil allein die Raumstation lange dauert.
- Grafik-Stufen: `opt.g` in `quarklabor-opt` (0 Fein, 1 Mittel, 2 Sparsam), wird als `g` an `makeLab` gegeben. In `scene.js`: `QG`, `TL` = größte Kantenlänge für [Farbbilder, andere Bilder, Lichtkarten, Ausblick], `klein()` rechnet Bilder nach dem Laden herunter. Dazu weniger Bildpunkte, kleinere Spiegel-Würfel, bei Sparsam keine Bodenspiegelung, keine Tiefenwände und kein Fell. Gemessen mit `node mem.js 360 780` (alle angelegten Texturen): Fein rund 1800 MB, Mittel rund 625 MB, Sparsam rund 370 MB.
- Ohne eigene Wahl: Geräte mit Finger-Bedienung und kleiner Bildschirmseite bis 900 Punkte bekommen „Mittel“ (bei sehr wenig Speicher „Sparsam“), alle anderen „Fein“. Der Knopf „Grafik“ und die drei Knöpfe auf dem Ladebild speichern die Wahl und laden neu.
- Absturz-Schutz: Solange das Spiel sichtbar läuft, steht `quarklabor-lauf` im Speicher (wird bei `pagehide` und im Hintergrund gelöscht). Steht die Marke beim Start noch da, geht es eine Stufe sparsamer weiter (nur wenn die Stufe nicht selbst gewählt wurde), mit Hinweis. Bei `webglcontextlost` erscheint ein Fenster mit „Mit sparsamer Grafik neu laden“.
- Tests: `node full14.js <13e|14|15|16|17|18|sprung|finale|feier|lang|alt|grafik> w h`.
- Internetseite: Dort hat `index.html` seit dem 29.12.2026 zusätzlich Startmenü, Online-Modus (`freunde.js`) und VR. `ix10.py` und `sc10.py` laufen deshalb für die Internetseite auf dem Stand direkt davor aus dem Repo (Commit a8066e5) und setzen die Grafik-Wahl ins Startmenü statt aufs Ladebild; `QV` wird dabei `?v=11`. Tests gegen die Internetseite: `D=<Ordner des Repos> P=/quarks-geheimlabor node full14.js …` und `D=<Ordner des Repos> node menu_t.js 360 780` (Startmenü mit Grafik-Wahl).

## TV-Fassung (`quarks-geheimlabor/tv/`, 31.12.2026)
Leichte Fassung für Fernseher: gleiche Räume und Rätsel, aber wenig Speicher und einfacher Code. Werkzeuge in `tv/`; zum Bauen alles in einen Arbeitsordner kopieren, dort `npm i esbuild meshoptimizer`, Pfade oben in `bau.py` prüfen.
1. `node rooms_t.js` schreibt `rooms.json` (Raum je Teil; nur nötig, wenn sich die Teile ändern).
2. `node daten.mjs <Spielordner> out rooms.json` macht je Raum eine `raum_N.bin` mit etwa halb so vielen Dreiecken.
3. `python3 bilder.py <Spielordner> out` verkleinert Bilder und Lichtkarten (nur Farbe, keine Relief-Bilder).
4. `python3 szene.py scene.js scene-tv.js` baut die einfache Grafik: eigener kleiner Shader statt des großen, keine Zwischenbilder, läuft auch mit WebGL 1, geladen sind nur der aktuelle Raum und seine Nachbarn.
5. `python3 bau.py` packt alles in `out/spiel.js`, umgewandelt für Chrome ab 53 (`alt.js` rüstet fehlende Funktionen nach). Bei Änderungen dort `V` erhöhen.
- `steuer.js`: Pfeile laufen und drehen, OK benutzt die Sache mit dem gelben Schild, Zurück öffnet das TV-Menü. In Fenstern springen die Pfeile von Knopf zu Knopf. Eigene Bildschirm-Tastatur für Wörter und Zahlen.
- Klappt etwas nicht, zeigt die Seite einen Fehlerbericht zum Abfotografieren (`tvBericht`).
- Tests: `t3.js 1 9` (alle Räume, jeder Knopf erreichbar), `t4.js` und `t4.js alt` (Raum 1 nur mit Tasten, auch mit nachgestelltem altem Browser), `t5.js`, `t6.js`. Auf einem echten Fernseher noch nicht geprüft.
- Controller (31.12.2026): Es zählt das Gerät, an dem zuletzt gedrückt wurde. Switch (auch PDP Afterglow Wave, A = OK), PlayStation und Luna werden erkannt, auch ohne „standard“-Reihenfolge. Im TV-Menü zeigt „Controller testen und einstellen“, was der Fernseher meldet, und dort lassen sich die Knöpfe festlegen (Speicher `quarklabor-tv-pad`). Test: `t9.js` mit nachgestellten Controllern.
