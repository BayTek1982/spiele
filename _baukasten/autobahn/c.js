/* =================== KARTE ZEICHNEN & BEDIENEN =================== */
const cv=$('#cv');const ctx=cv.getContext('2d');let VW=0,VH=0,DPR=1;const CAM={x:0,y:0,z:1.6};let SEL=null,TRAFV=false,running=false,lastT=0,tAnim=0;
function resize(){DPR=Math.min(2,devicePixelRatio||1);VW=innerWidth;VH=innerHeight;cv.width=VW*DPR;cv.height=VH*DPR;}addEventListener('resize',resize);
const w2s=(x,y)=>[(x-CAM.x)*CAM.z+VW/2,(y-CAM.y)*CAM.z+VH/2];const s2w=(sx,sy)=>[(sx-VW/2)/CAM.z+CAM.x,(sy-VH/2)/CAM.z+CAM.y];
const LBL={AT:[47.6,14.2,'ÖSTERREICH'],CH:[47.05,8.3,'SCHWEIZ'],FR:[48.6,6.3,'FRANKREICH'],NL:[52.6,5.6,'NIEDERLANDE'],BL:[50.4,4.9,'BELGIEN'],CZ:[49.9,14.6,'TSCHECHIEN'],PL:[52.6,16.0,'POLEN'],DK:[55.3,9.3,'DÄNEMARK']};
const BL_LBL=[['BY',48.95,11.4],['BW',48.5,9.0],['HE',50.6,9.0],['TH',50.85,11.0],['SN',51.0,13.3],['NW',51.5,7.6],['RP',49.95,7.3],['SL',49.38,6.85],['NI',52.6,9.4],['HB',53.15,8.65],['HH',53.6,10.05],['SH',54.2,9.7],['MV',53.75,12.5],['BB',52.3,13.8],['BE',52.52,13.4],['ST',52.0,11.7]];
function roadCol(s){if(TRAFV){const u=s.util||0;return u>=1?'#e0453a':u>.8?'#f39c12':'#2fbf71';}if(isB(s))return '#ffd84a';return s.ln>1?'#f08a24':'#f5c842';}
function popMin(z){return z<.06?4000:z<.1?2000:z<.18?900:z<.32?400:z<.6?150:z<1?60:z<1.8?20:z<3?6:z<5?2:0;}
function visCities(z,x0,y0,x1,y1){const m=popMin(z);const out=[];if(z<.6){for(const c of CORD){if(c.pop<m)break;if(c.x<x0||c.x>x1||c.y<y0||c.y>y1)continue;out.push(c);}}
 else{const gx0=Math.floor(x0/100),gx1=Math.floor(x1/100),gy0=Math.floor(y0/100),gy1=Math.floor(y1/100);for(let gx=gx0;gx<=gx1;gx++)for(let gy=gy0;gy<=gy1;gy++){const L=CGRID.get(gx+','+gy);if(!L)continue;for(const c of L){if(c.pop<m)break;if(c.x<x0||c.x>x1||c.y<y0||c.y>y1)continue;out.push(c);}}out.sort((a,b)=>b.pop-a.pop);}
 const net=netCities();const seen=new Set(out);for(const i of net){const c=CITIES[i];if(!seen.has(c)&&c.x>=x0&&c.x<=x1&&c.y>=y0&&c.y<=y1){out.push(c);seen.add(c);}}if(SEL!=null&&!seen.has(CITIES[SEL]))out.push(CITIES[SEL]);return out;}
