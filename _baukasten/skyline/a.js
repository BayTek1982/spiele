/* =================== DATEN =================== */
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const fmt=n=>Math.round(n).toLocaleString('de-DE');
function fmtE(n){const a=Math.abs(n),s=n<0?'−':'';if(a>=1e9)return s+(a/1e9).toLocaleString('de-DE',{maximumFractionDigits:2})+' Mrd. €';if(a>=1e6)return s+(a/1e6).toLocaleString('de-DE',{maximumFractionDigits:2})+' Mio. €';return s+fmt(a)+' €';}
const D2R=Math.PI/180;
/* Flughäfen: Code, Stadt, Land, Breite, Länge, Größe 1–5, Bahn-Richtung (Grad), Einzugsgebiet (Mio.), Küste */
const AP_RAW=[
['MUC','München','DE',48.354,11.786,5,82,6,0],['FRA','Frankfurt','DE',50.037,8.562,5,70,6,0],['BER','Berlin','DE',52.366,13.503,4,70,6,0],['HAM','Hamburg','DE',53.630,9.988,4,53,5,0],
['DUS','Düsseldorf','DE',51.289,6.767,4,53,5,0],['CGN','Köln/Bonn','DE',50.866,7.143,3,140,4,0],['STR','Stuttgart','DE',48.690,9.222,3,73,4,0],['NUE','Nürnberg','DE',49.499,11.078,2,101,2,0],
['LEJ','Leipzig','DE',51.424,12.236,2,82,2,0],['HAJ','Hannover','DE',52.461,9.685,2,92,2,0],['BRE','Bremen','DE',53.047,8.787,2,92,1.5,0],['FMM','Memmingen','DE',47.989,10.240,1,62,1,0],['FDH','Friedrichshafen','DE',47.671,9.511,1,63,.7,0],
['LHR','London','GB',51.470,-0.454,5,90,14,0],['CDG','Paris','FR',49.010,2.550,5,87,12,0],['AMS','Amsterdam','NL',52.310,4.760,5,184,6,1],['MAD','Madrid','ES',40.470,-3.560,5,180,7,0],
['BCN','Barcelona','ES',41.297,2.078,4,67,6,1],['PMI','Palma de Mallorca','ES',39.552,2.739,3,60,3,1],['FCO','Rom','IT',41.800,12.250,4,163,5,1],['MXP','Mailand','IT',45.630,8.723,4,173,5,0],
['ZRH','Zürich','CH',47.458,8.548,4,138,3,0],['VIE','Wien','AT',48.110,16.570,4,113,3,0],['IST','Istanbul','TR',41.262,28.742,5,0,14,1],['AYT','Antalya','TR',36.899,30.800,3,183,3,1],
['LIS','Lissabon','PT',38.774,-9.134,3,33,3,1],['CPH','Kopenhagen','DK',55.618,12.656,4,44,3,1],['OSL','Oslo','NO',60.194,11.100,3,14,2,0],['ARN','Stockholm','SE',59.650,17.930,3,10,3,0],
['HEL','Helsinki','FI',60.317,24.963,3,40,2,0],['WAW','Warschau','PL',52.166,20.967,3,113,3,0],['PRG','Prag','CZ',50.101,14.260,3,63,2.5,0],['BUD','Budapest','HU',47.437,19.255,3,130,2.5,0],
['ATH','Athen','GR',37.936,23.944,3,30,4,1],['DUB','Dublin','IE',53.421,-6.270,3,100,2,1],['KEF','Reykjavík','IS',63.985,-22.605,2,10,.5,1],
['JFK','New York','US',40.641,-73.778,5,40,20,1],['LAX','Los Angeles','US',33.942,-118.408,5,250,15,1],['ORD','Chicago','US',41.978,-87.905,5,90,10,0],['MIA','Miami','US',25.795,-80.287,4,90,6,1],
['SFO','San Francisco','US',37.619,-122.375,4,280,7,1],['YYZ','Toronto','CA',43.677,-79.624,4,60,6,0],['MEX','Mexiko-Stadt','MX',19.436,-99.072,4,50,20,0],['GRU','São Paulo','BR',-23.432,-46.469,4,92,20,0],
['EZE','Buenos Aires','AR',-34.822,-58.536,3,110,13,0],['DXB','Dubai','AE',25.253,55.365,5,120,4,1],['DOH','Doha','QA',25.273,51.608,4,160,2,1],['CAI','Kairo','EG',30.122,31.406,4,52,20,0],
['JNB','Johannesburg','ZA',-26.139,28.246,4,30,8,0],['CPT','Kapstadt','ZA',-33.971,18.602,3,10,4,1],['NBO','Nairobi','KE',-1.319,36.928,3,60,5,0],['DEL','Delhi','IN',28.556,77.100,5,100,30,0],
['BOM','Mumbai','IN',19.090,72.866,4,90,22,1],['BKK','Bangkok','TH',13.690,100.750,5,15,15,0],['SIN','Singapur','SG',1.364,103.991,5,20,6,1],['HKG','Hongkong','HK',22.308,113.918,5,70,7,1],
['SZX','Shenzhen','CN',22.639,113.811,5,160,17,1],['PEK','Peking','CN',40.080,116.584,5,0,21,0],['PVG','Shanghai','CN',31.143,121.805,5,170,25,1],['ICN','Seoul','KR',37.460,126.440,5,150,25,1],
['HND','Tokio','JP',35.549,139.779,5,340,37,1],['SYD','Sydney','AU',-33.946,151.177,4,160,5,1],['MEL','Melbourne','AU',-37.669,144.841,4,160,5,0],['AKL','Auckland','NZ',-37.008,174.792,3,50,1.7,1],
['HNL','Honolulu','US',21.319,-157.922,3,80,1,1]];
const CNAME={DE:'Deutschland',GB:'Großbritannien',FR:'Frankreich',NL:'Niederlande',ES:'Spanien',IT:'Italien',CH:'Schweiz',AT:'Österreich',TR:'Türkei',PT:'Portugal',DK:'Dänemark',NO:'Norwegen',SE:'Schweden',FI:'Finnland',PL:'Polen',CZ:'Tschechien',HU:'Ungarn',GR:'Griechenland',IE:'Irland',IS:'Island',US:'USA',CA:'Kanada',MX:'Mexiko',BR:'Brasilien',AR:'Argentinien',AE:'Vereinigte Arabische Emirate',QA:'Katar',EG:'Ägypten',ZA:'Südafrika',KE:'Kenia',IN:'Indien',TH:'Thailand',SG:'Singapur',HK:'Hongkong',CN:'China',KR:'Südkorea',JP:'Japan',AU:'Australien',NZ:'Neuseeland'};
const CONT={DE:'eu',GB:'eu',FR:'eu',NL:'eu',ES:'eu',IT:'eu',CH:'eu',AT:'eu',TR:'eu',PT:'eu',DK:'eu',NO:'eu',SE:'eu',FI:'eu',PL:'eu',CZ:'eu',HU:'eu',GR:'eu',IE:'eu',IS:'eu',US:'na',CA:'na',MX:'na',BR:'sa',AR:'sa',AE:'as',QA:'as',EG:'af',ZA:'af',KE:'af',IN:'as',TH:'as',SG:'as',HK:'as',CN:'as',KR:'as',JP:'as',AU:'oc',NZ:'oc'};
const CONTN={eu:'Europa',na:'Nordamerika',sa:'Südamerika',as:'Asien',af:'Afrika',oc:'Ozeanien'};
const flagOf=c=>String.fromCodePoint(...[...c].map(x=>0x1F1E6+x.charCodeAt(0)-65));
const AP={},APL=[];
AP_RAW.forEach(([c,n,cc,la,lo,s,rw,m,sea])=>{const a={c,n,cc,la,lo,s,rw,m,sea,cont:CONT[cc]};AP[c]=a;APL.push(a);});
const GATES=[0,6,12,24,40,64],RWLEN=[0,1900,2600,3100,3600,4000],FEE=[0,1,1.3,1.7,2.2,2.8],BASEC=[0,150e3,400e3,900e3,2e6,4e6];
function hav(a,b){const R=6371,dla=(b.la-a.la)*D2R,dlo=(b.lo-a.lo)*D2R,x=Math.sin(dla/2)**2+Math.cos(a.la*D2R)*Math.cos(b.la*D2R)*Math.sin(dlo/2)**2;return 2*R*Math.asin(Math.sqrt(x));}
function bearing(a,b){const p1=a.la*D2R,p2=b.la*D2R,dl=(b.lo-a.lo)*D2R;return (Math.atan2(Math.sin(dl)*Math.cos(p2),Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl))/D2R+360)%360;}
const KM={};function km(a,b){const k=a<b?a+b:b+a;return KM[k]||(KM[k]=Math.round(hav(AP[a],AP[b])));}
/* Flugzeuge (eigene Modellnamen). seat=Sitze, t=Fracht in Tonnen, v=km/h, rg=Reichweite km, fuel=€/km, cost=Preis, mt=Wartung €/Tag, lv=ab Level, ap=mind. Flughafengröße
   m = Modell: L Länge, R Rumpfradius, S Spannweite, E Triebwerke, P Propeller, TT T-Leitwerk, RE Heck-Triebwerke, HW Schulterdecker, HU Buckel, DD Doppelstock, CG Frachttor */
