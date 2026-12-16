import re
def rep(f,old,new):
    s=open(f).read()
    assert old in s,(f,old[:90])
    s=s.replace(old,new,1)
    open(f,'w').write(s)
# ---------- a.js ----------
rep('a.js',"const P=(lat,lon)=>[(lon-LON0)*KX,-(lat-LAT0)*KY];",
"""/* Lambert-Projektion um Deutschland – Europa und Asien passen auf eine Karte */
const PHI0=LAT0*Math.PI/180,SPH0=Math.sin(PHI0),CPH0=Math.cos(PHI0);
const P=(lat,lon)=>{const f=lat*Math.PI/180,l=(lon-LON0)*Math.PI/180;const sf=Math.sin(f),cf=Math.cos(f),cl=Math.cos(l);const k=Math.sqrt(2/(1+SPH0*sf+CPH0*cf*cl))*6371;return [k*cf*Math.sin(l),-k*(CPH0*sf-SPH0*cf*cl)];};
const HAV=(a,b,c,d)=>{const r=Math.PI/180;const x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*6371*Math.asin(Math.sqrt(x));};""")
s=open('a.js').read()
add=open('/tmp/abw/cities_add.txt').read().strip()
assert '`' not in add and '${' not in add
assert "Posen|52.41|16.93|530|PL`;" in s
s=s.replace("Posen|52.41|16.93|530|PL`;","Posen|52.41|16.93|530|PL\n"+add+"`;")
s=s.replace("const CITIES=CITY_RAW.split","for(const k in REG2)if(!REG[k])REG[k]=REG2[k];for(const k of ['AT','CH','FR','NL','BL','CZ','PL'])if(REG2[k]){REG[k].e=REG2[k].e;}\nconst CITIES=CITY_RAW.split")
s=s.replace("const DE_POLY=DE_RAW.map(([a,b])=>P(a,b));","""const DE_POLY=DE_RAW.map(([a,b])=>P(a,b));
function inPoly0(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}
const WORLD=WORLD_RAW.map(([k,la,lo,rs])=>{const rings=rs.map(r=>{const a=r.split(',').map(Number);const pts=[];for(let i=0;i<a.length;i+=2)pts.push(P(a[i]/100,a[i+1]/100));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}return {pts,bb:[x0,y0,x1,y1]};});const [lx,ly]=P(la,lo);let x0=1e9,x1=-1e9;rings.forEach(r=>{x0=Math.min(x0,r.bb[0]);x1=Math.max(x1,r.bb[2]);});return {k,rings,lx,ly,w:x1-x0,path:null};});
function isLand(x,y){for(const c of WORLD)for(const r of c.rings){const b=r.bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;if(inPoly0(x,y,r.pts))return true;}return false;}""")
old="[48.4,9.5,35,'Schwäbische Alb']]";assert old in s
s=s.replace(old,"[48.4,9.5,35,'Schwäbische Alb'],[45.9,7.2,110,'Alpen'],[46.6,9.5,80,'Alpen'],[42.7,0.6,120,'Pyrenäen'],[47.6,25.0,170,'Karpaten'],[45.6,24.6,120,'Karpaten'],[43.2,12.8,110,'Apennin'],[42.8,44.0,230,'Kaukasus'],[60.0,59.5,180,'Ural'],[62.5,12.5,260,'Skanden'],[29.5,83.0,420,'Himalaya'],[33.0,88.0,520,'Tibet'],[42.0,79.0,320,'Tian Shan'],[35.5,70.5,260,'Hindukusch'],[38.8,72.5,220,'Pamir'],[41.8,23.0,120,'Balkan'],[43.0,20.0,140,'Dinarisches Gebirge'],[39.5,39.0,260,'Anatolisches Hochland'],[33.5,52.0,300,'Zagros'],[47.0,95.0,300,'Altai'],[36.2,138.2,140,'Japanische Alpen']]")
s=s.replace("const RIVERS=[","const RIVERS=[['Wolga',[[57.6,39.9],[56.3,44.0],[55.8,49.1],[53.2,50.2],[51.5,46.0],[48.7,44.5],[46.3,48.0]]],['Dnepr',[[54.8,30.9],[50.45,30.52],[48.45,35.0],[46.6,32.6]]],['Weichsel',[[50.06,19.94],[52.23,21.01],[53.0,18.6],[54.35,18.95]]],['Rhône',[[46.2,6.15],[45.76,4.83],[43.95,4.8],[43.35,4.7]]],['Po',[[45.07,7.69],[45.05,9.7],[44.95,11.6],[44.95,12.5]]],['Loire',[[45.5,4.0],[47.4,1.9],[47.39,0.69],[47.22,-1.55],[47.28,-2.2]]],['Ebro',[[42.85,-2.7],[41.65,-0.88],[40.72,0.87]]],['Jangtse',[[33.0,97.0],[29.56,106.55],[30.6,114.3],[32.06,118.8],[31.4,121.5]]],['Huang He',[[35.0,100.0],[36.06,103.83],[40.8,111.6],[34.75,113.65],[37.7,119.0]]],['Ganges',[[30.0,78.2],[25.43,81.85],[25.6,85.1],[24.0,88.5],[22.2,90.5]]],['Indus',[[34.5,76.0],[33.9,72.2],[30.2,71.5],[25.4,68.4],[24.0,67.4]]],['Mekong',[[22.0,100.8],[17.97,102.6],[13.0,105.9],[11.55,104.92],[9.8,106.4]]],['Ob',[[52.5,85.0],[55.0,82.9],[61.0,69.0],[66.5,66.6]]],['Jenissei',[[51.7,94.4],[56.0,92.9],[64.0,87.5],[69.4,86.2]]],['Amur',[[53.3,121.5],[50.3,127.5],[48.5,135.1],[53.1,140.7]]],['Euphrat',[[39.7,39.0],[36.0,38.2],[33.4,43.3],[30.5,47.8]]],['Themse',[[51.7,-1.9],[51.5,-0.12],[51.5,0.6]]],",1)
s=s.replace("const LANES=[","const BLANES=[{n:'Bundesstraße',d:'Eine Spur je Richtung, gelbes B-Schild',kmc:22000,cap:22000,v:90},{n:'Bundesstraße 4-spurig',d:'Zwei Spuren je Richtung, ohne Autobahn-Ausbau',kmc:55000,cap:52000,v:100}];\nconst LANES=[",1)
open('a.js','w').write(s)
# ---------- b.js ----------
rep('b.js',"const segKm=(a,b)=>Math.round(Math.hypot(a.x-b.x,a.y-b.y)*1.15);",
"""const segKm=(a,b)=>Math.round(HAV(a.la,a.lo,b.la,b.lo)*1.15);
const isB=s=>/^B/.test(s.an||'');
const laneOf=s=>isB(s)?BLANES[Math.min(2,s.ln)-1]:LANES[s.ln-1];
const laneName=(s,n)=>isB(s)?BLANES[Math.min(2,n)-1].n:LANES[n-1].n;
const maxLn=s=>isB(s)?2:4;
function maxKm(A,B,bs){if(bs)return 150;const r1=REG[A.reg],r2=REG[B.reg];if(r1.as||r2.as)return 800;if(r1.ab||r2.ab)return 450;return 260;}""")
rep('b.js',"""function planSeg(A,B,ln){ln=ln||1;const km=segKm(A,B);let sea=0,mount=0,mname='';const N=Math.max(6,Math.round(km/4));
 for(let i=1;i<N;i++){const t=i/N;const x=A.x+(B.x-A.x)*t,y=A.y+(B.y-A.y)*t;if(SEA.some(p=>inPoly(x,y,p)))sea++;""",
"""function planSeg(A,B,ln,bs){ln=ln||1;const km=segKm(A,B);let sea=0,mount=0,mname='';const N=Math.max(6,Math.min(200,Math.round(km/4)));
 for(let i=1;i<N;i++){const t=i/N;const [x,y]=P(A.la+(B.la-A.la)*t,A.lo+(B.lo-A.lo)*t);if(!isLand(x,y))sea++;""")
