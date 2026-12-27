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
