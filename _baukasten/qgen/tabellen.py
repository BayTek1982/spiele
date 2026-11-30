# -*- coding: utf-8 -*-
# Geprüfte Tabellen für Alea's Quiz

# Tier ; Klasse ; Beine (oder '') ; Kind ; Laut ; Lebensraum-Kontinent ('' wenn nicht eindeutig)
TIERE = """Hund;Säugetier;4;Welpe;bellen
Katze;Säugetier;4;Kätzchen;miauen
Pferd;Säugetier;4;Fohlen;wiehern
Kuh;Säugetier;4;Kalb;muhen
Schwein;Säugetier;4;Ferkel;grunzen
Schaf;Säugetier;4;Lamm;blöken
Ziege;Säugetier;4;Zicklein;meckern
Esel;Säugetier;4;Fohlen;iahen
Löwe;Säugetier;4;Junges;brüllen
Tiger;Säugetier;4;Junges;fauchen
Bär;Säugetier;4;Junges;brummen
Wolf;Säugetier;4;Welpe;heulen
Fuchs;Säugetier;4;Welpe;bellen
Hirsch;Säugetier;4;Kitz;röhren
Reh;Säugetier;4;Kitz;
Kaninchen;Säugetier;4;Junges;
Hase;Säugetier;4;Junges;
Maus;Säugetier;4;Junges;piepsen
Elefant;Säugetier;4;Kalb;trompeten
Giraffe;Säugetier;4;Kalb;
Zebra;Säugetier;4;Fohlen;
Affe;Säugetier;;Junges;kreischen
Delfin;Säugetier;0;Kalb;
Wal;Säugetier;0;Kalb;
Fledermaus;Säugetier;;Junges;
Igel;Säugetier;4;Junges;
Eichhörnchen;Säugetier;4;Junges;
Känguru;Säugetier;;Joey;
Koala;Säugetier;4;Joey;
Kamel;Säugetier;4;Fohlen;
Nilpferd;Säugetier;4;Kalb;
Nashorn;Säugetier;4;Kalb;
Robbe;Säugetier;;Heuler;
Eisbär;Säugetier;4;Junges;
Panda;Säugetier;4;Junges;
Maulwurf;Säugetier;4;Junges;
Dachs;Säugetier;4;Junges;
Biber;Säugetier;4;Junges;
Wildschwein;Säugetier;4;Frischling;grunzen
Hamster;Säugetier;4;Junges;
Meerschweinchen;Säugetier;4;Junges;quieken
Huhn;Vogel;2;Küken;gackern
Hahn;Vogel;2;Küken;krähen
Ente;Vogel;2;Küken;schnattern
Gans;Vogel;2;Gössel;schnattern
Taube;Vogel;2;Küken;gurren
Eule;Vogel;2;Küken;
Uhu;Vogel;2;Küken;
Adler;Vogel;2;Küken;
Pinguin;Vogel;2;Küken;
Strauß;Vogel;2;Küken;
Papagei;Vogel;2;Küken;
Spatz;Vogel;2;Küken;tschilpen
Amsel;Vogel;2;Küken;
Storch;Vogel;2;Küken;klappern
Schwan;Vogel;2;Küken;
Specht;Vogel;2;Küken;
Kuckuck;Vogel;2;Küken;
Flamingo;Vogel;2;Küken;
Rabe;Vogel;2;Küken;krächzen
Truthahn;Vogel;2;Küken;kollern
Pute;Vogel;2;Küken;
Kolibri;Vogel;2;Küken;
Karpfen;Fisch;0;;
Forelle;Fisch;0;;
Hai;Fisch;0;;
Lachs;Fisch;0;;
Hering;Fisch;0;;
Goldfisch;Fisch;0;;
Thunfisch;Fisch;0;;
Hecht;Fisch;0;;
Seepferdchen;Fisch;0;;
Aal;Fisch;0;;
Clownfisch;Fisch;0;;
Schildkröte;Reptil;4;;
Krokodil;Reptil;4;;
Eidechse;Reptil;4;;
Schlange;Reptil;0;;zischen
Chamäleon;Reptil;4;;
Leguan;Reptil;4;;
Gecko;Reptil;4;;
Frosch;Amphibie;4;Kaulquappe;quaken
Kröte;Amphibie;4;Kaulquappe;
Salamander;Amphibie;4;Larve;
Molch;Amphibie;4;Larve;
Biene;Insekt;6;Larve;summen
Ameise;Insekt;6;Larve;
Marienkäfer;Insekt;6;Larve;
Schmetterling;Insekt;6;Raupe;
Fliege;Insekt;6;Made;summen
Mücke;Insekt;6;Larve;
Wespe;Insekt;6;Larve;
Hummel;Insekt;6;Larve;brummen
Libelle;Insekt;6;Larve;
Heuschrecke;Insekt;6;Larve;zirpen
Grille;Insekt;6;Larve;zirpen
Maikäfer;Insekt;6;Engerling;
Spinne;Spinnentier;8;;
Skorpion;Spinnentier;8;;
Zecke;Spinnentier;8;;
Vogelspinne;Spinnentier;8;;
Schnecke;Weichtier;0;;
Tintenfisch;Weichtier;;;
Krake;Weichtier;8;;
Muschel;Weichtier;0;;
Krebs;Krebstier;10;;
Hummer;Krebstier;10;;
Krabbe;Krebstier;10;;
Regenwurm;Ringelwurm;0;;"""