rep('b.js',"""const mf=mount/N;const cost=Math.round((km*LANES[ln-1].kmc*(1+mf*2.2)+bridges.length*1.2e6*ln)/1000)*1000;
 return {km,cost,sea:sea>N*.15,bridges,tunnel:mf>.15?mname:'',mf};}""",
"""const mf=mount/N;const seaKm=Math.round(sea/N*km);if(seaKm>3)bridges.push('Meeresbrücke '+seaKm+' km');const cost=Math.round((km*(bs?BLANES[0].kmc:LANES[ln-1].kmc)*(1+mf*2.2)+bridges.length*1.2e6*ln+(seaKm>3?seaKm*600000:0))/1000)*1000;
 return {km,cost,sea:sea>N*.15,seaKm,bridges,tunnel:mf>.15?mname:'',mf};}
function nextB(){const used=new Set(S.seg.map(s=>s.an));for(let i=1;i<999;i++)if(!used.has('B'+i))return 'B'+i;return 'B'+(S.seg.length+1);}""")
rep('b.js',"function segSpeed(s){return LANES[s.ln-1].v*","function segSpeed(s){return laneOf(s).v*")
rep('b.js',"function segCap(s){const m=MAUT[s.m||0];return LANES[s.ln-1].cap*","function segCap(s){const m=MAUT[s.m||0];return laneOf(s).cap*")
rep('b.js',"const r=served/24*dh*s.km*.3*S.toll*MAUT[s.m||0].m*tm;","const r=served/24*dh*s.km*.3*S.toll*MAUT[s.m||0].m*tm*(isB(s)?.5:1);")
rep('b.js',"""function buildSeg(a,b,an,pay){const A=CITIES[a],B=CITIES[b];if(segBetween(a,b))return {err:'Diese Strecke gibt es schon.'};const pl=planSeg(A,B,1);
 if(!owned(A.reg)||!owned(B.reg))return {err:'🔒 Beide Städte müssen in deinen Ländern liegen (🗺️ Länder kaufen).'};if(pl.km>260)return {err:'📏 Zu weit! Höchstens 260 km pro Teilstück – baue über eine Stadt dazwischen.'};""",
"""function buildSeg(a,b,an,pay){const A=CITIES[a],B=CITIES[b];if(segBetween(a,b))return {err:'Diese Strecke gibt es schon.'};const bs=/^B/.test(an||'');const pl=planSeg(A,B,1,bs);const mk=maxKm(A,B,bs);
 if(!owned(A.reg)||!owned(B.reg))return {err:'🔒 Beide Städte müssen in deinen Ländern liegen (🗺️ Länder kaufen).'};if(pl.km>mk)return {err:`📏 Zu weit! Höchstens ${mk} km pro Teilstück${bs?' bei Bundesstraßen':''} – baue über eine Stadt dazwischen.`};""")
