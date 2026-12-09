# Infinity Games (früher Bayazit Spiele) – Übergabe für Claude Code

Familien-Spieleseite „Infinity Games“ (Name von Isajah) von Tekin Bayazit und seinen Kindern (Alea, David, Elijah, Isajah) plus Freund Ilyas.
Live: https://spiele.kompassapps.de (GitHub Pages aus diesem Repo, Branch `main`, Domain über `CNAME`).

## Regeln für die Arbeit
- **Immer auf Deutsch antworten** – Tekin kann kein Englisch. Auch Texte im Spiel nur auf Deutsch, korrekte Rechtschreibung.
- Alles selbst bauen, testen, committen und pushen. Was Tekin selbst einstellen muss: Schritt-für-Schritt mit direkten Links.
- Design „Kompass Dark“ mit Hell/Dunkel-Umschalter (steckt schon im Baukasten `kit.css`/`kit.js`).
- Ideengeber auf der Startseite und im Spiel nennen (z. B. „💡 Idee von Isajah“). Keine geschützten Marken- oder Figurennamen.
- Commit-Autor: `BayTek1982 <bayazit.tekin@gmail.com>`.

## Aufbau
- Jedes Spiel liegt fertig gebaut in einem eigenen Ordner (`/turbo-kart/index.html` usw.).
- `index.html` = Startseite mit allen Kacheln (`<a class="tile" href="ordner/" data-cat="…" data-n="…">`).
- `online/online.js` = Online-Mehrspieler (Räume, Einladungen, `NET.coop`, `NET.live`, `NET.emit`/`NET.evPump`, `NET.isHost`, `NET.seed` …). Mock-Backend zum Testen: `?mock=1`.
- `_baukasten/` = **Quelltexte** (wird von GitHub Pages nicht ausgeliefert):
  - `src/<name>.html` – Quelle eines Spiels mit Kopfzeilen `@title`, `@folder`, `@acc`, `@ink`, `@emoji`, `@h1` und den Abschnitten `<!--css-->`, `<!--body-->`, `<!--js-->`.
  - `kit.css`, `kit.js` – gemeinsamer Rahmen (Kopfzeile, Hilfe, Ton, Design-Umschalter, `modal`, `infoBox`, `confirmBox`, `KIT.get/set`, `tone`, `sWin`, `confetti` …).
  - `arcade.js` – Arcade-Rahmen (Canvas, Knöpfe ◀▶/Steuerkreuz, Pause, Rekord, Online-Wettkampf `ARC.duel`). Wird per `/*@arcade*/` im js-Abschnitt eingefügt.
  - Bauen: `python3 _baukasten/build.py <name>` → schreibt `/<folder>/index.html`.
  - Hilfsskripte (`qgen/`, `slf_words.py`, `maze.py`) enthalten teils noch alte absolute Pfade `/home/claude/build/…` – vor Benutzung anpassen.

