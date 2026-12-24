/* =================== DATEN: Gegenstände, Rezepte, Zeitalter, Aufgaben =================== */
const fmt=n=>Math.round(n).toLocaleString('de-DE');const clamp=(v,a,b)=>v<a?a:v>b?b:v;const lerp=(a,b,t)=>a+(b-a)*t;
const AGES=[{n:'Steinzeit',e:'🪨'},{n:'Kupferzeit',e:'🟠'},{n:'Bronzezeit',e:'🥉'},{n:'Eisenzeit',e:'⚙️'},{n:'Handwerkskunst',e:'👑'}];
const LVN=[['holz','Holz','#b08850',1,1.6,45],['stein','Stein','#9a9590',1,2.4,90],['kupfer','Kupfer','#d07840',2,3.6,170],['bronze','Bronze','#c89a48',3,4.8,300],['eisen','Eisen','#c4c8d0',4,6.4,550],['stahl','Stahl','#8fb4d8',5,8.5,1100]];
const IT={};const it=(k,n,e,o)=>{IT[k]={k,n,e,max:64,val:1,...(o||{})};};
/* Rohstoffe */
it('stock','Stock','🪵',{draw:'stock',fuel:1});it('stein','Stein','🪨');it('faser','Pflanzenfaser','🌾',{draw:'faser'});it('laub','Laub','🍃',{fuel:.3,val:.3});it('seil','Seil','🪢',{val:3});it('schilf','Schilf','🎋');it('ton','Tonklumpen','🟤',{draw:'klumpen:#a4adb8'});it('ziegelstein','Ziegelstein','🧱',{val:2});it('kohle','Kohle','⚫',{fuel:8,val:4,draw:'klumpen:#26262c'});it('holzkohle','Holzkohle','◼️',{fuel:6,val:3,draw:'klumpen:#3a3230'});
for(const [k,n,c,v] of [['kupfer','Kupfer','#c86a38',4],['zinn','Zinn','#c9c4b4',5],['eisen','Eisen','#b0704c',7],['silber','Silber','#d4dce6',12],['gold','Gold','#f0b820',20]])it('erz_'+k,n+'erz','⛏️',{draw:'erz:'+c,val:v});
for(const [k,n,c,v] of [['kupfer','Kupfer','#d8804a',9],['zinn','Zinn','#dcd8cc',11],['bronze','Bronze','#cfa050',16],['eisen','Eisen','#c8ccd4',18],['stahl','Stahl','#8fb4d8',34],['silber','Silber','#eef2f8',28],['gold','Gold','#ffd23f',48]])it('barren_'+k,n+'barren','🧈',{draw:'barren:'+c,val:v});
it('kristall','Kristall','💎',{val:30,draw:'kristall'});it('haut','Tierhaut','🟫',{val:4,draw:'klumpen:#b08458'});it('leder','Leder','🟫',{val:8,draw:'platte:#9a6238'});it('w_wolle','Wolle','🐑',{val:4,draw:'klumpen:#f2f0ea'});it('garn','Garn','🧵',{val:4});it('tuch','Stoff','🧶',{val:9,draw:'platte:#e8dcc0'});it('feder','Feder','🪶',{val:1});it('duenger','Kompost','🟤',{val:2,draw:'klumpen:#4a3420'});it('naegel','Nägel','📌',{val:4});it('bilderbuch','Altes Buch','📖',{val:60});it('schmuck','Goldschmuck','💍',{val:130});it('silberkelch','Silberkelch','🏆',{val:85});
/* Werkzeuge */
const TOOLS=[['axt','axt','🪓'],['hacke','spitzhacke','⛏️'],['schaufel','schaufel','🥄'],['feld','hacke','🌱'],['speer','speer','🔱']];const TN={axt:'axt',hacke:'spitzhacke',schaufel:'schaufel',feld:'-Feldhacke',speer:'speer'};
LVN.forEach(([m,mn,c,lv,sp,dur],i)=>{for(const [t,,e] of TOOLS){if(m==='holz'&&t==='feld')continue;it(m+'_'+t,mn+TN[t],e,{max:1,tool:{t,lv,sp,mat:i},dur,draw:'tool:'+t+':'+c,val:[2,4,20,40,55,100][i]});}});
it('angel','Angel','🎣',{max:1,tool:{t:'angel'},dur:80,val:12});it('eimer','Holzeimer','🪣',{max:1,val:8});it('eimer_w','Wassereimer','🪣',{max:1,val:8,draw:'eimer_w'});it('kanne','Gießkanne','🚿',{max:1,dur:200,val:25,draw:'kanne'});it('schere','Schere','✂️',{max:1,dur:150,val:25});it('sattel','Sattel','🐎',{max:1,val:60,draw:'sattel'});it('leine','Leine','➰',{val:8});it('flasche','Tonkrug (leer)','🏺',{val:4});it('karte','Landkarte','🗺️',{max:1,val:10});it('korb','Korb','🧺',{max:1,val:10,bag:9,info:'9 Plätze mehr im Rucksack'});it('rucksack','Lederrucksack','🎒',{max:1,val:70,bag:18,info:'18 Plätze mehr im Rucksack'});
/* Kleidung: Wärme */
for(const [k,n,e,sl,w,v] of [['hut','Strohhut','👒','kopf',2,6],['muetze','Wollmütze','🧶','kopf',8,22],['umhang','Grasumhang','🥻','brust',6,8],['lederjacke','Lederjacke','🧥','brust',12,60],['mantel','Wollmantel','🧥','brust',20,90],['hose','Leinenhose','👖','beine',6,30],['lederhose','Lederhose','👖','beine',10,50],['stiefel','Lederstiefel','🥾','fuesse',8,45],['sandalen','Bastsandalen','🩴','fuesse',3,6]])it(k,n,e,{max:1,wear:sl,warm:w,val:v,info:`Kleidung · Wärme +${w}`});
/* Essen: f=Sättigung w=Wasser, sp = verdirbt */
const FOOD=[['beeren','Beeren','🫐',7,4,1,1],['apfel','Apfel','🍎',12,6,1,2],['kirsche','Kirschen','🍒',9,5,1,2],['p_pilz','Pilz','🍄',5,1,1,1],['weizen','Weizen','🌾',1,0,0,2],['roggen','Roggen','🌾',1,0,0,2],['mais','Maiskolben','🌽',10,3,1,3],['kartoffel','Kartoffel','🥔',4,1,0,2],['karotte','Karotte','🥕',10,3,1,2],['tomate','Tomate','🍅',9,8,1,3],['kuerbis','Kürbis','🎃',8,4,0,5],['fleisch','Rohes Fleisch','🥩',3,0,1,5],['gefluegel','Rohes Geflügel','🍗',3,0,1,4],['fisch','Roher Fisch','🐟',3,1,1,4],['ei','Ei','🥚',3,1,1,2],
 ['mehl','Mehl','🥣',0,0,0,4],['teig','Teig','🥟',2,0,1,5],['brot','Brot','🍞',32,0,0,11],['braten','Braten','🍖',38,0,1,14],['brathuhn','Brathähnchen','🍗',32,0,1,12],['bratfisch','Bratfisch','🐠',28,2,1,10],['ofenkartoffel','Ofenkartoffel','🥔',24,1,1,6],['popmais','Gegrillter Mais','🌽',22,2,1,7],['pilzpfanne','Pilzpfanne','🍳',22,4,1,8],['spiegelei','Spiegelei','🍳',20,1,1,6],['gemuesesuppe','Gemüsesuppe','🍲',36,26,1,16],['pilzsuppe','Pilzsuppe','🥣',28,24,1,12],['kuerbissuppe','Kürbissuppe','🎃',34,26,1,16],['fischsuppe','Fischsuppe','🍜',42,26,1,20],['eintopf','Deftiger Eintopf','🥘',62,24,1,32],['gulasch','Gulasch','🍛',68,16,1,36],['auflauf','Gemüseauflauf','🥗',54,14,1,28],['kaese','Käse','🧀',26,0,0,16],['butter','Butter','🧈',10,0,0,10],['kaesebrot','Käsebrot','🥪',50,0,1,24],['apfelkuchen','Apfelkuchen','🥧',58,6,1,40],['kirschkuchen','Kirschkuchen','🍰',58,6,1,42],['kuerbiskuchen','Kürbiskuchen','🥮',60,4,1,42],['marmelade','Beerenmarmelade','🍯',18,2,0,14],['trockenfleisch','Trockenfleisch','🥓',26,0,0,14],['trockenfisch','Getrockneter Fisch','🐟',20,0,0,11],
 ['wasser_t','Wasserkrug','🏺',0,38,0,3],['milch','Milch','🥛',12,26,1,7],['apfelsaft','Apfelsaft','🧃',10,42,0,12],['beerensaft','Beerensaft','🧃',10,40,0,12],['tee','Kräutertee','🍵',3,38,0,10],['kakao','Warme Honigmilch','☕',18,34,1,16]];