rep('b.js',"function laneCost(s,n){return Math.round((s.km*(LANES[n-1].kmc-LANES[s.ln-1].kmc*.5)*","function laneCost(s,n){const L=isB(s)?BLANES:LANES;return Math.round((s.km*(L[Math.min(L.length,n)-1].kmc-L[Math.min(L.length,s.ln)-1].kmc*.5)*")
# ---------- c.js ----------
rep('c.js',"function roadCol(s){if(TRAFV){const u=s.util||0;return u>=1?'#e0453a':u>.8?'#f39c12':'#2fbf71';}return s.ln>1?'#f08a24':'#f5c842';}",
"""function roadCol(s){if(TRAFV){const u=s.util||0;return u>=1?'#e0453a':u>.8?'#f39c12':'#2fbf71';}if(isB(s))return '#ffd84a';return s.ln>1?'#f08a24':'#f5c842';}
function popMin(z){return z<.06?4000:z<.1?2000:z<.18?900:z<.32?400:z<.6?150:z<1?60:z<1.8?20:0;}
function cityVis(ci,z,net){return ci.pop>=popMin(z)||net.has(ci.i)||SEL===ci.i;}
function cityLbl(ci,z,net){const m=popMin(z);return ci.pop>=Math.max(m*2.2,z<1.4?300:z<2.6?60:0)||z>2.6||SEL===ci.i||net.has(ci.i)&&z>.9;}""")
rep('c.js',""" c.fillStyle='#ece7dc';c.fillRect(0,0,VW,VH);""",""" c.fillStyle='#a9d3e6';c.fillRect(0,0,VW,VH);""")
rep('c.js',""" // Meer
 c.fillStyle='#a9d3e6';for(const p of SEA){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
 // Deutschland
 c.fillStyle='#f6f3ec';c.beginPath();DE_POLY.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();""",
""" // Länder (Europa, Asien, Nordafrika)
 const [vx0,vy0]=s2w(0,0),[vx1,vy1]=s2w(VW,VH);
 for(const C of WORLD){if(!C.path){C.path=new Path2D();for(const r of C.rings){r.pts.forEach(([x,y],i)=>i?C.path.lineTo(x,y):C.path.moveTo(x,y));C.path.closePath();}C.bb=[Math.min(...C.rings.map(r=>r.bb[0])),Math.min(...C.rings.map(r=>r.bb[1])),Math.max(...C.rings.map(r=>r.bb[2])),Math.max(...C.rings.map(r=>r.bb[3]))];}
  if(C.bb[2]<vx0||C.bb[0]>vx1||C.bb[3]<vy0||C.bb[1]>vy1){C.vis=false;continue;}C.vis=true;
  c.fillStyle=C.k==='DE'?'#f6f3ec':C.k&&REG[C.k]&&owned(C.k)?'#eef3e4':C.k?'#e6dfd0':'#ddd6c6';c.fill(C.path,'evenodd');}
 c.lineWidth=1/z;c.strokeStyle='rgba(120,110,95,.45)';for(const C of WORLD)if(C.vis)c.stroke(C.path);""")