const PLANES=[
{id:'hop19',n:'Skyline Hopper 19',k:'prop',seat:19,v:380,rg:1300,fuel:1.1,cost:450e3,mt:120,lv:1,ap:1,vs:42,m:{L:16,R:1.05,S:17,E:2,P:1,HW:1}},
{id:'tp72',n:'Turboprop TP-72',k:'prop',seat:72,v:510,rg:1600,fuel:2.6,cost:1.2e6,mt:300,lv:2,ap:1,vs:50,m:{L:27,R:1.4,S:27,E:2,P:1,HW:1,TT:1}},
{id:'rj90',n:'Regiojet RJ-90',k:'regio',seat:90,v:800,rg:3000,fuel:3.4,cost:3.5e6,mt:450,lv:3,ap:2,vs:58,m:{L:31,R:1.5,S:26,E:2,RE:1,TT:1}},
{id:'cp8',n:'Cargo-Prop C-8',k:'cargo',t:8,v:480,rg:1800,fuel:2.2,cost:1.5e6,mt:260,lv:4,ap:1,vs:50,m:{L:24,R:1.45,S:25,E:2,P:1,HW:1,CG:1}},
{id:'m150',n:'Mittelstrecke M-150',k:'mid',seat:150,v:830,rg:5200,fuel:4.6,cost:7e6,mt:700,lv:5,ap:2,vs:64,m:{L:38,R:1.95,S:34,E:2}},
{id:'x8',n:'Business-Jet X-8',k:'vip',seat:8,v:850,rg:6500,fuel:1.5,cost:4e6,mt:350,lv:6,ap:1,vs:52,m:{L:20,R:1.05,S:19,E:2,RE:1,TT:1}},
{id:'m190',n:'Mittelstrecke M-190',k:'mid',seat:190,v:840,rg:6000,fuel:5.4,cost:9.5e6,mt:850,lv:7,ap:2,vs:66,m:{L:44,R:1.95,S:35,E:2}},
{id:'m220',n:'Mittelstrecke M-220 Neo',k:'mid',seat:220,v:850,rg:7400,fuel:5.3,cost:13e6,mt:950,lv:9,ap:3,vs:66,m:{L:48,R:2.0,S:36,E:2,WL:1}},
{id:'f60',n:'Frachter F-60',k:'cargo',t:60,v:830,rg:6500,fuel:7.2,cost:14e6,mt:1100,lv:10,ap:3,vs:70,m:{L:47,R:2.6,S:47,E:2,CG:1}},
{id:'l280',n:'Langstrecke L-280',k:'long',seat:280,v:890,rg:12500,fuel:7.8,cost:22e6,mt:1500,lv:11,ap:3,vs:70,m:{L:58,R:2.85,S:58,E:2,WL:1}},
{id:'x16',n:'Luxus-Jet X-16',k:'vip',seat:16,v:900,rg:12000,fuel:2.6,cost:12e6,mt:700,lv:12,ap:1,vs:55,m:{L:30,R:1.3,S:29,E:2,RE:1,TT:1,WL:1}},
{id:'l350',n:'Langstrecke L-350',k:'long',seat:350,v:905,rg:14800,fuel:9,cost:30e6,mt:1900,lv:14,ap:4,vs:72,m:{L:66,R:3.0,S:62,E:2,WL:1}},
{id:'f120',n:'Frachter F-120',k:'cargo',t:120,v:900,rg:9000,fuel:12.5,cost:35e6,mt:2300,lv:16,ap:4,vs:76,m:{L:70,R:3.2,S:66,E:4,HU:1,CG:1}},
{id:'j450',n:'Jumbo J-450',k:'long',seat:450,v:915,rg:13500,fuel:12,cost:40e6,mt:2600,lv:17,ap:4,vs:76,m:{L:70,R:3.2,S:66,E:4,HU:1}},
{id:'s600',n:'Superjumbo S-600',k:'long',seat:600,v:900,rg:15000,fuel:15,cost:55e6,mt:3300,lv:20,ap:5,vs:78,m:{L:73,R:3.6,S:80,E:4,DD:1,WL:1}}];
const PT={};PLANES.forEach(p=>PT[p.id]=p);
const KIND={prop:'Kleine Propellerflugzeuge',regio:'Kleine Passagierflugzeuge',mid:'Mittelgroße Verkehrsflugzeuge',long:'Große Langstreckenflugzeuge',cargo:'Frachtflugzeuge',vip:'Luxus-Privatjets'};
const KINDE={prop:'🛩️',regio:'✈️',mid:'✈️',long:'🛫',cargo:'📦',vip:'💎'};
/* Personal */
const STAFF={pil:{n:'Piloten',e:'👨‍✈️',pay:400,hire:8000,d:'Fliegen die Flugzeuge. Je Flugzeug 1 (bei Flügen über 8 Std. 2). Können: weniger Sprit, pünktlicher.'},
 cop:{n:'Co-Piloten',e:'🧑‍✈️',pay:260,hire:5000,d:'Gehören in jedes Cockpit, gleiche Zahl wie Piloten.'},
 fa:{n:'Flugbegleiter',e:'🧑‍💼',pay:130,hire:2000,d:'Je 50 Sitze 1 Person. Können: besserer Service.'},
 tec:{n:'Techniker',e:'🧑‍🔧',pay:210,hire:4000,d:'1 je 2 Flugzeuge. Können: Flugzeuge nutzen sich langsamer ab, Wartung geht schneller.'},
 gnd:{n:'Bodenpersonal',e:'🦺',pay:95,hire:1500,d:'3 je Standort + 1 je 3 Flugzeuge. Check-in, Gepäck, Abfertigung – sorgt für Pünktlichkeit.'},
 mgr:{n:'Manager',e:'👔',pay:650,hire:25000,d:'1 je 8 Flugzeuge. Jeder Manager bringt +4 % Einnahmen (höchstens 6).'}};
