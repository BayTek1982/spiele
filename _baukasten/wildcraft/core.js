/* =================== WELT-KERN (läuft im Spiel UND im Worker – darf nichts von außen benutzen) =================== */
function CORE(){
const CS=16,H=112,SEA=38,N2=CS*CS;
/* ---------- Blöcke (NEUE BLÖCKE IMMER HINTEN ANHÄNGEN – Spielstände speichern Nummern) ---------- */
const TILES=[],TI={};const tile=n=>{if(TI[n]==null){TI[n]=TILES.length;TILES.push(n);}return TI[n];};
const B=[],ID={};
/* shape: cube leaf cross crop water box none · tint: 1 Gras 2 Laub 3 Nadel 4 Dschungel 5 Birke · hard = Sekunden mit der Hand */
function def(k,n,o){o=o||{};const id=B.length;const t=o.t||k;const T=Array.isArray(t)?t:[t,t,t];
  for(const q of o.boxes||[])if(q[6])tile(q[6]);
  const b={id,k,n,shape:o.s||'cube',tl:T.map(tile),tint:o.tint||0,ttop:o.ttop||0,hard:o.hard??1,tool:o.tool||null,need:o.need||0,drop:o.drop,light:o.light||0,boxes:o.boxes||null,wave:o.wave||0,grp:o.grp||k,rot:o.rot||0,wet:o.wet||0,rep:o.rep||0,crop:o.crop||null,st:o.st||0};
  b.opaque=b.shape==='cube'&&!o.glass&&!o.air;b.glass=!!o.glass;b.solid=o.solid??(b.shape==='cube'||b.shape==='leaf'||b.shape==='box');b.att=b.opaque?15:b.shape==='leaf'?1:(b.shape==='water'||b.wet)?1:0;b.liquid=b.shape==='water'||!!b.wet;
  B.push(b);ID[k]=id;return id;}
def('luft','Luft',{s:'none',solid:false,air:1});
def('gras','Gras',{t:['gras_o','gras_s','erde'],ttop:1,hard:.8,tool:'schaufel',drop:'erde'});
def('erde','Erde',{hard:.7,tool:'schaufel'});
def('granit','Granit',{hard:5,tool:'hacke',need:1,drop:'stein'});
def('kalkstein','Kalkstein',{hard:3.5,tool:'hacke',need:1,drop:'stein'});
def('sandstein','Sandstein',{hard:3,tool:'hacke',need:1});
def('basalt','Basalt',{hard:7,tool:'hacke',need:1,drop:'stein'});
def('fels','Urgestein',{hard:1e9,t:'basalt'});
def('sand','Sand',{hard:.6,tool:'schaufel'});
def('kies','Kies',{hard:.8,tool:'schaufel'});
def('ton','Ton',{hard:.9,tool:'schaufel',drop:'ton*3'});
def('schnee','Schnee',{hard:.4,tool:'schaufel'});
def('eis','Eis',{hard:1,tool:'hacke',glass:1});
def('wasser','Wasser',{s:'water',solid:false,hard:1e9});
for(const [k,n] of [['eiche','Eichenstamm'],['birke','Birkenstamm'],['fichte','Fichtenstamm'],['mahagoni','Mahagonistamm']])def('st_'+k,n,{t:['ring_'+k,'rinde_'+k,'ring_'+k],hard:4,tool:'axt',grp:'stamm'});
for(const [k,n,t] of [['eiche','Eichenlaub',2],['birke','Birkenlaub',5],['fichte','Fichtennadeln',3],['mahagoni','Dschungellaub',4]])def('l_'+k,n,{s:'leaf',t:['laub_'+k,'laub_'+k,'laub_'+k+'_x'],tint:t,hard:.35,tool:'axt',drop:'laub',wave:1});
for(const [k,n] of [['apfel','Apfellaub'],['kirsche','Kirschlaub']]){def('l_'+k,n,{s:'leaf',t:['laub_eiche','laub_eiche','laub_eiche_x'],tint:2,hard:.35,tool:'axt',drop:'laub',wave:1});def('l_'+k+'_r',n+' mit Früchten',{s:'leaf',t:['laub_'+k,'laub_'+k,'laub_'+k+'_x'],tint:2,hard:.35,tool:'axt',drop:k+'*2',wave:1});}
for(const [k,n,need,h] of [['kohle','Kohle',1,4],['kupfer','Kupfererz',1,4.5],['zinn','Zinnerz',1,4.5],['eisen','Eisenerz',3,7],['silber','Silbererz',3,7],['gold','Golderz',4,8],['kristall','Kristall',4,8]])def('e_'+k,n,{hard:h,tool:'hacke',need,drop:k==='kohle'?'kohle*2':k==='kristall'?'kristall':'erz_'+k,light:k==='kristall'?7:0});
def('gras_h','Hohes Gras',{s:'cross',tint:1,hard:.1,solid:false,wave:2,drop:'faser',rep:1});
def('farn','Farn',{s:'cross',tint:4,hard:.1,solid:false,wave:2,drop:'faser',rep:1});
for(const [k,n] of [['mohn','Mohnblume'],['loewenzahn','Löwenzahn'],['glockenblume','Glockenblume'],['margerite','Margerite']])def(k,n,{s:'cross',hard:.1,solid:false,wave:2});
def('pilz','Pilz',{s:'cross',hard:.1,solid:false,drop:'p_pilz'});
def('schilf','Schilf',{s:'cross',hard:.3,solid:false,wave:2,drop:'schilf'});
def('totbusch','Trockener Busch',{s:'cross',hard:.2,solid:false,drop:'stock'});
def('busch','Beerenbusch',{s:'leaf',t:['laub_eiche','laub_eiche','laub_eiche_x'],tint:5,hard:.5,drop:'busch',wave:1});
def('busch_r','Beerenbusch mit Beeren',{s:'leaf',t:['laub_beere','laub_beere','laub_beere_x'],tint:5,hard:.5,drop:'beeren*3',wave:1});
for(const [k,n,t] of [['eiche','Eichen-Setzling',2],['birke','Birken-Setzling',5],['fichte','Fichten-Setzling',3],['mahagoni','Mahagoni-Setzling',4],['apfel','Apfelbaum-Setzling',2],['kirsche','Kirschbaum-Setzling',2]])def('sz_'+k,n,{s:'cross',t:k==='fichte'?'setz_n':'setzling',tint:t,hard:.1,solid:false,wave:2});
def('kaktus','Kaktus',{s:'box',t:['kaktus_o','kaktus','kaktus_o'],boxes:[[2,0,2,14,16,14]],hard:.8});
def('seegras','Seegras',{s:'cross',hard:.1,solid:false,wave:2,wet:1,drop:'faser'});
def('stein_l','Loser Stein',{s:'box',t:'bruchstein',boxes:[[4,0,5,11,3,11],[6,3,7,9,4,10]],hard:.15,solid:false,drop:'stein',rep:1});
def('ast_l','Ast',{s:'box',t:'rinde_eiche',boxes:[[2,0,7,14,2,9],[9,0,9,11,2,13]],hard:.15,solid:false,drop:'stock*2',rep:1});
def('acker','Acker',{s:'box',t:['acker','erde','erde'],boxes:[[0,0,0,16,15,16]],hard:.7,tool:'schaufel',drop:'erde'});
def('acker_n','Bewässerter Acker',{s:'box',t:['acker_n','erde','erde'],boxes:[[0,0,0,16,15,16]],hard:.7,tool:'schaufel',drop:'erde'});
const CROPS=[['weizen','Weizen'],['roggen','Roggen'],['mais','Mais'],['kartoffel','Kartoffeln'],['karotte','Karotten'],['tomate','Tomaten'],['kuerbis','Kürbis'],['flachs','Flachs']];
for(const [k,n] of CROPS)for(let i=0;i<4;i++)def('c_'+k+i,n+(i<3?' (wächst)':' (reif)'),{s:'crop',t:'c_'+k+i,hard:.1,solid:false,wave:2,crop:k,st:i,drop:i<3?'s_'+k:k});
for(const [k,n] of [['eiche','Eichenbretter'],['birke','Birkenbretter'],['fichte','Fichtenbretter'],['mahagoni','Mahagonibretter']])def('br_'+k,n,{hard:2,tool:'axt'});
def('bruchstein','Bruchstein',{hard:4,tool:'hacke',need:1});def('steinziegel','Steinziegel',{hard:4.5,tool:'hacke',need:1});def('ziegel','Ziegelmauer',{hard:4,tool:'hacke',need:1});def('sandziegel','Sandsteinziegel',{hard:3.5,tool:'hacke',need:1});
def('putz','Lehmputz',{hard:2,tool:'hacke'});def('fachwerk','Fachwerk',{hard:2.5,tool:'axt'});def('glas','Glas',{hard:.5,glass:1});def('stroh','Strohblock',{hard:.8,tool:'axt'});def('heu','Heuballen',{t:['heu_o','heu','heu_o'],hard:.8});def('marmor','Polierter Stein',{hard:4.5,tool:'hacke',need:1});
/* drehbar: 4 Richtungen 0=N(-z) 1=O(+x) 2=S(+z) 3=W(-x) – Vorderseite zeigt in diese Richtung */
const rotB=(b,r)=>{let [a,y0,c,d,y1,f,t]=b;for(let i=0;i<r;i++){[a,c,d,f]=[16-f,a,16-c,d];}return [a,y0,c,d,y1,f,t];};
function rot4(k,n,boxes,o){for(let r=0;r<4;r++)def(k+(r||''),n,{...o,s:'box',boxes:boxes.map(b=>rotB(b,r)),grp:k,rot:r,drop:o.drop||k});}
const STAIR=[[0,0,0,16,8,16],[0,8,8,16,16,16]];
rot4('tr_holz','Holztreppe',STAIR,{t:'br_eiche',hard:2,tool:'axt'});rot4('tr_stein','Steintreppe',STAIR,{t:'bruchstein',hard:4,tool:'hacke',need:1});rot4('tr_ziegel','Dachziegel',STAIR,{t:'dachziegel',hard:3,tool:'hacke'});rot4('tr_stroh','Strohdach',STAIR,{t:'stroh',hard:1,tool:'axt'});
def('pl_holz','Holzplatte',{s:'box',t:'br_eiche',boxes:[[0,0,0,16,8,16]],hard:2,tool:'axt'});def('pl_stein','Steinplatte',{s:'box',t:'bruchstein',boxes:[[0,0,0,16,8,16]],hard:4,tool:'hacke',need:1});
def('zaun','Holzzaun',{s:'box',t:'br_fichte',boxes:[[6,0,6,10,16,10]],hard:1.5,tool:'axt'});def('mauer','Steinmauer',{s:'box',t:'bruchstein',boxes:[[5,0,5,11,16,11]],hard:3.5,tool:'hacke',need:1});
/* Tür: unten/oben × zu/auf × Achse (0 = Wand läuft entlang x) */
for(const a of [0,1])for(const o of [0,1])for(const p of ['u','o']){const thin=(a^o)?[0,0,0,3,16,16]:[0,0,0,16,16,3];def(`tuer_${p}${a}${o}`,'Holztür',{s:'box',t:'tuer_'+p,boxes:[thin],hard:1.5,tool:'axt',grp:'tuer',drop:'tuer',solid:!o});}
def('fenster0','Fenster',{s:'box',t:'fenster',boxes:[[0,0,7,16,16,9]],hard:.6,grp:'fenster',drop:'fenster0'});def('fenster1','Fenster',{s:'box',t:'fenster',boxes:[[7,0,0,9,16,16]],hard:.6,grp:'fenster',drop:'fenster0'});
rot4('leiter','Leiter',[[0,0,14,16,16,15]],{t:'leiter',hard:.6,tool:'axt',solid:false});
def('fackel','Fackel',{s:'box',t:['flamme','fackel','fackel'],boxes:[[7,0,7,9,10,9]],hard:.1,solid:false,light:14});
def('laterne','Laterne',{s:'box',t:['metall','laterne','metall'],boxes:[[5,0,5,11,9,11],[7,9,7,9,12,9]],hard:.4,solid:false,light:15});
def('lagerfeuer','Lagerfeuer',{s:'box',t:['glut','rinde_eiche','rinde_eiche'],boxes:[[1,0,6,15,4,10],[6,0,1,10,4,15],[4,3,4,12,5,12]],hard:1,solid:false,light:15,drop:'stock*2'});
rot4('bett','Bett',[[0,0,0,16,4,16,'br_fichte'],[1,4,1,15,8,15,'decke'],[2,8,11,14,10,15,'wolle'],[0,0,14,16,12,16,'br_fichte']],{t:'decke',hard:1.2,tool:'axt'});
rot4('stuhl','Stuhl',[[3,0,3,5,7,5],[11,0,3,13,7,5],[3,0,11,5,7,13],[11,0,11,13,7,13],[3,7,3,13,9,13],[3,9,11,13,18,13]],{t:'br_eiche',hard:1,tool:'axt'});
def('tisch','Tisch',{s:'box',t:'br_eiche',boxes:[[0,13,0,16,16,16],[1,0,1,3,13,3],[13,0,1,15,13,3],[1,0,13,3,13,15],[13,0,13,15,13,15]],hard:1.2,tool:'axt'});
rot4('regal','Regal',[[0,0,8,16,16,16,'regal'],[0,0,7,16,1,8],[0,15,7,16,16,8]],{t:'br_eiche',hard:1.2,tool:'axt'});
rot4('truhe','Truhe',[[1,0,2,15,10,15],[1,10,2,15,14,15,'truhe_d'],[7,7,1,9,11,2,'metall']],{t:'truhe',hard:1.5,tool:'axt'});
rot4('vorrat','Vorratsschrank',[[0,0,2,16,16,16,'vorrat']],{t:'vorrat',hard:1.5,tool:'axt'});
def('fass','Fass',{s:'box',t:['fass_o','fass','fass_o'],boxes:[[2,0,2,14,16,14]],hard:1.5,tool:'axt'});
/* Werkstätten */
const WS=[['werkbank','Werkbank',[[0,12,0,16,16,16,'werk_o'],[1,0,1,15,12,15,'werk']],'axt'],['herd','Kochstelle',[[0,0,0,16,13,16,'bruchstein'],[3,13,3,13,14,13,'glut'],[4,14,4,12,20,12,'metall']],'hacke',11],['mahlstein','Mahlstein',[[1,0,1,15,8,15,'bruchstein'],[3,8,3,13,12,13,'granit'],[11,12,7,13,17,9,'br_eiche']],'hacke'],
 ['schmelzofen','Schmelzofen',[[0,0,0,16,16,16,'ofen']],'hacke',10],['schmiede','Schmiede',[[2,0,4,14,6,12,'metall'],[5,6,6,11,10,10,'metall'],[0,10,4,16,15,12,'metall']],'hacke'],['toepferei','Töpferei',[[2,0,2,14,9,14,'br_eiche'],[1,9,1,15,11,15,'granit'],[5,11,5,11,17,11,'keramik']],'axt'],
 ['baeckerei','Backofen',[[0,0,0,16,12,16,'backofen'],[2,12,2,14,16,14,'ziegel']],'hacke',9],['weberei','Webstuhl',[[0,0,6,2,18,10,'br_eiche'],[14,0,6,16,18,10,'br_eiche'],[0,16,6,16,18,10,'br_eiche'],[2,3,7,14,16,9,'stoff'],[0,3,2,16,5,6,'br_eiche']],'axt'],
 ['gerberei','Gerberei',[[0,0,7,2,16,9,'br_fichte'],[14,0,7,16,16,9,'br_fichte'],[0,14,7,16,16,9,'br_fichte'],[2,2,7,14,14,9,'leder']],'axt'],['glaserei','Glaserei',[[0,0,0,16,12,16,'bruchstein'],[2,12,2,14,13,14,'glut'],[6,13,6,10,19,10,'glas_v']],'hacke',9],['steinmetz','Steinmetz-Werkstatt',[[0,0,0,16,9,16,'br_eiche'],[3,9,3,13,16,13,'marmor']],'hacke'],['schreinerei','Schreinerei',[[0,11,2,16,14,14,'br_birke'],[1,0,3,3,11,13,'br_birke'],[13,0,3,15,11,13,'br_birke'],[4,14,5,12,15,8,'metall']],'axt'],['kaeserei','Butterfass & Käserei',[[3,0,3,13,13,13,'fass'],[7,13,7,9,20,9,'br_birke']],'axt']];
for(const [k,n,bx,tool,li] of WS)def(k,n,{s:'box',t:bx[0][6],boxes:bx,hard:2.5,tool,light:li||0});
def('trog','Futtertrog',{s:'box',t:'br_fichte',boxes:[[0,0,3,16,7,5],[0,0,11,16,7,13],[0,0,3,2,7,13],[14,0,3,16,7,13],[2,0,5,14,5,11,'heu']],hard:1.2,tool:'axt'});
def('marktstand','Marktstand',{s:'box',t:'br_eiche',boxes:[[0,0,0,16,11,16,'br_eiche'],[1,11,1,15,13,15,'markt']],hard:1.5,tool:'axt'});
def('markise','Markise',{s:'box',t:'markise',boxes:[[0,0,0,16,3,16]],hard:.8});
def('glocke','Dorfglocke',{s:'box',t:'br_eiche',boxes:[[0,0,6,3,20,10],[13,0,6,16,20,10],[0,18,6,16,21,10],[5,8,5,11,16,11,'gold_b'],[4,7,4,12,8,12,'gold_b']],hard:2,tool:'axt'});
def('dorflager','Dorflager',{t:['truhe_d','lager','truhe_d'],hard:2,tool:'axt'});
def('fahne','Grundstücksfahne',{s:'box',t:'br_birke',boxes:[[7,0,7,9,28,9],[9,16,7,16,27,8,'fahne']],hard:1,solid:false});
def('blumentopf','Blumentopf',{s:'box',t:'keramik',boxes:[[5,0,5,11,6,11],[6,6,6,10,12,10,'laub_eiche']],hard:.3,solid:false});
def('teppich','Teppich',{s:'box',t:'decke',boxes:[[0,0,0,16,1,16]],hard:.3,solid:false});
def('b_metall','Eisenblock',{t:'metall',hard:7,tool:'hacke',need:3});def('b_gold','Goldblock',{t:'gold_b',hard:7,tool:'hacke',need:3});def('b_kristall','Kristallleuchte',{t:'e_kristall',hard:4,tool:'hacke',need:1,light:15});
def('weg','Kiesweg',{t:'kies',hard:.8,tool:'schaufel',drop:'kies'});
const A=ID.luft,W=ID.wasser;
/* ---------- Rauschen ---------- */
const h32=(a,b,c)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,1274126177);h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>16,2246822519);return (h^h>>>15)>>>0;};
let SEED=1;const rnd=(x,z,s)=>h32(x,z,SEED+(s||0)*7919)/4294967296;
const PERM=new Uint8Array(512);const G2=new Float32Array(512),G2b=new Float32Array(512);
function setSeed(s){SEED=s|0;let a=SEED>>>0;const r=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};const p=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]];}for(let i=0;i<512;i++){PERM[i]=p[i&255];const an=PERM[i]/256*Math.PI*2;G2[i]=Math.cos(an);G2b[i]=Math.sin(an);}colC.clear();vilC.clear();}
const fade=t=>t*t*t*(t*(t*6-15)+10);
function n2(x,z){const X=Math.floor(x),Z=Math.floor(z),fx=x-X,fz=z-Z,u=fade(fx),v=fade(fz),a=PERM[X&255],b=PERM[(X+1)&255];const g=(p,dx,dz)=>G2[p]*dx+G2b[p]*dz;
  const p00=PERM[a+(Z&255)],p01=PERM[a+((Z+1)&255)],p10=PERM[b+(Z&255)],p11=PERM[b+((Z+1)&255)];const x0=g(p00,fx,fz),x1=g(p10,fx-1,fz),y0=g(p01,fx,fz-1),y1=g(p11,fx-1,fz-1);const m=x0+(x1-x0)*u,n=y0+(y1-y0)*u;return (m+(n-m)*v)*1.45;}