rep('c.js',""" c.strokeStyle='#9b8f7a';c.lineWidth=1.6/z;c.setLineDash([6/z,4/z]);c.beginPath();DE_POLY.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.stroke();c.setLineDash([]);""",
""" {const D=WORLD.find(w=>w.k==='DE');if(D&&D.path){c.strokeStyle='#8a7d66';c.lineWidth=2/z;c.stroke(D.path);}}""")
rep('c.js',"""c.fillStyle='rgba(120,110,95,.55)';for(const k in LBL){const [a,b,t]=LBL[k];const [x,y]=P(a,b);c.fillText(t,x,y);}""",
"""for(const C of WORLD){if(!C.vis||!C.k||C.k==='DE'||!REG[C.k])continue;const R0=REG[C.k];const t=R0.n.toUpperCase();const fs=Math.min(15,Math.max(8,C.w*z/12));if(C.w*z<45)continue;c.font=`900 ${fs/z}px Nunito,sans-serif`;c.fillStyle=owned(C.k)?'rgba(47,111,214,.5)':'rgba(120,110,95,.55)';c.fillText((owned(C.k)?'':'🔒 ')+t,C.lx,C.ly);}""")
rep('c.js',"if(z<3){c.font=`800 ${11/z}px Nunito,sans-serif`;for(const [r,a,b] of BL_LBL)","if(z<3&&z>.22){c.font=`800 ${11/z}px Nunito,sans-serif`;for(const [r,a,b] of BL_LBL)")
rep('c.js',"if(z>1.2){c.font=`italic 700 ${10/z}px Nunito,sans-serif`;c.fillStyle='#5d9ccc';for(const [n,p] of RIVERS)","if(z>.25){c.font=`italic 700 ${10/z}px Nunito,sans-serif`;c.fillStyle='#5d9ccc';for(const [n,p] of RIVERS)")
rep('c.js',"""const w=(2.2+s.ln*1.6)/z*Math.min(1.8,.7+z*.25);""","""const w=(isB(s)?2.4+s.ln*1.2:2.2+s.ln*1.6)/z*Math.min(1.8,Math.max(.55,.7+z*.25));""")
rep('c.js',"""if(z>.7){const t=s.an;c.font=`900 ${9/z}px Nunito,sans-serif`;const w=c.measureText(t).width+6/z;c.fillStyle='#1f5fbf';c.strokeStyle='#fff';c.lineWidth=1.2/z;c.beginPath();c.roundRect(mx-w/2,my-6/z,w,12/z,3/z);c.fill();c.stroke();c.fillStyle='#fff';c.fillText(t,mx,my+.5/z);}""",
"""if(z>.7||z>.2&&s.km*z>40){const t=s.an;const b=isB(s);c.font=`900 ${9/z}px Nunito,sans-serif`;const w=c.measureText(t).width+6/z;c.fillStyle=b?'#ffd23f':'#1f5fbf';c.strokeStyle=b?'#1b1b1b':'#fff';c.lineWidth=1.2/z;c.beginPath();c.roundRect(mx-w/2,my-6/z,w,12/z,3/z);c.fill();c.stroke();c.fillStyle=b?'#1b1b1b':'#fff';c.fillText(t,mx,my+.5/z);}""")
rep('c.js',""" const net=netCities();for(const ci of CITIES){const own=owned(ci.reg);const r=(3+Math.sqrt(ci.pop)/5.5)/z*Math.min(1.5,.6+z*.3);""",
""" const net=netCities();for(const ci of CITIES){if(!cityVis(ci,z,net))continue;if(ci.x<vx0-50||ci.x>vx1+50||ci.y<vy0-50||ci.y>vy1+50)continue;const own=owned(ci.reg);const r=(3+Math.sqrt(Math.min(ci.pop,4000))/5.5)/z*Math.min(1.5,Math.max(.55,.6+z*.3));""")
rep('c.js',"""const show=ci.pop>=300||z>1.4&&ci.pop>=60||z>2.6||sel||net.has(ci.i)&&z>.9;if(show)""","""const show=cityLbl(ci,z,net);if(show)""")
rep('c.js',"""function cityAt(sx,sy){let best=null,bd=22;for(const ci of CITIES){const [x,y]=w2s(ci.x,ci.y);const d=Math.hypot(x-sx,y-sy);const show=ci.pop>=300||CAM.z>1.4&&ci.pop>=60||CAM.z>2.6||netCities().has(ci.i)||SEL===ci.i;""",
"""function cityAt(sx,sy){let best=null,bd=22;const net=netCities();for(const ci of CITIES){if(!cityVis(ci,CAM.z,net))continue;const [x,y]=w2s(ci.x,ci.y);const d=Math.hypot(x-sx,y-sy);if(d>40)continue;const show=cityLbl(ci,CAM.z,net);""")
s=open('c.js').read();assert 'Math.max(.35,Math.min(12,' in s;s=s.replace('Math.max(.35,Math.min(12,','Math.max(.04,Math.min(12,');open('c.js','w').write(s)
rep('c.js',"""const pl=planSeg(A,B,1);if(pl.km>260){toast('📏 Zu weit! Höchstens 260 km pro Teilstück – baue über eine Stadt dazwischen.','bad');return;}if(pl.sea){toast('🌊 Da ist das Meer im Weg.','bad');return;}""",
"""const pl=planSeg(A,B,1);const mk=maxKm(A,B);if(pl.km>mk){toast(`📏 Zu weit! Höchstens ${mk} km pro Teilstück – baue über eine Stadt dazwischen.`,'bad');return;}if(pl.sea){toast('🌊 Da ist zu viel Meer im Weg.','bad');return;}""")
rep('c.js',"""function buildSheet(a,b,pl){const A=CITIES[a],B=CITIES[b];const near=[...new Set(S.seg.filter(s=>s.a===a||s.b===a||s.a===b||s.b===b).map(s=>s.an))];const nw=nextA();""",
"""function buildSheet(a,b,pl){const A=CITIES[a],B=CITIES[b];const nearAll=[...new Set(S.seg.filter(s=>s.a===a||s.b===a||s.a===b||s.b===b).map(s=>s.an))];const near=nearAll.filter(x=>!/^B/.test(x)),nearB=nearAll.filter(x=>/^B/.test(x));const nw=nextA(),nb=nextB();const plB=planSeg(A,B,1,true);const bOk=pl.km<=150;""")
rep('c.js',"""<span>💰 Kosten</span><b>${S.sandbox?'kostenlos (Sandbox)':fmtE(pl.cost)}</b></div>""","""<span>💰 Kosten</span><b>${S.sandbox?'kostenlos (Sandbox)':`🟦 Autobahn ${fmtE(pl.cost)} · 🟨 Bundesstraße ${fmtE(plB.cost)}`}</b></div>""")
rep('c.js',"""<button class="${near.length?'':'primary'}" data-an="${nw}">🆕 Neue Autobahn <b>${nw}</b></button><button data-x="1">Abbrechen</button></div>""",
"""<button class="${near.length?'':'primary'}" data-an="${nw}">🆕 Neue Autobahn <b>${nw}</b></button></div>
 <div class="lbl">… oder als Bundesstraße (günstiger, max. 150 km, halbe Maut)</div><div class="col">${bOk?nearB.map(an=>`<button data-an="${esc2(an)}">🟨 Als <b>${esc2(an)}</b> weiterbauen</button>`).join('')+`<button data-an="${nb}">🆕 Neue Bundesstraße <b>${nb}</b></button>`:'<p class="note">📏 Für eine Bundesstraße ist die Strecke zu lang (über 150 km).</p>'}<button data-x="1">Abbrechen</button></div>""")