function cityVis(ci,z,net){return ci.pop>=popMin(z)||net.has(ci.i)||SEL===ci.i;}
function cityLbl(ci,z,net){const m=popMin(z);return ci.pop>=Math.max(m*2.2,z<1.4?300:z<2.6?60:z<4.5?12:0)||SEL===ci.i||net.has(ci.i)&&z>.9;}
const LBOX=[];function lblFree(x,y,w,h){for(const b of LBOX)if(x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+b[3]&&y+h>b[1])return false;LBOX.push([x,y,w,h]);return true;}
/* Zwischenspeicher-Ebenen: Land/Flüsse/Gebirge und Städte werden nur neu gezeichnet, wenn sich Ansicht oder Netz ändern */
const LAY={};function layer(k,key,fn){let L=LAY[k];if(!L)L=LAY[k]={cv:document.createElement('canvas'),key:''};if(L.cv.width!==cv.width||L.cv.height!==cv.height){L.cv.width=cv.width;L.cv.height=cv.height;L.key='';}
 const T0=[DPR*CAM.z,0,0,DPR*CAM.z,DPR*(VW/2-CAM.x*CAM.z),DPR*(VH/2-CAM.y*CAM.z)];
 if(L.key!==key){L.key=key;const c=L.cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,L.cv.width,L.cv.height);c.setTransform(...T0);fn(c);}
 ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(L.cv,0,0);ctx.setTransform(...T0);}