const grd=(h,x,y,z)=>{h&=15;const u=h<8?x:y,v=h<4?y:h===12||h===14?x:z;return ((h&1)?-u:u)+((h&2)?-v:v);};
function n3(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);x-=X;y-=Y;z-=Z;const xi=X&255,yi=Y&255,zi=Z&255,u=fade(x),v=fade(y),w=fade(z),P=PERM,a=P[xi]+yi,aa=P[a&511]+zi,ab=P[(a+1)&511]+zi,b=P[xi+1]+yi,ba=P[b&511]+zi,bb=P[(b+1)&511]+zi,L=(t,p,q)=>p+t*(q-p);
  return L(w,L(v,L(u,grd(P[aa&511],x,y,z),grd(P[ba&511],x-1,y,z)),L(u,grd(P[ab&511],x,y-1,z),grd(P[bb&511],x-1,y-1,z))),L(v,L(u,grd(P[(aa+1)&511],x,y,z-1),grd(P[(ba+1)&511],x-1,y,z-1)),L(u,grd(P[(ab+1)&511],x,y-1,z-1),grd(P[(bb+1)&511],x-1,y-1,z-1))));}
const fbm=(x,z,o)=>{let s=0,a=1,t=0;for(let i=0;i<o;i++){s+=n2(x+i*37.7,z-i*19.3)*a;t+=a;a*=.5;x*=2.03;z*=2.03;}return s/t;};
const ss=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x);};
/* ---------- Gelände ---------- */
const BI={SEE:0,STRAND:1,WIESE:2,WALD:3,NADEL:4,DSCHUNGEL:5,WUESTE:6,SCHNEE:7,BERGE:8};
const BNAME=['See','Strand','Blumenwiese','Mischwald','Nadelwald','Dschungel','Wüste','Schneeland','Berge'];
function raw(x,z){const c=fbm(x/430+9,z/430,3),hl=fbm(x/95,z/95+40,4),mm=ss(.12,.5,fbm(x/560+70,z/560-30,2));const rg=1-Math.abs(fbm(x/170-20,z/170+11,4))*1.6;
  let h=SEA+6+c*17+hl*7+mm*(rg>0?rg*rg:0)*44;
  const lk=ss(.2,.52,n2(x/88+300,z/88-120)+n2(x/31,z/31)*.12)*(1-mm);h-=lk*(8+Math.max(0,h-SEA)*.85);
  const rv=Math.abs(n2(x/250-77,z/250+130)+n2(x/60,z/60)*.09);const rw=1-ss(.012,.085,rv);if(rw>0){const tgt=SEA-3.2;h+=(Math.min(h,tgt)-h)*rw*(1-mm*.75);}
  const t=n2(x/620+500,z/620)*1.25+n2(x/140,z/140-9)*.13-Math.max(0,h-SEA-20)*.022,m=n2(x/520-400,z/520+77)*1.25+n2(x/120+3,z/120)*.13;
  return {h,t,m,mm};}