const SKC=[0,0,60e3,180e3,450e3,1e6];
/* Kabine */
const LAYOUT=[{n:'Eng',f:1.1,c:-15},{n:'Normal',f:1,c:0},{n:'Komfort',f:.88,c:12}];
const CAB_X={screens:{n:'Bildschirme',e:'📺',c:4,p:2500},galley:{n:'Große Bordküche',e:'🍽️',c:6,p:4000},wifi:{n:'WLAN',e:'📶',c:4,p:3000},lounge:{n:'Bar & Lounge',e:'🍸',c:7,p:9000},deco:{n:'Airline-Dekoration',e:'🎨',c:3,p:1500}};
const SEATCOL=['#2a4b8d','#1f2a44','#7a1f2b','#2e6b4a','#555c66','#c9a46a','#6b3fa0','#e07a2e'];
const CARPET=['#3a3f4a','#2b3a5c','#5a2b35','#3e5a3a','#6b5d4a','#20242c'];
const LIGHTS=[{n:'Warmweiß',c:'#ffe2b0'},{n:'Tageslicht',c:'#eef4ff'},{n:'Abendrot',c:'#ffb08a'},{n:'Blau',c:'#8ab8ff'},{n:'Violett',c:'#c49aff'},{n:'Airline-Farbe',c:'acc'}];
/* Lackierung */
const STRIPES=['Schlicht','Zierlinie','Bauch farbig','Schwung','Heck-Bogen','Zweifarbig','Streifen am Heck','Bunt'];
const LOGOSH=['Kreis','Quadrat','Schild','Raute','Ohne'];
const LOGOE=['✈️','🦅','⭐','🌍','🕊️','☀️','🌙','⚡','🐉','🦁','🌸','❄️','🔥','🧭','👑','🌊','🏔️','🍀'];
const PAL=['#ffffff','#f2f2f2','#c8ced6','#1c2533','#0b1f4d','#1d4ed8','#00a3e0','#14b8a6','#16a34a','#84cc16','#facc15','#f59e0b','#ea580c','#dc2626','#be123c','#db2777','#7c3aed','#4c1d95','#7a4b2a','#000000'];
/* Wetter */
const WX={sonne:{n:'Sonnig',e:'☀️',d:0},wolken:{n:'Bewölkt',e:'☁️',d:.03},regen:{n:'Regen',e:'🌧️',d:.1},nebel:{n:'Nebel',e:'🌫️',d:.28},schnee:{n:'Schnee',e:'🌨️',d:.32},gewitter:{n:'Gewitter',e:'⛈️',d:.38}};
const SEASONS=['Winter','Winter','Frühling','Frühling','Frühling','Sommer','Sommer','Sommer','Herbst','Herbst','Herbst','Winter'];
/* Aufgaben */
const QL=[
{id:'f1',n:'Absolviere deinen ersten Flug',d:'Fliege ein Flugzeug selbst und lande am Ziel.',c:s=>s.st.manual>=1,r:80e3,xp:60},
{id:'p100',n:'Befördere 100 Passagiere',c:s=>s.st.pax>=100,r:60e3,xp:40},
{id:'liv',n:'Gestalte eine eigene Lackierung',c:s=>s.st.liv>=1,r:20e3,xp:20},
{id:'cab',n:'Richte eine Kabine ein',c:s=>s.st.cab>=1,r:20e3,xp:20},
{id:'pl2',n:'Besitze 2 Flugzeuge',c:s=>s.fleet.length>=2,r:50e3,xp:40},
{id:'r3',n:'Biete 3 Strecken an',c:s=>s.routes.length>=3,r:80e3,xp:50},
{id:'intl',n:'Eröffne deine erste internationale Strecke',c:s=>s.routes.some(r=>AP[r.a].cc!==AP[r.b].cc),r:120e3,xp:60},
{id:'p1k',n:'Befördere 1.000 Passagiere',c:s=>s.st.pax>=1000,r:150e3,xp:80},
{id:'butter',n:'Butterweiche Landung (unter 200 ft/min)',c:s=>s.st.butter>=1,r:60e3,xp:50},
{id:'base2',n:'Eröffne einen zweiten Standort',c:s=>s.bases.length>=2,r:150e3,xp:80},
{id:'mgr',n:'Stelle einen Manager ein',c:s=>s.staff.mgr>=1,r:60e3,xp:40},
{id:'ap10',n:'Fliege zehn verschiedene Flughäfen an',c:s=>Object.keys(s.visited).length>=10,r:250e3,xp:120},
{id:'cargo',n:'Eröffne eine Fracht-Strecke',c:s=>s.routes.some(r=>s.fleet.some(p=>p.r===r.id&&PT[p.t].k==='cargo')),r:200e3,xp:80},
{id:'night',n:'Lande bei Nacht',c:s=>s.st.night>=1,r:80e3,xp:60},
{id:'sat80',n:'Erreiche 80 % Kundenzufriedenheit',c:s=>s.sat>=80&&s.st.pax>=500,r:200e3,xp:100},
{id:'pl10',n:'Besitze 10 Flugzeuge',c:s=>s.fleet.length>=10,r:600e3,xp:150},
{id:'big',n:'Kaufe ein großes Passagierflugzeug',d:'Ein Langstreckenflugzeug mit mindestens 280 Sitzen.',c:s=>s.fleet.some(p=>PT[p.t].k==='long'),r:1.5e6,xp:200},
{id:'vip',n:'Kaufe einen Luxus-Privatjet',c:s=>s.fleet.some(p=>PT[p.t].k==='vip'),r:400e3,xp:100},
{id:'p100k',n:'Befördere 100.000 Passagiere',c:s=>s.st.pax>=1e5,r:3e6,xp:300},
{id:'world',n:'Baue eine internationale Airline auf',d:'Fliege auf mindestens 4 Kontinente.',c:s=>new Set(s.routes.flatMap(r=>[AP[r.a].cont,AP[r.b].cont])).size>=4,r:5e6,xp:400},
{id:'p1m',n:'Befördere 1 Million Passagiere',c:s=>s.st.pax>=1e6,r:20e6,xp:800}];
const LVXP=n=>Math.round(150*Math.pow(n,1.55));
/* Herausforderungen (Flugmissionen) */
const CHAL=[
{id:'c1',n:'Erster Start',e:'🛫',d:'Starte in München und steige auf 600 m.',ap:'MUC',to:'NUE',t:'hop19',wx:'sonne',h:11,goal:'climb'},
{id:'c2',n:'Sonnenlandung Palma',e:'🏝️',d:'Lande auf Mallorca bei bestem Wetter.',ap:'PMI',t:'m150',wx:'sonne',h:16,goal:'land'},
{id:'c3',n:'Nebel in Frankfurt',e:'🌫️',d:'Lande nur mit Instrumenten – die Bahn siehst du erst ganz spät.',ap:'FRA',t:'m190',wx:'nebel',h:8,goal:'land'},
{id:'c4',n:'Nachtlandung Tokio',e:'🌃',d:'Lande nachts in der leuchtenden Großstadt.',ap:'HND',t:'l280',wx:'wolken',h:22,goal:'land'},
{id:'c5',n:'Schneesturm Oslo',e:'🌨️',d:'Rutschige Bahn und schlechte Sicht.',ap:'OSL',t:'m150',wx:'schnee',h:15,goal:'land'},
{id:'c6',n:'Gewitter über Miami',e:'⛈️',d:'Turbulenzen und Blitze – bleib ruhig!',ap:'MIA',t:'m220',wx:'gewitter',h:18,goal:'land'},
{id:'c7',n:'Jumbo nach Hongkong',e:'🛬',d:'Lande den schweren Jumbo am Meer.',ap:'HKG',t:'j450',wx:'wolken',h:13,goal:'land'},
{id:'c8',n:'Präzisions-Landung',e:'🎯',d:'Setze genau in der Aufsetzzone auf – auf der Mittellinie.',ap:'SZX',t:'m190',wx:'sonne',h:10,goal:'prec'},
{id:'c9',n:'Kurzer Hüpfer',e:'⏱️',d:'Von Memmingen nach Friedrichshafen in Bestzeit – Start bis Stillstand.',ap:'FMM',to:'FDH',t:'hop19',wx:'sonne',h:12,goal:'race'},
{id:'c10',n:'Superjumbo nach Dubai',e:'👑',d:'Das größte Flugzeug in der Wüstenhitze landen.',ap:'DXB',t:'s600',wx:'sonne',h:19,goal:'land'}];
const SAVEK={karriere:'sky-save',mgmt:'sky-mgmt'};
