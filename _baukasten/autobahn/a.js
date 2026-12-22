/* =================== DATEN: KARTE DEUTSCHLAND =================== */
let SAVEK='ab2-save';KIT.cloudHas(['!ab2-save','!ab2-sand']);
const LAT0=51.2,LON0=10.4,KX=Math.cos(51*Math.PI/180)*111.3,KY=111.2;
/* Mercator-Projektion (Norden immer oben, wie bei Kartendiensten) – um Deutschland maßstabsgleich */
const KM0=6371*Math.cos(51*Math.PI/180),Y0=Math.log(Math.tan(Math.PI/4+LAT0*Math.PI/360));
const P=(lat,lon)=>{const la=Math.max(-80,Math.min(84,lat));return [(lon-LON0)*Math.PI/180*KM0,-(Math.log(Math.tan(Math.PI/4+la*Math.PI/360))-Y0)*KM0];};
const HAV=(a,b,c,d)=>{const r=Math.PI/180;const x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*6371*Math.asin(Math.sqrt(x));};
/* Länder / Regionen */
const REG={
 BY:{n:'Bayern',e:'🥨',p:0},BW:{n:'Baden-Württemberg',e:'🏰',p:6e6},HE:{n:'Hessen',e:'🏙️',p:7e6},TH:{n:'Thüringen',e:'🌲',p:5e6},SN:{n:'Sachsen',e:'🏯',p:6e6},
 NW:{n:'Nordrhein-Westfalen',e:'🏭',p:14e6},RP:{n:'Rheinland-Pfalz',e:'🍇',p:7e6},SL:{n:'Saarland',e:'⛏️',p:3e6},NI:{n:'Niedersachsen',e:'🐎',p:12e6},HB:{n:'Bremen',e:'🎺',p:4e6},
 HH:{n:'Hamburg',e:'⚓',p:9e6},SH:{n:'Schleswig-Holstein',e:'🌊',p:8e6},MV:{n:'Mecklenburg-Vorpommern',e:'⛵',p:8e6},BB:{n:'Brandenburg',e:'🦅',p:8e6},BE:{n:'Berlin',e:'🐻',p:12e6},ST:{n:'Sachsen-Anhalt',e:'🏛️',p:6e6},
 AT:{n:'Österreich',e:'🇦🇹',p:20e6,lv:8,ab:1},CH:{n:'Schweiz',e:'🇨🇭',p:24e6,lv:10,ab:1},FR:{n:'Frankreich',e:'🇫🇷',p:18e6,lv:9,ab:1},NL:{n:'Niederlande',e:'🇳🇱',p:20e6,lv:9,ab:1},BL:{n:'Belgien & Luxemburg',e:'🇧🇪',p:18e6,lv:10,ab:1},CZ:{n:'Tschechien',e:'🇨🇿',p:18e6,lv:9,ab:1},PL:{n:'Polen',e:'🇵🇱',p:20e6,lv:11,ab:1}};
