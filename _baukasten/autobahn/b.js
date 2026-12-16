/* =================== NETZ, VERKEHR, WIRTSCHAFT =================== */
function inPoly(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}
function segInter(a,b,c,d){const r=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(!r)return false;const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/r,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/r;return t>0&&t<1&&u>0&&u<1;}
const owned=reg=>S.regs.includes(reg);
const segKm=(a,b)=>Math.round(HAV(a.la,a.lo,b.la,b.lo)*1.15);
const isB=s=>/^B/.test(s.an||'');
const laneOf=s=>isB(s)?BLANES[Math.min(2,s.ln)-1]:LANES[s.ln-1];
const laneName=(s,n)=>isB(s)?BLANES[Math.min(2,n)-1].n:LANES[n-1].n;
const maxLn=s=>isB(s)?2:4;
function maxKm(A,B,bs){if(bs)return 150;const r1=REG[A.reg],r2=REG[B.reg];if(r1.as||r2.as||r1.big||r2.big)return 800;if(r1.ab||r2.ab)return 450;return 260;}
/* Plan einer Strecke: Kosten, Brücken, Gebirge */
function planSeg(A,B,ln,bs){ln=ln||1;const km=segKm(A,B);let sea=0,mount=0,mname='';const N=Math.max(6,Math.min(200,Math.round(km/4)));
 for(let i=1;i<N;i++){const t=i/N;const [x,y]=P(A.la+(B.la-A.la)*t,A.lo+(B.lo-A.lo)*t);if(!isLand(x,y))sea++;for(const m of MOUNT)if(Math.hypot(x-m.x,y-m.y)<m.r){mount++;mname=m.n;break;}}
 const bridges=[];for(const [n,pts] of RIVERS){for(let i=0;i<pts.length-1;i++)if(segInter([A.x,A.y],[B.x,B.y],pts[i],pts[i+1])){bridges.push(n);break;}}
 const mf=mount/N;const seaKm=Math.round(sea/N*km);if(seaKm>3)bridges.push('Meeresbrücke '+seaKm+' km');const cost=Math.round((km*(bs?BLANES[0].kmc:LANES[ln-1].kmc)*(1+mf*2.2)+bridges.length*1.2e6*ln+(seaKm>3?seaKm*600000:0))/1000)*1000;
 return {km,cost,sea:seaKm>60,seaKm,bridges,tunnel:mf>.15?mname:'',mf};}
function nextB(){const used=new Set(S.seg.map(s=>s.an));for(let i=1;i<999;i++)if(!used.has('B'+i))return 'B'+i;return 'B'+(S.seg.length+1);}
function segBetween(a,b){return S.seg.find(s=>(s.a===a&&s.b===b)||(s.a===b&&s.b===a));}
function degree(ci){return S.seg.filter(s=>s.a===ci||s.b===ci).length;}
function netCities(){const set=new Set();for(const s of S.seg){set.add(s.a);set.add(s.b);}return set;}
function netKm(){return S.seg.reduce((a,s)=>a+s.km,0);}
function nextA(){const used=new Set(S.seg.map(s=>s.an));for(let i=1;i<999;i++)if(!used.has('A'+i))return 'A'+i;return 'A'+(S.seg.length+1);}
/* Verkehrsfluss: Schwerkraft-Modell über kürzeste Wege */
let FLOWDIRTY=true;const FLOW={};// sid -> Fahrzeuge/Tag (Bedarf)
function segSpeed(s){return laneOf(s).v*(1+.05*(s.belag||0))*(s.cs?.6:1);}
function computeFlows(){FLOWDIRTY=false;for(const k in FLOW)delete FLOW[k];const adj={};for(const s of S.seg){(adj[s.a]=adj[s.a]||[]).push(s);(adj[s.b]=adj[s.b]||[]).push(s);}
 const nodes=Object.keys(adj).map(Number);const dem=Math.max(.15,Math.min(1.25,1.38-.38*S.toll))*(.6+S.sat/250);
 for(const src of nodes){const dist={},prev={};dist[src]=0;const Q=new Set([src]);const done=new Set();
  while(Q.size){let u=null,bd=1e18;for(const q of Q)if(dist[q]<bd){bd=dist[q];u=q;}Q.delete(u);done.add(u);
   for(const s of adj[u]){const v=s.a===u?s.b:s.a;if(done.has(v))continue;const pen=(degree(v)>=3&&!S.kreuz[v])?.18:0;const nd=dist[u]+s.km/segSpeed(s)+pen;if(dist[v]==null||nd<dist[v]){dist[v]=nd;prev[v]=s;Q.add(v);}}}
  const A=CITIES[src];for(const t of nodes){if(t<=src||dist[t]==null)continue;const B=CITIES[t];let km=0;let cur=t;const path=[];while(cur!==src){const s=prev[cur];path.push(s);km+=s.km;cur=s.a===cur?s.b:s.a;}
   if(km>900)continue;const d=60000*Math.pow(A.pop,.65)*Math.pow(B.pop,.65)/Math.pow(km+30,1.8)*dem*(A.reg!==B.reg&&(REG[A.reg].ab||REG[B.reg].ab)?1.3:1);
   for(const s of path)FLOW[s.id]=(FLOW[s.id]||0)+d;}}
 for(const s of S.seg)if(!FLOW[s.id])FLOW[s.id]=0;}