const vilC=new Map(),VR=208;
function village(rx,rz){const k=rx+','+rz;if(vilC.has(k))return vilC.get(k);let v=null;if(rnd(rx,rz,11)<.62||(rx===0&&rz===0)){const x=rx*VR+50+Math.floor(rnd(rx,rz,12)*(VR-100)),z=rz*VR+50+Math.floor(rnd(rx,rz,13)*(VR-100));const r=raw(x,z);let ok=r.h>SEA+2.5&&r.h<SEA+22&&r.mm<.4;for(const [a,b] of [[30,0],[-30,0],[0,30],[0,-30]]){const q=raw(x+a,z+b).h;if(q<SEA||Math.abs(q-r.h)>9)ok=false;}
    if(ok){const big=rnd(rx,rz,14)<.3;v={x,z,y:Math.round(r.h),big,R:big?38:27,t:r.t,m:r.m,id:k,name:VN[h32(rx,rz,SEED)%VN.length]+(big?'stadt':VE[h32(rz,rx,SEED+3)%VE.length])};v.des=r.t>.38&&r.m<.02;}}
  if(vilC.size>400)vilC.clear();vilC.set(k,v);return v;}
const VN=['Eichen','Birken','Mühlen','Sonnen','Wiesen','Stein','Linden','Adler','Hirsch','Rosen','Fluss','Winter','Honig','Apfel','Falken','Gold'],VE=['dorf','bach','hofen','au','feld','heim','tal','brunn'];
const colC=new Map();
function cols(cx,cz){const k=cx*100003+cz;let c=colC.get(k);if(c)return c;const h=new Int16Array(N2),bi=new Uint8Array(N2),cl=new Uint8Array(N2),vd=new Uint8Array(N2);let vil=null;
  const x0=cx*CS,z0=cz*CS;const rx=Math.floor((x0+8)/VR),rz=Math.floor((z0+8)/VR);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const v=village(rx+a,rz+b);if(v&&Math.abs(v.x-x0-8)<v.R+28&&Math.abs(v.z-z0-8)<v.R+28)vil=v;}
  for(let z=0;z<CS;z++)for(let x=0;x<CS;x++){const wx=x0+x,wz=z0+z,r=raw(wx,wz);let y=r.h,i=z*CS+x;if(vil){const d=Math.hypot(wx-vil.x,wz-vil.z);y=vil.y+(y-vil.y)*ss(vil.R,vil.R+15,d);if(d<vil.R+3)vd[i]=1;}
    y=Math.max(6,Math.min(H-14,Math.round(y)));h[i]=y;const t=r.t,m=r.m;let b;
    if(y<SEA)b=BI.SEE;else if(y<=SEA+1&&n2(wx/40+7,wz/40)>-.35&&!vd[i])b=t<-.45?BI.SCHNEE:BI.STRAND;else if(y>SEA+34)b=t<-.1?BI.SCHNEE:BI.BERGE;else if(t<-.4)b=BI.SCHNEE;else if(t>.38)b=m<.02?BI.WUESTE:BI.DSCHUNGEL;else if(t<-.08)b=BI.NADEL;else b=m<-.12?BI.WIESE:BI.WALD;
    bi[i]=b;cl[i]=Math.max(0,Math.min(255,Math.round(128+t*120)));}
  c={h,bi,cl,vd,vil};if(colC.size>1400)colC.clear();colC.set(k,c);return c;}