for(const [k,n,e,f,w,sp,v] of FOOD)it(k,n,e,{food:[f,w],spoil:sp,val:v,warmDrink:['tee','kakao','gemuesesuppe','pilzsuppe','kuerbissuppe','fischsuppe','eintopf','gulasch'].includes(k)?1:0});
IT.weizen.food=IT.roggen.food=null;IT.mehl.food=null;IT.wasser_t.back=IT.milch.back=IT.apfelsaft.back=IT.beerensaft.back=IT.tee.back=IT.kakao.back='flasche';
for(const [k,n] of K.CROPS)it('s_'+k,({weizen:'Weizenkörner',roggen:'Roggenkörner',mais:'Maiskörner',kartoffel:'Saatkartoffeln',karotte:'Karottensamen',tomate:'Tomatensamen',kuerbis:'Kürbiskerne',flachs:'Leinsamen'})[k],'🌱',{seed:k,draw:'saat:'+k,val:1});
it('flachs','Flachs','🌿',{val:3});IT.weizen.draw='halm:#e2bd52';IT.roggen.draw='halm:#c0ad74';
/* Blöcke als Gegenstände */
const BLK_VAL={glas:4,marmor:4,b_metall:160,b_gold:430,b_kristall:120,laterne:14,fackel:1,ziegel:5,steinziegel:3};
for(const b of B){if(['luft','wasser','fels'].includes(b.k)||b.crop||b.k==='stein_l'||b.k==='ast_l'||(b.rot>0)||(b.grp==='tuer')||b.k==='fenster1'||b.k==='busch_r'||/^l_(apfel|kirsche)/.test(b.k)||b.k==='acker'||b.k==='acker_n'||b.k==='schilf'||b.k.startsWith('e_')||b.k==='ton'||b.k==='pilz')continue;if(IT[b.k])continue;it(b.k,b.n,'🧊',{block:b.id,val:BLK_VAL[b.k]??1,fuel:b.k.startsWith('st_')?4:b.k.startsWith('br_')?1.5:0});}
it('tuer','Holztür','🚪',{block:ID.tuer_u00,val:6});IT.fenster0.val=7;IT.pilz=null;delete IT.pilz;IT.p_pilz.block=ID.pilz;IT.stroh.val=2;IT.schilf.block=ID.schilf;
const GRP={'#stamm':{n:'beliebiger Holzstamm',e:'🪵',f:k=>k.startsWith('st_')},'#brett':{n:'beliebige Bretter',e:'🟫',f:k=>k.startsWith('br_')},'#gemuese':{n:'beliebiges Gemüse',e:'🥕',f:k=>['kartoffel','karotte','tomate','mais','kuerbis'].includes(k)},'#fleisch':{n:'Fleisch oder Geflügel',e:'🥩',f:k=>k==='fleisch'||k==='gefluegel'},'#mehlkorn':{n:'Weizen oder Roggen',e:'🌾',f:k=>k==='weizen'||k==='roggen'},'#blume':{n:'beliebige Blume',e:'🌼',f:k=>['mohn','loewenzahn','glockenblume','margerite'].includes(k)},'#brenn':{n:'Kohle oder Holzkohle',e:'⚫',f:k=>k==='kohle'||k==='holzkohle'},'#gruen':{n:'Laub, Faser oder Setzling',e:'🍃',f:k=>k==='laub'||k==='faser'||k.startsWith('sz_')||k==='gras_h'}};
const inName=k=>GRP[k]?GRP[k].n:IT[k]?IT[k].n:k;
/* Rezepte: Ergebnis*Menge | Zutaten | Werkstatt | Kategorie */
const RCAT=[['werkzeug','⛏️ Werkzeug'],['material','🧱 Material'],['bau','🏠 Bauen'],['werkstatt','🔨 Werkstätten'],['moebel','🪑 Möbel'],['kochen','🍲 Kochen'],['kleidung','🧥 Kleidung'],['farm','🐄 Farm & Dorf']];
const REC=[];const R0=(cat,st,l)=>{for(const s of l.trim().split('\n')){const [o,i]=s.split('|').map(q=>q.trim());const [k,n]=o.split('*');const inn=i.split(',').map(q=>{const [a,b]=q.trim().split('*');return [a,+(b||1)];});REC.push({k,n:+(n||1),in:inn,st:st||null,cat,id:REC.length});if(!IT[k])console.warn('Rezept: unbekannt',k);for(const [a] of inn)if(!IT[a]&&!GRP[a])console.warn('Zutat unbekannt',a);}};
R0('werkzeug',null,`holz_axt|stock*3,faser*3
holz_hacke|stock*3,faser*3
holz_schaufel|stock*3,faser*2
holz_speer|stock*4,faser*2
stein_axt|stein*3,stock*2,seil
stein_hacke|stein*3,stock*2,seil
stein_schaufel|stein*2,stock*2,seil
stein_feld|stein*2,stock*2,seil
stein_speer|stein*2,stock*3,seil
angel|stock*3,seil*2
korb|schilf*8,seil*2
karte|tuch,holzkohle
fackel*4|stock*2,holzkohle
fackel*2|stock*2,laub*4,faser*2`);
R0('material',null,`seil|faser*3
stock*4|#brett
stock*6|#stamm
br_eiche*4|st_eiche
br_birke*4|st_birke
br_fichte*4|st_fichte
br_mahagoni*4|st_mahagoni
duenger*2|#gruen*8
stroh*2|schilf*3,faser*2`);
R0('bau',null,`bruchstein*2|stein*3
putz*4|ton*3,faser*3
tr_stroh*4|schilf*3,stock*2
kies|stein
weg*4|kies*2,stein
heu|weizen*6`);
R0('werkstatt',null,`lagerfeuer|stock*5,stein*4
werkbank|#stamm*2,stein*3,seil*2`);
R0('werkstatt','werkbank',`herd|bruchstein*6,ton*3
mahlstein|bruchstein*4,stein*4,stock
schmelzofen|bruchstein*8,ton*6
toepferei|#brett*6,bruchstein*2
schreinerei|#brett*8,stein_axt,seil
steinmetz|#brett*4,bruchstein*6,stein_hacke
weberei|#brett*8,seil*4
gerberei|#brett*6,seil*3,haut
kaeserei|#brett*6,barren_kupfer
baeckerei|ziegel*6,ton*4
schmiede|barren_bronze*3,bruchstein*6
glaserei|ziegel*6,barren_kupfer*2`);
R0('bau','werkbank',`tr_holz*4|#brett*3
pl_holz*2|#brett
zaun*3|#brett*2,stock*2
tuer|#brett*4
leiter*3|stock*6,seil
fachwerk*4|#stamm*2,putz*3`);
R0('moebel','werkbank',`bett|#brett*4,w_wolle*3
bett|#brett*4,schilf*8,faser*8
truhe|#brett*6
tisch|#brett*4
stuhl|#brett*3
vorrat|#brett*8,ton*2`);
R0('moebel','schreinerei',`regal|#brett*5,seil
fass|#brett*6,barren_kupfer
teppich*3|tuch*2
laterne|barren_kupfer,fackel,glas
marktstand*2|#brett*6,tuch
markise*3|tuch*2,stock*2
glocke|#brett*4,barren_gold,barren_bronze*2
fenster0*3|#brett*2,glas*3`);
R0('farm','werkbank',`eimer|#brett*4,seil
leine|seil*3
trog|#brett*5
fahne|stock*3,tuch
dorflager|#brett*10,truhe,seil*2
glocke|#brett*6,barren_kupfer*4`);
R0('farm','gerberei',`sattel|leder*5,seil*2,barren_kupfer
rucksack|leder*6,seil*4,garn*4`);
R0('bau','steinmetz',`steinziegel*4|bruchstein*4
marmor*4|steinziegel*4
tr_stein*4|bruchstein*3
pl_stein*2|bruchstein
mauer*3|bruchstein*3
sandziegel*4|sandstein*4
sandstein*2|sand*6`);
R0('material','lagerfeuer',`holzkohle*3|#stamm*2
trockenfleisch|#fleisch,stock
trockenfisch|fisch,stock`);
R0('material','toepferei',`flasche*2|ton*3,#brenn
ziegelstein*6|ton*4,#brenn
ziegel*2|ziegelstein*4
tr_ziegel*4|ziegelstein*4
blumentopf*2|ton*2,#brenn`);
R0('material','schmelzofen',`barren_kupfer|erz_kupfer*2,#brenn
barren_zinn|erz_zinn*2,#brenn
barren_bronze*3|barren_kupfer*2,barren_zinn,#brenn
barren_eisen|erz_eisen*2,#brenn*2
barren_silber|erz_silber*2,#brenn*2
barren_gold|erz_gold*2,#brenn*2`);
R0('material','schmiede',`barren_stahl|barren_eisen*2,kohle*3
naegel*8|barren_eisen
b_metall|barren_eisen*6
b_gold|barren_gold*6
schmuck|barren_gold*2,kristall
silberkelch|barren_silber*2`);
R0('material','glaserei',`glas*4|sand*4,#brenn
b_kristall|kristall*2,glas*2,barren_silber`);
R0('material','weberei',`garn*2|w_wolle
garn*2|flachs*2
tuch|garn*4`);
R0('material','gerberei',`leder|haut,#gruen*3`);
R0('werkzeug','werkbank',LVN.slice(2,3).map(([m])=>`${m}_axt|barren_${m}*3,stock*2\n${m}_hacke|barren_${m}*3,stock*2\n${m}_schaufel|barren_${m}*2,stock*2\n${m}_feld|barren_${m}*2,stock*2\n${m}_speer|barren_${m}*2,stock*3`).join('\n')+`
schere|barren_kupfer*2,seil
kanne|barren_kupfer*3`);
R0('werkzeug','schmiede',LVN.slice(3).map(([m])=>`${m}_axt|barren_${m}*3,stock*2\n${m}_hacke|barren_${m}*3,stock*2\n${m}_schaufel|barren_${m}*2,stock*2\n${m}_feld|barren_${m}*2,stock*2\n${m}_speer|barren_${m}*2,stock*3`).join('\n'));
R0('kleidung',null,`hut|schilf*5,seil
umhang|faser*12,seil*2
sandalen|schilf*4,seil`);
R0('kleidung','weberei',`muetze|garn*5
hose|tuch*3
mantel|tuch*5,garn*4`);
R0('kleidung','gerberei',`lederjacke|leder*6,garn*2
lederhose|leder*4,garn*2
stiefel|leder*3,garn`);
R0('kochen','lagerfeuer',`braten|fleisch,stock
brathuhn|gefluegel,stock
bratfisch|fisch,stock
ofenkartoffel|kartoffel,laub
popmais|mais,stock
pilzpfanne|p_pilz*3,stock
spiegelei|ei*2,stock`);
R0('kochen','mahlstein',`mehl|#mehlkorn*2`);
R0('kochen',null,`teig|mehl*2,wasser_t
teig|mehl*2,milch`);
R0('kochen','herd',`gemuesesuppe|#gemuese*3,wasser_t
pilzsuppe|p_pilz*4,wasser_t
kuerbissuppe|kuerbis*2,wasser_t
fischsuppe|fisch*2,#gemuese,wasser_t
eintopf|#fleisch*2,kartoffel*2,karotte,wasser_t
gulasch|fleisch*3,tomate*2,wasser_t
auflauf|kartoffel*2,tomate,kaese,ei
marmelade*2|beeren*6
tee|#blume*2,wasser_t
kakao|milch,#blume
apfelsaft|apfel*3,flasche
beerensaft|beeren*5,flasche`);
R0('kochen','baeckerei',`brot|teig
apfelkuchen|teig,apfel*3,ei,butter
kirschkuchen|teig,kirsche*3,ei,butter
kuerbiskuchen|teig,kuerbis,ei,milch`);
R0('kochen','kaeserei',`butter|milch
kaese|milch*2`);
R0('kochen',null,`kaesebrot|brot,kaese`);
const STN={lagerfeuer:1,werkbank:1,herd:1,mahlstein:1,schmelzofen:1,schmiede:1,toepferei:1,baeckerei:1,weberei:1,gerberei:1,glaserei:1,steinmetz:1,schreinerei:1,kaeserei:1};
/* Tiere */
const ANI={kuh:{n:'Kuh',e:'🐄',b:[2,3],food:['weizen','heu','gras_h'],hp:14,meat:['fleisch',4],hide:3,prod:['milch',240],sp:1,tame:1,s:1.15},schaf:{n:'Schaf',e:'🐑',b:[2,3,8],food:['weizen','heu','gras_h'],hp:10,meat:['fleisch',2],hide:1,prod:['w_wolle',300],sp:1,tame:1,s:.95},schwein:{n:'Schwein',e:'🐖',b:[2,3,5],food:['karotte','kartoffel','apfel','p_pilz'],hp:12,meat:['fleisch',4],hide:1,prod:['p_pilz',260],sp:1,tame:1,s:.9},huhn:{n:'Huhn',e:'🐔',b:[2,3],food:['s_weizen','s_roggen','s_mais','weizen'],hp:4,meat:['gefluegel',1],hide:0,feather:2,prod:['ei',160],sp:1.1,tame:1,s:.5},pferd:{n:'Pferd',e:'🐎',b:[2],food:['apfel','karotte','weizen'],hp:20,meat:['fleisch',2],hide:3,sp:1.7,tame:1,ride:1,s:1.25},ziege:{n:'Ziege',e:'🐐',b:[2,8,6],food:['weizen','laub','apfel'],hp:10,meat:['fleisch',2],hide:2,prod:['milch',260],sp:1.3,tame:1,s:.9},
 kaninchen:{n:'Kaninchen',e:'🐇',b:[2,3,7,6],food:['karotte','loewenzahn'],hp:3,meat:['fleisch',1],hide:1,sp:2,tame:1,shy:7,s:.38,prod:['duenger',300]},reh:{n:'Reh',e:'🦌',b:[3,4],hp:10,meat:['fleisch',3],hide:2,sp:2.4,shy:12,s:1.05},fuchs:{n:'Fuchs',e:'🦊',b:[3,4,7],food:['beeren','gefluegel'],hp:7,hide:1,sp:2.2,shy:9,tame:1,s:.6},wolf:{n:'Wolf',e:'🐺',b:[4,7],food:['fleisch'],hp:14,hide:2,sp:2.1,wild:3,tame:1,s:.8,night:1},baer:{n:'Bär',e:'🐻',b:[4,3,8],hp:26,meat:['fleisch',5],hide:4,sp:1.7,wild:6,s:1.35},vogel:{n:'Vogel',e:'🐦',b:[2,3,4,5,1],hp:1,sp:2.6,fly:1,shy:6,s:.25,feather:1}};
