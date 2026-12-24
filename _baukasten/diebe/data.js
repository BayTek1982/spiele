/* =================== DATEN =================== */
const FY=[-4,0,4,8],FH=3.7;/* Keller, Erdgeschoss, Obergeschoss, Dachboden */
const RM=[{f:0,a:-14,b:-4,n:'Vorratskeller',c:'#7d7468',p:'st'},{f:0,a:-4,b:5,n:'Heizungskeller',c:'#6d7680',p:'st'},{f:0,a:5,b:14,n:'Werkstatt',c:'#8a7a5e',p:'st'},
 {f:1,a:-14,b:-5,n:'Flur',c:'#b8543e',p:'ra'},{f:1,a:-5,b:6,n:'Wohnzimmer',c:'#2f6a54',p:'da'},{f:1,a:6,b:14,n:'Küche',c:'#e0b45a',p:'ka'},
 {f:2,a:-14,b:-4,n:'Kinderzimmer',c:'#3f6fae',p:'sn'},{f:2,a:-4,b:3,n:'Bad',c:'#8fd0d0',p:'ti'},{f:2,a:3,b:14,n:'Schlafzimmer',c:'#8a5a90',p:'ra'},{f:3,a:-9,b:9,n:'Dachboden',c:'#8a6540',p:'wo'}];
/* Verbindungen: unten [Stock,x] ↔ oben [Stock,x]; w: a alle, d nur Diebe, k nur Kinder */
const LK=[{f0:1,x0:-12.6,f1:2,x1:-7.6,w:'a',n:'Treppe',s:1},{f0:0,x0:12.6,f1:1,x1:8.2,w:'a',n:'Kellertreppe',s:1},{f0:2,x0:6,f1:3,x1:6,w:'a',n:'Dachleiter',l:1},{f0:1,x0:16.6,f1:2,x1:13.2,w:'d',n:'Fenster',l:1},{f0:0,x0:-12.8,f1:1,x1:-16.8,w:'d',n:'Kellerluke',l:1},{f0:0,x0:.4,f1:2,x1:.4,w:'k',n:'Wäscherutsche',one:1},{f0:1,x0:26,f1:3,x1:8.2,w:'k',n:'Seilbahn',one:1}];
/* Fallen-Plätze: b Boden, o draußen, t oben an der Tür, s Treppe */
const SP=[[1,-25,'o'],[1,-19.5,'o'],[1,-14,'t'],[1,-10.2,'b'],[1,-6.6,'b'],[1,-5,'t'],[1,-2.2,'b'],[1,3.8,'b'],[1,6,'t'],[1,10.6,'b'],[1,14,'t'],[1,19.5,'o'],[1,24,'o'],[2,-11,'b'],[2,-5.6,'b'],[2,-4,'t'],[2,-1.6,'b'],[2,3,'t'],[2,8.2,'b'],[2,11.4,'b'],[0,-10.2,'b'],[0,-6.5,'b'],[0,-4,'t'],[0,2.4,'b'],[0,5,'t'],[0,9.4,'b'],[3,-5,'b'],[3,-.4,'b'],[3,3.6,'b'],[1,-10.1,'s',0],[0,10.4,'s',1]].map((q,i)=>({i,f:q[0],x:q[1],k:q[2],lk:q[3]}));
const TR=[
 {id:'ban',n:'Bananenschale',e:'🍌',k:'bo',c:1,d:9,a:'slip',lv:0,t:'Der Klassiker. Rutsch und bumm!'},
 {id:'mur',n:'Murmeln',e:'🔮',k:'bo',c:2,d:13,a:'slip',lv:0,t:'Hundert Murmeln, zwei Füße.'},
 {id:'was',n:'Wassereimer',e:'🪣',k:'t',c:2,d:10,a:'wet',lv:0,t:'Platsch! Danach ist der Dieb NASS.'},
 {id:'meh',n:'Mehlsack',e:'🌾',k:'t',c:2,d:10,a:'flour',lv:0,t:'NASS + Mehl = Teigmännchen (doppelt)!'},
 {id:'sei',n:'Schmierseife',e:'🧼',k:'s',c:3,d:18,a:'stairs',lv:0,t:'Die Treppe wird zur Achterbahn.'},
 {id:'kle',n:'Klebepfütze',e:'🍯',k:'bo',c:3,d:8,a:'stick',lv:1,t:'Hält fest. Danach ist der Dieb KLEBRIG.'},
 {id:'fed',n:'Federkissen',e:'🪶',k:'t',c:2,d:8,a:'feather',lv:1,t:'KLEBRIG + Federn = Riesenhuhn (dreifach)!'},
 {id:'box',n:'Überraschungspaket',e:'🎁',k:'bo',c:4,d:17,a:'punch',lv:2,t:'Drin steckt ein Boxhandschuh auf einer Feder.'},
 {id:'eis',n:'Glatteis',e:'🧊',k:'o',c:2,d:14,a:'slide',lv:2,t:'Nur draußen: Gartenschlauch + Frost.'},
 {id:'tor',n:'Fliegende Torte',e:'🎂',k:'t',c:4,d:16,a:'cake',lv:3,t:'Sahne mitten ins Gesicht.'},
 {id:'net',n:'Fußballnetz',e:'🥅',k:'t',c:4,d:13,a:'net',lv:3,t:'Fängt den Dieb für ein paar Sekunden.'},
 {id:'tra',n:'Trampolin-Teppich',e:'🟣',k:'b',c:5,d:21,a:'launch',lv:4,t:'Einmal bis zur Decke und zurück.'},
 {id:'sch',n:'Schneekanone',e:'❄️',k:'t',c:4,d:11,a:'cold',lv:5,t:'NASS + Schnee = Eiszapfen: lange eingefroren!'},
 {id:'aut',n:'Skateboard',e:'🛹',k:'bo',c:4,d:18,a:'slide',lv:6,t:'Rollt mit dem Dieb durchs halbe Haus.'},
 {id:'rut',n:'Treppen-Rutsche',e:'🛝',k:'s',c:6,d:26,a:'stairs',lv:7,t:'Alle Stufen klappen weg. Huiii!'},
 {id:'din',n:'Roboter-Dino',e:'🦖',k:'b',c:6,d:24,a:'scare',lv:8,t:'Rote Augen, lautes Gebrüll – nichts wie weg!'}];
