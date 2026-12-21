const fmt=n=>Math.round(n).toLocaleString('de-DE');
/* =================== DATEN =================== */
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const SAVEK='sb-save';
const BOATS=[
 {id:'flitzer',n:'Flitzer',e:'🚤',vmax:34,acc:13,turn:1.9,grip:3.2,turbo:1,cost:0,d:'Wendig und gutmütig – perfekt zum Lernen.'},
 {id:'hai',n:'Hai',e:'🦈',vmax:37,acc:14,turn:1.8,grip:3,turbo:1.1,cost:1500,d:'Schneller Allrounder mit spitzem Bug.'},
 {id:'blitz',n:'Blitz',e:'⚡',vmax:39,acc:17,turn:1.75,grip:2.8,turbo:1,cost:3500,d:'Beschleunigt wie verrückt.'},
 {id:'tornado',n:'Tornado',e:'🌪️',vmax:40,acc:15,turn:2.15,grip:3.6,turbo:1.1,cost:6000,d:'Klebt in den Kurven wie auf Schienen.'},
 {id:'rakete',n:'Rakete',e:'🚀',vmax:44,acc:15,turn:1.6,grip:2.5,turbo:1.35,cost:10000,d:'Höchstes Tempo, aber schwer zu lenken.'},
 {id:'monsun',n:'Monsun',e:'👑',vmax:45,acc:18,turn:2.05,grip:3.4,turbo:1.25,cost:18000,d:'Das Profi-Boot – kann einfach alles.'}];
const BT={};BOATS.forEach(b=>BT[b.id]=b);
const HULLC=['#ffffff','#e0453a','#ff8a3d','#ffd23f','#2fbf71','#16a3c4','#2f80ed','#1e2a8a','#a855f7','#ff6ad5','#222831','#c0c6ce'];
const RIVAL=[{n:'Kapitän Kai',c:'#2fbf71',c2:'#ffffff'},{n:'Wellen-Wanda',c:'#2f80ed',c2:'#ffd23f'},{n:'Turbo-Toni',c:'#16a3c4',c2:'#1e2a8a'},{n:'Gischt-Greta',c:'#ffd23f',c2:'#e0453a'},{n:'Flut-Fred',c:'#a855f7',c2:'#ffffff'}];
/* Strecken: Kontrollpunkte (Meter), Breite, Aussehen */
const TRACKS=[
 {id:'hafen',n:'Hafenrunde',e:'⚓',w:46,pts:[[0,-270],[130,-255],[185,-150],[175,40],[190,215],[95,290],[-60,280],[-160,200],[-170,10],[-160,-180],[-95,-255]],th:{wat:'#1f7a95',sand:'#e8d9a8',land:'#7fae5a',sky:['#5aa7e6','#d9eefb'],sun:1},pier:1,rocks:4,ramps:[.33,.78],tur:[.12,.5,.88],d:'Die Strecke aus dem Bild: lange Geraden am Hafensteg, Strand am Rand.'},
 {id:'lagune',n:'Palmen-Lagune',e:'🌴',w:44,pts:[[0,-300],[160,-260],[230,-120],[150,-20],[240,80],[200,230],[60,280],[-40,180],[-150,260],[-260,150],[-220,-40],[-260,-200],[-140,-290]],th:{wat:'#18b0b8',sand:'#f3e2b3',land:'#5fb04a',sky:['#45b6f0','#e8f8ff'],sun:1},palms:1,rocks:7,ramps:[.2,.6,.86],tur:[.08,.4,.7],d:'Türkises Wasser, kleine Palmeninseln mitten auf der Strecke.'},
 {id:'fjord',n:'Fjord-Schlucht',e:'🏔️',w:38,pts:[[0,-320],[110,-300],[150,-200],[70,-120],[150,-30],[90,70],[170,170],[110,290],[-20,300],[-110,220],[-60,120],[-150,40],[-90,-60],[-170,-160],[-110,-290]],th:{wat:'#1d5a78',sand:'#9aa0a6',land:'#5b6b5f',rock:1,sky:['#7fa9c9','#e3edf3'],sun:.8},rocks:3,ramps:[.45],tur:[.15,.55,.8],d:'Enge Kurven zwischen hohen Felswänden.'},
 {id:'kanal',n:'Stadtkanal',e:'🏙️',w:36,pts:[[0,-260],[200,-260],[240,-220],[240,-40],[200,0],[80,0],[40,40],[40,200],[0,240],[-200,240],[-240,200],[-240,-220],[-200,-260]],th:{wat:'#2a6f86',sand:'#b9b2a6',land:'#8d8a84',city:1,sky:['#88b4dc','#eef3f7'],sun:1},city:1,rocks:0,ramps:[.15,.62],tur:[.3,.55,.9],d:'Rechtwinklige Kurven, Brücken und Häuser direkt am Wasser.'},
 {id:'sumpf',n:'Mangroven-Sumpf',e:'🐊',w:40,pts:[[0,-280],[90,-220],[200,-250],[260,-130],[180,-50],[250,60],[200,190],[80,170],[30,280],[-120,260],[-130,130],[-250,90],[-230,-80],[-120,-140],[-150,-260]],th:{wat:'#3e6b4a',sand:'#6b5a3a',land:'#3f6b2f',swamp:1,sky:['#9bb58a','#e7efd9'],sun:.7,fog:1},palms:1,rocks:8,ramps:[.27,.7],tur:[.12,.5,.92],d:'Grünes Wasser, Nebel und viele Hindernisse.'},
 {id:'nacht',n:'Mitternachts-Bucht',e:'🌙',w:46,pts:[[0,-300],[170,-270],[260,-120],[230,80],[260,230],[110,300],[-80,250],[-120,120],[-250,90],[-260,-110],[-140,-260]],th:{wat:'#0e2a44',sand:'#a89a78',land:'#2f4a35',sky:['#030712','#14213d'],sun:0,night:1},pier:1,rocks:4,ramps:[.36,.74],tur:[.1,.48,.82],d:'Nachtrennen mit leuchtenden Bojen und Lichtern am Ufer.'}];