# Element ; Symbol ; Ordnungszahl
ELEMENTE = """Wasserstoff;H;1
Helium;He;2
Lithium;Li;3
Beryllium;Be;4
Bor;B;5
Kohlenstoff;C;6
Stickstoff;N;7
Sauerstoff;O;8
Fluor;F;9
Neon;Ne;10
Natrium;Na;11
Magnesium;Mg;12
Aluminium;Al;13
Silicium;Si;14
Phosphor;P;15
Schwefel;S;16
Chlor;Cl;17
Argon;Ar;18
Kalium;K;19
Calcium;Ca;20
Titan;Ti;22
Chrom;Cr;24
Mangan;Mn;25
Eisen;Fe;26
Cobalt;Co;27
Nickel;Ni;28
Kupfer;Cu;29
Zink;Zn;30
Arsen;As;33
Brom;Br;35
Krypton;Kr;36
Silber;Ag;47
Zinn;Sn;50
Iod;I;53
Xenon;Xe;54
Platin;Pt;78
Gold;Au;79
Quecksilber;Hg;80
Blei;Pb;82
Radon;Rn;86
Uran;U;92
Plutonium;Pu;94"""

# Bundesland ; Hauptstadt
BUNDESLAENDER = """Baden-Württemberg;Stuttgart
Bayern;München
Berlin;Berlin
Brandenburg;Potsdam
Bremen;Bremen
Hamburg;Hamburg
Hessen;Wiesbaden
Mecklenburg-Vorpommern;Schwerin
Niedersachsen;Hannover
Nordrhein-Westfalen;Düsseldorf
Rheinland-Pfalz;Mainz
Saarland;Saarbrücken
Sachsen;Dresden
Sachsen-Anhalt;Magdeburg
Schleswig-Holstein;Kiel
Thüringen;Erfurt"""