## Spiele (Auswahl der neuesten)
Bus & Tram Manager (`src/bustram.html`, Idee Isajah & Ilyas: Karte im Stil eines Kartendienstes, 25 Orte (Landshut, Essenbach, Ergoldsbach … München, Regensburg, Weltstädte nur mit Flughafen), echte Haltestellen, eigene Haltestellen, Nachfrage-Karte beim Linienbau, Sterne für Auszeichnungen → Tram 5⭐/U-Bahn 12⭐/Flughafen 20⭐, Modelle alt/neu/Klima/Spritverbrauch, Tempo ❚❚/1×–4×, Sandbox; Verbindungen zwischen Nachbarorten (S.reg, Regionalbus/Überland-Tram/Schnellbahn/Fluglinie, laufen auf der Orte-Karte); nur Solo).
Supermarkt-Imperium (`src/supermarkt.html`, Idee Isajah: Draufsicht-Raster, Baumodus (Regale/Kassen/Deko/Stern-Deko/Wände/Türen/Produktion, verschieben, abreißen), 58 Produkte in 12 Abteilungen, Preise, Bestellen mit 3 Lieferanten + LKW, Lager-Upgrades, NPC-Kunden mit Wegesuche, interaktive Kasse (Antippen-Scannen), 6 Berufe, Zufriedenheit, Aufgaben, Sterne, Angebote/Events nach Datum, Parkplatz, 7 Ausbaustufen inkl. Einkaufszentrum, Sandbox; online: Kassen-Duell per `NET.race`).
Spielzeug-Fabrik (`src/spielzeug.html`, Idee Isajah, Titelbild `spielzeug-fabrik/titel.jpg` (nicht vom Build erzeugt – liegt nur im Spielordner!): Raster-Fabrik mit Förderbändern (mit Finger ziehen), Rohstoff-Ausgabe, 5 Produktionsmaschinen + Lackieren/Verpacken/Weiche, Verladerampe, 7 Rohstoffe, 14 Spielzeuge, Aufträge + Lieferfahrzeuge, Großhändler/Fabrikverkauf/Online-Shop, Forschung, 6 Berufe, Fabrikbereiche, Tag/Nacht, Sandbox; online Produktionswettbewerb per `NET.race`).
Farben-Blitz (`src/farbblitz.html`, ausgesucht von Tekin, Kartenspiel ähnlich dem bekannten Ablegespiel (kein Markenname!): 108 Karten, Aussetzen/Richtungswechsel/+2/Farbwahl/+4, „⚡ Blitz!“ bei der vorletzten Karte, Stapeln und 7-Tauschen als Zusatzregeln, 1–5 Computer in 3 Stufen, Punkte bis 200/500; online 2–6 Spieler über `NET.emit`-Aktionen mit gemeinsamem Startwert – CSS-Klasse der Karten heißt `kc`, weil `.card` vom Kit belegt ist).
Wissens-Quartett (`src/quartett.html`, ausgesucht von Tekin, Quartett-Lernspiel: 6 Themen mit 112 Karten (Länder 24, Tiere 24, Dinos 16, Weltall 16, Flugzeuge 16, Bauwerke 16; Daten als |-getrennte Textblöcke im Quelltext, gerundete Richtwerte), Duell gegen 1–3 Computer, Kartenbuch, Quiz (3 Fragetypen), online 2–4 per `NET.emit` – Kartenklasse `qk`).
Kronenreich (`src/kronenreich.html`, Idee Martin Rauh, Echtzeit-Strategie im Stil des bekannten Zeitalter-Spiels (Originalname nicht verwenden!): Kachelkarte 64/80, 4 Kartentypen, Nebel, 4 Rohstoffe, 16 Gebäude, 11 Einheiten + Hirsche, 4 Zeitalter, 13 Forschungen, Markt, Weltwunder-Sieg, 1–3 Computer-Reiche (Wirtschaft, Sparen fürs Zeitalter, Angriffswellen), Rahmen-/Doppeltipp-Auswahl, Sammelpunkt, Speichern `kr-save`; nur Solo).
Kronenreich 3D (`src/kronenreich3d.html` → `/kronenreich-3d/`, Idee Martin Rauh, eigenes Spiel neben dem 2D-Kronenreich, Speicher `kr3d-save`): gleiche Daten/Simulation/KI wie `src/kronenreich.html` (beim Erzeugen übernommen), nur Abschnitte NEBEL & ZEICHNEN + EINGABE durch Three.js ersetzt (Bodentextur, Bäume als Instanzen, Gebäude/Einheiten als Modelle, Nebel als DataTexture, Overlay-Canvas `#ov` für Lebensbalken/Effekte, Drehen ⟲⟳ bzw. zwei Finger, Grafikstufe `kr3d-gfx`).
Kugel-Achterbahn 3D (`src/kugelbahn.html` → `/kugel-achterbahn/`, ausgesucht von Tekin, Speicher `mc-save`/Sandbox `mc-sand`, Grafik `mc-gfx`): Three.js. Strecke = Kette von Teilen (`gen(type)` liefert Punkte im Start-Rahmen, `buildTrack` setzt zusammen + T/N/B/Krümmung), Fahrphysik entlang der Bahn (`riderStep`: angehängt mit Seitenversatz, abgelöst = freier Flug mit Wieder-Andocken; Looping-Abwurf bei zu wenig Tempo, Schanzen-Lücken `FL.GAP`), Kaufknöpfe auf dem Boden (Kugel draufrollen, Antippen = hinrollen), 14 Bauteile, 6 Welten mit eigener Welt-Rennstrecke (`WORLDS[].ch`, Medaillenzeiten per `simTime`), 8 Kugeln, Kugel-Automaten (Leerlauf-Einnahmen), Sandbox; online Kugelrennen per `NET.race` (lower, Zeit in 1/100 s, Geister über `NET.live`).
Glasfabrik-Tycoon (`src/glas.html` → `/glasfabrik/`, ausgesucht von Tekin, Titelbild `glasfabrik/titel.jpg` liegt nur im Spielordner): **echtes 3D mit Three.js** (`/lib/three.module.min.js`, r160, wird per `import()` geladen). Grundstück mit Kaufknöpfen auf dem Boden (Grün/Rot/Grau/Gold, Figur läuft drauf = kaufen, Antippen = hinlaufen), 4 Hallen (gespiegelte Hallen-Gruppen, Hallen-Koordinaten u 0–28 / v 0–26, `H2P()`), 16 Dropper, 16 Maschinen, Förderband mit Kurve, Verlängerung und Aufzug (Halle 4), Wände/Glasdach/Fenster/Tür, Gebäude & Deko, 5 Fahrzeuge mit Lieferaufträgen, 7 Upgrades je Halle, Aufgaben, Level, Rebirth (+75 %/Rebirth, Abzeichen, Rebirth-Dropper/-Deko/-Farben), Offline-Einnahmen, Bestenliste = insgesamt verdientes Geld. Online bis 4 per `NET.coop`: jeder eigenes Grundstück (Sitzplatz = Grundstück), Fortschritt über `NET.put('f/<uid>')`, Figuren über `NET.live`, gemeinsame Verkaufs-Aufgabe. Quellteile werden in `src/glas.html` zusammengefasst (Daten, 3D-Welt, Spiel, Oberfläche). Preise wurden per Simulation abgestimmt (erste Runde bis Rebirth ca. 40 Min.).
Zoo-Manager 3D (`src/zoo3d.html` → `/zoo-manager-3d/`, Idee Isajah, eigenes Spiel neben dem 2D-Zoo-Manager, Speicher `zoo3d-save`): gleiche Daten/Simulation/Menüs wie `src/zoo.html` (beim Erzeugen aus dem 2D-Quelltext übernommen), Darstellung mit Three.js (`/lib/three.module.min.js`). 1 Feld = 2 Einheiten (`CS`), Boden/Wege/Land als Canvas-Textur, Gehege/Gebäude als zusammengefügte Modelle mit Vertex-Farben (`merge`/`mm`), 30 Tiermodelle in `mkAnimal()` (Vierbeiner/Zweibeiner/Vögel/Reptilien/Wassertiere mit Lauf-, Flug-, Schwimm- und Sprung-Animation), Besucher und Personal als Instanzen (2 Draw-Calls), Tag/Nacht mit Laternen, Kamera ziehen/drehen/zoomen, 🚶-Spaziermodus mit Joystick und Gehege-Infos, Knopf „Zoo aus dem 2D-Spiel übernehmen“, Grafikstufe `zoo3d-gfx`. Kein Online-Modus.
Liefer-Simulator (`src/liefer.html`, Idee Isajah: Draufsicht-Fahren, 10 Fahrzeuge, 6 Paketarten, 7 Gebiete, Lager-Ausbau, Mitarbeiter, Stil/Firma, Modi Zeit/Großauftrag/Express/Marathon, online Team-Lieferung bis 4).
Zurück-Taste (Handy): `kit.js`/`online.js` enthalten am Ende einen History-Wächter – schließt erst online-Fenster, Kit-Modal, `#shClose`-Blatt, dann im Spiel `#gMenu/#gBack/#gHome/#gPause/#back`.
Neu (Dez. 2026, „Ausgesucht von Tekin“): Mal-Rätsel, Autoscooter-Arena, Dino-Park, Bowling, Zombie-Schule, Weihnachts-Postamt (Adventskalender 1–24), Piraten-Seeschlacht, Fliesen-Puzzle (60 Level), Pizza-Bäckerei, Eisenbahn-Bauer (12 Level + Baukasten). Sternen-Abwehr (Weltraum-Schießspiel wie früher, Idee von Tekin).
Spielhallen-Klassiker (Idee von Tekin, alle mit `_baukasten/arcade.js`): Ping-Pong-Duell, Mauerbrecher, Asteroiden-Sturm, Raketen-Schild, Fass-Kletterer, Frosch-Hüpfer, Raupen-Jagd, Buddel-Held, Block-Regen.
Dino-Überleben (`src/dino.html`, Idee Isajah: 8 Dinos, 7 Gebiete, Hunger/Energie, Upgrades, Fähigkeiten, seltene Tiere, Geheimhöhlen, Aufgaben).
Zoo-Manager (`src/zoo.html`, Idee Isajah: Gitter-Aufbau, 30 Tierarten, 7 Gehegearten, Besucher, Personal, Futter, Forschung, Land, 20 Aufgaben).
Turm-Kampf (`src/turmkampf.html`, Idee Isajah: 4 Farben, 9 Turmarten, Modi 1v1/2v2/Alle gegen alle/Training/Turnier/Endlos, 6 Karten, Ränge, Medaillen; nur gegen Bots – online fehlt noch).
Paint Wars (`src/paintwars.html`, Idee Isajah: Farb-Teamkampf, Modi Teamkampf/Jeder gegen jeden/Farb-Challenge/Goldene Zone, 6 Karten, 5 Extras, Skins/Farbmuster/Effekte, Level, Tagesaufgaben; online bis 8 mit Bots – Schüsse laufen als Ringpuffer über `NET.live`, Gastgeber rechnet Bots und Endergebnis).
Darts Champion (`src/darts.html`, Idee Isajah: Ziehen-und-Loslassen-Wurf mit Zittern, 501/301/701 Double-Out, Around the Clock, Highscore, Cricket, Bots in 4 Stufen, 5 Turniere, Ausrüstung/Arenen, online bis 4).
Fusion Animals (`src/fusion.html`, Idee Isajah: 50 Grundtiere + 1225 Fusionen (halb/halb gezeichnet), Eier mit Chancen, Tierbuch mit Silhouetten, Tierinsel mit 7 Gebieten, Level bis 20, 5 Minispiele, Shop, Tagesaufgaben).
Football Manager Ultimate (`src/fmanager.html`, Idee Isajah: Verein gründen, Packs mit Chancen, Spielerkarten Bronze–Legende, 5 Formationen, Taktik, Live-Simulation, Liga mit Auf-/Abstieg über 8 Ligen, Turniere, Transfermarkt, Stadion, Training, Erfolge, Freundschaftsspiel online).
Prop Hunt (`src/prophunt.html`, Idee Isajah: Draufsicht, 6 Karten mit Räumen, Verwandeln in Gegenstände, Sucher mit Taschenlampen-Sicht, je 4 Fähigkeiten, Bots in 3 Stufen, Modi Normal/Team/Chaos/Nur Bots, online bis 8).
Leiterspiel & Gänsespiel (nach den Familien-Brettspielen, ausgesucht von Tekin): gemeinsamer Motor `_baukasten/brett_common.js` + `brett_leiter.js` / `brett_gaense.js`, erzeugt mit `python3 _baukasten/gen_brett.py` → `src/leiter.html`, `src/gaense.html` (danach bauen). 2–4 Spieler (Mensch/Computer), online bis 4, Regeln im Spiel.
Auto-Fußball (Idee Isajah: Autos spielen Fußball, Garage, 4 Arenen, Turniere, Rangliste, online bis 6; Menü „👥 Online mit Freunden“: Gastgeber wählt Automatisch/Zusammen gegen Computer/2 gegen 2/3 gegen 3/1 gegen 1 und teilt Teams ein – übertragen per `NET.put('cfg')`).
U-Bahn-Manager (Idee Isajah, Mega Edition: München U1–U8 mit echten Stationen + 10 Städte, Zug-Shop, Strom, Personal, Leitstelle, Tickets, Wetter, Ereignisse, 3 Speicherplätze; nur Solo).
Bahnhof-Manager (Idee Isajah, Aufbau wie Bayazit-Stadt: Gleise, Bahnhöfe, 9 Züge, Strom/Wasser).
Bayazit-Stadt (Städtebau, Idee Elijah & Ilyas), Mini-Insel (Survival, Idee Isajah), Die große Jagd (Läufer gegen Jäger),
Turbo-Kart, Raumschiff-Verräter, Burg-Verteidigung, Mein Tierheim, Fußball-Kick, Zauber-Labor, Weltraum-Abenteuer, Parkour-Lauf.
Alle Online-Spiele sind echtes Zusammen- bzw. Gegeneinanderspielen (bis 8 Spieler).