const colAt=(x,z)=>{const cx=x>>4,cz=z>>4,c=cols(cx,cz),i=(z&15)*CS+(x&15);return {h:c.h[i],b:c.bi[i],cl:c.cl[i],v:c.vd[i]};};
/* ---------- Bäume (put(x,y,z,id) – Laub nur in Luft) ---------- */
function tree(kind,x,y,z,r,put){const R=(i)=>h32(r,i,SEED)/4294967296;const log=ID['st_'+(kind==='apfel'||kind==='kirsche'?'eiche':kind)],lf=ID['l_'+kind];
  const blob=(cx,cy,cz,rr,ry,droop)=>{const q=Math.ceil(rr);for(let dx=-q;dx<=q;dx++)for(let dz=-q;dz<=q;dz++){const e=(dx*dx+dz*dz)/(rr*rr);if(e>1.02)continue;const hh=Math.sqrt(Math.max(0,1.02-e))*ry;let lo=-Math.round(hh*.6),hi=Math.round(hh);if(droop&&e>.45&&h32(cx+dx,cz+dz,r)%100<droop)lo-=1+h32(cz+dz,cx+dx,r)%3;for(let dy=lo;dy<=hi;dy++){if(e>.75&&dy===hi&&h32(cx+dx,cy+dy,cz+dz)%5===0)continue;let id=lf;if((kind==='apfel'||kind==='kirsche')&&h32(cx+dx,cy+dy,cz+dz)%4===0)id=ID['l_'+kind+'_r'];put(cx+dx,cy+dy,cz+dz,id);}}};
  if(kind==='fichte'){const hh=12+Math.floor(R(1)*11),bare=2+Math.floor(R(2)*3),mr=2.4+hh*.09;for(let i=0;i<hh;i++)put(x,y+i,z,log,1);for(let i=bare;i<=hh+2;i++){const f=1-(i-bare)/(hh+1-bare);let rr=mr*Math.pow(f,.85)*((i-bare)%3===0?1.08:(i-bare)%3===1?.78:.5)+.35;if(i<hh&&rr<1.02)rr=1.02;const q=Math.ceil(rr);for(let dx=-q;dx<=q;dx++)for(let dz=-q;dz<=q;dz++){const d=Math.hypot(dx,dz);if(d>rr+.1||(d>rr-.5&&h32(x+dx,i,z+dz)%4===0))continue;put(x+dx,y+i,z+dz,lf);if(d>rr-.8&&d>1.2&&h32(x+dx,z+dz,i)%3===0)put(x+dx,y+i-1,z+dz,lf);}}return;}
  if(kind==='birke'){const hh=7+Math.floor(R(1)*4);for(let i=0;i<hh;i++)put(x,y+i,z,log,1);blob(x,y+hh-1,z,2.3,2.6,25);blob(x+(R(3)<.5?1:-1),y+hh-3,z+(R(4)<.5?1:-1),2.1,1.6,30);return;}
  if(kind==='mahagoni'){const hh=12+Math.floor(R(1)*9);for(let i=0;i<hh;i++){put(x,y+i,z,log,1);if(i<2+R(2)*2){put(x+1,y+i,z,log,1);put(x,y+i,z+1,log,1);}}blob(x,y+hh,z,4.6,1.9,30);blob(x+(R(3)<.5?2:-2),y+hh-4,z+(R(4)<.5?2:-2),2.8,1.3,45);return;}
  const sm=kind!=='eiche';const hh=sm?4+Math.floor(R(1)*2):5+Math.floor(R(1)*4);for(let i=0;i<hh;i++)put(x,y+i,z,log,1);blob(x,y+hh,z,sm?2.4:3.3,sm?1.9:2.3,sm?15:45);if(!sm){const n=2+Math.floor(R(2)*3);for(let i=0;i<n;i++){const a=R(10+i)*6.28,d=1.6+R(20+i)*1.3,bx=Math.round(x+Math.cos(a)*d),bz=Math.round(z+Math.sin(a)*d),by=y+hh-1-Math.floor(R(30+i)*2);put(bx,by,bz,log,1);blob(bx,by+1,bz,2.3+R(40+i)*.8,1.7,50);}}}
/* ---------- Bauwerke: Liste [dx,dy,dz,Block] – Eingang zeigt nach -z ---------- */
function house(w,d,hh,o){const L=[],p=(x,y,z,k)=>L.push([x,y,z,typeof k==='string'?ID[k]:k]);const wall=o.wall,post=o.post,roof=o.roof,full=o.full;const mx=w>>1;
  for(let x=0;x<w;x++)for(let z=0;z<d;z++){p(x,-1,z,o.floor);p(x,-2,z,'bruchstein');const e=x===0||x===w-1||z===0||z===d-1,c=(x===0||x===w-1)&&(z===0||z===d-1);for(let y=0;y<hh;y++){if(!e){p(x,y,z,A);continue;}if(c)p(x,y,z,post);else if(y===0&&o.base)p(x,y,z,o.base);else if(y===1&&((x%3===1&&(z===0||z===d-1)&&Math.abs(x-mx)>0)||(z%3===2&&(x===0||x===w-1))))p(x,y,z,(z===0||z===d-1)?'fenster0':'fenster1');else p(x,y,z,wall);}}
  p(mx,0,0,'tuer_u00');p(mx,1,0,'tuer_o00');p(mx,-1,-1,o.base||'bruchstein');p(mx,0,-1,A);p(mx,1,-1,A);
  /* Satteldach entlang z */
  const half=Math.ceil((w+2)/2);for(let i=0;i<half;i++){for(let z=-1;z<=d;z++){const xl=-1+i,xr=w-i;if(xl<xr){p(xl,hh+i,z,roof+3);p(xr,hh+i,z,roof+1);}else if(xl===xr)p(xl,hh+i,z,full);}
    for(const z of [0,d-1])for(let x=i;x<=w-1-i;x++)p(x,hh+i,z,wall);for(let z=1;z<d-1;z++)for(let x=i;x<=w-1-i;x++)p(x,hh+i,z,A);}
  if(o.fur){p(1,0,d-2,'bett');p(w-2,0,d-2,'truhe');p(w-2,0,1,'tisch');if(w>5)p(w-3,0,1,'stuhl3');p(1,0,1,o.work||'regal2');p(mx,hh-1,d-2,'laterne');}
  if(o.chim){for(let y=0;y<hh+half;y++)p(w-1,y,d-2,'ziegel');}
  return L;}