# Stadt ; Bundesland
STAEDTE = """Nürnberg;Bayern
Augsburg;Bayern
Regensburg;Bayern
Landshut;Bayern
Ingolstadt;Bayern
Würzburg;Bayern
Passau;Bayern
Bamberg;Bayern
Rosenheim;Bayern
Bayreuth;Bayern
Erlangen;Bayern
Straubing;Bayern
Karlsruhe;Baden-Württemberg
Mannheim;Baden-Württemberg
Freiburg im Breisgau;Baden-Württemberg
Heidelberg;Baden-Württemberg
Ulm;Baden-Württemberg
Heilbronn;Baden-Württemberg
Konstanz;Baden-Württemberg
Tübingen;Baden-Württemberg
Pforzheim;Baden-Württemberg
Köln;Nordrhein-Westfalen
Dortmund;Nordrhein-Westfalen
Essen;Nordrhein-Westfalen
Bonn;Nordrhein-Westfalen
Münster;Nordrhein-Westfalen
Bochum;Nordrhein-Westfalen
Duisburg;Nordrhein-Westfalen
Bielefeld;Nordrhein-Westfalen
Aachen;Nordrhein-Westfalen
Gelsenkirchen;Nordrhein-Westfalen
Wuppertal;Nordrhein-Westfalen
Leverkusen;Nordrhein-Westfalen
Paderborn;Nordrhein-Westfalen
Frankfurt am Main;Hessen
Kassel;Hessen
Darmstadt;Hessen
Offenbach am Main;Hessen
Fulda;Hessen
Marburg;Hessen
Gießen;Hessen
Leipzig;Sachsen
Chemnitz;Sachsen
Zwickau;Sachsen
Görlitz;Sachsen
Bautzen;Sachsen
Halle (Saale);Sachsen-Anhalt
Dessau-Roßlau;Sachsen-Anhalt
Wittenberg;Sachsen-Anhalt
Quedlinburg;Sachsen-Anhalt
Jena;Thüringen
Weimar;Thüringen
Gera;Thüringen
Eisenach;Thüringen
Gotha;Thüringen
Rostock;Mecklenburg-Vorpommern
Stralsund;Mecklenburg-Vorpommern
Greifswald;Mecklenburg-Vorpommern
Wismar;Mecklenburg-Vorpommern
Lübeck;Schleswig-Holstein
Flensburg;Schleswig-Holstein
Neumünster;Schleswig-Holstein
Braunschweig;Niedersachsen
Osnabrück;Niedersachsen
Oldenburg;Niedersachsen
Göttingen;Niedersachsen
Wolfsburg;Niedersachsen
Hildesheim;Niedersachsen
Lüneburg;Niedersachsen
Cottbus;Brandenburg
Frankfurt (Oder);Brandenburg
Brandenburg an der Havel;Brandenburg
Trier;Rheinland-Pfalz
Koblenz;Rheinland-Pfalz
Kaiserslautern;Rheinland-Pfalz
Ludwigshafen am Rhein;Rheinland-Pfalz
Worms;Rheinland-Pfalz
Speyer;Rheinland-Pfalz
Bremerhaven;Bremen
Neunkirchen;Saarland
Saarlouis;Saarland"""

# Kennzeichen ; Stadt
KENNZEICHEN = """M;München
B;Berlin
HH;Hamburg
K;Köln
F;Frankfurt am Main
S;Stuttgart
D;Düsseldorf
N;Nürnberg
A;Augsburg
R;Regensburg
LA;Landshut
IN;Ingolstadt
PA;Passau
WÜ;Würzburg
RO;Rosenheim
DO;Dortmund
E;Essen
L;Leipzig
DD;Dresden
H;Hannover
HB;Bremen
KI;Kiel
HD;Heidelberg
KA;Karlsruhe
MA;Mannheim
BN;Bonn
MS;Münster
AC;Aachen
BI;Bielefeld
WI;Wiesbaden
MZ;Mainz
SB;Saarbrücken
EF;Erfurt
MD;Magdeburg
P;Potsdam
SN;Schwerin
HRO;Rostock
HL;Lübeck
KS;Kassel
DA;Darmstadt
FR;Freiburg im Breisgau
UL;Ulm
BA;Bamberg
BT;Bayreuth
SR;Straubing
DGF;Dingolfing
FS;Freising
ED;Erding
DEG;Deggendorf
KEH;Kelheim"""