## Startseite & Bestenliste
- Startseite: ⭐ Favoriten (Stern auf jeder Kachel, `bs-fav`), 🕘 Zuletzt gespielt (`bs-recent`), 🏆 Rekord-Anzeige je Kachel (`bs-hs`).
- `KIT.hs(punkte,{low,unit})` speichert Rekorde; `KIT.set` meldet Schlüssel mit `rec`/`best`/`hi` automatisch. Angemeldet → Upload nach Firebase `scores/<spiel>/<uid>`.
- Jedes Spiel hat oben einen 🏆-Knopf (`KIT.board()`), Rekorde gehen automatisch online (`KIT.hs`, Brett-/Knobelspiele zählen Siege mit `KIT.win(n,einheit)`). Nicht angemeldet → Hinweis „Anmelden“ (`KIT.nudge`), nach dem Anmelden lädt `KIT.sync()` alle Rekorde hoch. Zeit-/Zug-Rekorde (Sudoku, Paare, Wortsuche) nutzen `KIT.noAuto=true`. Schach, Ärgere dich nicht, Tic-Tac-Toe: `online/hs-lite.js` (`HSL.win()`).
- `/bestenliste/` zeigt alle Spiele mit Top 3 (aufklappbar bis 50), Suche, Filter, `?spiel=<ordner>` öffnet ein Spiel. Firebase-Regeln dafür stehen in `online/firebase-regeln.json` (Abschnitt `scores`).