const PLANS={
 huette:{n:'Kleine Holzhütte',e:'🛖',f:()=>house(5,5,3,{wall:'br_eiche',post:'st_eiche',roof:'tr_stroh',full:'stroh',floor:'br_fichte',fur:0}),c:{stamm:12,schilf:12,faser:16,stein:16}},
 bauernhaus:{n:'Großes Bauernhaus',e:'🏡',f:()=>house(9,8,4,{wall:'fachwerk',post:'st_eiche',roof:'tr_ziegel',full:'ziegel',floor:'br_eiche',base:'bruchstein',fur:1,chim:1}),c:{stamm:40,stein:60,ziegel_i:50,ton:30,glas:8}},
 scheune:{n:'Scheune',e:'🐄',f:()=>{const L=house(9,11,4,{wall:'br_fichte',post:'st_fichte',roof:'tr_stroh',full:'stroh',floor:'erde',fur:0});for(let i=0;i<4;i++)L.push([1+i%2,i>>1,9,ID.heu]);L.push([7,0,3,ID.trog],[7,0,5,ID.trog]);return L;},c:{stamm:36,schilf:40,faser:40,stein:30}},
 turm:{n:'Wachturm',e:'🗼',f:()=>{const L=[];const p=(x,y,z,k)=>L.push([x,y,z,ID[k]]);for(let y=-1;y<12;y++)for(let x=0;x<5;x++)for(let z=0;z<5;z++){const e=x===0||x===4||z===0||z===4;if(y===-1||y===11)p(x,y,z,'steinziegel');else p(x,y,z,e?((x===2||z===2)&&y%4===2?'fenster'+(x===2?0:1):'steinziegel'):'luft');}for(let y=0;y<12;y++)p(1,y,3,'leiter');p(2,0,0,'tuer_u00');p(2,1,0,'tuer_o00');for(let x=-1;x<6;x++)for(let z=-1;z<6;z++)if(x===-1||x===5||z===-1||z===5){p(x,11,z,'steinziegel');if((x+z)&1)p(x,12,z,'steinziegel');}p(2,12,2,'laterne');return L;},c:{stein:160,stock:10}},
 mauer:{n:'Burgmauer mit Tor',e:'🏰',f:()=>{const L=[];for(let x=0;x<13;x++)for(let z=0;z<3;z++)for(let y=-1;y<6;y++){const g=x>4&&x<8&&y>=0&&y<4&&!(y===3&&x!==6);if(g){L.push([x,y,z,A]);continue;}if(y===5&&(z===1||x&1))continue;L.push([x,y,z,ID.steinziegel]);}L.push([3,2,-1,ID.fackel]);return L.filter(q=>q[3]!==ID.fackel);},c:{stein:180}},
 bruecke:{n:'Holzbrücke',e:'🌉',f:()=>{const L=[];for(let z=0;z<15;z++)for(let x=0;x<4;x++){L.push([x,0,z,ID.br_eiche]);if(x===0||x===3)L.push([x,1,z,ID.zaun]);if((x===0||x===3)&&z%5===2)for(let y=-1;y>-7;y--)L.push([x,y,z,ID.st_eiche]);}return L;},c:{stamm:26},water:1},
 lagerhaus:{n:'Lagerhaus',e:'🏚️',f:()=>{const L=house(8,9,4,{wall:'bruchstein',post:'st_eiche',roof:'tr_ziegel',full:'ziegel',floor:'br_eiche',fur:0});for(let z=2;z<7;z+=2)L.push([1,0,z,ID.truhe1],[6,0,z,ID.truhe3]);return L;},c:{stein:110,stamm:30,ziegel_i:40}},
 bewohner:{n:'Bewohner-Haus',e:'🏠',f:()=>house(6,7,3,{wall:'putz',post:'st_eiche',roof:'tr_stroh',full:'stroh',floor:'br_eiche',base:'bruchstein',fur:1}),c:{stamm:22,ton:24,schilf:24,stein:24,wolle:3}},
 brunnen:{n:'Brunnen',e:'⛲',f:()=>{const L=[];for(let x=0;x<3;x++)for(let z=0;z<3;z++){L.push([x,-1,z,ID.steinziegel]);L.push([x,0,z,x===1&&z===1?W:ID.steinziegel]);if((x!==1&&z!==1)&&x===z)for(let y=1;y<3;y++)L.push([x,y,z,ID.zaun]);L.push([x,3,z,ID.pl_holz]);}return L;},c:{stein:40,stamm:6}}};
function vplan(v){if(v.L)return v.L;const L=new Map(),out=[];const put=(x,y,z,id)=>{const k=(x>>4)*100003+(z>>4);let a=L.get(k);if(!a)L.set(k,a=[]);a.push(x&15,y,z&15,id);};const Rr=i=>h32(v.x,v.z+i,SEED)/4294967296;v.spots=[];
  const n=v.big?14:7,y=v.y+1;const works=['werkbank','schmiede','toepferei','baeckerei','weberei','steinmetz','regal2','herd'];
  const pts=[];for(let i=0;i<n;i++){const ring=i<6?0:1;const cnt=ring?n-6:Math.min(6,n);const a=(ring?i-6:i)/cnt*6.283+.3+ring*.4,d=ring?30:15.5;pts.push([Math.round(v.x+Math.cos(a)*d),Math.round(v.z+Math.sin(a)*d)]);}
  /* Wege */for(const [px,pz] of pts)for(let s=0;s<=1;s+=.02){const x=Math.round(v.x+(px-v.x)*s),z=Math.round(v.z+(pz-v.z)*s);for(const [a,b] of [[0,0],[1,0],[0,1]])put(x+a,v.y,z+b,v.des?ID.sandstein:ID.weg);}
  for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)if(x*x+z*z<20)put(v.x+x,v.y,v.z+z,v.des?ID.sandziegel:ID.bruchstein);
  for(const [a,b,c,id] of PLANS.brunnen.f())put(v.x-1+a,y+b,v.z-1+c,id);
  pts.forEach(([px,pz],i)=>{if(i===2||(v.big&&i===9)){/* Feld */const c=CROPS[Math.floor(Rr(50+i)*8)][0];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const e=Math.abs(a)===3||Math.abs(b)===3;put(px+a,v.y,pz+b,e?ID.st_eiche:a===0?W:ID.acker_n);if(!e&&a)put(px+a,y,pz+b,ID['c_'+c+(2+(h32(a,b,i)&1))]);}return;}
    if(i===5){/* Weide */for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)if((Math.abs(a)===4||Math.abs(b)===4)&&!(a===0&&b===-4))put(px+a,y,pz+b,ID.zaun);put(px+3,y,pz+3,ID.trog);v.pen=[px,pz];return;}
    const w=6+Math.floor(Rr(i)*3),d=6+Math.floor(Rr(20+i)*3);const st=v.des?{wall:'sandziegel',post:'sandstein',roof:'tr_stroh',full:'stroh',floor:'sandstein',fur:1}:v.t<-.3?{wall:'br_fichte',post:'st_fichte',roof:'tr_holz',full:'br_fichte',floor:'br_fichte',base:'bruchstein',fur:1,chim:1}:Rr(60+i)<.5?{wall:'fachwerk',post:'st_eiche',roof:'tr_ziegel',full:'ziegel',floor:'br_eiche',base:'bruchstein',fur:1,chim:1}:{wall:'putz',post:'st_eiche',roof:'tr_stroh',full:'stroh',floor:'br_eiche',base:'bruchstein',fur:1};st.work=works[i%8];
    /* Eingang zur Mitte: Haus bei Bedarf in z spiegeln */const flip=pz<v.z;for(const [a,b,c,id] of house(w,d,3,st)){let z=c;let q=id;if(flip){z=d-1-c;const bb=B[id];if(ID[bb.grp+'2']!=null){const r=bb.rot;if(r===0||r===2){const nr=2-r;q=ID[bb.grp+(nr||'')];}}}put(px-(w>>1)+a,y+b,pz-(d>>1)+z,q);}v.spots.push([px,pz+(flip?1:-1)*((d>>1)+2)]);});
  [[-7,-1],[-7,2],[6,-2],[6,1]].forEach(([a,b],i)=>{put(v.x+a,y,v.z+b,ID.marktstand);put(v.x+a+1,y,v.z+b,ID.marktstand);for(const q of [0,1]){put(v.x+a+q,y+2,v.z+b,ID.markise);}put(v.x+a,y+1,v.z+b,ID.zaun);put(v.x+a+1,y+1,v.z+b,ID.zaun);});
  v.L=L;return L;}