function draw(dt){const c=ctx;c.setTransform(DPR,0,0,DPR,0,0);const night=S.hour<6||S.hour>=21;
 c.fillStyle='#a9d3e6';c.fillRect(0,0,VW,VH);
 c.setTransform(DPR*CAM.z,0,0,DPR*CAM.z,DPR*(VW/2-CAM.x*CAM.z),DPR*(VH/2-CAM.y*CAM.z));const z=CAM.z;
 const [vx0,vy0]=s2w(0,0),[vx1,vy1]=s2w(VW,VH);
 const CK=[CAM.x.toFixed(3),CAM.y.toFixed(3),z,VW,VH,DPR].join('|');
 layer('a',CK+'|'+S.regs.join()+'|'+night,c=>{
 // Länder (Europa, Asien, Nordafrika)
 for(const C of WORLD){if(!C.path){C.path=new Path2D();for(const r of C.rings){r.pts.forEach(([x,y],i)=>i?C.path.lineTo(x,y):C.path.moveTo(x,y));C.path.closePath();}C.bb=[Math.min(...C.rings.map(r=>r.bb[0])),Math.min(...C.rings.map(r=>r.bb[1])),Math.max(...C.rings.map(r=>r.bb[2])),Math.max(...C.rings.map(r=>r.bb[3]))];}
  if(C.bb[2]<vx0||C.bb[0]>vx1||C.bb[3]<vy0||C.bb[1]>vy1){C.vis=false;continue;}C.vis=true;
  c.fillStyle=C.k==='DE'?'#f6f3ec':C.k&&REG[C.k]&&owned(C.k)?'#eef3e4':C.k?'#e6dfd0':'#ddd6c6';c.fill(C.path,'evenodd');}
 c.lineWidth=1/z;c.strokeStyle='rgba(120,110,95,.45)';for(const C of WORLD)if(C.vis)c.stroke(C.path);
 // Gebirge
 for(const m of MOUNT){const g=c.createRadialGradient(m.x,m.y,0,m.x,m.y,m.r);g.addColorStop(0,m.n==='Alpen'?'rgba(150,140,120,.45)':'rgba(120,160,100,.32)');g.addColorStop(1,'rgba(150,140,120,0)');c.fillStyle=g;c.beginPath();c.arc(m.x,m.y,m.r,0,7);c.fill();}
 {const D=WORLD.find(w=>w.k==='DE');if(D&&D.path){c.strokeStyle='#8a7d66';c.lineWidth=2/z;c.stroke(D.path);}}
 // Flüsse
 c.strokeStyle='#8fc3e3';c.lineCap='round';c.lineJoin='round';for(const [n,p] of RIVERS){c.lineWidth=Math.max(1.2/z,2.2/z*Math.min(2,z));c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
 // Beschriftungen
 c.textAlign='center';c.textBaseline='middle';c.font=`900 ${14/z}px Nunito,sans-serif`;for(const C of WORLD){if(!C.vis||!C.k||C.k==='DE'||!REG[C.k])continue;const R0=REG[C.k];const t=R0.n.toUpperCase();const fs=Math.min(15,Math.max(8,C.w*z/12));if(C.w*z<45)continue;c.font=`900 ${fs/z}px Nunito,sans-serif`;c.fillStyle=owned(C.k)?'rgba(47,111,214,.5)':'rgba(120,110,95,.55)';c.fillText((owned(C.k)?'':'🔒 ')+t,C.lx,C.ly);}
 if(z<3&&z>.45){c.font=`800 ${11/z}px Nunito,sans-serif`;for(const [r,a,b] of BL_LBL){const [x,y]=P(a,b);c.fillStyle=owned(r)?'rgba(47,111,214,.35)':'rgba(120,110,95,.28)';c.fillText((owned(r)?'':'🔒 ')+REG[r].n.toUpperCase(),x,y);}}
 if(z>.25){c.font=`italic 700 ${10/z}px Nunito,sans-serif`;c.fillStyle='#5d9ccc';for(const [n,p] of RIVERS){const q=p[Math.floor(p.length/2)];c.fillText(n,q[0],q[1]-6/z);}}
 });
 // Vorschau
 if(SEL&&HOVER!=null&&HOVER!==SEL){const A=CITIES[SEL],B=CITIES[HOVER];c.strokeStyle='rgba(47,111,214,.7)';c.lineWidth=4/z;c.setLineDash([8/z,6/z]);c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();c.setLineDash([]);}
 // Straßen
 for(const s of S.seg){const A=CITIES[s.a],B=CITIES[s.b];const w=(isB(s)?2.4+s.ln*1.2:2.2+s.ln*1.6)/z*Math.min(1.8,Math.max(.55,.7+z*.25));c.lineCap='round';
  c.strokeStyle='rgba(60,40,10,.55)';c.lineWidth=w+2/z;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();
  c.strokeStyle=roadCol(s);c.lineWidth=w;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();
  if(s.cs){c.strokeStyle='#ffffff';c.setLineDash([4/z,4/z]);c.lineWidth=w*.45;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();c.setLineDash([]);}
  if(s.ln>1&&!TRAFV&&z>1.3){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=.8/z;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();}}
 // Fahrzeuge
 if(z>.9){for(const s of S.seg){const A=CITIES[s.a],B=CITIES[s.b];const f=(FLOW[s.id]||0)*hourMul(S.hour);const n=Math.max(1,Math.min(26,Math.round(Math.sqrt(f)/22)));const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;const off=(1.2+s.ln*.6)/z;const v=(segSpeed(s)*(s.util>1?.25:s.util>.8?.6:1)/3600)*60/L;// Anteil pro Sek.
   for(let i=0;i<n;i++){for(const dir of [1,-1]){let t=((tAnim*v*S.speed*1.5+i/n+(dir<0?.5/n:0))%1);if(dir<0)t=1-t;const x=A.x+dx*t+nx*off*dir,y=A.y+dy*t+ny*off*dir;c.fillStyle=(i%5===0)?'#ffd23f':'#ffffff';c.beginPath();c.arc(x,y,1.3/z*Math.min(1.6,z*.5+.5),0,7);c.fill();}}}}
 // Symbole auf Straßen
 c.font=`${13/z}px sans-serif`;for(const s of S.seg){const A=CITIES[s.a],B=CITIES[s.b];const mx=(A.x+B.x)/2,my=(A.y+B.y)/2;
  if(z>.7||z>.2&&s.km*z>40){const t=s.an;const b=isB(s);c.font=`900 ${9/z}px Nunito,sans-serif`;const w=c.measureText(t).width+6/z;c.fillStyle=b?'#ffd23f':'#1f5fbf';c.strokeStyle=b?'#1b1b1b':'#fff';c.lineWidth=1.2/z;c.beginPath();c.roundRect(mx-w/2,my-6/z,w,12/z,3/z);c.fill();c.stroke();c.fillStyle=b?'#1b1b1b':'#fff';c.fillText(t,mx,my+.5/z);}
  c.font=`${12/z}px sans-serif`;if(s.m&&z>1.1)c.fillText(MAUT[s.m].e,A.x+(B.x-A.x)*.3,A.y+(B.y-A.y)*.3-8/z);if(s.rast&&z>1.1)c.fillText('☕',A.x+(B.x-A.x)*.7,A.y+(B.y-A.y)*.7-8/z);
  if(s.acc>0)c.fillText('💥',mx+10/z,my-12/z);else if(s.cs)c.fillText('🚧',mx+10/z,my-12/z);else if(s.snow>0)c.fillText('❄️',mx+10/z,my-12/z);else if(s.util>1&&z>.8)c.fillText('🚗',mx+10/z,my-12/z);}
 // Städte (zwischengespeichert, nur bei Änderung neu gezeichnet)
 layer('b',CK+'|'+S.seg.length+'|'+SEL+'|'+Object.keys(S.kreuz).length+'|'+S.regs.length+'|'+(HOVER??''),c=>{c.textAlign='center';c.textBaseline='middle';
 const net=netCities();LBOX.length=0;let nl=0;for(const ci of visCities(z,vx0-30,vy0-30,vx1+30,vy1+30)){const own=owned(ci.reg);const r=(1.6+Math.sqrt(Math.min(ci.pop,4000))/4.8)/z*Math.min(1.5,Math.max(.35,.35+z*.8));const sel=SEL===ci.i;
  c.fillStyle=own?(net.has(ci.i)?'#ffffff':'#e9e4da'):'#d9d4ca';c.strokeStyle=sel?'#2f6fd6':own?'#3b3428':'#9a9284';c.lineWidth=(sel?3:1.5)/z;c.beginPath();c.arc(ci.x,ci.y,r,0,7);c.fill();c.stroke();
  if(S.kreuz[ci.i]){c.fillStyle='#1f5fbf';c.font=`${11/z}px sans-serif`;c.fillText('✣',ci.x,ci.y+.5/z);}
  
  const show=nl<260&&cityLbl(ci,z,net);if(show){c.font=`${ci.pop>=500?900:800} ${(ci.pop>=500?12:10.5)/z}px Nunito,sans-serif`;c.lineWidth=3/z;c.strokeStyle='rgba(246,243,236,.9)';const ty=ci.y-r-7/z;const tw=c.measureText((own?'':'🔒')+ci.n).width;if(!lblFree(ci.x-tw/2,ty-6/z,tw,12/z)&&!sel&&!net.has(ci.i))continue;nl++;c.strokeText((own?'':'🔒')+ci.n,ci.x,ty);c.fillStyle=own?'#2b2418':'#8a8273';c.fillText((own?'':'🔒')+ci.n,ci.x,ty);}}
 });
 if(SEL!=null){const ci=CITIES[SEL];const r=(1.6+Math.sqrt(Math.min(ci.pop,4000))/4.8)/z*Math.min(1.5,Math.max(.35,.35+z*.8));c.strokeStyle='rgba(47,111,214,.5)';c.lineWidth=2/z;c.beginPath();c.arc(ci.x,ci.y,r+(4+Math.sin(tAnim*5)*2)/z,0,7);c.stroke();}
 // Geld-Flug
 for(const f of FLIES){f.l-=dt;const [x,y]=[f.x,f.y-(1.5-f.l)*20/z];c.globalAlpha=Math.min(1,f.l*2);c.font=`900 ${11/z}px Nunito,sans-serif`;c.lineWidth=3/z;c.strokeStyle='#0008';c.strokeText(f.t,x,y);c.fillStyle='#2fbf71';c.fillText(f.t,x,y);c.globalAlpha=1;}for(let i=FLIES.length-1;i>=0;i--)if(FLIES[i].l<=0)FLIES.splice(i,1);
 c.setTransform(DPR,0,0,DPR,0,0);if(night){c.fillStyle='rgba(10,20,60,.18)';c.fillRect(0,0,VW,VH);}}
const FLIES=[];function fly(x,y,t){if(FLIES.length<20)FLIES.push({x,y,t,l:1.5});}
/* Bedienung */
let HOVER=null;const PTR=new Map();let G=null,moved=0;
function cityAt(sx,sy){let best=null,bd=22;const net=netCities();const [ax,ay]=s2w(sx-45,sy-45),[bx,by]=s2w(sx+45,sy+45);for(const ci of visCities(CAM.z,ax,ay,bx,by)){const [x,y]=w2s(ci.x,ci.y);const d=Math.hypot(x-sx,y-sy);if(d>40)continue;const show=cityLbl(ci,CAM.z,net);if(d<(show?bd:12)&&d<bd){bd=d;best=ci.i;}}return best;}
function segAt(sx,sy){let best=null,bd=14;for(const s of S.seg){const [x1,y1]=w2s(CITIES[s.a].x,CITIES[s.a].y),[x2,y2]=w2s(CITIES[s.b].x,CITIES[s.b].y);const dx=x2-x1,dy=y2-y1;const L2=dx*dx+dy*dy||1;let q=((sx-x1)*dx+(sy-y1)*dy)/L2;q=Math.max(0,Math.min(1,q));const d=Math.hypot(x1+q*dx-sx,y1+q*dy-sy);if(d<bd){bd=d;best=s;}}return best;}
function setupInput(){
 cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){}PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;if(PTR.size===2){const [a,b]=[...PTR.values()];G={t:'p',d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:CAM.z,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,w:s2w((a.x+b.x)/2,(a.y+b.y)/2)};}else G={t:'m',x:e.clientX,y:e.clientY,cx:CAM.x,cy:CAM.y};});
 cv.addEventListener('pointermove',e=>{if(!PTR.has(e.pointerId)){if(SEL!=null)HOVER=cityAt(e.clientX,e.clientY);return;}const p=PTR.get(e.pointerId);moved+=Math.abs(e.clientX-p.x)+Math.abs(e.clientY-p.y);p.x=e.clientX;p.y=e.clientY;if(!G)return;
  if(G.t==='p'&&PTR.size>=2){const [a,b]=[...PTR.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);CAM.z=Math.max(.04,Math.min(12,G.z*d/G.d));const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;CAM.x=G.w[0]-(mx-VW/2)/CAM.z;CAM.y=G.w[1]-(my-VH/2)/CAM.z;}
  else if(G.t==='m'){CAM.x=G.cx-(e.clientX-G.x)/CAM.z;CAM.y=G.cy-(e.clientY-G.y)/CAM.z;}});
 const up=e=>{if(!PTR.has(e.pointerId))return;PTR.delete(e.pointerId);if(PTR.size===0){if(moved<10&&G&&G.t==='m')tap(e.clientX,e.clientY);G=null;}else if(PTR.size===1){const p=[...PTR.values()][0];G={t:'m',x:p.x,y:p.y,cx:CAM.x,cy:CAM.y};}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();const w=s2w(e.clientX,e.clientY);CAM.z=Math.max(.04,Math.min(12,CAM.z*(1-Math.sign(e.deltaY)*.12)));CAM.x=w[0]-(e.clientX-VW/2)/CAM.z;CAM.y=w[1]-(e.clientY-VH/2)/CAM.z;},{passive:false});
 addEventListener('keydown',e=>{if(!running||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(k==='escape'){if(SEL!=null){SEL=null;HOVER=null;}else closeSheet();}if(k==='v')toggleTraf();if(k==='+')zoomBy(1.25);if(k==='-')zoomBy(.8);});}