# ---------- d.js ----------
rep('d.js',"""<div class="lbl">Deine Autobahnen</div><div class="lst">${Object.entries(R).sort((a,b)=>parseInt(a[0].slice(1))-parseInt(b[0].slice(1))).map(([an,ls])=>row('🟦',an,""",
"""<div class="lbl">Deine Autobahnen & Bundesstraßen</div><div class="lst">${Object.entries(R).sort((a,b)=>((a[0][0]==='B')-(b[0][0]==='B'))*1e4+parseInt(a[0].slice(1))-parseInt(b[0].slice(1))).map(([an,ls])=>row(an[0]==='B'?'🟨':'🟦',an,""")
rep('d.js',"""function openRoute(an){const ls=S.seg.filter(s=>s.an===an);const minLn=Math.min(...ls.map(s=>s.ln));const nx=minLn+1;const lc=nx<=4?ls.filter(s=>s.ln<nx).reduce((a,s)=>a+laneCost(s,nx),0):0;
 sheet('🟦 '+an,`<div class="kv"><span>📏 Länge</span><b>${fmt(ls.reduce((a,s)=>a+s.km,0))} km</b><span>🛣️ Ausbau</span><b>${LANES[minLn-1].n}${ls.some(s=>s.ln>minLn)?' (teilweise mehr)':''}</b></div>
 ${nx<=4?`<button class="primary" id="rUp" ${S.lv<nx*2-2?'disabled':''}>⬆️ Ganze ${an} auf ${LANES[nx-1].n} · ${fmtE(lc)}${S.lv<nx*2-2?` · 🔒 Lv ${nx*2-2}`:''}</button>`:'<p class="good">✅ Voll ausgebaut</p>'}""",
"""function openRoute(an){const ls=S.seg.filter(s=>s.an===an);const bs=/^B/.test(an);const mxl=bs?2:4;const minLn=Math.min(...ls.map(s=>s.ln));const nx=minLn+1;const lc=nx<=mxl?ls.filter(s=>s.ln<nx).reduce((a,s)=>a+laneCost(s,nx),0):0;
 sheet((bs?'🟨 ':'🟦 ')+an,`<div class="kv"><span>📏 Länge</span><b>${fmt(ls.reduce((a,s)=>a+s.km,0))} km</b><span>🛣️ Ausbau</span><b>${laneName(ls[0],minLn)}${ls.some(s=>s.ln>minLn)?' (teilweise mehr)':''}</b></div>
 ${nx<=mxl?`<button class="primary" id="rUp" ${S.lv<nx*2-2?'disabled':''}>⬆️ Ganze ${an} auf ${laneName(ls[0],nx)} · ${fmtE(lc)}${S.lv<nx*2-2?` · 🔒 Lv ${nx*2-2}`:''}</button>`:'<p class="good">✅ Voll ausgebaut</p>'}
 ${bs?`<button id="rToA">🟦 Zur Autobahn hochstufen (wird ${nextA()})</button><p class="note">Als Autobahn kannst du bis zu 4 Spuren bauen und volle Maut kassieren.</p>`:''}""")