/* ---------- Kartenstück erzeugen ---------- */
const DENS=[0,.1,.05,.62,.8,.95,.05,.42,.1];
function gen(cx,cz){const D=new Uint8Array(N2*H),c=cols(cx,cz),x0=cx*CS,z0=cz*CS;const S=(x,y,z,v)=>{D[y*N2+z*CS+x]=v;},Q=(x,y,z)=>D[y*N2+z*CS+x];
  /* Höhlen auf grobem Raster */const gy=H/4+1,g1=new Float32Array(25*gy),g2=new Float32Array(25*gy),g3=new Float32Array(25*gy);for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let y=0;y<gy;y++){const wx=x0+a*4,wz=z0+b*4,wy=y*4,i=(y*5+b)*5+a;g1[i]=n3(wx/38,wy/24,wz/38);g2[i]=n3(wx/38+90,wy/24+40,wz/38-60);g3[i]=n3(wx/52-40,wy/26+9,wz/52+200);}
  const tri=(g,x,y,z)=>{const X=x>>2,Y=y>>2,Z=z>>2,fx=(x&3)/4,fy=(y&3)/4,fz=(z&3)/4,i=(Y*5+Z)*5+X;const L=(a,b,t)=>a+(b-a)*t;return L(L(L(g[i],g[i+1],fx),L(g[i+5],g[i+6],fx),fz),L(L(g[i+25],g[i+26],fx),L(g[i+30],g[i+31],fx),fz),fy);};
  for(let z=0;z<CS;z++)for(let x=0;x<CS;x++){const i=z*CS+x,h=c.h[i],b=c.bi[i],wx=x0+x,wz=z0+z;const s1=24+n2(wx/70,wz/70)*7,s2=11+n2(wx/50+9,wz/50)*4,rock=b===BI.WUESTE?ID.sandstein:ID.kalkstein,up=n2(wx/130+60,wz/130)>0;const dd=3+(rnd(wx,wz,1)*2|0);const steep=b===BI.BERGE;
    for(let y=0;y<=Math.max(h,SEA);y++){let v;if(y===0)v=ID.fels;else if(y>h)v=W;else if(y>h-dd&&!(steep&&h>SEA+38)){if(b===BI.WUESTE||b===BI.STRAND)v=ID.sand;else if(b===BI.SEE)v=h>SEA-4?ID.sand:n2(wx/17,wz/17)>.2?ID.ton:n2(wx/23+5,wz/23)>.1?ID.kies:ID.sand;else if(y===h)v=b===BI.SCHNEE?ID.schnee:steep&&n2(wx/12,wz/12)>.1?ID.kies:ID.gras;else v=ID.erde;}else v=y<s2?ID.basalt:y<s1||up?ID.granit:rock;S(x,y,z,v);}
    if(b===BI.SCHNEE&&h<SEA)S(x,SEA,z,ID.eis);if(b===BI.SEE&&c.cl[i]<76)S(x,SEA,z,ID.eis);
    const top=h<SEA+2?h-7:h;if(!c.vd[i])for(let y=2;y<=top;y++){const a=tri(g1,x,y,z),e=tri(g2,x,y,z);const w=.0042+(y<30?.004:0);if(a*a+e*e<w||(y<SEA-4&&tri(g3,x,y,z)>.42)){if(Q(x,y,z)!==W)S(x,y,z,A);}}
    if(Q(x,h,z)===A&&h>1&&Q(x,h-1,z)===ID.erde)S(x,h-1,z,ID.gras);}
  /* Erze */const OR=[['kohle',6,92,10,11],['kupfer',14,92,8,8],['zinn',10,80,6,7],['eisen',4,34,8,8],['silber',4,26,3,6],['gold',3,20,3,5],['kristall',3,24,3,4]];OR.forEach(([k,a,b,n,s],o)=>{for(let q=0;q<n;q++){let x=rnd(cx*31+q,cz,20+o)*16|0,z=rnd(cx,cz*31+q,40+o)*16|0,y=a+(rnd(cx+q*7,cz-q*5,60+o)*(b-a)|0);for(let j=0;j<s;j++){if(x>=0&&x<16&&z>=0&&z<16&&y>1&&y<H){const v=Q(x,y,z);if(v===ID.granit||v===ID.kalkstein||v===ID.basalt||v===ID.sandstein)S(x,y,z,ID['e_'+k]);}const r=h32(cx*9+q,cz*7+o,j)%6;if(r===0)x++;else if(r===1)x--;else if(r===2)z++;else if(r===3)z--;else if(r===4)y++;else y--;}}});
  /* Bewuchs */for(let z=0;z<CS;z++)for(let x=0;x<CS;x++){const i=z*CS+x,h=c.h[i],b=c.bi[i],wx=x0+x,wz=z0+z;if(c.vd[i])continue;const g=Q(x,h,z),r=rnd(wx,wz,2),r2=rnd(wx,wz,3);if(h<SEA){if(b===BI.SEE&&h<SEA-1&&g!==A&&r<.1+Math.max(0,n2(wx/14,wz/14))*.5)S(x,h+1,z,ID.seegras);continue;}if(g===A||h>=H-2)continue;
      const gd=n2(wx/19,wz/19);if(g===ID.gras){if(b===BI.WIESE){if(r<.38+gd*.4)S(x,h+1,z,ID.gras_h);else if(r2<.05+Math.max(0,gd)*.16)S(x,h+1,z,ID[['mohn','loewenzahn','glockenblume','margerite'][(n2(wx/30,wz/30-50)*4+2+r)&3]]);}
        else if(b===BI.DSCHUNGEL){if(r<.3)S(x,h+1,z,r2<.55?ID.farn:ID.gras_h);else if(r<.35)S(x,h+1,z,ID.busch);}
        else{if(r<.17+gd*.3)S(x,h+1,z,b===BI.NADEL&&r2<.5?ID.farn:ID.gras_h);else if(r<.2&&r2<.4)S(x,h+1,z,ID.pilz);else if(r>.985&&b!==BI.BERGE)S(x,h+1,z,r2<.6?ID.busch_r:ID.busch);else if(r2<.012)S(x,h+1,z,ID[['mohn','loewenzahn','glockenblume','margerite'][r*40&3]]);}
        if(Q(x,h+1,z)===A){if(r2>.988)S(x,h+1,z,ID.stein_l);else if(r2>.974&&b!==BI.WIESE)S(x,h+1,z,ID.ast_l);}}
      else if(g===ID.sand){if(b===BI.WUESTE){if(r<.006)for(let q=1;q<=2+(r2*2|0);q++)S(x,h+q,z,ID.kaktus);else if(r<.02)S(x,h+1,z,ID.totbusch);else if(r>.992)S(x,h+1,z,ID.stein_l);}else if(r<.05)S(x,h+1,z,ID.gras_h);else if(r<.065&&c.cl[i]>90)S(x,h+1,z,ID.busch);else if(r<.12&&h===SEA)S(x,h+1,z,ID.schilf);else if(r>.985)S(x,h+1,z,ID.stein_l);}
      else if((g===ID.kies||g===ID.schnee)&&r>.99)S(x,h+1,z,ID.stein_l);}
  /* Bäume (Raster 5×5) */const put=(x,y,z,id,lg)=>{const a=x-x0,d=z-z0;if(a<0||d<0||a>15||d>15||y<1||y>=H)return;const v=Q(a,y,d);if(v===A||B[v].shape==='cross'||B[v].rep||(lg&&B[v].shape==='leaf'))S(a,y,d,id);};
  for(let a=Math.floor((x0-7)/5);a<=Math.floor((x0+22)/5);a++)for(let b=Math.floor((z0-7)/5);b<=Math.floor((z0+22)/5);b++){const tx=a*5+(rnd(a,b,5)*4|0),tz=b*5+(rnd(a,b,6)*4|0),k=colAt(tx,tz);if(k.h<=SEA||k.v||k.h>H-30)continue;const r=rnd(a,b,7),r2=rnd(a,b,8);let den=DENS[k.b];if(k.b===BI.WALD||k.b===BI.NADEL)den*=.62+ss(-.4,.25,n2(tx/42,tz/42+90))*.6;if(k.b===BI.STRAND)den=k.cl>80?.1:0;if(r>den)continue;
    let kind;if(k.b===BI.WALD)kind=r2<.09?(r2<.045?'apfel':'kirsche'):n2(tx/60+40,tz/60)>.16||r2>.9?'fichte':r2<.28?'birke':'eiche';else if(k.b===BI.NADEL||k.b===BI.SCHNEE||k.b===BI.BERGE)kind=r2<.05&&k.b===BI.NADEL?'birke':'fichte';else if(k.b===BI.DSCHUNGEL)kind=r2<.7?'mahagoni':'eiche';else if(k.b===BI.WUESTE)continue;else kind=r2<.35?'birke':r2<.5?'apfel':'eiche';
    if(tx>=x0&&tz>=z0&&tx<x0+16&&tz<z0+16&&Q(tx-x0,k.h,tz-z0)===A)continue;tree(kind,tx,k.h+1,tz,h32(tx,tz,SEED),put);}
  if(c.vil){const l=vplan(c.vil).get(cx*100003+cz);if(l)for(let i=0;i<l.length;i+=4)if(l[i+1]>0&&l[i+1]<H)D[l[i+1]*N2+l[i+2]*CS+l[i]]=l[i+3];}
  return D;}