const trI=id=>TR.findIndex(t=>t.id===id);
const LOOT=[[1,-7.6,'🖼️','Gemälde'],[1,1.4,'📺','Fernseher'],[1,12.4,'🍴','Silberbesteck'],[2,-12.6,'🎮','Spielkonsole'],[2,10,'💍','Schmuck'],[3,-3,'🪙','Münzsammlung'],[0,-12,'🚂','Modelleisenbahn']];
const HIDE=[[1,-8.8,'Garderobe'],[1,-3.8,'Sofa'],[1,7.1,'Vorhang'],[2,-9.4,'Bett'],[2,1.8,'Duschvorhang'],[2,6.9,'Kleiderschrank'],[0,-8.4,'Fass'],[0,3.7,'Kiste'],[0,7.4,'Werkbank'],[3,-6.6,'Truhe'],[3,1.6,'Karton'],[1,-22,'Schneemann'],[1,21.6,'Busch']];
/* Diebe: eigene Figuren */
const DB=[{id:'lutz',n:'Langfinger-Lutz',h:1.12,w:.86,v:2.75,ne:62,sp:.05,c:'#2c2c34',c2:'#e8e4da',hat:'#7a2230',t:'Dünn, schnell und furchtbar neugierig.'},
 {id:'bodo',n:'Brumm-Bodo',h:.98,w:1.32,v:2.1,ne:92,sp:.02,c:'#2a4a6a',c2:'#d8cfa8',hat:'#26302a',t:'Stark wie ein Bär – und merkt fast nichts.'},
 {id:'gerda',n:'Greif-Gerda',h:1.04,w:.95,v:2.6,ne:78,sp:.34,c:'#5a2a6a',c2:'#e0c0e8',hat:'#1c1c22',hair:'#d86a2a',t:'Schlau! Entdeckt jede dritte Falle.'},
 {id:'nobbi',n:'Ninja-Nobbi',h:.9,w:.82,v:3.1,ne:66,sp:.2,c:'#16161c',c2:'#3a3a46',hat:'#16161c',nin:1,t:'Klettert durchs Fenster und ist blitzschnell.'},
 {id:'fuchs',n:'Der Graue Fuchs',h:1.18,w:1.02,v:2.7,ne:170,sp:.42,c:'#5a5e66',c2:'#c8ccd4',hat:'#3a3d44',boss:1,t:'Der Chef der Bande. Gibt nicht so schnell auf.'}];
/* Nächte: Diebe [Typ, Zeit, Eingang]; Eingänge v vorn, h hinten, f Fenster, k Kellerluke, s Schornstein */
const NI=[{n:'Schritte im Schnee',p:13,z:95,g:[[0,3,'v'],[0,36,'h']]},{n:'Zwei sind einer zu viel',p:16,z:110,g:[[0,2,'v'],[1,10,'h']]},{n:'Licht aus!',p:19,z:115,dark:1,g:[[1,2,'v'],[0,6,'h']]},{n:'Leiter am Fenster',p:22,z:120,g:[[0,2,'v'],[3,9,'f']]},{n:'Gerda weiß Bescheid',p:25,z:125,g:[[2,2,'h'],[1,8,'k']]},{n:'Schneesturm',p:28,z:125,storm:1,g:[[0,2,'v'],[1,6,'h'],[2,18,'k']]},{n:'Ho, ho, wer?',p:31,z:130,g:[[1,2,'s'],[3,8,'f'],[0,16,'v']]},{n:'Einbruch der Ninjas',p:33,z:130,dark:1,g:[[3,2,'f'],[3,9,'h'],[3,22,'k']]},{n:'Die ganze Bande',p:38,z:140,g:[[0,2,'v'],[1,5,'h'],[2,14,'k'],[3,24,'f']]},{n:'Der Graue Fuchs',p:44,z:155,storm:1,g:[[4,2,'v'],[0,12,'h'],[1,24,'s'],[3,36,'f']]}];
const KIDS=[{n:'Mika',c:'#f0b83c',c2:'#e0862a',hair:'#3a2416',hs:0},{n:'Lotte',c:'#e0567a',c2:'#b03458',hair:'#a85a24',hs:1},{n:'Can',c:'#3f9fd8',c2:'#2a6fa8',hair:'#17120f',hs:0},{n:'Ayla',c:'#7ac05a',c2:'#4c8a34',hair:'#241610',hs:1}];