/* Aufgaben (Reihenfolge = Anleitung) */
const QL=[['Sammle 6 Pflanzenfasern (hohes Gras abbauen)',s=>[s.got.faser||0,6],5],['Sammle 6 Stöcke (Äste am Boden oder Laub)',s=>[s.got.stock||0,6],5],['Sammle 4 Steine vom Boden auf',s=>[s.got.stein||0,4],5],['Stelle eine Axt her (🎒 öffnen → Herstellen)',s=>[(s.made.holz_axt||0)+(s.made.stein_axt||0),1],10],['Fälle einen Baum: 6 Holzstämme',s=>[s.logs||0,6],10],['Trinke Wasser (an einem See auf das Wasser tippen)',s=>[s.drinks||0,1],5],['Baue ein Lagerfeuer',s=>[s.made.lagerfeuer||0,1],10],['Baue eine Werkbank und stelle sie auf',s=>[s.placed.werkbank||0,1],15],['Stelle eine Steinspitzhacke her',s=>[s.made.stein_hacke||0,1],10],['Baue dein erstes Haus (🏠 Baupläne oder selbst)',s=>[Math.max(s.plans||0,(s.blocksPlaced||0)/60|0),1],30],['Stelle ein Bett auf und schlafe darin',s=>[s.sleeps||0,1],20],['Iss etwas Gekochtes oder Gebratenes',s=>[s.cooked||0,1],15],['Fange einen Fisch mit der Angel',s=>[s.fish||0,1],15],['Lege ein Feld an und säe 6 Pflanzen',s=>[s.sown||0,6],20],['Ernte 10 reife Pflanzen',s=>[s.harvest||0,10],25],['Zähme ein Tier (3× Lieblingsfutter geben)',s=>[s.tamed||0,1],25],['Schmilz deinen ersten Kupferbarren',s=>[s.made.barren_kupfer||0,1],30],['Stelle ein Kupferwerkzeug her',s=>[['axt','hacke','schaufel','feld','speer'].reduce((a,t)=>a+(s.made['kupfer_'+t]||0),0),1],30],['Backe ein Brot',s=>[s.made.brot||0,1],25],['Besuche ein Dorf und handle mit jemandem',s=>[s.trades||0,1],25],['Überstehe den ersten Winter',s=>[s.winters||0,1],60],['Gieße Bronze (2 Kupfer + 1 Zinn)',s=>[s.made.barren_bronze||0,1],40],['Reite auf einem Pferd',s=>[s.rides||0,1],30],['Gründe dein Dorf mit einer Dorfglocke',s=>[s.village?1:0,1],50],['Lass 3 Bewohner in dein Dorf einziehen',s=>[s.village?s.village.res.length:0,3],80],['Schmilz Eisen und werde zur Eisenzeit-Familie',s=>[s.made.barren_eisen||0,1],60],['Entdecke 6 verschiedene Landschaften',s=>[Object.keys(s.biomes||{}).length,6],50],['Finde einen Kristall tief unter der Erde',s=>[s.got.kristall||0,1],80],['Schmiede Stahl',s=>[s.made.barren_stahl||0,1],100],['Baue eine Stadt: 10 Bewohner',s=>[s.village?s.village.res.length:0,10],250]];
const SEASON=[['Frühling','🌸'],['Sommer','☀️'],['Herbst','🍂'],['Winter','❄️']],SDAYS=4;
const JOBS={bauer:{n:'Bauer',e:'🧑‍🌾',st:'acker',out:[['weizen',3],['kartoffel',2],['karotte',2]],d:'braucht Acker in der Nähe'},holz:{n:'Holzfäller',e:'🪓',st:'werkbank',out:[['st_eiche',3],['stock',3]],d:'braucht eine Werkbank'},baecker:{n:'Bäcker',e:'🥖',st:'baeckerei',in:['weizen',2],out:[['brot',2]],d:'braucht Backofen + Weizen im Dorflager'},schmied:{n:'Schmied',e:'⚒️',st:'schmiede',in:['erz_eisen',1],out:[['barren_eisen',1],['naegel',2]],d:'braucht Schmiede + Eisenerz im Dorflager'},handwerker:{n:'Handwerker',e:'🔨',st:'schreinerei',in:['st_eiche',1],out:[['br_eiche',5],['zaun',1]],d:'braucht Schreinerei + Eichenstämme im Dorflager'},haendler:{n:'Händler',e:'💰',st:'marktstand',out:[],money:9,d:'braucht einen Marktstand, verdient Taler'},steinmetz:{n:'Steinmetz',e:'🪨',st:'steinmetz',out:[['stein',4],['bruchstein',2]],d:'braucht Steinmetz-Werkstatt'},weber:{n:'Weber',e:'🧵',st:'weberei',in:['w_wolle',1],out:[['tuch',1]],d:'braucht Webstuhl + Wolle im Dorflager'}};
const NAMES=['Anna','Ben','Clara','Emil','Frieda','Greta','Hannes','Ida','Jakob','Karl','Lena','Moritz','Nora','Oskar','Paula','Rosa','Simon','Theo','Vera','Wilma','Xaver','Mila','Leo','Hugo'];

IT.fackel.draw='fackel';