/* Städte: Name|Breite|Länge|Einwohner in Tausend|Region */
const CITY_RAW=`München|48.137|11.575|1500|BY
Nürnberg|49.452|11.077|520|BY
Augsburg|48.371|10.898|300|BY
Regensburg|49.013|12.101|155|BY
Ingolstadt|48.766|11.426|140|BY
Würzburg|49.792|9.953|128|BY
Landshut|48.537|12.152|74|BY
Passau|48.574|13.461|53|BY
Rosenheim|47.856|12.128|64|BY
Straubing|48.881|12.573|48|BY
Deggendorf|48.84|12.96|34|BY
Dingolfing|48.63|12.49|20|BY
Freising|48.40|11.75|48|BY
Erding|48.31|11.91|36|BY
Moosburg|48.47|11.94|19|BY
Vilsbiburg|48.45|12.36|12|BY
Ergoldsbach|48.69|12.20|8|BY
Essenbach|48.61|12.22|12|BY
Rottenburg a.d. Laaber|48.70|12.03|8|BY
Hohenthann|48.66|12.09|4|BY
Bamberg|49.89|10.89|77|BY
Bayreuth|49.95|11.58|74|BY
Hof|50.31|11.92|46|BY
Weiden|49.68|12.16|43|BY
Amberg|49.44|11.86|42|BY
Schweinfurt|50.05|10.23|54|BY
Aschaffenburg|49.97|9.15|71|BY
Kempten|47.73|10.31|70|BY
Memmingen|47.99|10.18|45|BY
Garmisch-Partenkirchen|47.49|11.10|27|BY
Stuttgart|48.775|9.18|630|BW
Karlsruhe|49.007|8.40|308|BW
Mannheim|49.49|8.47|310|BW
Freiburg|47.99|7.84|231|BW
Heidelberg|49.40|8.67|160|BW
Heilbronn|49.14|9.22|126|BW
Ulm|48.40|9.99|126|BW
Konstanz|47.66|9.17|85|BW
Pforzheim|48.89|8.70|125|BW
Frankfurt|50.11|8.68|760|HE
Wiesbaden|50.08|8.24|278|HE
Kassel|51.31|9.48|200|HE
Darmstadt|49.87|8.65|160|HE
Gießen|50.58|8.68|90|HE
Fulda|50.55|9.68|68|HE
Köln|50.94|6.96|1080|NW
Düsseldorf|51.23|6.78|620|NW
Dortmund|51.51|7.47|590|NW
Essen|51.46|7.01|580|NW
Duisburg|51.43|6.76|500|NW
Bochum|51.48|7.22|365|NW
Münster|51.96|7.63|315|NW
Bielefeld|52.02|8.53|335|NW
Bonn|50.73|7.10|330|NW
Aachen|50.78|6.08|250|NW
Wuppertal|51.26|7.15|355|NW
Siegen|50.87|8.02|100|NW
Paderborn|51.72|8.75|150|NW
Hannover|52.37|9.73|535|NI
Braunschweig|52.27|10.52|250|NI
Osnabrück|52.28|8.05|165|NI
Oldenburg|53.14|8.21|170|NI
Göttingen|51.54|9.93|118|NI
Wolfsburg|52.42|10.79|125|NI
Lüneburg|53.25|10.41|77|NI
Bremen|53.08|8.80|565|HB
Bremerhaven|53.54|8.58|113|HB
Hamburg|53.55|9.99|1850|HH
Kiel|54.32|10.13|247|SH
Lübeck|53.87|10.69|217|SH
Flensburg|54.79|9.44|90|SH
Rostock|54.09|12.10|209|MV
Schwerin|53.63|11.41|96|MV
Stralsund|54.31|13.09|59|MV
Neubrandenburg|53.56|13.26|63|MV
Potsdam|52.39|13.06|180|BB
Cottbus|51.76|14.33|99|BB
Frankfurt (Oder)|52.34|14.55|57|BB
Berlin|52.52|13.40|3700|BE
Magdeburg|52.13|11.63|237|ST
Halle|51.48|11.97|238|ST
Dessau|51.84|12.24|77|ST
Leipzig|51.34|12.37|600|SN
Dresden|51.05|13.74|560|SN
Chemnitz|50.83|12.92|245|SN
Zwickau|50.72|12.49|88|SN
Görlitz|51.15|14.99|56|SN
Plauen|50.50|12.14|64|SN
Erfurt|50.98|11.03|214|TH
Jena|50.93|11.59|110|TH
Gera|50.88|12.08|93|TH
Weimar|50.98|11.33|65|TH
Eisenach|50.98|10.32|42|TH
Mainz|50.00|8.27|218|RP
Koblenz|50.36|7.59|114|RP
Trier|49.75|6.64|110|RP
Kaiserslautern|49.44|7.77|100|RP
Ludwigshafen|49.48|8.44|172|RP
Saarbrücken|49.24|6.99|180|SL
Salzburg|47.81|13.04|155|AT
Linz|48.31|14.29|207|AT
Innsbruck|47.27|11.39|131|AT
Wien|48.21|16.37|1900|AT
Zürich|47.37|8.54|420|CH
Basel|47.56|7.59|175|CH
Straßburg|48.57|7.75|285|FR
Metz|49.12|6.18|117|FR
Amsterdam|52.37|4.90|870|NL
Venlo|51.37|6.17|100|NL
Arnheim|51.98|5.91|160|NL
Lüttich|50.63|5.57|195|BL
Luxemburg|49.61|6.13|130|BL
Prag|50.08|14.43|1300|CZ
Pilsen|49.75|13.38|175|CZ
Stettin|53.43|14.55|400|PL
Posen|52.41|16.93|530|PL
Erlangen|49.60|11.00|113|BY
Fürth|49.48|10.99|129|BY
Neu-Ulm|48.39|10.01|60|BY
Ansbach|49.30|10.57|42|BY
Coburg|50.26|10.96|41|BY
Kaufbeuren|47.88|10.62|44|BY
Neumarkt i.d.OPf.|49.28|11.46|41|BY
Schwabach|49.33|11.02|41|BY
Forchheim|49.72|11.06|32|BY
Fürstenfeldbruck|48.18|11.25|37|BY
Dachau|48.26|11.43|48|BY
Germering|48.13|11.37|40|BY
Starnberg|48.00|11.34|23|BY
Weilheim|47.84|11.14|23|BY
Bad Tölz|47.76|11.56|19|BY
Traunstein|47.87|12.64|21|BY
Burghausen|48.17|12.83|19|BY
Altötting|48.23|12.68|13|BY
Mühldorf am Inn|48.25|12.52|21|BY
Neuburg an der Donau|48.73|11.18|30|BY
Eichstätt|48.89|11.18|13|BY
Kelheim|48.92|11.88|17|BY
Abensberg|48.82|11.85|14|BY
Mainburg|48.64|11.78|15|BY
Pfaffenhofen|48.53|11.51|27|BY
Schrobenhausen|48.56|11.26|17|BY
Neustadt an der Donau|48.80|11.77|15|BY
Mallersdorf-Pfaffenberg|48.77|12.23|7|BY
Geiselhöring|48.83|12.40|7|BY
Bogen|48.91|12.69|10|BY
Plattling|48.78|12.87|13|BY
Landau an der Isar|48.67|12.69|14|BY
Eggenfelden|48.40|12.76|14|BY
Pfarrkirchen|48.43|12.94|13|BY
Vilshofen|48.63|13.19|17|BY
Regen|48.97|13.13|11|BY
Zwiesel|49.02|13.24|9|BY
Freyung|48.81|13.55|7|BY
Cham|49.22|12.66|17|BY
Furth im Wald|49.31|12.84|9|BY
Schwandorf|49.33|12.11|29|BY
Tirschenreuth|49.88|12.33|9|BY
Marktredwitz|50.00|12.08|17|BY
Selb|50.17|12.13|15|BY
Kulmbach|50.10|11.45|26|BY
Lichtenfels|50.14|11.06|20|BY
Kronach|50.24|11.33|17|BY
Bad Kissingen|50.20|10.08|22|BY
Kitzingen|49.74|10.16|22|BY
Bad Neustadt an der Saale|50.32|10.21|15|BY
Haßfurt|50.03|10.51|13|BY
Lohr am Main|49.99|9.58|15|BY
Miltenberg|49.70|9.26|9|BY
Rothenburg ob der Tauber|49.38|10.18|11|BY
Dinkelsbühl|49.07|10.32|12|BY
Weißenburg|49.03|10.97|18|BY
Gunzenhausen|49.11|10.75|17|BY
Nördlingen|48.85|10.49|20|BY
Donauwörth|48.72|10.78|20|BY
Dillingen an der Donau|48.58|10.49|19|BY
Günzburg|48.45|10.28|21|BY
Krumbach|48.24|10.36|13|BY
Mindelheim|48.05|10.49|15|BY
Landsberg am Lech|48.05|10.87|29|BY
Füssen|47.57|10.70|15|BY
Lindau|47.55|9.68|25|BY
Sonthofen|47.52|10.28|21|BY
Immenstadt|47.56|10.22|14|BY
Bad Reichenhall|47.72|12.88|18|BY
Berchtesgaden|47.63|13.00|8|BY
Wasserburg am Inn|48.06|12.23|13|BY
Ebersberg|48.08|11.97|12|BY
Freilassing|47.84|12.98|17|BY
Herzogenaurach|49.57|10.88|24|BY
Lauf an der Pegnitz|49.51|11.28|26|BY
Zirndorf|49.44|10.95|26|BY
Roth|49.25|11.09|25|BY
Hersbruck|49.51|11.43|12|BY
Sulzbach-Rosenberg|49.50|11.75|20|BY
Burglengenfeld|49.21|12.04|14|BY
Neutraubling|48.99|12.20|14|BY
Unterschleißheim|48.28|11.58|29|BY
Garching|48.25|11.65|18|BY
Ottobrunn|48.06|11.66|21|BY
Unterhaching|48.06|11.62|26|BY
Puchheim|48.17|11.35|21|BY
Olching|48.21|11.33|28|BY
Gauting|48.07|11.38|21|BY
Wolfratshausen|47.91|11.42|19|BY
Geretsried|47.86|11.48|25|BY
Penzberg|47.75|11.38|17|BY
Murnau|47.68|11.20|12|BY
Pocking|48.40|13.31|16|BY
Waldkraiburg|48.21|12.40|23|BY
Simbach am Inn|48.27|13.02|10|BY
Ergolding|48.58|12.20|13|BY
Altdorf bei Landshut|48.56|12.11|11|BY
Geisenhausen|48.47|12.26|7|BY
Neufahrn in Niederbayern|48.73|12.19|4|BY
Pfeffenhausen|48.66|11.97|5|BY
Reutlingen|48.49|9.21|116|BW
Esslingen|48.74|9.31|93|BW
Ludwigsburg|48.89|9.19|94|BW
Tübingen|48.52|9.06|91|BW
Villingen-Schwenningen|48.06|8.46|86|BW
Göppingen|48.70|9.65|58|BW
Sindelfingen|48.71|9.00|65|BW
Böblingen|48.68|9.01|50|BW
Aalen|48.84|10.09|68|BW
Schwäbisch Gmünd|48.80|9.80|61|BW
Friedrichshafen|47.65|9.48|61|BW
Offenburg|48.47|7.94|60|BW
Waiblingen|48.83|9.32|56|BW
Baden-Baden|48.76|8.24|55|BW
Ravensburg|47.78|9.61|50|BW
Rastatt|48.86|8.20|50|BW
Heidenheim|48.68|10.15|50|BW
Lörrach|47.61|7.66|49|BW
Leonberg|48.80|9.01|48|BW
Bruchsal|49.12|8.60|45|BW
Schwäbisch Hall|49.11|9.74|41|BW
Nürtingen|48.63|9.34|41|BW
Kirchheim unter Teck|48.65|9.45|41|BW
Weinheim|49.55|8.67|45|BW
Sinsheim|49.25|8.88|35|BW
Biberach an der Riß|48.10|9.79|33|BW
Singen|47.76|8.84|48|BW
Rottweil|48.17|8.63|25|BW
Tuttlingen|47.98|8.82|36|BW
Balingen|48.27|8.85|35|BW
Albstadt|48.21|9.02|45|BW
Ettlingen|48.94|8.41|39|BW
Bietigheim-Bissingen|48.96|9.13|43|BW
Fellbach|48.81|9.28|45|BW
Lahr|48.34|7.87|47|BW
Kehl|48.57|7.81|37|BW
Emmendingen|48.12|7.85|28|BW
Mosbach|49.35|9.15|23|BW
Crailsheim|49.13|10.07|35|BW
Ellwangen|48.96|10.13|25|BW
Wertheim|49.76|9.52|23|BW
Bad Mergentheim|49.49|9.77|24|BW
Freudenstadt|48.46|8.41|24|BW
Calw|48.71|8.74|24|BW
Überlingen|47.77|9.16|23|BW
Sigmaringen|48.09|9.22|17|BW
Waldshut-Tiengen|47.62|8.21|24|BW
Rheinfelden (Baden)|47.56|7.79|33|BW
Schorndorf|48.80|9.53|40|BW
Backnang|48.95|9.43|38|BW
Ehingen|48.28|9.72|26|BW
Wangen im Allgäu|47.69|9.83|27|BW
Offenbach|50.10|8.77|130|HE
Hanau|50.13|8.92|97|HE
Marburg|50.81|8.77|77|HE
Rüsselsheim|49.99|8.42|66|HE
Wetzlar|50.56|8.50|53|HE
Bad Homburg|50.23|8.62|54|HE
Oberursel|50.20|8.58|46|HE
Rodgau|50.02|8.88|45|HE
Dreieich|50.02|8.69|42|HE
Bensheim|49.68|8.62|41|HE
Hofheim am Taunus|50.09|8.45|40|HE
Maintal|50.15|8.84|39|HE
Limburg an der Lahn|50.39|8.06|36|HE
Bad Hersfeld|50.87|9.71|30|HE
Friedberg (Hessen)|50.34|8.75|29|HE
Viernheim|49.54|8.58|34|HE
Langen|49.99|8.67|38|HE
Neu-Isenburg|50.05|8.70|38|HE
Mörfelden-Walldorf|49.99|8.58|35|HE
Dietzenbach|50.01|8.79|34|HE
Lampertheim|49.60|8.47|32|HE
Baunatal|51.25|9.42|28|HE
Eschwege|51.19|10.05|20|HE
Korbach|51.28|8.87|24|HE
Alsfeld|50.75|9.27|16|HE
Bad Nauheim|50.36|8.75|33|HE
Heppenheim|49.64|8.64|26|HE
Idstein|50.22|8.27|25|HE
Gelsenkirchen|51.51|7.10|260|NW
Mönchengladbach|51.19|6.44|261|NW
Krefeld|51.33|6.56|227|NW
Oberhausen|51.47|6.85|210|NW
Hagen|51.36|7.47|189|NW
Hamm|51.68|7.82|180|NW
Mülheim an der Ruhr|51.43|6.88|170|NW
Leverkusen|51.03|6.98|163|NW
Solingen|51.17|7.08|159|NW
Herne|51.54|7.22|156|NW
Neuss|51.20|6.69|152|NW
Bottrop|51.52|6.92|117|NW
Recklinghausen|51.61|7.20|111|NW
Remscheid|51.18|7.19|111|NW
Bergisch Gladbach|50.99|7.13|111|NW
Moers|51.45|6.63|104|NW
Gütersloh|51.91|8.38|101|NW
Witten|51.44|7.33|96|NW
Iserlohn|51.38|7.70|92|NW
Düren|50.80|6.48|91|NW
Ratingen|51.30|6.85|87|NW
Marl|51.66|7.09|84|NW
Lünen|51.62|7.52|86|NW
Velbert|51.34|7.04|81|NW
Minden|52.29|8.92|82|NW
Viersen|51.26|6.39|77|NW
Gladbeck|51.57|6.99|75|NW
Rheine|52.28|7.44|76|NW
Dorsten|51.66|6.96|75|NW
Troisdorf|50.82|7.15|75|NW
Detmold|51.94|8.88|74|NW
Arnsberg|51.40|8.06|73|NW
Castrop-Rauxel|51.55|7.31|73|NW
Bocholt|51.84|6.62|71|NW
Lüdenscheid|51.22|7.63|72|NW
Dinslaken|51.56|6.74|67|NW
Herford|52.11|8.67|66|NW
Kerpen|50.87|6.70|66|NW
Grevenbroich|51.09|6.59|64|NW
Unna|51.54|7.69|59|NW
Wesel|51.66|6.62|60|NW
Euskirchen|50.66|6.79|58|NW
Bergheim|50.95|6.64|62|NW
Hürth|50.88|6.86|59|NW
Lippstadt|51.67|8.35|67|NW
Soest|51.57|8.11|47|NW
Ahlen|51.76|7.89|53|NW
Meschede|51.35|8.28|30|NW
Kleve|51.79|6.14|52|NW
Coesfeld|51.95|7.17|36|NW
Borken|51.84|6.86|42|NW
Olpe|51.03|7.85|25|NW
Gummersbach|51.03|7.56|51|NW
Bad Salzuflen|52.09|8.75|54|NW
Höxter|51.77|9.38|29|NW
Brilon|51.40|8.57|25|NW
Hilden|51.17|6.94|55|NW
Langenfeld|51.11|6.95|59|NW
Siegburg|50.80|7.21|41|NW
Bad Oeynhausen|52.20|8.80|49|NW
Lemgo|52.03|8.90|41|NW
Salzgitter|52.15|10.33|104|NI
Hildesheim|52.15|9.95|101|NI
Delmenhorst|53.05|8.63|77|NI
Wilhelmshaven|53.53|8.11|76|NI
Celle|52.62|10.08|69|NI
Garbsen|52.42|9.60|61|NI
Hameln|52.10|9.36|57|NI
Lingen|52.52|7.32|55|NI
Langenhagen|52.45|9.74|54|NI
Nordhorn|52.43|7.07|54|NI
Wolfenbüttel|52.16|10.54|52|NI
Goslar|51.91|10.43|50|NI
Peine|52.32|10.23|50|NI
Emden|53.37|7.21|50|NI
Cuxhaven|53.87|8.69|48|NI
Stade|53.60|9.48|47|NI
Gifhorn|52.48|10.55|42|NI
Lehrte|52.37|9.98|44|NI
Melle|52.20|8.34|46|NI
Wunstorf|52.43|9.43|41|NI
Aurich|53.47|7.48|42|NI
Leer|53.23|7.45|35|NI
Papenburg|53.08|7.40|37|NI
Cloppenburg|52.85|8.05|36|NI
Vechta|52.73|8.29|33|NI
Meppen|52.69|7.29|35|NI
Nienburg|52.64|9.21|32|NI
Uelzen|52.97|10.56|34|NI
Buxtehude|53.48|9.70|40|NI
Winsen (Luhe)|53.36|10.21|35|NI
Osterode am Harz|51.73|10.25|21|NI
Northeim|51.71|10.00|29|NI
Einbeck|51.82|9.87|31|NI
Holzminden|51.83|9.45|20|NI
Soltau|52.99|9.84|22|NI
Verden|52.92|9.23|28|NI
Rotenburg (Wümme)|53.11|9.40|22|NI
Nordenham|53.49|8.48|26|NI
Varel|53.40|8.14|24|NI
Jever|53.57|7.90|14|NI
Norden|53.60|7.21|25|NI
Helmstedt|52.23|11.01|25|NI
Neumünster|54.07|9.98|80|SH
Norderstedt|53.71|10.00|80|SH
Elmshorn|53.75|9.65|50|SH
Pinneberg|53.66|9.80|44|SH
Wedel|53.58|9.70|34|SH
Ahrensburg|53.67|10.24|34|SH
Itzehoe|53.93|9.51|32|SH
Rendsburg|54.30|9.66|28|SH
Schleswig|54.52|9.56|25|SH
Heide|54.20|9.10|22|SH
Husum|54.48|9.05|23|SH
Bad Oldesloe|53.81|10.38|25|SH
Eckernförde|54.47|9.84|22|SH
Geesthacht|53.44|10.37|31|SH
Ratzeburg|53.70|10.76|15|SH
Neustadt in Holstein|54.10|10.81|15|SH
Plön|54.16|10.42|9|SH
Bad Segeberg|53.94|10.31|18|SH
Kaltenkirchen|53.83|9.96|22|SH
Mölln|53.63|10.69|19|SH
Greifswald|54.09|13.38|59|MV
Wismar|53.89|11.46|43|MV
Güstrow|53.79|12.18|29|MV
Waren (Müritz)|53.52|12.68|21|MV
Neustrelitz|53.36|13.07|20|MV
Parchim|53.43|11.85|18|MV
Ludwigslust|53.33|11.50|12|MV
Anklam|53.86|13.69|12|MV
Pasewalk|53.51|13.99|10|MV
Bergen auf Rügen|54.42|13.43|14|MV
Ribnitz-Damgarten|54.24|12.43|15|MV
Wolgast|54.05|13.77|12|MV
Demmin|53.91|13.04|10|MV
Hagenow|53.43|11.19|12|MV
Brandenburg an der Havel|52.41|12.56|72|BB
Oranienburg|52.75|13.24|47|BB
Eberswalde|52.83|13.82|39|BB
Falkensee|52.56|13.09|44|BB
Bernau bei Berlin|52.68|13.59|40|BB
Königs Wusterhausen|52.30|13.63|38|BB
Fürstenwalde|52.36|14.06|32|BB
Neuruppin|52.93|12.80|31|BB
Schwedt/Oder|53.06|14.28|30|BB
Senftenberg|51.53|14.00|24|BB
Prenzlau|53.32|13.86|19|BB
Spremberg|51.57|14.37|22|BB
Eisenhüttenstadt|52.15|14.64|24|BB
Luckenwalde|52.09|13.17|21|BB
Rathenow|52.60|12.34|24|BB
Wittenberge|53.00|11.75|17|BB
Guben|51.95|14.72|17|BB
Finsterwalde|51.63|13.71|16|BB
Lübben|51.94|13.89|14|BB
Templin|53.12|13.50|16|BB
Strausberg|52.58|13.88|27|BB
Zossen|52.22|13.45|20|BB
Ludwigsfelde|52.30|13.26|27|BB
Jüterbog|51.99|13.08|12|BB
Lutherstadt Wittenberg|51.87|12.65|45|ST
Halberstadt|51.90|11.05|40|ST
Stendal|52.60|11.86|39|ST
Bitterfeld-Wolfen|51.62|12.32|37|ST
Weißenfels|51.20|11.97|40|ST
Merseburg|51.36|11.99|33|ST
Bernburg|51.79|11.74|32|ST
Naumburg|51.15|11.81|32|ST
Wernigerode|51.84|10.79|32|ST
Schönebeck|52.02|11.73|30|ST
Zeitz|51.05|12.14|27|ST
Sangerhausen|51.47|11.30|26|ST
Aschersleben|51.75|11.46|26|ST
Quedlinburg|51.79|11.15|24|ST
Köthen|51.75|11.97|25|ST
Burg|52.27|11.86|22|ST
Salzwedel|52.85|11.15|23|ST
Lutherstadt Eisleben|51.53|11.55|23|ST
Genthin|52.41|12.16|14|ST
Haldensleben|52.29|11.41|19|ST
Bautzen|51.18|14.42|38|SN
Freiberg|50.91|13.34|40|SN
Pirna|50.96|13.94|38|SN
Hoyerswerda|51.44|14.24|31|SN
Radebeul|51.11|13.66|34|SN
Riesa|51.31|13.29|30|SN
Meißen|51.16|13.47|28|SN
Freital|51.00|13.65|39|SN
Grimma|51.24|12.73|28|SN
Zittau|50.90|14.81|25|SN
Delitzsch|51.53|12.34|25|SN
Döbeln|51.12|13.12|24|SN
Markkleeberg|51.28|12.37|25|SN
Annaberg-Buchholz|50.58|13.00|20|SN
Aue-Bad Schlema|50.59|12.70|20|SN
Glauchau|50.82|12.54|22|SN
Reichenbach im Vogtland|50.62|12.30|20|SN
Torgau|51.56|13.01|20|SN
Oschatz|51.30|13.11|14|SN
Kamenz|51.27|14.10|14|SN
Weißwasser|51.50|14.64|16|SN
Mittweida|50.99|12.98|15|SN
Borna|51.12|12.50|19|SN
Crimmitschau|50.82|12.38|18|SN
Werdau|50.73|12.38|21|SN
Auerbach im Vogtland|50.51|12.40|18|SN
Suhl|50.61|10.69|36|TH
Nordhausen|51.50|10.79|41|TH
Gotha|50.95|10.70|45|TH
Mühlhausen|51.21|10.45|36|TH
Altenburg|50.99|12.43|31|TH
Ilmenau|50.68|10.92|38|TH
Saalfeld|50.65|11.36|29|TH
Arnstadt|50.83|10.95|28|TH
Sonneberg|50.36|11.17|24|TH
Meiningen|50.57|10.41|25|TH
Sömmerda|51.16|11.12|19|TH
Rudolstadt|50.72|11.33|25|TH
Apolda|51.03|11.51|21|TH
Greiz|50.66|12.20|20|TH
Bad Salzungen|50.81|10.23|25|TH
Schmalkalden|50.72|10.45|19|TH
Pößneck|50.69|11.60|12|TH
Bad Langensalza|51.11|10.65|17|TH
Hildburghausen|50.43|10.73|12|TH
Leinefelde-Worbis|51.39|10.32|19|TH
Heilbad Heiligenstadt|51.38|10.14|17|TH
Neuwied|50.43|7.46|65|RP
Worms|49.63|8.36|83|RP
Speyer|49.32|8.43|51|RP
Frankenthal|49.53|8.35|49|RP
Landau in der Pfalz|49.20|8.12|47|RP
Pirmasens|49.20|7.60|40|RP
Zweibrücken|49.25|7.36|34|RP
Bad Kreuznach|49.84|7.87|51|RP
Idar-Oberstein|49.71|7.31|28|RP
Neustadt an der Weinstraße|49.35|8.14|53|RP
Ingelheim|49.97|8.06|35|RP
Andernach|50.44|7.40|30|RP
Bingen am Rhein|49.97|7.90|25|RP
Mayen|50.33|7.22|19|RP
Bitburg|49.97|6.53|15|RP
Wittlich|49.99|6.89|19|RP
Bad Neuenahr-Ahrweiler|50.54|7.11|28|RP
Montabaur|50.44|7.83|14|RP
Haßloch|49.36|8.26|21|RP
Germersheim|49.22|8.37|21|RP
Alzey|49.75|8.12|19|RP
Neunkirchen|49.35|7.18|46|SL
Homburg|49.33|7.34|42|SL
Völklingen|49.25|6.86|39|SL
St. Ingbert|49.28|7.12|35|SL
Saarlouis|49.31|6.75|34|SL
Merzig|49.44|6.64|30|SL
St. Wendel|49.47|7.17|26|SL
Dillingen/Saar|49.36|6.73|20|SL
Ho-Chi-Minh-Stadt|10.782|106.693|3467|VNM
Hanoi|21.035|105.848|2189|VNM
Hải Phòng|20.832|106.678|984|VNM
Đà Nẵng|16.06|108.25|887|VNM
Biên Hòa|10.97|106.83|653|VNM
Cần Thơ|10.05|105.77|560|VNM
Huế|16.47|107.58|475|VNM
Vinh|18.7|105.68|435|VNM
Quy Nhơn|13.78|109.18|403|VNM
Istanbul|41.107|29.008|9000|TUR
Ankara|39.929|32.862|3307|TUR
Izmir|38.438|27.15|2323|TUR
Bursa|40.202|29.068|1359|TUR
Adana|36.997|35.318|1198|TUR
Gaziantep|37.077|37.383|843|TUR
Diyarbakır|37.92|40.23|636|TUR
Antalya|36.892|30.698|624|TUR
Samsun|41.28|36.344|538|TUR
Mersin|36.8|34.62|538|TUR
Kayseri|38.735|35.49|532|TUR
Konya|37.877|32.473|518|TUR
Eskişehir|39.795|30.53|466|TUR
Tarsus|36.92|34.88|447|TUR
Malatya|38.37|38.3|442|TUR
Şanlıurfa|37.17|38.795|413|TUR
Budapest|47.502|19.081|1679|HUN
Debrecen|47.53|21.63|204|HUN
Miskolc|48.1|20.78|173|HUN
Szeged|46.25|20.15|165|HUN
Pécs|46.08|18.22|157|HUN
Győr|47.7|17.63|128|HUN
Nyíregyháza|47.965|21.719|116|HUN
Kecskemét|46.9|19.7|110|HUN
Székesfehérvár|47.195|18.408|102|HUN
Bukarest|44.435|26.098|1742|ROU
Iași|47.168|27.575|326|ROU
Timisoara|45.759|21.223|304|ROU
Krajowa|44.326|23.826|298|ROU
Galatz|45.456|28.046|294|ROU
Klausenburg|46.788|23.598|282|ROU
Brașov|45.648|25.607|276|ROU
Konstanza|44.203|28.61|267|ROU
Ploiești|44.947|26.036|229|ROU
Oradea|47.05|21.92|207|ROU
Barchau|46.578|26.92|171|ROU
Pitești|44.856|24.876|168|ROU
Hermannstadt|45.797|24.137|152|ROU
Arad|46.17|21.32|150|ROU
Neumarkt am Mieresch|46.558|24.558|147|ROU
Baia Mare|47.659|23.579|133|ROU
Buzau|45.157|26.807|131|ROU
Sathmar|47.792|22.885|112|ROU
Botoschan|47.748|26.66|112|ROU
Râmnicu Vâlcea|45.11|24.383|108|ROU
Piatra Neamț|46.94|26.383|103|ROU
Turm Severin|44.646|22.666|102|ROU
Damaskus|33.502|36.298|2466|SYR
Aleppo|36.232|37.168|1602|SYR
Homs|34.732|36.718|775|SYR
Hama|35.15|36.73|419|SYR
Genf|46.21|6.14|620|CH
Bern|46.917|7.467|138|CH
Lausanne|46.53|6.65|133|CH
Luzern|47.05|8.28|125|CH
Stockholm|59.353|18.095|1253|SWE
Göteborg|57.75|12.0|504|SWE
Malmö|55.583|13.033|262|SWE
Uppsala|59.86|17.64|128|SWE
Kathmandu|27.719|85.315|895|NPL
Pokhara|28.264|83.972|200|NPL
Biratnagar|26.484|87.283|182|NPL
Bangkok|13.752|100.515|5104|THA
Udon Thani|17.405|102.789|231|THA
Chon Buri|13.4|101.0|216|THA
Lissabon|38.725|-9.147|1406|PRT
Porto|41.152|-8.622|668|PRT
Braga|41.555|-8.421|413|PRT
Setúbal|38.53|-8.9|117|PRT
Funchal|32.65|-16.88|102|PRT
Madrid|40.402|-3.685|2784|ESP
Barcelona|41.385|2.181|2460|ESP
Valencia|39.487|-0.402|805|ESP
Sevilla|37.405|-5.98|703|ESP
Málaga|36.72|-4.42|529|ESP
Saragossa|41.65|-0.89|449|ESP
Bilbao|43.25|-2.93|438|ESP
Las Palmas de Gran Canaria|28.1|-15.43|351|ESP
Murcia|37.98|-1.13|330|ESP
Vigo|42.22|-8.73|293|ESP
Córdoba|37.88|-4.77|280|ESP
Alicante|38.351|-0.484|277|ESP
Valladolid|41.65|-4.75|276|ESP
Gijón|43.53|-5.67|271|ESP
Palma|39.574|2.654|264|ESP
A Coruña|43.33|-8.42|243|ESP
Granada|37.165|-3.585|238|ESP
Santa Cruz de Tenerife|28.47|-16.25|222|ESP
Pamplona|42.82|-1.65|193|ESP
Donostia/San Sebastián|43.32|-1.98|184|ESP
Santander|43.38|-3.8|183|ESP
Vitoria-Gasteiz|42.85|-2.67|174|ESP
Castellón de la Plana|39.97|-0.05|172|ESP
Salamanca|40.97|-5.67|159|ESP
Cádiz|36.535|-6.225|142|ESP
León|42.58|-5.57|134|ESP
Cartagena|37.6|-0.98|131|ESP
Burgos|42.35|-3.68|130|ESP
Almería|36.83|-2.43|125|ESP
Marbella|36.517|-4.883|120|ESP
Mataró|41.54|2.45|116|ESP
Ourense|42.33|-7.87|108|ESP
Logroño|42.47|-2.43|104|ESP
Algeciras|36.127|-5.467|102|ESP
Riad|24.643|46.771|4206|SAU
Dschidda|21.519|39.217|2867|SAU
Mekka|21.432|39.818|1324|SAU
Dammam|26.43|50.098|1027|SAU
Medina|24.502|39.578|1010|SAU
Al Hillah|23.489|46.756|595|SAU
Ta'if|21.262|40.382|531|SAU
Tabuk|28.384|36.555|455|SAU
Hofuf|25.349|49.586|400|SAU
Den Haag|52.08|4.27|703|NL
Utrecht|52.1|5.12|320|NL
Eindhoven|51.43|5.5|210|NL
Groningen|53.22|6.58|181|NL
Haarlem|52.38|4.63|175|NL
's-Hertogenbosch|51.683|5.317|135|NL
Maastricht|50.853|5.677|122|NL
Zwolle|52.524|6.097|112|NL
Oslo|59.919|10.748|580|NOR
Bergen|60.391|5.325|187|NOR
Trondheim|63.417|10.417|142|NOR
Bærum|59.913|11.347|114|NOR
Stavanger|58.97|5.68|101|NOR
Chișinău|47.005|28.858|636|MDA
Bălți|47.759|27.905|119|MDA
Tiraspol|46.853|29.64|117|MDA
Colombo|6.932|79.858|217|LKA
Jaffna|9.675|80.005|125|LKA
Kandy|7.28|80.67|112|LKA
Pjöngjang|39.021|125.753|2499|PRK
Namp'o|38.769|125.45|564|PRK
Hamhŭng|39.912|127.543|418|PRK
Sunch’ŏn|39.424|125.939|401|PRK
Ulaanbaatar|47.919|106.915|770|MNG
Erdenet|49.053|104.118|80|MNG
Darchan|49.617|106.35|75|MNG
Dublin|53.335|-6.251|969|IRL
Cork|51.899|-8.496|137|IRL
Limerick|52.665|-8.623|78|IRL
Rom|41.898|12.481|1670|ITA
Mailand|45.472|9.203|1472|ITA
Neapel|40.842|14.243|1125|ITA
Turin|45.072|7.668|865|ITA
Florenz|43.78|11.25|750|ITA
Palermo|38.127|13.348|672|ITA
Genua|44.41|8.93|602|ITA
Salerno|40.68|14.77|477|ITA
Bologna|44.5|11.34|371|ITA
Catania|37.5|15.08|337|ITA
Bari|41.114|16.873|317|ITA
Venedig|45.439|12.335|271|ITA
Verona|45.44|10.99|253|ITA
Triest|45.65|13.8|211|ITA
Messina|38.2|15.55|196|ITA
Modena|44.65|10.92|175|ITA
Cagliari|39.222|9.104|164|ITA
Parma|44.81|10.32|163|ITA
Pescara|42.455|14.219|157|ITA
Foggia|41.46|15.56|139|ITA
Perugia|43.11|12.39|135|ITA
Livorno|43.551|10.302|134|ITA
Caserta|41.06|14.337|125|ITA
Como|45.81|9.08|125|ITA
Syrakus|37.07|15.29|123|ITA
Bergamo|45.7|9.67|121|ITA
Ravenna|44.42|12.22|114|ITA
Ferrara|44.85|11.61|113|ITA
Trient|46.08|11.12|105|ITA
Tarent|40.508|17.23|101|ITA
Amman|31.952|35.931|1060|JOR
Irbid|32.55|35.85|325|JOR
Aqaba|29.527|35.078|95|JOR
Brüssel|50.835|4.331|1019|BL
Antwerpen|51.222|4.413|460|BL
Gent|51.03|3.7|231|BL
Charleroi|50.42|4.45|200|BL
Brügge|51.22|3.23|117|BL
Kuala Lumpur|3.169|101.698|1448|MYS
George Town|5.414|100.329|1250|MYS
Johor Bahru|1.482|103.728|802|MYS
Ipoh|4.6|101.065|639|MYS
Kuching|1.53|110.33|505|MYS
Malakka|2.206|102.246|503|MYS
Kota Kinabalu|5.98|116.11|457|MYS
Zagreb|45.8|16.0|699|HRV
Split|43.52|16.47|176|HRV
Rijeka|45.33|14.45|141|HRV
Tallinn|59.434|24.728|340|EST
Tartu|58.384|26.71|79|EST
Narva|59.378|28.16|64|EST
Kuwait|29.372|47.976|1032|KWT
al-Dschahra|29.337|47.658|194|KWT
Al Ahmadi|29.077|48.084|69|KWT
Athen|37.985|23.731|1621|GRC
Thessaloniki|40.698|22.883|414|GRC
Patras|38.23|21.73|156|GRC
Heraklion|35.325|25.13|132|GRC
Larisa|39.63|22.42|111|GRC
Beirut|33.874|35.508|1712|LBN
Tripoli|34.422|35.868|265|LBN
Sidon|33.563|35.369|174|LBN
Tel Aviv-Jaffa|32.082|34.768|1556|ISR
Jerusalem|31.778|35.207|801|ISR
Haifa|32.822|34.978|506|ISR
Helsinki|60.178|24.932|558|FIN
Tampere|61.5|23.75|203|FIN
Turku|60.454|22.255|175|FIN
Oulu|65.0|25.47|129|FIN
Vientiane|17.967|102.6|570|LAO
Pakse|15.122|105.818|88|LAO
Savannakhet|16.538|104.773|67|LAO
Kopenhagen|55.681|12.562|1085|DNK
Aarhus|56.157|10.211|227|DNK
Odense|55.4|10.383|146|DNK
Aalborg|57.034|9.917|102|DNK
Tirana|41.328|19.819|448|ALB
Durrës|41.318|19.448|122|ALB
Elbasan|41.122|20.084|101|ALB
Jerewan|40.183|44.512|1093|ARM
Gjumri|40.789|43.847|132|ARM
Wanadsor|40.813|44.488|77|ARM
Baku|40.397|49.86|1892|AZE
Gəncə|40.685|46.35|300|AZE
Sumqayıt|40.58|49.63|265|AZE
Kabul|34.519|69.181|3044|AFG
Kandahar|31.61|65.695|512|AFG
Herat|34.33|62.17|397|AFG
Phnom Penh|11.552|104.915|1466|KHM
Battambang|13.1|103.2|150|KHM
Siem Reap|13.367|103.85|85|KHM
Sofia|42.685|23.315|875|BGR
Plowdiw|42.154|24.754|298|BGR
Warna|43.216|27.895|178|BGR
Russe|43.854|25.973|156|BGR
Burgas|42.515|27.475|153|BGR
Stara Sagora|42.423|25.623|113|BGR
Plewen|43.424|24.613|102|BGR
Graz|47.078|15.41|222|AT
Klagenfurt am Wörthersee|46.62|14.31|87|AT
Wiener Neustadt|47.816|16.25|41|AT
Thimphu|27.473|89.639|79|BTN
Punakha|27.584|89.864|5|BTN
Rangun|16.785|96.165|3302|MMR
Mandalay|21.972|96.083|1034|MMR
Naypyidaw|19.769|96.117|465|MMR
Nikosia|35.167|33.367|200|CYP
Limassol|34.675|33.033|145|CYP
Larnaka|34.917|33.636|49|CYP
Gaza|31.53|34.445|449|PSX
Hebron|31.541|35.096|160|PSX
Nablus|32.221|35.254|130|PSX
Sanaa|15.357|44.205|1836|YEM
Taizz|13.606|44.037|615|YEM
Aden|12.78|45.009|551|YEM
Al-Hudaida|14.8|42.951|475|YEM
Reykjavík|64.15|-21.95|114|ISL
Akureyri|65.667|-18.1|13|ISL
Keflavík|64.017|-22.567|7|ISL
Duschanbe|38.56|68.774|679|TJK
Chudschand|40.29|69.62|219|TJK
Qurghonteppa|37.837|68.771|156|TJK
Moskau|55.754|37.614|9000|RUS
Sankt Petersburg|59.941|30.314|3493|RUS
Jekaterinburg|56.852|60.598|1228|RUS
Nischni Nowgorod|56.335|43.998|1215|RUS
Omsk|54.992|73.398|1043|RUS
Nowosibirsk|55.032|82.958|1037|RUS
Rostow am Don|47.237|39.711|1013|RUS
Tscheljabinsk|55.157|61.437|947|RUS
Ufa|54.792|56.038|921|RUS
Kasan|55.752|49.124|912|RUS
Samara|53.197|50.149|856|RUS
Perm|58.002|56.248|851|RUS
Saratow|51.582|46.028|786|RUS
Wolgograd|48.712|44.498|620|RUS
Toljatti|53.48|49.53|594|RUS
Ischewsk|56.85|53.23|591|RUS
Wladiwostok|43.13|131.91|586|RUS
Irkutsk|52.32|104.245|558|RUS
Krasnodar|45.02|39.0|553|RUS
Chabarowsk|48.455|135.12|546|RUS
Barnaul|53.355|83.745|540|RUS
Jaroslawl|57.62|39.87|536|RUS
Nowokusnezk|53.75|87.115|521|RUS
Orenburg|51.78|55.11|511|RUS
Uljanowsk|54.33|48.41|502|RUS
Machatschkala|42.98|47.5|498|RUS
Lipezk|52.62|39.64|489|RUS
Rjasan|54.62|39.72|485|RUS
Astrachan|46.349|48.055|484|RUS
Pensa|53.18|45.0|471|RUS
Tula|54.2|37.63|469|RUS
Kemerowo|55.34|86.09|464|RUS
Krasnojarsk|56.016|92.864|462|RUS
Nabereschnyje Tschelny|55.7|52.32|461|RUS
Kirow|58.59|49.67|457|RUS
Tscheboksary|56.13|47.25|441|RUS
Brjansk|53.26|34.43|426|RUS
Woronesch|51.732|39.268|422|RUS
Iwanowo|57.01|41.01|414|RUS
Tomsk|56.495|84.975|408|RUS
Tjumen|57.14|65.53|403|RUS
Kursk|51.74|36.19|388|RUS
Kaliningrad|54.7|20.497|371|RUS
Nischni Tagil|57.92|59.975|368|RUS
Twer|56.86|35.89|364|RUS
Ulan-Ude|51.825|107.625|348|RUS
Stawropol|45.05|41.98|339|RUS
Sotschi|43.59|39.73|326|RUS
Orjol|52.97|36.07|324|RUS
Wladikawkas|43.05|44.67|317|RUS
Brünn|49.2|16.61|370|CZ
Ostrava|49.83|18.25|313|CZ
Liberec|50.8|15.08|98|CZ
Bagdad|33.341|44.392|5054|IRQ
Mossul|36.347|43.143|1141|IRQ
Basra|30.515|47.812|870|IRQ
Erbil|36.181|44.007|666|IRQ
Sulaimaniyya|35.561|45.431|585|IRQ
Nadschaf|32.0|44.335|560|IRQ
Kirkuk|35.472|44.392|509|IRQ
Dohuk|36.867|43.0|493|IRQ
Kerbela|32.615|44.024|434|IRQ
Nasiriya|31.043|46.268|400|IRQ
Almaty|43.327|76.913|984|KAZ
Schymkent|42.32|69.595|414|KAZ
Nur-Sultan|51.181|71.428|325|KAZ
Teheran|35.674|51.422|7153|IRN
Maschhad|36.272|59.568|2167|IRN
Isfahan|32.702|51.698|1518|IRN
Karadsch|35.802|50.968|1423|IRN
Schiras|29.632|52.568|1240|IRN
Täbris|38.088|46.299|1196|IRN
Ghom|34.652|50.948|894|IRN
Ahvaz|31.282|48.718|841|IRN
Kermānschāh|34.382|47.058|828|IRN
Urmia|37.53|45.0|577|IRN
Zahedan|29.5|60.83|552|IRN
Kerman|30.3|57.08|536|IRN
Rasht|37.3|49.63|495|IRN
Yazd|31.92|54.37|426|IRN
Arak|34.08|49.7|423|IRN
Ardabil|38.25|48.3|411|IRN
Mumbai|19.019|72.855|9000|IND
Delhi|28.672|77.228|7963|IND
Kalkutta|22.497|88.323|7394|IND
Bengaluru|12.972|77.558|5104|IND
Chennai|13.092|80.278|4328|IND
Ahmedabad|23.032|72.578|3720|IND
Hyderabad|17.402|78.478|3598|IND
Pune|18.532|73.848|2936|IND
Amaravati|16.534|80.524|2900|IND
Surat|21.202|72.838|2895|IND
Kanpur|26.462|80.318|2823|IND
Jaipur|26.923|75.808|2712|IND
Lucknow|26.857|80.913|2472|IND
Nagpur|21.172|79.088|2228|IND
Indore|22.717|75.863|1837|IND
Patna|25.627|85.128|1600|IND
Bhopal|23.252|77.408|1600|IND
Kalyan|19.25|73.16|1577|IND
Ludhiana|30.93|75.87|1545|IND
Agra|27.172|78.013|1430|IND
Vadodara|22.312|73.178|1409|IND
Faridabad|28.435|77.315|1394|IND
Asansol|23.685|86.981|1328|IND
Nashik|20.002|73.778|1289|IND
Meerut|29.002|77.698|1223|IND
Varanasi|25.332|82.998|1164|IND
Rajkot|22.312|70.798|1100|IND
Bhilai|21.219|81.431|1097|IND
Amritsar|31.642|74.868|1092|IND
Prayagraj|25.457|81.838|1073|IND
Visakhapatnam|17.732|83.303|1063|IND
Jabalpur|23.177|79.953|1030|IND
Aurangabad|19.898|75.318|1016|IND
Srinagar|34.102|74.813|976|IND
Solapur|17.672|75.898|961|IND
Coimbatore|11.002|76.948|960|IND
Jodhpur|26.294|73.015|921|IND
Chandigarh|30.722|76.778|914|IND
Madurai|9.922|78.118|910|IND
Gwalior|26.232|78.178|882|IND
Mysuru|12.312|76.658|868|IND
Varangal|18.01|79.58|866|IND
Ranchi|23.372|85.328|846|IND
Hubli-Dharwad|15.362|75.123|793|IND
Jalandhar|31.337|75.567|785|IND
Thiruvananthapuram|8.502|76.948|784|IND
Salem|11.672|78.178|778|IND
Tiruchirappalli|10.812|78.688|775|IND
Kota|25.182|75.833|763|IND
Bhubaneswar|20.272|85.825|762|IND
Kochi|10.017|76.222|760|IND
Aligarh|27.894|78.06|753|IND
Bareilly|28.347|79.418|745|IND
Moradabad|28.844|78.755|721|IND
Gorakhpur|26.75|83.38|674|IND
Jamshedpur|22.789|86.196|650|IND
Dhanbad|23.802|86.418|623|IND
Belgaum|15.865|74.505|610|IND
Amravati|20.95|77.77|604|IND
Sangli|16.86|74.575|601|IND
Taipeh|25.036|121.568|3450|TWN
Kaohsiung|22.633|120.267|1520|TWN
Taichung|24.152|120.682|1315|TWN
Tainan|23.0|120.2|938|TWN
Zhongli|24.965|121.217|816|TWN
Hsinchu|24.817|120.977|416|TWN
Kiew|50.435|30.515|1663|UKR
Charkiw|50.002|36.248|1215|UKR
Dnipro|48.482|34.998|849|UKR
Donezk|48.002|37.828|760|UKR
Lwiw|49.835|24.03|718|UKR
Odessa|46.492|30.708|704|UKR
Krywyj Rih|47.928|33.345|491|UKR
Saporischschja|47.859|35.175|414|UKR
Luhansk|48.57|39.334|366|UKR
Mariupol|47.096|37.556|351|UKR
Winnyzja|49.225|28.482|347|UKR
Poltawa|49.574|34.57|287|UKR
Sumy|50.924|34.781|285|UKR
Tschernihiw|51.505|31.302|280|UKR
Horliwka|48.3|38.055|279|UKR
Schytomyr|50.246|28.662|275|UKR
Tscherkassy|49.435|32.071|274|UKR
Mykolajiw|46.968|31.984|255|UKR
Riwne|50.617|26.253|251|UKR
Chmelnyzkyj|49.425|27.002|246|UKR
Kropywnyzkyj|48.504|32.26|238|UKR
Cherson|46.633|32.601|237|UKR
Czernowitz|48.305|25.922|236|UKR
Ternopil|49.536|25.582|236|UKR
Luzk|50.747|25.333|210|UKR
Iwano-Frankiwsk|48.935|24.709|204|UKR
Krementschuk|49.084|33.43|186|UKR
Bila Zerkwa|49.774|30.131|186|UKR
Kramatorsk|48.719|37.534|174|UKR
Uschhorod|48.63|22.25|118|UKR
Melitopol|46.838|35.377|114|UKR
Lyssytschansk|48.92|38.427|112|UKR
Nikopol|47.567|34.406|108|UKR
Dubai|25.232|55.278|1137|ARE
Abu Dhabi|24.467|54.367|560|ARE
Al-Ain|24.23|55.74|296|ARE
Aşgabat|37.95|58.383|578|TKM
Türkmenabat|39.11|63.58|229|TKM
Daşoguz|41.84|59.965|166|TKM
Taschkent|41.314|69.293|1978|UZB
Samarqand|39.67|66.945|596|UZB
Namangan|41.0|71.67|449|UZB
London|51.502|-0.119|7421|GBR
Birmingham|52.477|-1.922|1142|GBR
Manchester|53.502|-2.25|1115|GBR
Leeds|53.832|-1.582|764|GBR
Sheffield|53.367|-1.5|646|GBR
Glasgow|55.876|-4.253|610|GBR
Liverpool|53.418|-2.92|469|GBR
Newcastle upon Tyne|55.002|-1.602|441|GBR
Edinburgh|55.948|-3.219|436|GBR
Bristol|51.45|-2.583|431|GBR
Cardiff|51.5|-3.225|431|GBR
Nottingham|52.97|-1.17|413|GBR
Southampton|50.9|-1.4|384|GBR
Leicester|52.63|-1.133|339|GBR
Southend-on-Sea|51.55|0.72|309|GBR
Coventry|52.42|-1.5|308|GBR
Kingston upon Hull|53.75|-0.33|293|GBR
Belfast|54.6|-5.96|275|GBR
Stoke-on-Trent|53.0|-2.18|260|GBR
Brighton|50.83|-0.17|252|GBR
Plymouth|50.385|-4.16|232|GBR
Portsmouth|50.8|-1.08|221|GBR
Bournemouth|50.73|-1.9|213|GBR
Middlesbrough|54.58|-1.23|208|GBR
Luton|51.88|-0.42|194|GBR
Reading|51.47|-0.98|185|GBR
Aberdeen|57.17|-2.08|184|GBR
Norwich|52.63|1.3|178|GBR
Swansea|51.63|-3.95|171|GBR
Oxford|51.77|-1.25|155|GBR
Dundee|56.47|-3.0|150|GBR
York|53.97|-1.08|144|GBR
Blackpool|53.83|-3.05|143|GBR
Peterborough|52.58|-0.25|140|GBR
Ipswich|52.07|1.17|134|GBR
Cambridge|52.2|0.117|128|GBR
Exeter|50.7|-3.53|103|GBR
Seoul|37.568|126.998|9000|KOR
Busan|35.097|129.008|3480|KOR
Incheon|37.478|126.64|2550|KOR
Daegu|35.869|128.605|2460|KOR
Daejeon|36.337|127.423|1448|KOR
Gwangju|35.173|126.908|1417|KOR
Changwon|35.219|128.584|1081|KOR
Suwon|37.26|127.009|1078|KOR
Ulsan|35.549|129.315|963|KOR
Cheongju|36.644|127.501|664|KOR
Jeonju|35.831|127.14|648|KOR
Pohang|36.021|129.372|435|KOR
Bratislava|48.15|17.117|374|SVK
Košice|48.73|21.25|184|SVK
Žilina|49.22|18.749|86|SVK
Riga|56.95|24.1|705|LVA
Daugavpils|55.88|26.51|108|LVA
Liepāja|56.51|21.01|83|LVA
Vilnius|54.683|25.317|507|LTU
Kaunas|54.95|23.88|353|LTU
Klaipėda|55.72|21.12|190|LTU
Šiauliai|55.939|23.325|131|LTU
Panevėžys|55.74|24.37|117|LTU
Karatschi|24.872|66.988|9000|PAK
Lahore|31.562|74.348|6311|PAK
Faisalabad|31.412|73.108|2507|PAK
Saidu Sharif|34.75|72.35|1860|PAK
Rawalpindi|33.602|73.038|1743|PAK
Multan|30.202|71.453|1437|PAK
Hyderabad (Pakistan)|25.382|68.373|1386|PAK
Gujranwala|32.162|74.183|1384|PAK
Peschawar|34.007|71.533|1219|PAK
Abbottabad|34.15|73.2|881|PAK
Quetta|30.222|67.023|734|PAK
Bahawalpur|29.39|71.675|553|PAK
Bannu|32.989|70.599|550|PAK
Sargodha|32.085|72.675|543|PAK
Sialkot|32.52|74.56|477|PAK
Sukkur|27.714|68.849|418|PAK
Bischkek|42.875|74.583|804|KGZ
Osch|40.54|72.79|200|KGZ
Dschalalabat|40.943|73.003|124|KGZ
Pristina|42.667|21.166|233|KOS
Prizren|42.229|20.75|144|KOS
Peja|42.66|20.311|82|KOS
Maskat|23.613|58.593|587|OMN
Sib|23.68|58.183|238|OMN
Salala|17.025|54.085|163|OMN
Skopje|42.0|21.433|475|MKD
Tetovo|42.009|20.97|73|MKD
Bitola|41.039|21.34|65|MKD
Warschau|52.252|20.998|1702|PL
Katowice|50.26|19.02|1373|PL
Łódź|51.777|19.449|758|PL
Krakau|50.062|19.958|755|PL
Breslau|51.11|17.03|610|PL
Danzig|54.36|18.64|456|PL
Bydgoszcz|53.12|18.01|366|PL
Lublin|51.25|22.573|356|PL
Białystok|53.15|23.17|286|PL
Gleiwitz|50.33|18.67|254|PL
Kielce|50.89|20.66|209|PL
Olsztyn|53.8|20.48|172|PL
Rzeszów|50.07|22.0|158|PL
Oppeln|50.685|17.931|128|PL
Elbląg|54.19|19.403|121|PL
Zielona Góra|51.95|15.5|109|PL
Koszalin|54.2|16.183|107|PL
Shanghai|31.218|121.435|9000|CHN
Peking|39.931|116.386|7481|CHN
Hongkong|22.307|114.183|4552|CHN
Dongguan|23.051|113.743|4528|CHN
Guangzhou|23.147|113.323|4414|CHN
Wuhan|30.582|114.268|4184|CHN
Chongqing|29.567|106.593|3967|CHN
Chengdu|30.672|104.068|3950|CHN
Shenzhen|22.554|114.12|3790|CHN
Tianjin|39.132|117.198|3766|CHN
Shenyang|41.807|123.448|3512|CHN
Harbin|45.752|126.648|3230|CHN
Xi’an|34.277|108.893|3226|CHN
Nanjing|32.052|118.778|3087|CHN
Taiyuan|37.877|112.543|2722|CHN
Hechi|24.695|108.083|2720|CHN
Changchun|43.867|125.338|2537|CHN
Nanchong|30.782|106.128|2174|CHN
Changsha|28.202|112.968|2074|CHN
Jinan|36.677|116.993|2069|CHN
Dalian|38.925|121.628|2035|CHN
Zhengzhou|34.757|113.663|2014|CHN
Lanzhou|36.058|103.79|2004|CHN
Shijiazhuang|38.052|114.478|1992|CHN
Suzhou|33.638|116.977|1964|CHN
Jilin|43.852|126.548|1882|CHN
Hangzhou|30.252|120.168|1878|CHN
Nanchang|28.682|115.878|1871|CHN
Guiyang|26.582|106.718|1831|CHN
Ürümqi|43.807|87.573|1788|CHN
Xiangtan|27.85|112.9|1780|CHN
Shuyang|34.13|118.773|1770|CHN
Zhangzhou|24.52|117.67|1766|CHN
Wanzhou|30.82|108.4|1680|CHN
Qingdao|36.092|120.328|1642|CHN
Tai'an|36.202|117.118|1629|CHN
Tangshan|39.626|118.192|1597|CHN
Luzhou|28.882|105.378|1537|CHN
Zibo|36.802|118.048|1530|CHN
Kunming|25.072|102.678|1466|CHN
Suining|30.535|105.531|1425|CHN
Fushun|41.867|123.868|1401|CHN
Luoyang|34.682|112.468|1391|CHN
Hefei|31.852|117.278|1389|CHN
Liuzhou|24.282|109.248|1375|CHN
Handan|36.582|114.478|1358|CHN
Suzhou (China)|31.302|120.618|1343|CHN
Shantou|23.372|116.668|1334|CHN
Fuzhou|26.082|119.298|1303|CHN
Xinyang|32.132|114.068|1283|CHN
Xiamen|24.452|118.078|1260|CHN
Maoming|21.92|110.87|1218|CHN
Lianshan|40.752|120.828|1213|CHN
Anshan|41.117|122.938|1199|CHN
Xuzhou|34.282|117.178|1199|CHN
Wenzhou|28.022|120.648|1175|CHN
Haikou|20.05|110.32|1167|CHN
Lu’an|31.752|116.478|1126|CHN
Wuxi|31.582|120.298|1109|CHN
Nanning|22.822|108.318|1084|CHN
Paris|48.869|2.331|4952|FR
Marseille|43.292|5.373|795|FR
Lyon|45.772|4.828|712|FR
Lille|50.652|3.078|522|FR
Nizza|43.717|7.263|464|FR
Toulouse|43.622|1.448|433|FR
Bordeaux|44.852|-0.597|402|FR
Nantes|47.21|-1.59|277|FR
Rouen|49.43|1.08|266|FR
Montpellier|43.61|3.87|248|FR
Rennes|48.1|-1.67|199|FR
Grenoble|45.18|5.72|194|FR
Le Havre|49.505|0.105|186|FR
Toulon|43.134|5.919|179|FR
Saint-Étienne|45.43|4.38|176|FR
Angers|47.48|-0.53|168|FR
Reims|49.25|4.03|159|FR
Dijon|47.33|5.03|150|FR
Nîmes|43.83|4.35|148|FR
Aix-en-Provence|43.52|5.45|144|FR
Le Mans|48.0|0.1|142|FR
Tours|47.38|0.7|142|FR
Limoges|45.83|1.25|141|FR
Brest|48.39|-4.495|141|FR
Clermont-Ferrand|45.78|3.08|139|FR
Saint-Denis|-20.879|55.448|137|FR
Nancy|48.684|6.2|134|FR
Fort-de-France|14.61|-61.08|127|FR
Melun|48.533|2.667|125|FR
Orléans|47.9|1.9|124|FR
Besançon|47.23|6.03|120|FR
Mülhausen|47.75|7.35|111|FR
Perpignan|42.7|2.9|111|FR
Caen|49.184|-0.35|111|FR
Tokio|35.687|139.749|9000|JPN
Osaka|34.752|135.458|5647|JPN
Yokohama|35.431|139.602|3698|JPN
Nagoya|35.157|136.913|2191|JPN
Sapporo|43.077|141.338|1862|JPN
Kobe|34.68|135.17|1528|JPN
Kyoto|35.032|135.748|1460|JPN
Fukuoka|33.597|130.408|1396|JPN
Hiroshima|34.39|132.441|1144|JPN
Sendai|38.289|141.02|1125|JPN
Kitakyushu|33.87|130.82|983|JPN
Hamamatsu|34.718|137.733|797|JPN
Kumamoto|32.801|130.701|680|JPN
Shizuoka|34.986|138.385|671|JPN
Okayama|34.672|133.917|640|JPN
Hachioji|35.658|139.326|579|JPN
Kagoshima|31.586|130.561|517|JPN
Matsuyama|33.846|132.766|517|JPN
Niigata|37.92|139.04|505|JPN
Kanazawa|36.56|136.64|459|JPN
Naha|26.207|127.673|453|JPN
Utsunomiya|36.55|139.87|450|JPN
Tiflis|41.727|44.789|1005|GEO
Kutaissi|42.25|42.73|178|GEO
Rustawi|41.57|45.05|156|GEO
Belgrad|44.821|20.466|1099|SRB
Neusatz|45.25|19.85|215|SRB
Niš|43.33|21.9|211|SRB
Kragujevac|44.02|20.92|147|SRB
Čačak|43.89|20.33|105|SRB
Dhaka|23.725|90.407|7001|BGD
Chittagong|22.332|91.798|3920|BGD
Khulna|22.842|89.558|1342|BGD
Rajshahi|24.377|88.603|700|BGD
Minsk|53.902|27.565|1577|BLR
Homel|52.43|31.0|464|BLR
Witebsk|55.189|30.185|324|BLR
Mahiljou|53.899|30.325|318|BLR
Hrodna|53.678|23.834|254|BLR
Brest (Belarus)|52.1|23.7|233|BLR
Babrujsk|53.127|29.193|205|BLR
Baranawitschy|53.137|26.013|144|BLR
Orscha|54.515|30.422|125|BLR
Pinsk|52.128|26.094|111|BLR
Baryssau|54.226|28.492|100|BLR
Sarajevo|43.85|18.383|629|BIH
Banja Luka|44.78|17.18|221|BIH
Tuzla|44.55|18.68|142|BIH
Zenica|44.22|17.92|138|BIH
Mostar|43.35|17.82|105|BIH
Ljubljana|46.055|14.515|255|SVN
Maribor|46.54|15.65|89|SVN
Manila|14.606|120.98|5550|PHL
Davao City|7.112|125.628|1213|PHL
Cebu City|10.322|123.898|799|PHL
Cagayan de Oro|8.451|124.685|602|PHL
General Santos|6.111|125.175|538|PHL
Bacolod|10.632|122.982|512|PHL
Iligan|8.171|124.215|465|PHL
Zamboanga City|6.922|122.078|458|PHL
Jakarta|-6.172|106.827|8540|IDN
Surabaya|-7.247|112.749|2375|IDN
Medan|3.582|98.648|1751|IDN
Bandung|-6.948|107.568|1700|IDN
Palembang|-2.978|104.748|1442|IDN
Semarang|-6.965|110.418|1288|IDN
Makassar|-5.138|119.43|1262|IDN
Cilacap|-7.719|109.015|1175|IDN
Bandar Lampung|-5.45|105.3|882|IDN
Padang|-0.958|100.358|840|IDN
Bogor|-6.568|106.748|800|IDN
Malang|-7.978|112.608|747|IDN
Yogyakarta|-7.78|110.375|637|IDN
Pekanbaru|0.567|101.423|611|IDN
Banjarmasin|-3.33|114.58|573|IDN
Surakarta|-7.565|110.825|555|IDN
Pontianak|-0.03|109.32|550|IDN
Manado|1.48|124.85|447|IDN
Balikpapan|-1.25|116.83|434|IDN
Jambi|-1.59|103.61|420|IDN
Denpasar|-8.65|115.22|406|IDN
Andorra la Vella|42.5|1.516|27|AND
Doha|25.287|51.533|731|QAT
Podgorica|42.466|19.266|136|MNE
Manama|26.236|50.583|282|BHR
Dili|-8.559|125.579|194|TLS
Bandar Seri Begawan|4.883|114.933|148|BRN
Valletta|35.9|14.515|184|MLT
Singapur|1.295|103.854|3290|SGP
Calais|50.95|1.86|73|FR
Dover|51.13|1.31|31|GBR`;
for(const k in REG2)if(!REG[k])REG[k]=REG2[k];['RUS','KAZ','UKR','SWE','NOR','FIN'].forEach(k=>{if(REG[k])REG[k].big=1;});for(const k of ['AT','CH','FR','NL','BL','CZ','PL'])if(REG2[k]){REG[k].e=REG2[k].e;}
const CITIES=(CITY_RAW+'\n'+CITY_RAW2).split('\n').map((r,i)=>{const [n,la,lo,pop,reg]=r.split('|');const [x,y]=P(+la,+lo);return {i,n,la:+la,lo:+lo,pop:+pop,reg,x,y};});
const CBYN={};CITIES.forEach(c=>CBYN[c.n]=c);
/* Raster (100 km) für schnelles Zeichnen und Antippen */
const CGRID=new Map(),REGN={};const gkey=(x,y)=>Math.floor(x/100)+','+Math.floor(y/100);
for(const c of CITIES){const k=gkey(c.x,c.y);let L=CGRID.get(k);if(!L)CGRID.set(k,L=[]);L.push(c);REGN[c.reg]=(REGN[c.reg]||0)+1;}for(const L of CGRID.values())L.sort((a,b)=>b.pop-a.pop);
const CORD=[...CITIES].sort((a,b)=>b.pop-a.pop);
/* Umriss Deutschland (Breite, Länge) */
const DE_RAW=[[54.9,8.6],[54.8,9.4],[54.5,10.1],[54.35,10.85],[54.0,10.85],[54.05,11.6],[54.2,12.1],[54.45,12.6],[54.6,13.1],[54.55,13.65],[54.15,13.8],[53.95,14.25],[53.4,14.4],[52.85,14.15],[52.35,14.55],[51.85,14.75],[51.35,15.0],[50.85,14.8],[50.9,14.3],[50.75,13.9],[50.6,13.4],[50.4,12.9],[50.25,12.2],[50.1,12.1],[49.75,12.5],[49.35,12.85],[49.0,13.4],[48.75,13.8],[48.55,13.45],[48.25,13.0],[47.95,12.95],[47.65,13.05],[47.6,12.4],[47.45,11.3],[47.4,10.95],[47.3,10.4],[47.55,9.75],[47.65,9.5],[47.68,9.17],[47.6,8.6],[47.6,7.6],[48.0,7.55],[48.6,7.8],[48.95,8.2],[49.1,7.6],[49.1,7.0],[49.4,6.4],[49.6,6.4],[49.8,6.5],[50.1,6.1],[50.5,6.2],[50.75,6.0],[51.05,5.9],[51.45,6.15],[51.85,5.95],[52.1,6.75],[52.45,7.0],[52.65,6.7],[53.2,7.2],[53.6,7.2],[53.7,7.9],[53.55,8.1],[53.85,8.7],[54.0,8.85],[54.3,8.6],[54.6,8.8]];
const DE_POLY=DE_RAW.map(([a,b])=>P(a,b));
function inPoly0(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}
const WORLD=WORLD_RAW.map(([k,la,lo,rs])=>{const rings=rs.map(r=>{const a=r.split(',').map(Number);const pts=[];for(let i=0;i<a.length;i+=2)pts.push(P(a[i]/100,a[i+1]/100));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}return {pts,bb:[x0,y0,x1,y1]};});const [lx,ly]=P(la,lo);let x0=1e9,x1=-1e9;rings.forEach(r=>{x0=Math.min(x0,r.bb[0]);x1=Math.max(x1,r.bb[2]);});return {k,rings,lx,ly,w:x1-x0,path:null};});
function isLand(x,y){for(const c of WORLD)for(const r of c.rings){const b=r.bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;if(inPoly0(x,y,r.pts))return true;}return false;}
/* Meere */
const SEA=[[[53.3,3],[53.55,6.0],[53.6,7.0],[53.75,7.9],[53.62,8.1],[53.9,8.6],[54.05,8.8],[54.35,8.55],[54.95,8.5],[55.6,8.0],[56,6],[56,3]],[[54.45,10.2],[54.38,10.9],[54.05,10.95],[54.12,11.6],[54.25,12.1],[54.5,12.6],[54.7,13.2],[54.65,13.7],[54.2,13.9],[54.02,14.3],[54.3,16],[56,16],[56,11.8],[55.2,10.8],[54.85,10.3]]].map(p=>p.map(([a,b])=>P(a,b)));
/* Flüsse */
const RIVERS=[['Wolga',[[57.6,39.9],[56.3,44.0],[55.8,49.1],[53.2,50.2],[51.5,46.0],[48.7,44.5],[46.3,48.0]]],['Dnepr',[[54.8,30.9],[50.45,30.52],[48.45,35.0],[46.6,32.6]]],['Weichsel',[[50.06,19.94],[52.23,21.01],[53.0,18.6],[54.35,18.95]]],['Rhône',[[46.2,6.15],[45.76,4.83],[43.95,4.8],[43.35,4.7]]],['Po',[[45.07,7.69],[45.05,9.7],[44.95,11.6],[44.95,12.5]]],['Loire',[[45.5,4.0],[47.4,1.9],[47.39,0.69],[47.22,-1.55],[47.28,-2.2]]],['Ebro',[[42.85,-2.7],[41.65,-0.88],[40.72,0.87]]],['Jangtse',[[33.0,97.0],[29.56,106.55],[30.6,114.3],[32.06,118.8],[31.4,121.5]]],['Huang He',[[35.0,100.0],[36.06,103.83],[40.8,111.6],[34.75,113.65],[37.7,119.0]]],['Ganges',[[30.0,78.2],[25.43,81.85],[25.6,85.1],[24.0,88.5],[22.2,90.5]]],['Indus',[[34.5,76.0],[33.9,72.2],[30.2,71.5],[25.4,68.4],[24.0,67.4]]],['Mekong',[[22.0,100.8],[17.97,102.6],[13.0,105.9],[11.55,104.92],[9.8,106.4]]],['Ob',[[52.5,85.0],[55.0,82.9],[61.0,69.0],[66.5,66.6]]],['Jenissei',[[51.7,94.4],[56.0,92.9],[64.0,87.5],[69.4,86.2]]],['Amur',[[53.3,121.5],[50.3,127.5],[48.5,135.1],[53.1,140.7]]],['Euphrat',[[39.7,39.0],[36.0,38.2],[33.4,43.3],[30.5,47.8]]],['Themse',[[51.7,-1.9],[51.5,-0.12],[51.5,0.6]]],['Rhein',[[47.6,7.6],[48.6,7.8],[49.0,8.4],[49.5,8.45],[50.0,8.25],[50.35,7.6],[50.75,7.1],[51.25,6.75],[51.85,6.1],[51.9,5.6]]],['Donau',[[47.95,8.5],[48.1,9.3],[48.4,10.0],[48.7,10.8],[48.75,11.4],[49.0,12.1],[48.88,12.6],[48.57,13.45],[48.3,14.3],[48.2,16.4]]],['Main',[[50.1,11.6],[49.9,10.9],[49.8,9.9],[50.0,9.4],[50.1,8.7],[50.0,8.25]]],['Elbe',[[50.8,14.0],[51.05,13.74],[51.16,13.47],[51.56,13.0],[51.87,12.6],[51.85,12.25],[52.13,11.64],[52.9,11.8],[53.37,10.4],[53.55,9.95],[53.85,9.1],[53.9,8.7]]],['Weser',[[51.4,9.65],[52.0,9.4],[52.3,8.9],[53.08,8.8],[53.5,8.5]]],['Isar',[[47.45,11.3],[48.14,11.58],[48.54,12.15],[48.8,12.9]]],['Oder',[[50.0,18],[51.1,17.0],[52.35,14.55],[52.85,14.15],[53.4,14.6]]],['Inn',[[47.27,11.39],[47.86,12.12],[48.25,13.0],[48.57,13.46]]],['Neckar',[[48.4,8.6],[48.78,9.2],[49.14,9.22],[49.4,8.67],[49.49,8.47]]],['Mosel',[[49.6,6.4],[49.75,6.64],[50.36,7.59]]]].map(([n,p])=>[n,p.map(([a,b])=>P(a,b))]);
/* Gebirge (Mittelpunkt, Radius in km, Name) */
const MOUNT=[[47.45,11.0,75,'Alpen'],[47.5,12.6,60,'Alpen'],[47.45,9.9,55,'Alpen'],[48.2,8.15,50,'Schwarzwald'],[49.0,13.2,42,'Bayerischer Wald'],[50.65,10.8,35,'Thüringer Wald'],[51.75,10.6,28,'Harz'],[50.6,13.0,38,'Erzgebirge'],[50.45,9.95,22,'Rhön'],[50.3,6.7,40,'Eifel'],[51.2,8.2,35,'Sauerland'],[48.4,9.5,35,'Schwäbische Alb'],[45.9,7.2,110,'Alpen'],[46.6,9.5,80,'Alpen'],[42.7,0.6,120,'Pyrenäen'],[47.6,25.0,170,'Karpaten'],[45.6,24.6,120,'Karpaten'],[43.2,12.8,110,'Apennin'],[42.8,44.0,230,'Kaukasus'],[60.0,59.5,180,'Ural'],[62.5,12.5,260,'Skanden'],[29.5,83.0,420,'Himalaya'],[33.0,88.0,520,'Tibet'],[42.0,79.0,320,'Tian Shan'],[35.5,70.5,260,'Hindukusch'],[38.8,72.5,220,'Pamir'],[41.8,23.0,120,'Balkan'],[43.0,20.0,140,'Dinarisches Gebirge'],[39.5,39.0,260,'Anatolisches Hochland'],[33.5,52.0,300,'Zagros'],[47.0,95.0,300,'Altai'],[36.2,138.2,140,'Japanische Alpen']].map(([a,b,r,n])=>{const [x,y]=P(a,b);return {x,y,r:r*Math.cos(51*Math.PI/180)/Math.cos(a*Math.PI/180),n};});
/* Spuren */
const BLANES=[{n:'Bundesstraße',d:'Eine Spur je Richtung, gelbes B-Schild',kmc:22000,cap:22000,v:90},{n:'Bundesstraße 4-spurig',d:'Zwei Spuren je Richtung, ohne Autobahn-Ausbau',kmc:55000,cap:52000,v:100}];
const LANES=[{n:'Landstraße',d:'Eine Spur je Richtung',kmc:30000,cap:18000,v:80},{n:'Autobahn 2-spurig',d:'Zwei Spuren je Richtung',kmc:90000,cap:70000,v:115},{n:'Autobahn 3-spurig',d:'Drei Spuren je Richtung',kmc:160000,cap:105000,v:125},{n:'Autobahn 4-spurig',d:'Vier Spuren je Richtung',kmc:260000,cap:140000,v:130}];
const MAUT=[{n:'Keine Maut',e:'🆓',m:0,p:0},{n:'Mautstation mit Schranken',e:'🚧',m:1,p:250000,cap:.92,lv:1},{n:'Mehrspurige Mautstation',e:'🛃',m:1.25,p:900000,cap:.97,lv:3},{n:'Automatische Mauterkennung',e:'📷',m:1.5,p:2500000,cap:1,lv:6},{n:'Elektronisches Mautsystem',e:'📡',m:1.9,p:7000000,cap:1,lv:10},{n:'Großes Mautzentrum',e:'🏛️',m:2.5,p:20000000,cap:1,lv:14}];
const RAST=[{id:'park',n:'Parkplätze',e:'🅿️',p:150000,inc:2,lv:1,d:'Fahrer machen Pause.'},{id:'wc',n:'Toiletten',e:'🚻',p:200000,inc:2,lv:1},{id:'tank',n:'Tankstelle',e:'⛽',p:900000,inc:9,lv:2},{id:'cafe',n:'Café',e:'☕',p:600000,inc:5,lv:3},{id:'rest',n:'Restaurant',e:'🍽️',p:1500000,inc:10,lv:4},{id:'ladest',n:'Elektroladestationen',e:'🔌',p:2000000,inc:8,lv:5},{id:'markt',n:'Supermarkt',e:'🛒',p:3000000,inc:12,lv:6},{id:'werk',n:'Werkstatt',e:'🔧',p:3500000,inc:10,lv:7},{id:'hotel',n:'Hotel',e:'🏨',p:9000000,inc:24,lv:9}];
const RB={};RAST.forEach(r=>RB[r.id]=r);
const UPG=[{id:'belag',n:'Flüsterasphalt',e:'🛣️',d:'+5 % Tempo, leiser – weniger Verschleiß',kmc:20000,max:2},{id:'licht',n:'Beleuchtung',e:'💡',d:'Nachts sicherer: weniger Unfälle',kmc:12000,max:1},{id:'schild',n:'Verkehrsbeeinflussung',e:'🪧',d:'Schilderbrücken mit Tempo-Anzeige: +8 % Kapazität',kmc:35000,max:1},{id:'laerm',n:'Lärmschutzwände',e:'🧱',d:'Anwohner zufrieden: +Zufriedenheit',kmc:25000,max:1},{id:'kamera',n:'Verkehrsüberwachung',e:'📹',d:'Unfälle werden schneller geräumt',kmc:15000,max:1}];
const UB={};UPG.forEach(u=>UB[u.id]=u);
const STAFF={meister:{n:'Straßenmeisterei',e:'🦺',d:'Repariert abgenutzte Straßen automatisch',p:400000,pay:3000,max:6},winter:{n:'Winterdienst',e:'❄️',d:'Räumt Schnee – keine Schneestaus',p:500000,pay:3500,max:5,lv:3},abschlepp:{n:'Abschleppdienst',e:'🛻',d:'Räumt Unfälle doppelt so schnell',p:300000,pay:2500,max:5,lv:2},leit:{n:'Verkehrsleitzentrale',e:'🚦',d:'+5 % Kapazität im ganzen Netz',p:2500000,pay:8000,max:3,lv:5},kasse:{n:'Mautpersonal',e:'🧾',d:'+4 % Mauteinnahmen',p:350000,pay:2200,max:5,lv:2}};
const KREUZ_P=2500000;
const QL=[['seg',1,'Verbinde zwei Städte mit einer Straße (Stadt antippen, dann zweite Stadt)'],['maut',1,'Baue eine Mautstation auf eine Straße (Straße antippen)'],['cities',4,'Verbinde 4 Städte'],['lanes',2,'Baue eine Straße zur 2-spurigen Autobahn aus'],['rast',1,'Baue einen Rastplatz'],['km',150,'Habe 150 km Straßen'],['regs',2,'Kaufe ein zweites Bundesland'],['earn',5e6,'Verdiene insgesamt 5 Mio. €'],['staff',1,'Stelle Mitarbeiter ein (🏢 Verwaltung)'],['kreuz',1,'Baue ein Autobahnkreuz (Stadt mit 3 Straßen antippen)'],['cities',12,'Verbinde 12 Städte'],['bridge',3,'Baue 3 Brücken über Flüsse'],['tunnel',1,'Baue eine Strecke durchs Gebirge'],['lanes',3,'Baue eine 3-spurige Autobahn'],['km',600,'Habe 600 km Autobahn'],['big4',1,'Verbinde München, Berlin, Hamburg und Köln'],['regs',8,'Besitze 8 Bundesländer'],['lanes',4,'Baue eine 4-spurige Autobahn'],['abroad',1,'Baue eine Verbindung ins Ausland'],['cities',40,'Verbinde 40 Städte'],['earn',1e9,'Verdiene insgesamt 1 Milliarde €'],['km',3000,'Habe 3.000 km Autobahn']];
const MONTHS=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const WDAYS=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
function newState(){return {v:2,cv:2,money:6e6,earned:0,spent:0,regs:['BY'],seg:[],sid:1,kreuz:{},toll:1,st:{},day:0,hour:8,lv:1,xp:0,qd:{},hist:[],name:'',speed:1,sat:80,stat:{bridge:0,tunnel:0},t:Date.now(),autoRate:0,view:{x:0,y:0,z:0}};}
let S=null;
/* alte Stadt-Nummern (vor der Verkleinerung) in neue umrechnen; −1 = Ort gibt es nicht mehr */
let MIGR=null;function migCity(i){const B=CITY_RAW.split('\n').length+MIG_DE2;if(i<B)return i;const o=i-B;if(o>=MIG_N)return -1;if(!MIGR){const b=atob(MIG_BITS);MIGR=new Int32Array(MIG_N);let r=0;for(let k=0;k<MIG_N;k++){if(b.charCodeAt(k>>3)>>(k&7)&1)MIGR[k]=B+r++;else MIGR[k]=-1;}}return MIGR[o];}
function migState(s){if(!s||s.cv===2)return s;s.seg=(s.seg||[]).map(q=>{q.a=migCity(q.a);q.b=migCity(q.b);return q;}).filter(q=>q.a>=0&&q.b>=0);const k={};Object.keys(s.kreuz||{}).forEach(c=>{const n=migCity(+c);if(n>=0)k[n]=1;});s.kreuz=k;s.cv=2;return s;}
function loadS(){try{const s=JSON.parse(localStorage.getItem(SAVEK));if(s&&s.v===2)return Object.assign(newState(),migState(s));}catch(e){}return null;}
function save(){if(!S||ONL.coopGuest||KIT._frozen)return;S.t=Date.now();try{localStorage.setItem(SAVEK,JSON.stringify(S));}catch(e){}if(KIT._cloudTouch)KIT._cloudTouch('!'+SAVEK);}
const fmt=n=>Math.round(n).toLocaleString('de-DE');
const fmtE=n=>{const a=Math.abs(n);return (n<0?'−':'')+(a>=1e9?(a/1e9).toLocaleString('de-DE',{maximumFractionDigits:2})+' Mrd. €':a>=1e6?(a/1e6).toLocaleString('de-DE',{maximumFractionDigits:2})+' Mio. €':fmt(a)+' €');};
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t,c,ms=2800){const d=document.createElement('div');d.className='tst '+(c||'');d.innerHTML=t;$('#toasts').appendChild(d);setTimeout(()=>d.remove(),ms);while($('#toasts').children.length>3)$('#toasts').firstChild.remove();}
const needXP=l=>Math.round(300*Math.pow(l,1.45));
function addXP(n){S.xp+=n;while(S.xp>=needXP(S.lv)){S.xp-=needXP(S.lv);S.lv++;toast(`⭐ Level ${S.lv}! Neue Bauteile freigeschaltet.`,'good',3500);try{sWin();}catch(e){}}}