const PTS_POS=[10,7,5,3,1];
function loadS(){try{const s=JSON.parse(KIT.get(SAVEK,'null')||'null');if(s&&s.v)return s;}catch(e){}return {v:1,coins:0,boat:'flitzer',own:['flitzer'],col:'#ffffff',col2:'#e0453a',best:{},wins:0,races:0,champ:0,auto:null,cam:0,diff:1,laps:3,gfx:1};}
let S=loadS();function save(){KIT.set(SAVEK,JSON.stringify(S));}
/* =================== STRECKE =================== */
let TR=null;
function buildTrackData(t){const P=t.pts.map(p=>[p[0]*.8,p[1]*.8]),n=P.length;const out=[];
 const cr=(p0,p1,p2,p3,u)=>{const u2=u*u,u3=u2*u;return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u2+(-p0+3*p1-3*p2+p3)*u3);};
 for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];const seg=Math.hypot(c[0]-b[0],c[1]-b[1]);const k=Math.ceil(seg/2);
  for(let j=0;j<k;j++){const u=j/k;out.push([cr(a[0],b[0],c[0],d[0],u),cr(a[1],b[1],c[1],d[1],u)]);}}
 const N=out.length,X=new Float32Array(N),Z=new Float32Array(N),S0=new Float32Array(N+1),TX=new Float32Array(N),TZ=new Float32Array(N),CU=new Float32Array(N);let L=0;
 for(let i=0;i<N;i++){X[i]=out[i][0];Z[i]=out[i][1];}
 for(let i=0;i<N;i++){const j=(i+1)%N;const dx=X[j]-X[i],dz=Z[j]-Z[i],l=Math.hypot(dx,dz)||1;TX[i]=dx/l;TZ[i]=dz/l;S0[i]=L;L+=l;}S0[N]=L;
 for(let i=0;i<N;i++){const a=(i-6+N)%N,b=(i+6)%N;const h1=Math.atan2(TX[a],-TZ[a]),h2=Math.atan2(TX[b],-TZ[b]);let d=h2-h1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;CU[i]=Math.abs(d)/(S0[b]-S0[a]+(b<a?L:0)||1);}
 return {t,N,X,Z,S0,TX,TZ,CU,L,W:t.w};}
function nearest(T0,x,z,hint){let best=hint|0,bd=1e18;const N=T0.N;const scan=hint==null?N:90;for(let k=-scan;k<=scan;k++){const i=((hint|0)+k+N*4)%N;const d=(T0.X[i]-x)**2+(T0.Z[i]-z)**2;if(d<bd){bd=d;best=i;}if(hint==null&&k===scan)break;}
 const lat=(x-T0.X[best])*(-T0.TZ[best])+(z-T0.Z[best])*(T0.TX[best]);/* rechts positiv */return {i:best,d:Math.sqrt(bd),lat,s:T0.S0[best]};}
function ptAt(T0,s,lat){s=((s%T0.L)+T0.L)%T0.L;let lo=0,hi=T0.N-1;while(lo<hi){const m=(lo+hi+1)>>1;if(T0.S0[m]<=s)lo=m;else hi=m-1;}const i=lo;const f=s-T0.S0[i];const tx=T0.TX[i],tz=T0.TZ[i];
 return {x:T0.X[i]+tx*f+(-tz)*(lat||0),z:T0.Z[i]+tz*f+tx*(lat||0),h:Math.atan2(tx,-tz),i};}