# Gericht ; Land
GERICHTE = """Pizza;Italien
Spaghetti Carbonara;Italien
Lasagne;Italien
Risotto;Italien
Tiramisu;Italien
Sushi;Japan
Ramen;Japan
Paella;Spanien
Tapas;Spanien
Churros;Spanien
Döner Kebab;Türkei
Baklava;Griechenland
Gyros;Griechenland
Moussaka;Griechenland
Tsatsiki;Griechenland
Croissant;Frankreich
Crêpes;Frankreich
Ratatouille;Frankreich
Baguette;Frankreich
Hamburger;USA
Hotdog;USA
Pancakes mit Ahornsirup;Kanada
Tacos;Mexiko
Burritos;Mexiko
Nachos;Mexiko
Guacamole;Mexiko
Fish and Chips;Vereinigtes Königreich
Gulasch;Ungarn
Pierogi;Polen
Borschtsch;Ukraine
Wiener Schnitzel;Österreich
Sachertorte;Österreich
Kaiserschmarrn;Österreich
Käsefondue;Schweiz
Rösti;Schweiz
Smørrebrød;Dänemark
Köttbullar;Schweden
Frühlingsrollen;China
Pekingente;China
Curry mit Naan-Brot;Indien
Pad Thai;Thailand
Pho;Vietnam
Kimchi;Südkorea
Falafel;Libanon
Couscous;Marokko
Feijoada;Brasilien
Ceviche;Peru
Empanadas;Argentinien
Weißwurst;Deutschland
Currywurst;Deutschland
Schwarzwälder Kirschtorte;Deutschland
Lahmacun;Türkei
Manti;Türkei
Simit;Türkei"""

# Automarke ; Land
AUTOS = """BMW;Deutschland
Audi;Deutschland
Mercedes-Benz;Deutschland
Volkswagen;Deutschland
Porsche;Deutschland
Opel;Deutschland
Ferrari;Italien
Lamborghini;Italien
Fiat;Italien
Alfa Romeo;Italien
Maserati;Italien
Toyota;Japan
Honda;Japan
Nissan;Japan
Mazda;Japan
Subaru;Japan
Suzuki;Japan
Mitsubishi;Japan
Hyundai;Südkorea
Kia;Südkorea
Ford;USA
Chevrolet;USA
Tesla;USA
Jeep;USA
Cadillac;USA
Renault;Frankreich
Peugeot;Frankreich
Citroën;Frankreich
Bugatti;Frankreich
Volvo;Schweden
Saab;Schweden
Koenigsegg;Schweden
Škoda;Tschechien
Seat;Spanien
Cupra;Spanien
Dacia;Rumänien
Rolls-Royce;Vereinigtes Königreich
Bentley;Vereinigtes Königreich
Aston Martin;Vereinigtes Königreich
Jaguar;Vereinigtes Königreich
Land Rover;Vereinigtes Königreich
Mini;Vereinigtes Königreich
McLaren;Vereinigtes Königreich
Lotus;Vereinigtes Königreich
BYD;China
Togg;Türkei"""

# Sommerspiele Jahr ; Stadt
OLYMPIA = """1896;Athen
1900;Paris
1904;St. Louis
1908;London
1912;Stockholm
1920;Antwerpen
1924;Paris
1928;Amsterdam
1932;Los Angeles
1936;Berlin
1948;London
1952;Helsinki
1956;Melbourne
1960;Rom
1964;Tokio
1968;Mexiko-Stadt
1972;München
1976;Montreal
1980;Moskau
1984;Los Angeles
1988;Seoul
1992;Barcelona
1996;Atlanta
2000;Sydney
2004;Athen
2008;Peking
2012;London
2016;Rio de Janeiro
2021;Tokio
2024;Paris"""

# Sportart ; Spieler pro Mannschaft auf dem Feld
SPIELER = """Fußball;11
Handball;7
Basketball;5
Volleyball;6
Eishockey;6
Wasserball;7
Feldhockey;11
American Football;11
Rugby Union;15
Baseball;9
Cricket;11
Beachvolleyball;2
Futsal;5"""

