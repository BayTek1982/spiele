/* =================== IRON LEGACY – DATEN =================== */
const SAVEK='il-save';KIT.cloudHas(['!il-save']);
const NB=14,PITCH=100,STREET=22,BLK=PITCH-STREET,HALF=NB*PITCH/2;
/* Orte außerhalb der Stadt */
const RIG={x:-HALF-1250,z:650};          // Bohrinsel „Station Kessel“ (Gefangenschaft)
const BASE={x:HALF+700,z:-350};          // Militärbasis „Fort Granit“
const WS={x:0,y:-420,z:0};               // geheime Werkstatt (unter dem APEX-Turm)
const BEACH={x0:-HALF-120,x1:-HALF-26,z0:-HALF+60,z1:HALF-60}; // Strand im Westen
/* Anzüge – alles eigene Entwürfe (keine bekannten Rüstungen nachgebaut) */
const SUITS=[
 {id:'mk1',n:'MK-I „Schrottpanzer“',st:'bolt',c1:'#6b6f75',c2:'#3d4045',lt:'#ffa24a',spd:.25,en:.35,def:.9,agi:.15,rk:0,un:'k3',hop:1,d:'In Gefangenschaft aus Schrott gebaut. Schwer und laut – kann nur kurze Schubsprünge machen.'},
 {id:'aegis',n:'MK-II „Aegis“',st:'fly',c1:'#c3ccd6',c2:'#25569e',lt:'#6fe3ff',spd:.65,en:.6,def:.55,agi:.65,rk:4,un:'k4',d:'Der erste echte Flug-Anzug: Chrom und Kobaltblau. Teile fliegen einzeln heran.'},
 {id:'sturm',n:'„Sturmvogel“',st:'drone',c1:'#eef2f5',c2:'#16958c',lt:'#7dfff0',spd:1,en:.5,def:.3,agi:1,rk:4,un:'k5',d:'Leicht und superschnell. Kleine Drohnen bringen jedes Teil.'},
 {id:'titan',n:'„Titan“',st:'capsule',c1:'#56603f',c2:'#d9761c',lt:'#ffd36b',spd:.45,en:.8,def:1,agi:.35,rk:8,un:'k6',d:'Schwere Kampfrüstung. Eine Landekapsel schlägt neben dir ein und legt sie an.'},
 {id:'schatten',n:'„Schattenläufer“',st:'nano',c1:'#1b1d25',c2:'#5a3aa6',lt:'#c38bff',spd:.8,en:.7,def:.5,agi:.85,rk:6,un:'side8',tp:40,d:'Nano-Rüstung, die aus dem Brustkern über den Körper wächst.'},
 {id:'polar',n:'„Polarlicht“',st:'ring',c1:'#eef3f9',c2:'#3a78d2',lt:'#a6f3ff',spd:.75,en:.9,def:.6,agi:.7,rk:6,un:'race4',tp:50,d:'Ein Lichtring wandert über den Körper und baut die Rüstung auf.'},
 {id:'vulkan',n:'„Vulkan“',st:'fly',c1:'#232428',c2:'#ff6a1a',lt:'#ffb347',spd:.85,en:.75,def:.7,agi:.6,rk:6,un:'crime15',tp:60,d:'Schwarz mit glühenden Lava-Linien.'},
 {id:'legacy',n:'MK-L „Vermächtnis“',st:'nano',c1:'#1b2a48',c2:'#dfe6ee',lt:'#ffffff',spd:1,en:1,def:.9,agi:.9,rk:10,un:'k7',d:'Die ultimative Rüstung – erst nach dem Finale.'},
];
const SUITMAP={};SUITS.forEach(s=>SUITMAP[s.id]=s);
const STYLE_N={bolt:'Festschrauben (Werkbank)',fly:'Einzelteile fliegen heran',drone:'Drohnen bringen die Teile',capsule:'Landekapsel',nano:'Nano-Wachstum aus dem Kern',ring:'Lichtring'};
const OFF_N={bolt:'Platten fallen ab',fly:'Teile fliegen zurück',drone:'Drohnen holen die Teile',capsule:'Kapsel holt den Anzug',nano:'Zieht sich in den Kern zurück',ring:'Lichtring löst ihn auf'};
const UNLOCK_TXT={k3:'Story: Kapitel 3',k4:'Story: Kapitel 4',k5:'Story: Kapitel 5',k6:'Story: Kapitel 6',k7:'Story: Finale (Kapitel 7)',side8:'8 Nebenaktivitäten schaffen',race4:'4 Flug-Herausforderungen mit Gold',crime15:'15 Verbrechen stoppen'};
/* Farben für die Garage */
const PALETTE=['#eef2f5','#c3ccd6','#7d8792','#3d4045','#1b1d25','#25569e','#3a78d2','#16958c','#2fbf71','#56603f','#d9761c','#ff6a1a','#c0392b','#5a3aa6','#ff6fb5','#ffd23f'];
const LIGHTS=['#6fe3ff','#7dfff0','#a6f3ff','#ffffff','#c38bff','#ffb347','#ffd36b','#9dff6b','#ff6a6a'];
const HELMS=[{n:'Kuppel',tp:0},{n:'Kamm',tp:0},{n:'Antennen',tp:1},{n:'Visier-Spitze',tp:2}];
const SHOULDERS=[{n:'Rund',tp:0},{n:'Platten',tp:0},{n:'Klingen',tp:1},{n:'Turbinen',tp:2}];
/* Werte-Verbesserungen (Credits) */
const UPS=[{id:'spd',n:'Flug-Tempo',e:'🚀'},{id:'en',n:'Energie',e:'🔋'},{id:'def',n:'Panzerung',e:'🛡️'},{id:'agi',n:'Wendigkeit',e:'🌀'}];
const upCost=l=>[1500,4000,9000,18000][l]||0;
/* Forschung (Tech-Punkte) */
const TECH=[
 {id:'rak',n:'Raketen-Magazin',e:'🎯',d:'+2 Raketen pro Salve',max:3,c:[6,12,20]},
 {id:'brust',n:'Brust-Strahl',e:'💠',d:'Brust-Strahl macht mehr Schaden',max:3,c:[6,12,20]},
 {id:'schild',n:'Energie-Schild',e:'🛡️',d:'Weniger Schaden durch Treffer',max:3,c:[8,14,22]},
 {id:'regen',n:'Schnelllader',e:'🔋',d:'Energie lädt schneller auf',max:3,c:[5,10,16]},
 {id:'turbo',n:'Nachbrenner',e:'🔥',d:'+12 % Höchstgeschwindigkeit',max:2,c:[10,20]},
 {id:'lande',n:'Helden-Landung',e:'💥',d:'Landung aus großer Höhe macht eine Druckwelle',max:1,c:[8]},
 {id:'werk',n:'Werkstatt-Ausbau',e:'🛠️',d:'Neue Helm- und Schulterformen in der Garage',max:2,c:[8,16]},
 {id:'scan',n:'Zielerfassung',e:'🔭',d:'Raketen erfassen mehr Ziele gleichzeitig',max:2,c:[8,16]},
];
/* Story-Kapitel */
const CHAPTERS=[
 {n:'Der Technologie-Milliardär',d:'Präsentation bei APEX INDUSTRIES'},
 {n:'Der Zwischenfall',d:'Die Geschäftsreise endet in einer Falle'},
 {n:'Die erste Rüstung',d:'Gefangen auf Station Kessel'},
 {n:'Die Rückkehr',d:'Die geheime Werkstatt und der erste echte Flug'},
 {n:'Der erste Held',d:'Aurora City braucht Hilfe'},
 {n:'Die Wahrheit',d:'Wer verkauft APEX-Technik an NOX?'},
 {n:'Das Vermächtnis',d:'Die Obsidian-Rüstung greift an'},
];
/* Flug-Herausforderungen (Ringe) – Strecken werden in der Stadt erzeugt */
const RACES=[{n:'Turm-Runde',len:12,g:40,s:52},{n:'Häuserschlucht',len:14,g:46,s:60},{n:'Hafen-Sprint',len:12,g:42,s:55},{n:'Tiefflug',len:16,g:55,s:70},{n:'Wolkenkratzer-Slalom',len:16,g:58,s:74},{n:'Himmelsleiter',len:14,g:60,s:78},{n:'Langstrecke',len:22,g:80,s:105}];
/* Personen */
const WHO={adrian:{n:'Adrian',c:'#7fd8ff'},mira:{n:'Mira',c:'#ffb3d1'},voss:{n:'Dr. Voss',c:'#ffd36b'},kael:{n:'Viktor Kael',c:'#ff8a8a'},aria:{n:'ARIA',c:'#9dffc8'},nox:{n:'NOX-Anführer',c:'#ff6a6a'},sprecher:{n:'Sprecherin',c:'#ffffff'},ramirez:{n:'Oberst Ramírez',c:'#c8ff9d'}};
function newState(){return {v:1,chap:0,step:0,suit:null,owned:{},cust:{},ups:{},tech:{},cr:500,tp:0,xp:0,lv:1,stats:{crimes:0,side:0,races:{},caps:{},kills:0,rescues:0,flyKm:0},day:.42,gfx:1,sfx:.8,music:.6,dayMode:'auto',weaMode:'auto',pos:null,wear:false,sens:1,inv:false,done:false,playT:0};}