## Spielerprofil
- `online/online.js`: `ONLINE.profileData()` (aus localStorage: Level/EP, Lieblingsspiele, gespielte Spiele, Abzeichen, Rekorde), `ONLINE.publishProfile()` schreibt nach `users/<uid>/profile` (vorhandene Regeln reichen), `ONLINE.showProfile(uid)` zeigt es. Jedes Element mit `data-prof="<uid>"` öffnet das Profil (Freundeskarte, Bestenliste, 🏆-Liste im Spiel, Profilkarte auf der Startseite).

## Bildschirmgröße
- Tekins Gerät: Samsung mit ca. 827×863 CSS-Pixeln (fast quadratisch). `KIT.fit()` (kit.js) verkleinert Spielfeld-Canvases, die höher als der Bildschirm sind (Seitenverhältnis bleibt), und scrollt das Spielfeld beim Erscheinen automatisch ins Bild. Elemente mit `data-fit` werden nur ins Bild gescrollt. `KIT.noFit=true` schaltet das ab.

## Offene Punkte
- Fußball-Kick: KI-Teams schießen recht viele Tore – evtl. ruhiger machen.
- Parkour-Lauf: Level 2–12 nur per Übersicht geprüft, nicht komplett durchgespielt. Eigene Baukasten-Level online noch nicht möglich.
- Raumschiff-Verräter: online mindestens 3 Spieler.
- Achtung bei `modal()`: Wird `box.innerHTML` neu gesetzt, müssen die `[data-v]`-Knöpfe neu mit `close` verbunden werden.
- Eisenbahn-Bauer: eigene Baukasten-Strecken online noch nicht spielbar (online laufen die 12 Level der Reihe nach).