function segCap(s){const m=MAUT[s.m||0];return laneOf(s).cap*(s.cs?.5:1)*(s.acc>0?.35:1)*(s.snow>0?.6:1)*(m.cap||1)*(1+(s.schild?.08:0))*(1+.05*staffN('leit'));}
function hourMul(h){return h<5?.35:h<7?.8:h<9?1.45:h<16?1:h<19?1.4:h<22?.8:.5;}
function dayMul(){const wd=S.day%7;const mo=monthOf();let m=wd>=5?.85:1;if(mo===6||mo===7)m*=1.15;if(mo===11&&dayOfMonth()>18)m*=1.2;return m;}
const monthOf=()=>Math.floor((S.day%360)/30);const dayOfMonth=()=>(S.day%30)+1;
const staffN=id=>S.st[id]||0;
/* Ein Schritt in Spielstunden */
const RATE=[];let LIVE={rev:0,rast:0,maint:0,flow:0,cap:0,stau:0};
function econStep(dh){const hm=hourMul(S.hour)*dayMul();const tm=1+.04*staffN('kasse');let rev=0,rast=0,stau=0,tot=0,totCap=0;
 for(const s of S.seg){const f=(FLOW[s.id]||0)*hm;const cap=segCap(s);const served=Math.min(f,cap);s.util=cap?f/cap:0;tot+=served;totCap+=cap;if(s.util>1)stau++;
  const r=served/24*dh*s.km*.3*S.toll*MAUT[s.m||0].m*tm*(isB(s)?.5:1);rev+=r;s.rev=(s.rev||0)+r;
  if(s.rast){let inc=0;for(const k in s.rast)inc+=RB[k].inc;const rr=served/24*dh*.12*inc;rast+=rr;s.rev+=rr;}
  // Verschleiß
  s.cond=Math.max(0,(s.cond??100)-dh*served/2e6*(s.belag?.7:1));if(s.cond<25&&!s.cs){s.cs=48;}
  if(s.cs){s.cs-=dh*(1+staffN('meister')*.5);if(s.cs<=0){s.cs=0;s.cond=100;}}
  else if(staffN('meister')&&s.cond<60&&Math.random()<dh*.02*staffN('meister'))s.cond=100;
  if(s.acc>0){s.acc-=dh*(1+staffN('abschlepp'))*(s.kamera?1.5:1);if(s.acc<=0)s.acc=0;}
  if(s.snow>0){s.snow-=dh*(1+staffN('winter')*2);}}
 const maint=S.seg.reduce((a,s)=>a+s.km*s.ln*4,0)/24*dh+Object.entries(S.st).reduce((a,[k,n])=>a+STAFF[k].pay*n,0)/24*dh;
 const net=rev+rast-maint;S.money+=net;if(net>0)S.earned+=rev+rast;LIVE={rev,rast,maint,flow:tot,cap:totCap,stau,dh};RATE.push([performance.now(),rev+rast-maint]);
 // Zufriedenheit
 const stauR=S.seg.length?stau/S.seg.length:0;const lae=S.seg.filter(s=>s.laerm).length/Math.max(1,S.seg.length);S.sat+=((90-stauR*120+lae*10-(S.toll-1)*25)-S.sat)*Math.min(1,dh*.02);S.sat=Math.max(10,Math.min(100,S.sat));}