rep('d.js',"""const u=b.querySelector('#rUp');if(u)u.onclick=""","""const ta=b.querySelector('#rToA');if(ta)ta.onclick=()=>{const na=nextA();doOp({a:'rename',ids:ls.map(s=>s.id),an:na},()=>{toast(`🟦 Die ${an} ist jetzt die Autobahn ${na}!`,'good');openRoute(na);});};
 const u=b.querySelector('#rUp');if(u)u.onclick=""")
rep('d.js',""".map(s=>row(s.ln>1?'🛣️':'🟨',CITIES[s.a].n+' – '+CITIES[s.b].n,`${s.km} km · ${LANES[s.ln-1].n}`""",""".map(s=>row(s.ln>1?'🛣️':'🟨',CITIES[s.a].n+' – '+CITIES[s.b].n,`${s.km} km · ${laneName(s,s.ln)}`""")
rep('d.js',"""let h=`<div class="kv"><span>🛣️ Art</span><b>${LANES[s.ln-1].n}</b>""","""let h=`<div class="kv"><span>🛣️ Art</span><b>${laneName(s,s.ln)}</b>""")
rep('d.js',"""if(s.ln<4){const n=s.ln+1;h+=`<div class="lbl">Ausbau</div>`+row('⬆️',LANES[n-1].n,LANES[n-1].d+` · Kapazität ${fmt(LANES[n-1].cap)}/Tag`,""",
"""if(s.ln<maxLn(s)){const n=s.ln+1;const L=isB(s)?BLANES[n-1]:LANES[n-1];h+=`<div class="lbl">Ausbau</div>`+row('⬆️',L.n,L.d+` · Kapazität ${fmt(L.cap)}/Tag`,""")
rep('d.js',"""else if(op.a==='lanes'){const ls=op.ids.map(sg).filter(s=>s&&s.ln<op.n);""","""else if(op.a==='lanes'){const ls=op.ids.map(sg).filter(s=>s&&s.ln<op.n&&op.n<=maxLn(s));""")
rep('d.js',"""toast(`⬆️ ${ls.length} Teilstück${ls.length>1?'e':''} jetzt ${LANES[op.n-1].n}!`,'good');""","""toast(`⬆️ ${ls.length} Teilstück${ls.length>1?'e':''} jetzt ${laneName(ls[0],op.n)}!`,'good');""")
rep('d.js',"""else if(op.a==='rename'){for(const id of op.ids){const s=sg(id);if(s)s.an=op.an;}}""","""else if(op.a==='rename'){for(const id of op.ids){const s=sg(id);if(s){s.an=op.an;if(isB(s)&&s.ln>2)s.ln=2;}}FLOWDIRTY=true;}""")
s=open('d.js').read()
i=s.index("function tLand(){");j=s.index("\n",i);line=s[i:j]
k=line.index("const o=owned(k)");body=line[k:line.index("}).join('')")]
new="""function tLand(){const grp=(t,f)=>{const L=Object.entries(REG).filter(([k,r])=>f(r)).sort((a,b)=>(a[1].lv||0)-(b[1].lv||0));return L.length?`<div class="lbl">${t}</div><div class="lst">`+L.map(landRow).join('')+'</div>':'';};
 sheet('🗺️ Länder',`<p class="note">Du kannst nur zwischen Städten bauen, die in deinen Ländern liegen. Ab höherem Level geht es ins Ausland – bis nach Asien!</p>${grp('🇩🇪 Deutschland',r=>!r.ab)}${grp('🇪🇺 Europa',r=>r.ab&&!r.as)}${grp('🌏 Asien',r=>r.as)}`,b=>b.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>doOp({a:'reg',r:x.dataset.r},tLand)));}
function landRow([k,r]){"""+body+"}"
s=s[:i]+new+s[j:]
open('d.js','w').write(s)
print('ok')