/* ---------- Speicher des Workers ---------- */
const store=new Map(),edits=new Map();const ck=(x,z)=>x+','+z;
function get(cx,cz){const k=ck(cx,cz);let d=store.get(k);if(!d){d=gen(cx,cz);const e=edits.get(k);if(e)for(const [i,v] of e)d[i]=v;store.set(k,d);}return d;}
/* ---------- Licht + Netz ---------- */
const PAD=8,SD=CS+2*PAD,SS=SD*SD;const V=new Uint8Array(SS*(H+2)),LS=new Uint8Array(SS*(H+2)),LB=new Uint8Array(SS*(H+2));const QU=new Int32Array(SS*(H+2)*2);
const ATT=B.map(b=>b.att),OPQ=B.map(b=>b.opaque?1:0);
/* Flächen: Normale, u-Achse, v-Achse, Startecke */
const F=[[1,0,0, 0,0,-1, 0,1,0, 1,0,1],[-1,0,0, 0,0,1, 0,1,0, 0,0,0],[0,1,0, 1,0,0, 0,0,-1, 0,1,1],[0,-1,0, 1,0,0, 0,0,1, 0,0,0],[0,0,1, 1,0,0, 0,1,0, 0,0,1],[0,0,-1, -1,0,0, 0,1,0, 1,0,0]];
const off=(x,y,z)=>y*SS+z*SD+x;const FO=F.map(f=>[off(f[0],f[1],f[2]),off(f[3],f[4],f[5]),off(f[6],f[7],f[8])]);
class Buf{constructor(n){this.n=n;this.p=new Int16Array(n*4);this.nm=new Int8Array(n*4);this.l=new Uint8Array(n*4);this.u=new Uint8Array(n*4);this.v=0;}
  need(){if(this.v+8>this.n){const g=(a,C)=>{const b=new C(a.length*2);b.set(a);return b;};this.p=g(this.p,Int16Array);this.nm=g(this.nm,Int8Array);this.l=g(this.l,Uint8Array);this.u=g(this.u,Uint8Array);this.n*=2;}}
  vx(x,y,z,nx,ny,nz,s,b,a,c,u,v,ly,tw){const i=this.v*4;this.p[i]=x;this.p[i+1]=y;this.p[i+2]=z;this.nm[i]=nx*127;this.nm[i+1]=ny*127;this.nm[i+2]=nz*127;this.l[i]=s;this.l[i+1]=b;this.l[i+2]=a;this.l[i+3]=c;this.u[i]=u;this.u[i+1]=v;this.u[i+2]=ly;this.u[i+3]=tw;this.v++;}
  out(){const n=this.v*4;return n?{p:this.p.slice(0,n),nm:this.nm.slice(0,n),l:this.l.slice(0,n),u:this.u.slice(0,n),n:this.v}:null;}}