/* Ereignisse */
function rollEvents(dh){if(!S.seg.length)return;const p=dh/24;
 if(Math.random()<p*Math.min(3,S.seg.length*.15)){const s=S.seg[Math.floor(Math.random()*S.seg.length)];if(!s.acc&&!(s.licht&&Math.random()<.4)){s.acc=3+Math.random()*3;evMsg(`💥 Unfall auf der ${s.an} zwischen ${CITIES[s.a].n} und ${CITIES[s.b].n} – Stau!`);}}
 const mo=monthOf();if((mo===11||mo<=1)&&Math.random()<p*1.2){for(const s of S.seg){const y=(CITIES[s.a].la+CITIES[s.b].la)/2;if(y<48.6||Math.random()<.15){if(!staffN('winter')||Math.random()<.3)s.snow=6+Math.random()*8;}}evMsg('❄️ Schneefall! '+(staffN('winter')?'Der Winterdienst räumt.':'Ohne Winterdienst gibt es Schneestaus.'));}
 FLOWDIRTY=FLOWDIRTY||Math.random()<p*.2;}
let EVT=0;function evMsg(t){const e=$('#evt');e.innerHTML=t;e.classList.remove('hidden');EVT=8;}
/* Bauen */
function buildSeg(a,b,an,pay){const A=CITIES[a],B=CITIES[b];if(segBetween(a,b))return {err:'Diese Strecke gibt es schon.'};const bs=/^B/.test(an||'');const pl=planSeg(A,B,1,bs);const mk=maxKm(A,B,bs);const o=an?rStd(an):null;const ex=stdCost({km:pl.km,ln:1,m:0,br:pl.bridges.length,tun:pl.tunnel?1:0,an},o);const tot=pl.cost+ex;
 if(!owned(A.reg)||!owned(B.reg))return {err:'🔒 Beide Städte müssen in deinen Ländern liegen (🗺️ Länder kaufen).'};if(pl.km>mk)return {err:`📏 Zu weit! Höchstens ${mk} km pro Teilstück${bs?' bei Bundesstraßen':''} – baue über eine Stadt dazwischen.`};if(pl.sea)return {err:'🌊 Da ist das Meer im Weg.'};
 if(pay&&!S.sandbox){if(S.money<tot)return {err:`💰 Dir fehlen ${fmtE(tot-S.money)}`+(ex?' (inkl. Ausbau wie die ganze '+an+')':'')};S.money-=tot;S.spent+=tot;addXP(Math.round(pl.km*2));}
 const s={id:S.sid++,a,b,km:pl.km,ln:1,m:0,cond:100,an:an||nextA(),br:pl.bridges.length,tun:pl.tunnel?1:0};applyStd(s,o);S.seg.push(s);S.stat.bridge+=s.br;S.stat.tunnel+=s.tun;FLOWDIRTY=true;return {ok:s,pl,ex};}
function laneCost(s,n){const L=isB(s)?BLANES:LANES;return Math.round((s.km*(L[Math.min(L.length,n)-1].kmc-L[Math.min(L.length,s.ln)-1].kmc*.5)*(1+(s.tun?1.5:0))+s.br*1.2e6*(n-s.ln))/1000)*1000;}
function rSegs(an){return S.seg.filter(s=>s.an===an);}
function rStd(an){const ls=rSegs(an);if(!ls.length)return null;const o={ln:Math.min(...ls.map(s=>s.ln)),m:Math.min(...ls.map(s=>s.m||0)),u:{}};UPG.forEach(u=>o.u[u.id]=Math.min(...ls.map(s=>s[u.id]||0)));return o;}
/* Kosten, um ein neues Teilstück auf den Stand der ganzen Autobahn zu bringen */
function stdCost(s,o){if(!o)return 0;let c=0;const t=Object.assign({},s);const tl=Math.min(o.ln,maxLn(s));for(let n=s.ln+1;n<=tl;n++){c+=laneCost(t,n);t.ln=n;}for(let l=(s.m||0)+1;l<=o.m;l++)c+=mautCost(s,l);UPG.forEach(u=>{for(let l=s[u.id]||0;l<o.u[u.id];l++){t[u.id]=l;c+=upCost(t,u.id);}});return c;}
function applyStd(s,o){if(!o)return;s.ln=Math.min(o.ln,maxLn(s));s.m=o.m;UPG.forEach(u=>{if(o.u[u.id])s[u.id]=o.u[u.id];});}
function upCost(s,u){return Math.round(s.km*UB[u].kmc*((s[u]||0)+1));}
function mautCost(s,l){return Math.round(MAUT[l].p*(1+s.km/80)/1000)*1000;}