function zoomBy(f){CAM.z=Math.max(.04,Math.min(12,CAM.z*f));}
function toggleTraf(){TRAFV=!TRAFV;$('#gTraf').classList.toggle('on',TRAFV);toast(TRAFV?'🚦 Verkehrslage: grün = frei, orange = dicht, rot = Stau':'🗺️ Normale Karte','',1600);}
async function tap(sx,sy){const ci=cityAt(sx,sy);
 if(ci!=null){if(SEL==null){SEL=ci;HOVER=null;const C=CITIES[ci];if(!owned(C.reg)){toast(`🔒 ${C.n} liegt in ${REG[C.reg].n} – kaufe das Land unter 🗺️ Länder.`,'bad');SEL=null;return;}cityHint(ci);return;}
  if(SEL===ci){openCity(ci);SEL=null;$('#hint').classList.add('hidden');return;}
  const a=SEL,b=ci;SEL=null;$('#hint').classList.add('hidden');const A=CITIES[a],B=CITIES[b];const ex=segBetween(a,b);if(ex){openSeg(ex);return;}
  if(!owned(B.reg)){toast(`🔒 ${B.n} liegt in ${REG[B.reg].n} – kaufe das Land unter 🗺️ Länder.`,'bad');return;}
  const pl=planSeg(A,B,1);const mk=maxKm(A,B);if(pl.km>mk){toast(`📏 Zu weit! Höchstens ${mk} km pro Teilstück – baue über eine Stadt dazwischen.`,'bad');return;}if(pl.sea){toast('🌊 Da ist zu viel Meer im Weg.','bad');return;}
  buildSheet(a,b,pl);return;}
 const s=segAt(sx,sy);if(s){SEL=null;openSeg(s);return;}SEL=null;$('#hint').classList.add('hidden');}