const bufs=[new Buf(20000),new Buf(20000),new Buf(20000),new Buf(6000)];
function mesh(cx,cz){V.fill(0);LS.fill(0);LB.fill(0);let top=0;const cl=cols(cx,cz).cl;
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const d=get(cx+a,cz+b);const xa=a<0?CS-PAD:0,xe=a>0?PAD:CS,za=b<0?CS-PAD:0,ze=b>0?PAD:CS;for(let y=H-1;y>=0;y--){let any=0;for(let z=za;z<ze;z++){const so=y*N2+z*CS,o=y*SS+(b*CS+z+PAD)*SD+a*CS+PAD;for(let x=xa;x<xe;x++){const v=d[so+x];if(v){V[o+x]=v;any=1;}}}if(any&&y>top)top=y;}}
  const TY=Math.min(H,top+2);let qh=0,qt=0;
  for(let z=0;z<SD;z++)for(let x=0;x<SD;x++){let l=15;for(let y=TY;y>=0;y--){const i=y*SS+z*SD+x,a=ATT[V[i]];if(a>=15){l=0;break;}l-=a;if(l<=0)break;LS[i]=l;}}
  const spread=(L)=>{while(qh<qt){const i=QU[qh++],l=L[i]-2;if(l<=0)continue;const y=i/SS|0,r=i-y*SS,z=r/SD|0,x=r-z*SD;const t=j=>{const a=ATT[V[j]];if(a>=15)return;const n=l-(a>1?a:0);if(n>L[j]&&qt<QU.length){L[j]=n;QU[qt++]=j;}};if(x>0)t(i-1);if(x<SD-1)t(i+1);if(z>0)t(i-SD);if(z<SD-1)t(i+SD);if(y>0)t(i-SS);if(y<TY)t(i+SS);}};
  for(let y=0;y<=TY;y++)for(let z=1;z<SD-1;z++)for(let x=1;x<SD-1;x++){const i=y*SS+z*SD+x,l=LS[i];if(l>2){const m=l-2;if((LS[i-1]<m&&ATT[V[i-1]]<15)||(LS[i+1]<m&&ATT[V[i+1]]<15)||(LS[i-SD]<m&&ATT[V[i-SD]]<15)||(LS[i+SD]<m&&ATT[V[i+SD]]<15))QU[qt++]=i;}}
  spread(LS);qh=qt=0;for(let i=0;i<SS*(TY+1);i++){const li=B[V[i]].light;if(li){LB[i]=li;QU[qt++]=i;}}spread(LB);
  const [bo,bc,bf,bw]=bufs;bo.v=bc.v=bf.v=bw.v=0;const sm=[0,0,0];
  /* weiches Licht an einer Ecke: Zelle j vor der Fläche, a/b Richtungen */
  const corner=(j,a,b)=>{let s=LS[j],l=LB[j],n=1;const o1=OPQ[V[j+a]],o2=OPQ[V[j+b]],o3=OPQ[V[j+a+b]];if(!o1){s+=LS[j+a];l+=LB[j+a];n++;}if(!o2){s+=LS[j+b];l+=LB[j+b];n++;}if(!o3&&!(o1&&o2)){s+=LS[j+a+b];l+=LB[j+a+b];n++;}sm[0]=s/n*17;sm[1]=l/n*17;sm[2]=(o1&&o2)?0:3-o1-o2-o3;};
  const lit=[0,0,0,0,0,0,0,0,0,0,0,0];
  for(let y=0;y<Math.min(H,top+1);y++)for(let z=0;z<CS;z++)for(let x=0;x<CS;x++){const i=y*SS+(z+PAD)*SD+x+PAD,id=V[i];if(!id)continue;const b=B[id],C=cl[z*CS+x],X=x*32,Y=y*32,Z=z*32;
    if(b.shape==='cube'||b.shape==='leaf'){const leaf=b.shape==='leaf',buf=b.opaque?bo:bc;let ex=0;
      for(let f=0;f<6;f++){const [on,ou,ov]=FO[f];if(y===0&&f===3)continue;const nb=V[i+on];if(OPQ[nb]||(nb===id&&!b.opaque)||(leaf&&B[nb].shape==='leaf'))continue;ex=1;const j=i+on,q=F[f];buf.need();
        for(let k=0;k<4;k++){const cu=k&1,cv=k>>1;corner(j,cu?ou:-ou,cv?ov:-ov);lit[k*3]=sm[0];lit[k*3+1]=sm[1];lit[k*3+2]=sm[2];}
        const gd=b.k==='erde'&&f!==2&&f!==3&&(V[i+SS]===ID.gras||V[i+SS]===ID.schnee)?B[V[i+SS]]:null;const ly=gd?gd.tl[1]:b.tl[f===2?0:f===3?2:1],ly2=leaf?b.tl[1]:ly;const tw=(leaf?b.tint:(f===2?b.ttop:(b.k==='gras'&&f!==3)||(gd&&gd.k==='gras')?9:0))|((leaf?1:0)<<4);
        const fl=lit[2]+lit[11]<lit[5]+lit[8];const ord=fl?[0,1,2,3]:[1,3,0,2];
        for(const k of ord){const cu=k&1,cv=k>>1;buf.vx(X+(q[9]+q[3]*cu+q[6]*cv)*32,Y+(q[10]+q[4]*cu+q[7]*cv)*32,Z+(q[11]+q[5]*cu+q[8]*cv)*32,q[0],q[1],q[2],lit[k*3],lit[k*3+1],85*lit[k*3+2],C,cu*16,cv*16,ly2,tw);}}
      if(leaf&&ex){const r=h32(cx*16+x,y,cz*16+z),big=b.k.startsWith('l_fichte')?25:26;const s=LS[i]*17,l=LB[i]*17;const a0=(r%628)/100;for(let p=0;p<2;p++){const an=a0+p*1.45,ca=Math.cos(an)*big,sa=Math.sin(an)*big,ox=16+((r>>8)%9)-4,oz=16+((r>>12)%9)-4,oy=((r>>16)%9)-6;bf.need();for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]])bf.vx(X+ox+ca*(u-.5)*2,Y+oy-6+v*(big*1.75),Z+oz+sa*(u-.5)*2,0,1,0,s,l,150+v*105,C,u*16,v*16,b.tl[2],b.tint|(2<<4));}}
      continue;}
    if(b.shape==='water'||b.wet){const up=V[i+SS],full=B[up].liquid;let dep=0;for(let q=1;q<10;q++){const w=V[i-q*SS];if(y-q<0||!B[w].liquid)break;dep++;}const hh=full?32:28;for(let f=0;f<6;f++){const nb=V[i+FO[f][0]];if(B[nb].liquid||OPQ[nb]||(f===3)||(f===2&&full))continue;if(nb===ID.eis&&f===2)continue;const j=i+FO[f][0],q=F[f];bw.need();for(let k=0;k<4;k++){const cu=k&1,cv=k>>1;let yy=(q[10]+q[4]*cu+q[7]*cv)*32;if(yy===32)yy=hh;bw.vx(X+(q[9]+q[3]*cu+q[6]*cv)*32,Y+yy,Z+(q[11]+q[5]*cu+q[8]*cv)*32,q[0],q[1],q[2],LS[j]*17,LB[j]*17,Math.min(255,dep*28),C,cu*16,cv*16,0,0);}}if(b.shape==='water')continue;}
    const s=LS[i]*17,l=LB[i]*17;
    if(b.shape==='cross'||b.shape==='crop'){const r=h32(cx*16+x,7,cz*16+z);const tw=b.tint|(b.wave<<4);if(b.shape==='cross'){const jx=((r&7)-3),jz=((r>>3&7)-3),hh=b.k==='gras_h'?22+(r>>6&15):b.k==='schilf'?46:b.k==='seegras'?20+(r>>6&15):28;for(const [ax,az,bx,bz] of [[2,2,30,30],[30,2,2,30]]){bc.need();for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]])bc.vx(X+jx+(u?bx:ax),Y+v*hh,Z+jz+(u?bz:az),0,1,0,s,l,170+v*85,C,u*16,v*16,b.tl[1],v?tw:b.tint);}}
      else for(const [ax,az,bx,bz] of [[8,0,8,32],[24,0,24,32],[0,8,32,8],[0,24,32,24]]){bc.need();const hh=b.crop==='mais'?20+b.st*13:b.crop==='kuerbis'?26:32;for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]])bc.vx(X+(u?bx:ax),Y-2+v*hh,Z+(u?bz:az),0,1,0,s,l,170+v*85,C,u*16,v*16,b.tl[1],v?tw:b.tint);}continue;}
    let bx=b.boxes;if(b.k==='zaun'||b.k==='mauer'){bx=bx.slice();const con=j=>{const q=B[V[j]];return q.opaque||q.k===b.k||q.grp==='tuer';};const zz=b.k==='zaun';const add=(a,c,d,e)=>{if(zz){bx.push([a,6,c,d,8,e],[a,12,c,d,14,e]);}else bx.push([a,0,c,d,13,e]);};const w0=zz?7:6,w1=zz?9:10;if(con(i+1))add(10,w0,16,w1);if(con(i-1))add(0,w0,6,w1);if(con(i+SD))add(w0,10,w1,16);if(con(i-SD))add(w0,0,w1,6);}
    for(const o of bx){const [x0,y0,z0,x1,y1,z1,tn]=o;for(let f=0;f<6;f++){const q=F[f];const bd=f===0?x1===16:f===1?x0===0:f===2?y1===16:f===3?y0===0:f===4?z1===16:z0===0;if(bd&&OPQ[V[i+FO[f][0]]])continue;const j=bd&&!OPQ[V[i+FO[f][0]]]?i+FO[f][0]:i;const s2=Math.max(LS[i],LS[j])*17,l2=Math.max(LB[i],LB[j])*17;bc.need();const ly=tn?TI[tn]:b.tl[f===2?0:f===3?2:1];const sh=f===3?120:f===2?255:205;
        for(let k=0;k<4;k++){const cu=k&1,cv=k>>1;const px=q[9]+q[3]*cu+q[6]*cv,py=q[10]+q[4]*cu+q[7]*cv,pz=q[11]+q[5]*cu+q[8]*cv;const vx=px?x1:x0,vy=py?y1:y0,vz=pz?z1:z0;const uu=f===0?16-vz:f===1?vz:f===5?16-vx:vx,vv=f===2?16-vz:f===3?vz:vy;bc.vx(X+vx*2,Y+vy*2,Z+vz*2,q[0],q[1],q[2],s2,l2,sh,C,uu,vv>16?vv-16:vv,ly,(tn&&tn.startsWith('laub'))?2:0);}}}}
  return [bo.out(),bc.out(),bf.out(),bw.out(),top];}
/* Startplatz: Seeufer im Wald */
function spawn(){let best=null,bs=-1e9;for(let i=0;i<900;i++){const a=i*2.4,d=6+i*.9,x=Math.round(Math.cos(a)*d),z=Math.round(Math.sin(a)*d),r=raw(x,z);if(r.h<SEA+.6||r.h>SEA+4)continue;const k=colAt(x,z);if(k.v||k.h<=SEA)continue;if(!(r.t>-.3&&r.t<.3&&r.m>-.12))continue;let w=0,f=0;for(let q=0;q<8;q++){const c=colAt(x+Math.round(Math.cos(q*.785)*14),z+Math.round(Math.sin(q*.785)*14));if(c.b===0)w++;f+=c.b===3?1.3:c.b===4?.4:0;}const s=-Math.abs(w-3)*2+f-d*.012;if(s>bs){bs=s;best=[x,k.h+1,z];}if(s>5.6)break;}
  if(!best)for(let i=0;i<3000&&!best;i++){const x=i*5,k=colAt(x,0);if(k.h>SEA+1)best=[x,k.h+1,0];}return best||[0,H-10,0];}
return {CS,H,SEA,N2,B,ID,TILES,TI,CROPS,PLANS,BI,BNAME,setSeed,colAt,raw,village,vplan,VR,gen,get,mesh,store,edits,ck,spawn,tree,h32,rnd,n2,F};
}
/* Worker-Hülle */
function WORKER(K){onmessage=e=>{const m=e.data;if(m.t==='init'){K.store.clear();K.edits.clear();K.setSeed(m.seed);for(const [k,a] of m.edits){const M=new Map();for(let i=0;i<a.length;i+=2)M.set(a[i],a[i+1]);K.edits.set(k,M);}}
  else if(m.t==='data'){const d=K.get(m.cx,m.cz).slice();postMessage({t:'data',g:m.g,cx:m.cx,cz:m.cz,d},[d.buffer]);}
  else if(m.t==='set'){for(let i=0;i<m.l.length;i+=4){const [x,y,z,b]=[m.l[i],m.l[i+1],m.l[i+2],m.l[i+3]];const k=K.ck(x>>4,z>>4),q=y*256+(z&15)*16+(x&15);let M=K.edits.get(k);if(!M)K.edits.set(k,M=new Map());M.set(q,b);const d=K.store.get(k);if(d)d[q]=b;}}
  else if(m.t==='mesh'){const r=K.mesh(m.cx,m.cz);const tr=[];for(let i=0;i<4;i++)if(r[i])tr.push(r[i].p.buffer,r[i].nm.buffer,r[i].l.buffer,r[i].u.buffer);postMessage({t:'mesh',g:m.g,cx:m.cx,cz:m.cz,v:m.v,r},tr);}
  else if(m.t==='drop')for(const k of m.k)K.store.delete(k);};}