# Instrument ; Familie
INSTRUMENTE = """Geige;Streichinstrument
Bratsche;Streichinstrument
Cello;Streichinstrument
Kontrabass;Streichinstrument
Harfe;Zupfinstrument
Gitarre;Zupfinstrument
Mandoline;Zupfinstrument
Banjo;Zupfinstrument
Ukulele;Zupfinstrument
Laute;Zupfinstrument
Trompete;Blechblasinstrument
Posaune;Blechblasinstrument
Tuba;Blechblasinstrument
Horn;Blechblasinstrument
Flügelhorn;Blechblasinstrument
Querflöte;Holzblasinstrument
Blockflöte;Holzblasinstrument
Klarinette;Holzblasinstrument
Oboe;Holzblasinstrument
Fagott;Holzblasinstrument
Saxofon;Holzblasinstrument
Pauke;Schlaginstrument
Trommel;Schlaginstrument
Xylofon;Schlaginstrument
Becken;Schlaginstrument
Triangel;Schlaginstrument
Kastagnetten;Schlaginstrument
Klavier;Tasteninstrument
Orgel;Tasteninstrument
Akkordeon;Tasteninstrument
Cembalo;Tasteninstrument"""

# Komponist ; Land
KOMPONISTEN = """Ludwig van Beethoven;Deutschland
Johann Sebastian Bach;Deutschland
Georg Friedrich Händel;Deutschland
Richard Wagner;Deutschland
Johannes Brahms;Deutschland
Wolfgang Amadeus Mozart;Österreich
Franz Schubert;Österreich
Joseph Haydn;Österreich
Johann Strauss (Sohn);Österreich
Antonio Vivaldi;Italien
Giuseppe Verdi;Italien
Giacomo Puccini;Italien
Gioachino Rossini;Italien
Frédéric Chopin;Polen
Pjotr Tschaikowski;Russland
Sergei Rachmaninow;Russland
Antonín Dvořák;Tschechien
Bedřich Smetana;Tschechien
Edvard Grieg;Norwegen
Jean Sibelius;Finnland
Claude Debussy;Frankreich
Georges Bizet;Frankreich
Maurice Ravel;Frankreich
Franz Liszt;Ungarn"""

# Abkürzung ; Bedeutung (Computer)
ABK = """WLAN;Wireless Local Area Network (Funknetz)
USB;Universal Serial Bus
PC;Personal Computer
CPU;Central Processing Unit (Prozessor)
GPU;Graphics Processing Unit (Grafikchip)
RAM;Random Access Memory (Arbeitsspeicher)
SSD;Solid State Drive
HDD;Hard Disk Drive (Festplatte)
PDF;Portable Document Format
URL;Uniform Resource Locator (Webadresse)
HTML;Hypertext Markup Language
WWW;World Wide Web
KI;Künstliche Intelligenz
GPS;Global Positioning System
LED;Light Emitting Diode (Leuchtdiode)
SMS;Short Message Service
PIN;Persönliche Identifikationsnummer
IP;Internet Protocol
DNS;Domain Name System
FAQ;Frequently Asked Questions (häufige Fragen)
OS;Operating System (Betriebssystem)
VR;Virtual Reality
App;Application (Anwendung)
JPG;Joint Photographic Experts Group (Bildformat)
MB;Megabyte
GB;Gigabyte
TB;Terabyte
HDMI;High Definition Multimedia Interface
NFC;Near Field Communication
QR-Code;Quick Response Code"""

