# Quarks Geheimlabor – Werkzeuge

Das fertige Spiel liegt in `/quarks-geheimlabor/` und wird dort **direkt** bearbeitet (nicht mit `build.py` gebaut):
`index.html` = Oberfläche und Rätsel, `scene.js` = 3D-Szene (Three.js r149).

Hier liegen nur die Helfer, mit denen Licht und Texturen berechnet wurden. Die Pfade darin sind alt und müssen vor Benutzung angepasst werden.

Reihenfolge, wenn sich Möbel oder Wände ändern (sonst passt das Licht nicht mehr):
0. `conv.py` – eingescannte Möbel (glTF, CC0, Poly Haven) verkleinern; `pano.py` – echte 360°-Winterfotos (HDRI, CC0) → `out_dusk/night/dawn.webp` für Fenster und Ausgang
1. `hi.py`, `pack.py` – Fotos und Modelle (CC0, Poly Haven) → `tex/`, `props.json`, `props.bin` (`props.bin` braucht nur `dump.js`, nicht hochladen)
2. `dump.js` – Szene → `dump.json`
3. `unwrap.py <1|2|3> AABB` – Licht-UVs je Raum
4. `final.sh` – Licht mit Blender (`bpy`) berechnen, danach `emit.py` → `light_*.webp`, `lab.json`

Nur Farben, Fenster (Shader `view`) oder Spiegelungen geändert → kein neues Licht nötig.

Tests: `D=<Spielordner> node full.js <1a|1b|2|3> 360 780` spielt den jeweiligen Teil komplett durch.

Aufbau seit 27.12.2026: Fenster/Ausgang = Fotos auf Kugel + Boden gelegt (Shader `view`, `eye` = Standpunkt des Fotografen), Steinwände/Ziegel/Böden mit echter Tiefe (`userData.pom`, Höhe steckt im Rotkanal von `tex/*_r.webp`), Teppiche mit Flor (`furs`, 8 Schichten), Kerzenflammen `flames`.
Nach jeder Änderung an Dateien die Versionsnummer `QV` in `index.html` erhöhen, sonst mischt der Browser alte und neue Dateien.