function cityHint(ci){const h=$('#hint');h.innerHTML=`📍 <b>${esc2(CITIES[ci].n)}</b> gewählt – tippe eine zweite Stadt zum Verbinden (nochmal antippen = Infos)`;h.classList.remove('hidden');}

/* Bau-Fenster mit Wahl der Autobahn-Nummer */
function buildSheet(a,b,pl){const A=CITIES[a],B=CITIES[b];const nearAll=[...new Set(S.seg.filter(s=>s.a===a||s.b===a||s.a===b||s.b===b).map(s=>s.an))];const near=nearAll.filter(x=>!/^B/.test(x)),nearB=nearAll.filter(x=>/^B/.test(x));const nw=nextA(),nb=nextB();const plB=planSeg(A,B,1,true);const bOk=pl.km<=150;const exOf=(an,p,bs)=>S.sandbox?0:stdCost({km:p.km,ln:1,m:0,br:p.bridges.length,tun:p.tunnel?1:0,an},rStd(an));const exT=(an,p,bs)=>{const e=exOf(an,p,bs);return e?`<br><small>${fmtE(p.cost+e)} inkl. ${fmtE(e)} für den Ausbau wie die ganze ${esc2(an)}</small>`:'';};
 sheet('🛣️ Neue Strecke',`<p><b>${esc2(A.n)} ↔ ${esc2(B.n)}</b></p><div class="kv"><span>📏 Länge</span><b>${pl.km} km Landstraße</b>${pl.bridges.length?`<span>🌉 Brücken</span><b>${pl.bridges.join(', ')}</b>`:''}${pl.tunnel?`<span>⛰️ Gebirge</span><b>${pl.tunnel} – Tunnel nötig</b>`:''}<span>💰 Kosten</span><b>${S.sandbox?'kostenlos (Sandbox)':`🟦 Autobahn ${fmtE(pl.cost)} · 🟨 Bundesstraße ${fmtE(plB.cost)}`}</b></div>
 <div class="lbl">Zu welcher Autobahn gehört die Strecke?</div><div class="col">${near.map(an=>`<button class="primary" data-an="${esc2(an)}">🟦 Als <b>${esc2(an)}</b> weiterbauen${exT(an,pl)}</button>`).join('')}<button class="${near.length?'':'primary'}" data-an="${nw}">🆕 Neue Autobahn <b>${nw}</b></button></div>
 <div class="lbl">… oder als Bundesstraße (günstiger, max. 150 km, halbe Maut)</div><div class="col">${bOk?nearB.map(an=>`<button data-an="${esc2(an)}">🟨 Als <b>${esc2(an)}</b> weiterbauen${exT(an,plB)}</button>`).join('')+`<button data-an="${nb}">🆕 Neue Bundesstraße <b>${nb}</b></button>`:'<p class="note">📏 Für eine Bundesstraße ist die Strecke zu lang (über 150 km).</p>'}<button data-x="1">Abbrechen</button></div>
 <p class="note">Wählst du eine vorhandene Nummer, wird die Strecke ein Teil davon – z. B. die A1 von Regensburg über München bis Ergoldsbach. Die neue Strecke bekommt dann sofort alle Ausbauten dieser Autobahn (Spuren, Maut, Ausstattung).</p>`,s=>{s.querySelectorAll('[data-an]').forEach(x=>x.onclick=()=>{closeSheet();doOp({a:'build',x:a,y:b,an:x.dataset.an});});s.querySelector('[data-x]').onclick=()=>closeSheet();});}