# Erfindung ; Erfinder
ERFINDER = """Buchdruck mit beweglichen Lettern;Johannes Gutenberg
Glühbirne (praktisch nutzbar);Thomas Edison
Telefon;Alexander Graham Bell
Automobil mit Benzinmotor;Carl Benz
Dieselmotor;Rudolf Diesel
Dynamit;Alfred Nobel
Relativitätstheorie;Albert Einstein
Röntgenstrahlen (Entdeckung);Wilhelm Conrad Röntgen
Penicillin (Entdeckung);Alexander Fleming
Schwerkraftgesetz;Isaac Newton
Fernrohr-Beobachtung der Jupitermonde;Galileo Galilei
Dampfmaschine (verbessert);James Watt
Motorflug;Gebrüder Wright
Zeppelin;Ferdinand Graf von Zeppelin
Computer Z3;Konrad Zuse
World Wide Web;Tim Berners-Lee
Radioaktivität (Forschung, Polonium und Radium);Marie Curie
Evolutionstheorie;Charles Darwin
Impfung gegen Pocken;Edward Jenner
Pasteurisieren;Louis Pasteur
Blitzableiter;Benjamin Franklin
Fahrrad-Vorläufer Laufmaschine;Karl Drais
Kühlschrank mit Ammoniak (Kältemaschine);Carl von Linde
Wechselstrom-Motor;Nikola Tesla
Funk-Telegrafie (Radio);Guglielmo Marconi
Teddybär (in Deutschland);Margarete Steiff
Jeans mit Nieten;Levi Strauss und Jacob Davis
Kaffeefilter;Melitta Bentz
Periodensystem;Dmitri Mendelejew
Elektromagnetische Induktion;Michael Faraday"""

# Ereignis ; Jahr
JAHRE = """Fall der Berliner Mauer;1989
Deutsche Wiedervereinigung;1990
Christoph Kolumbus erreicht Amerika;1492
Erste Mondlandung;1969
Ende des Zweiten Weltkriegs in Europa;1945
Beginn des Ersten Weltkriegs;1914
Beginn des Zweiten Weltkriegs;1939
Gründung der Bundesrepublik Deutschland;1949
Bau der Berliner Mauer;1961
Thesenanschlag Martin Luthers;1517
Untergang der Titanic;1912
Französische Revolution (Sturm auf die Bastille);1789
Unabhängigkeitserklärung der USA;1776
Einführung des Euro als Bargeld;2002
Erster Flug der Gebrüder Wright;1903
Gründung der Türkischen Republik;1923
Eroberung Konstantinopels durch die Osmanen;1453
Kaiserkrönung Karls des Großen;800
Ende des Ersten Weltkriegs;1918
Erster Mensch im Weltraum (Juri Gagarin);1961
Fußball-WM-Sieg Deutschlands in Rio;2014
Fußball-WM in Deutschland (Sommermärchen);2006
Erstes iPhone vorgestellt;2007
Gründung der Europäischen Union (Vertrag von Maastricht in Kraft);1993
Reaktorunglück von Tschernobyl;1986
Anschläge vom 11. September in den USA;2001
Fußball-WM-Sieg Deutschlands in Bern (Wunder von Bern);1954
Olympische Sommerspiele in München;1972
Ende des Dreißigjährigen Krieges;1648
Gründung des Deutschen Kaiserreichs;1871"""

# Planet in Reihenfolge
PLANETEN = ["Merkur","Venus","Erde","Mars","Jupiter","Saturn","Uranus","Neptun"]

# Obst/Gemüse
OBST = "Apfel Birne Kirsche Pflaume Erdbeere Himbeere Banane Ananas Mango Kiwi Orange Mandarine Zitrone Weintraube Pfirsich Aprikose Melone Johannisbeere Stachelbeere Heidelbeere Granatapfel Feige Dattel Papaya Litschi".split()
GEMUESE = "Karotte Kartoffel Zwiebel Knoblauch Brokkoli Blumenkohl Spinat Lauch Kohlrabi Rosenkohl Sellerie Radieschen Rote_Bete Spargel Erbse Bohne Linse Kürbis Zucchini Aubergine Paprika Gurke Salat Weißkohl Rotkohl".split()

# Kontinente höchster Berg
BERGE = """Asien;Mount Everest
Afrika;Kilimandscharo
Europa (meist genannt);Mont Blanc
Südamerika;Aconcagua
Nordamerika;Denali
Antarktika;Mount Vinson
Australien (Festland);Mount Kosciuszko"""
