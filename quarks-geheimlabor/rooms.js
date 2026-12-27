/* Räume 4 bis 13: Laser-Labor, Archiv, Lager, Schaltzentrale, Reaktor und das Tiefenlabor (Rangierhalle, Kugelkammer, Springersaal, Lichterraum, Tresorhalle). scene.js ruft das hier auf und baut die Teile mit ein. */
/* Rangier-Rätsel in Raum 9: je Container [senkrecht?, Länge, feste Reihe oder Spalte, Startfeld]. Der erste ist der goldene. */
window.QRANG=[[0,2,2,0],[1,2,3,0],[1,2,3,4],[0,3,5,0],[0,2,3,0],[1,3,5,3],[1,2,0,0],[1,2,4,1],[0,2,0,4],[1,2,2,2],[0,2,1,1],[0,3,4,0],[0,2,3,3]];
window.moreRooms=c=>{
const {T,PI,H,F,M,SE,w1,w2,w3,steel,dark,brass,copper,rubber,red,cream,glass,scr,paint,ct,blot,grain,box,cyl,sph,tube,grp,mesh,prop,hit,hits,numT,crys,view,PEN,RB,free}=c;
const FO={},REC=[],CIR=[],api={},doors=[],seals={},ticks=[],syncs=[],keys=['t4','t5','t6','t7','ende','q4','hn','lg','t9','t10','t11','t12','ziel'];
const basic=(r,g,b)=>new T.MeshBasicMaterial({color:new T.Color(r,g,b)});
const uvp=(g,ox,oy)=>{const u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,q.getX(i)+ox+4,q.getY(i)+oy+4);return g};
/* Raumhülle. Öffnungen je Wand in Wandkoordinaten: [Mitte, Breite, Höhe, rund?] */
const shell=(n,wm,fm,cm,op)=>{const b=RB[n],cx=(b[0]+b[1])/2,cz=(b[2]+b[3])/2,G=grp(cx,0,cz);G.userData.room=n;
 const f=mesh(uvp(new T.PlaneGeometry(6,5.6),n,n*.7),fm,0,0,0,G);f.rotation.x=-PI/2;const ce=mesh(uvp(new T.PlaneGeometry(6,5.6),n*1.3,1),cm,0,H,0,G);ce.rotation.x=PI/2;
 const W={N:grp(0,0,-2.8,G),S:grp(0,0,2.8,G,PI),W:grp(-3,0,0,G,PI/2),E:grp(3,0,0,G,-PI/2)};
 for(const k in W){const L=k==='N'||k==='S'?6:5.6,o=(op[k]||[]).slice().sort((a,b)=>a[0]-b[0]);let x=-L/2;
  if(o[0]&&o[0][3]){const sh=new T.Shape();sh.moveTo(-L/2,0);sh.lineTo(L/2,0);sh.lineTo(L/2,H);sh.lineTo(-L/2,H);sh.lineTo(-L/2,0);const ho=new T.Path();ho.absarc(o[0][0],1.3,1,0,PI*2,true);sh.holes.push(ho);mesh(uvp(new T.ShapeGeometry(sh,48),n,0),wm,0,0,0,W[k]);continue}
  for(const [c0,w,h] of o){const l=c0-w/2-x;if(l>.01)mesh(uvp(new T.PlaneGeometry(l,H),x+l/2+n,H/2),wm,x+l/2,H/2,0,W[k]);mesh(uvp(new T.PlaneGeometry(w,H-h),c0+n,h+(H-h)/2),wm,c0,h+(H-h)/2,0,W[k]);x=c0+w/2;if(l>.3)box(W[k],dark,l,.1,.03,c0-w/2-l/2,.05,.015,.006)}
  const l=L/2-x;mesh(uvp(new T.PlaneGeometry(l,H),x+l/2+n,H/2),wm,x+l/2,H/2,0,W[k]);box(W[k],dark,l,.1,.03,x+l/2,.05,.015,.006)}
 for(const sx of [-2.93,2.93])for(const sz of [-2.73,2.73])box(G,dark,.14,H,.14,sx,H/2,sz,.012);
 return {G,W,P:(x,y,z)=>[cx+x,y,cz+z],cx,cz}};
/* Türrahmen; voll = mit Laibung in der Mauer */
const frame=(g,c0,full,w=1,h=2.14)=>{for(const s of [-1,1]){if(full)box(g,dark,.09,h+.06,.3,c0+s*(w/2+.005),(h+.06)/2,-.12,.01);box(g,steel,.1,h+.12,.04,c0+s*(w/2+.05),(h+.12)/2,.02,.01)}if(full){box(g,dark,w+.1,.1,.3,c0,h+.04,-.12,.01);box(g,dark,w-.02,.02,.3,c0,.006,-.12,.004)}box(g,steel,w+.3,.12,.04,c0,h+.1,.02,.01)};
/* Schiebetor aus Stahl, fährt nach oben in die Mauer */
const slabM=M({map:paint('#5d6c72'),metalness:.65,roughness:.42,roughnessMap:scr}),warn=M({map:ct(256,64,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.fillStyle='#17191a';for(let x=-64;x<w;x+=64){g.beginPath();g.moveTo(x,h);g.lineTo(x+32,h);g.lineTo(x+96,0);g.lineTo(x+64,0);g.fill()}}),roughness:.55});
const slab=(g,key,c0,w=1,h=2.14)=>{const p=grp(c0,0,-.12,g);p.userData.dyn=1;box(p,slabM,w-.1,h,.05,0,h/2,0,.006);const n=Math.round(h/.43);for(let i=0;i<n;i++)box(p,dark,w-.1,.03,.07,0,.22+i*(h-.3)/(n-1||1),0,.004);box(p,warn,w-.1,.09,.06,0,.06,0,.004,1);doors.push([p,key,h+.12]);return p};
const seal=(g,c0,t,key,y=2.62)=>{const o=mesh(new T.PlaneGeometry(.56,.35),numT(t),c0,y,.035,g);o.visible=false;seals[key]=o};
const led=(G,x,z,w=1.2,d=.3,col=[9,9.6,10.5])=>{box(G,dark,w+.08,.05,d+.08,x,H-.025,z,.008);mesh(new T.PlaneGeometry(w,d),basic(...col),x,H-.052,z,G).rotation.x=PI/2};
const sign=(p,w,h,x,y,tex,fr=w2,ro=.7)=>{const o=grp(x,y,0,p);if(fr)box(o,fr,w+.06,h+.06,.025,0,0,.012,.006);mesh(new T.PlaneGeometry(w,h),M({map:tex,roughness:ro}),0,0,.027,o);return o};
const at=(G,id,x,y,z,r=0,s=1)=>{const g=prop(id,x,y,z,r,s);G.add(g);return g};
const screen=(w,h,fn)=>{const t=ct(w,h,fn,0);return [new T.MeshBasicMaterial({map:t,color:new T.Color(1.5,1.5,1.5)}),t]};
const FT='800 %px Nunito,Arial,"Segoe UI Symbol","DejaVu Sans"',font=(g,px)=>g.font=FT.replace('%',px);
const hitO=(flag,...a)=>{hit(...a);hits[hits.length-1].userData.open=flag};

/* ---------- Raum 4: Laser-Labor ---------- */
{const wm=F('plaster',[1.5,1.78,1.95],2,0,SE.plaster[3]),fm=F('tiles',[.8,.82,.86],2,0,1,.5),cm=F('concrete',[1.3,1.3,1.3],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(4,wm,fm,cm,{W:[[0,2,2.3,1]],E:[[1.5,1,2.14]]});frame(W.E,1.5,1);slab(W.E,'t4',1.5);seal(W.E,1.5,'▲ 6','t4');hitO('t4','t4',W.E,1.1,2.2,.3,1.5,1.1,0);FO.t4=[P(2.95,1.15,1.5),[-1,.05,0],1.3,2.4];
 mesh(new T.TorusGeometry(1.07,.075,16,72),steel,0,1.3,.02,W.W).scale.z=.6;box(G,M({color:'#5a6468',metalness:.8,roughness:.45,roughnessMap:scr}),.42,.27,1.4,-2.79,.135,0,.012);
 led(G,-1.5,-.2);led(G,1.5,-.2);
 /* Optischer Tisch mit 6x6 Feldern */
 const g=grp(0,0,-.9,G),CS=.24,X0=i=>(i%6-2.5)*CS,Z0=i=>((i/6|0)-2.5)*CS;
 const top=ct(1024,1024,(q,w)=>{q.fillStyle='#262b30';q.fillRect(0,0,w,w);const o=w*(1-1.44/1.74)/2,s=w*CS/1.74;q.fillStyle='#0b0d0f';for(let y=14;y<w;y+=28.4)for(let x=14;x<w;x+=28.4){q.beginPath();q.arc(x,y,3.2,0,7);q.fill()}q.strokeStyle='#9fb4bf';q.lineWidth=3;for(let i=0;i<=6;i++){q.beginPath();q.moveTo(o+i*s,o);q.lineTo(o+i*s,w-o);q.moveTo(o,o+i*s);q.lineTo(w-o,o+i*s);q.stroke()}grain(q,w,w,9000,.05)},0);
 box(g,M({color:'#3a4046',metalness:.6,roughness:.5,roughnessMap:scr}),1.78,.08,1.78,0,.76,0,.012);const tp=mesh(new T.PlaneGeometry(1.74,1.74),M({map:top,metalness:.35,roughness:.55}),0,.8012,0,g);tp.rotation.x=-PI/2;
 for(const sx of [-.76,.76])for(const sz of [-.76,.76])cyl(g,steel,.045,.045,.72,sx,.36,sz,20);box(g,dark,1.6,.05,1.6,0,.2,0,.01);
 {const e=grp(-1.02,.9,Z0(12),g);box(e,red,.28,.13,.14,0,0,0,.02);cyl(e,brass,.028,.034,.08,.17,0,0,24).rotation.z=PI/2;box(e,dark,.1,.1,.1,-.04,-.1,0,.01);tube(g,rubber,[[-1.14,.86,Z0(12)],[-1.2,.5,Z0(12)+.05],[-1.16,.05,Z0(12)+.2],[-1.6,.02,Z0(12)+.5]],.012,24);
  api.lens=mesh(new T.TorusGeometry(.04,.009,10,28),free({color:'#d3a34c',metalness:1,roughness:.2},4),.225,0,0,e);api.lens.rotation.y=PI/2;const l=mesh(new T.CylinderGeometry(.036,.036,.006,24),free({color:'#bfe9ff',roughness:.03,transparent:true,opacity:.55,clearcoat:1},4),0,0,0,api.lens);l.rotation.x=PI/2}
 const sens=basic(.25,.03,.02);{const e=grp(1.02,.9,Z0(24),g);box(e,dark,.24,.16,.16,0,0,0,.02);cyl(e,steel,.035,.035,.05,-.13,0,0,24).rotation.z=PI/2;sph(e,sens,.03,0,.1,0)}
 for(const k of [24,19,11,13,34,5])box(g,dark,.19,.15,.19,X0(k),.875,Z0(k),.014);
 const cr=[29,1,32].map(k=>{const o=crys(g,'#35e0ff',1.05,4);o.position.set(X0(k),.92,Z0(k));return o}),mm=free({color:'#e4eef2',metalness:1,roughness:.04},4),mb=free({color:'#262c30',metalness:.6,roughness:.5},4);
 const mi=[0,1,2,3,4,5].map(()=>{const o=grp(0,.8,0,g);box(o,mm,.26,.15,.012,0,.095,0,.002);box(o,mb,.12,.02,.07,0,.01,0,.004);o.visible=false;return o}),bm=basic(14,.5,.3),be=Array.from({length:20},()=>{const o=mesh(new T.BoxGeometry(1,.012,.012),bm,0,.92,0,g);o.visible=false;return o});
 for(let i=0;i<36;i++)hit(i,g,CS,.2,CS,X0(i),.9,Z0(i),'lz');hit('laser',g,2.3,1.2,2,0,.6,0);FO.laser=[P(0,.82,-.9),[0,1,.55],1.95,1.95];
 let lit=[0,0,0];api.laser=st=>{be.forEach((o,i)=>{const s=st&&st.seg[i];o.visible=!!s;if(s){const a=(s[0]-2.5)*CS,b=(s[1]-2.5)*CS,e=(s[2]-2.5)*CS,d=(s[3]-2.5)*CS;o.position.set((a+e)/2,.92,(b+d)/2);o.scale.x=Math.max(.001,Math.hypot(e-a,d-b));o.rotation.y=Math.abs(d-b)>Math.abs(e-a)?PI/2:0}});mi.forEach((o,i)=>{const m=st&&st.mir[i];o.visible=!!m;if(m){o.position.set(X0(m[0]),.8,Z0(m[0]));o.rotation.y=m[1]==='/'?PI/4:-PI/4}});lit=st?st.lit:[0,0,0];sens.color.setRGB(...(st&&st.hit?[.6,9,1.5]:[.25,.03,.02]))};
 ticks.push(t=>cr.forEach((k,i)=>k.m.emissiveIntensity=lit[i]?1.9+Math.sin(t*5+i)*.3:.16));
 /* Zahlenschrank mit Zauberquadrat */
 {const q=grp(1.3,1.45,0,W.S),bd=M({map:paint('#34506a'),metalness:.5,roughness:.45,roughnessMap:scr});box(q,bd,.84,.84,.2,0,0,.1,.016);box(q,dark,.74,.74,.02,0,0,.19,.004);const p=grp(-.4,0,.215,q);p.userData.dyn=1;box(p,bd,.8,.8,.03,.4,0,0,.01);cyl(p,brass,.03,.03,.04,.72,0,.03,20).rotation.x=PI/2;
  let qv=[2,9,0,0,0,0,0,0,0];const [dm,dt]=screen(384,384,(g,w)=>{g.fillStyle='#04100e';g.fillRect(0,0,w,w);g.strokeStyle='#2c6f60';g.lineWidth=5;g.textAlign='center';g.textBaseline='middle';font(g,84);for(let i=0;i<9;i++){const x=(i%3)*128,y=(i/3|0)*128;g.strokeRect(x+6,y+6,116,116);g.fillStyle=i<2?'#ffd23f':'#63f0c4';g.fillText(qv[i]||'',x+64,y+70)}});mesh(new T.PlaneGeometry(.6,.6),dm,.4,0,.017,p);
  api.quad=v=>{qv=v;dt.redraw()};const ln=grp(0,-.2,.12,q);mesh(new T.TorusGeometry(.07,.014,12,32),free({color:'#d3a34c',metalness:1,roughness:.2},4),0,0,0,ln);mesh(new T.CylinderGeometry(.064,.064,.012,32),free({color:'#bfe9ff',roughness:.03,transparent:true,opacity:.6,clearcoat:1},4),0,0,0,ln).rotation.x=PI/2;
  hit('quad',q,.95,.95,.45,0,0,.2);FO.quad=[P(-1.3,1.45,2.62),[0,.02,-1],1.1,1.05];ticks.push((t,A)=>p.rotation.y=-A.q4[0]*1.9);syncs.push(f=>{ln.visible=!!f.q4&&!f.li;api.lens.visible=!!f.ls;if(f.q4)api.quad([2,9,4,7,5,3,6,1,8])})}
 /* Einrichtung */
 at(G,'x.table',2.25,0,-2.38);at(G,'x.micro',2.0,.8,-2.36,.5);at(G,'x.books',2.62,.8,-2.44,.3);at(G,'stool.bar-metal',2.05,0,-1.62,.5,.8);at(G,'shelf.steel-frame',-2.3,0,-2.5);at(G,'x.toolbox',-2.3,.58,-2.5,.2);at(G,'x.carton',-2.32,1.09,-2.5,PI/2,.8);at(G,'x.jug',-2.3,.06,-2.5,.6);at(G,'x.exting',2.78,0,.55,-PI/2);at(G,'plant.floor-02',-2.45,0,2.25,1);
 sign(W.N,.95,.62,.5,1.75,ct(640,420,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.strokeStyle='#17191a';g.lineWidth=12;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#17191a';g.textAlign='center';font(g,70);g.fillText('VORSICHT',w/2,110);font(g,96);g.fillText('LASER',w/2,215);font(g,34);g.fillText('Spiegel lenken den Strahl',w/2,300);g.fillText('um die Ecke.',w/2,345)},0),dark);
 sign(W.S,.7,.5,-1.1,1.7,ct(560,400,(g,w,h)=>{g.fillStyle='#e9e2cf';g.fillRect(0,0,w,h);blot(g,w,h,12,'150,110,60',.16);g.fillStyle='#22282b';g.textAlign='center';font(g,44);g.fillText('Zauberquadrat',w/2,70);font(g,30);g.fillText('Zahlen 1 bis 9, jede nur einmal.',w/2,150);g.fillText('Jede Reihe, jede Spalte und',w/2,210);g.fillText('beide Schrägen ergeben 15.',w/2,255);font(g,60);g.fillText('= 15',w/2,350)},0),w2);
 REC.push([cx-.98,cx+.98,cz-1.88,cz+.08],[cx+1.65,cx+2.85,cz-2.8,cz-2],[cx-2.65,cx-1.95,cz-2.8,cz-2.2]);CIR.push([cx+2.05,cz-1.62,.2],[cx-2.45,cz+2.25,.3],[cx+2.78,cz+.55,.17])}

/* ---------- Raum 5: Archiv ---------- */
{const wm=F('brick',SE.brick[0],SE.brick[1],0,SE.brick[3]),fm=F('parquet',SE.parquet[0],SE.parquet[1],0,SE.parquet[3],.5),cm=F('ceil',SE.ceil[0],SE.ceil[1],SE.ceil[2],1);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(5,wm,fm,cm,{W:[[-1.5,1,2.14]],N:[[1.22,1,2.14]]});frame(W.W,-1.5,0);frame(W.N,1.22,1);slab(W.N,'t5',1.22);seal(W.N,1.22,'● 2','t5');hitO('t5','t5',W.N,1.1,2.2,.3,1.22,1.1,0);FO.t5=[P(1.22,1.15,-2.75),[0,.05,1],1.3,2.4];
 for(const z of [-1.8,0,1.8])box(G,w2,6,.18,.18,0,H-.09,z,.015,1);
 const bulb=basic(26,17,8.5);for(const x of [-1.2,1.4]){at(G,'light.pendant-industrial',x,2.1,.2,x,.808);PEN.push([sph(G,bulb,.045,x,2.23,.2),x,.2])}
 /* Turm mit fünf Scheiben */
 {const g=grp(-1.3,0,-2.4,G);box(g,w2,1.2,.74,.5,0,.37,0,.02,1);box(g,w1,1.32,.04,.6,0,.76,0,.012,1);const dr=grp(0,.52,.22,g);dr.userData.dyn=1;box(dr,w1,.5,.16,.03,0,0,.02,.008,1);sph(dr,brass,.02,0,0,.05);box(dr,w2,.46,.02,.3,0,-.07,-.14,.004,1);
  const sb=grp(0,-.045,-.12,dr);cyl(sb,free({color:'#d9b25a',metalness:.9,roughness:.3},5),.1,.1,.012,0,0,0,40);cyl(sb,free({color:'#f1ead6',roughness:.6},5),.07,.07,.014,0,.003,0,40);
  for(let i=0;i<3;i++){cyl(g,brass,.012,.012,.32,(i-1)*.4,.94,0,16);cyl(g,dark,.17,.18,.02,(i-1)*.4,.79,0,40);hit(i,g,.38,.6,.5,(i-1)*.4,1.05,0,'hn')}
  const ds=['#e2483a','#f0a02c','#f2d43a','#48b45a','#3d8fe0'].map((cl,i)=>{const o=mesh(new T.CylinderGeometry(.075+i*.02,.075+i*.02,.044,40),free({color:cl,roughness:.35,clearcoat:.6,emissive:cl,emissiveIntensity:.12},5),0,0,0,g);return o});
  api.hanoi=st=>st.forEach((p,k)=>p.forEach((d,l)=>ds[d].position.set((k-1)*.4,.822+l*.046,0)));api.hanoi([[4,3,2,1,0],[],[]]);
  hit('hanoi',g,1.4,1.4,.7,0,.75,0);FO.hanoi=[P(-1.3,.98,-2.4),[0,.42,1],1.45,.95];ticks.push((t,A)=>dr.position.z=.22+A.hn[0]*.24);syncs.push(f=>{sb.visible=!!f.hn&&!f.sb;if(f.hn)api.hanoi([[],[],[4,3,2,1,0]])});REC.push([cx-1.98,cx-.62,cz-2.8,cz-2.08])}
 /* Vier Schränke */
 {const lm=M({map:paint('#6f8078'),metalness:.55,roughness:.5,roughnessMap:scr}),dl=[],coat=['#d8362c','#2f7fe0','#3fae4a','#f2c832'];
  for(let i=0;i<4;i++){const g=grp(-1.4+i*.65,0,0,W.E);box(g,lm,.6,1.92,.03,0,.96,.015,.006);for(const s of [-1,1])box(g,lm,.03,1.92,.42,s*.285,.96,.22,.006);box(g,lm,.6,.03,.42,0,1.905,.22,.006);box(g,lm,.6,.05,.42,0,.025,.22,.006);
   const p=grp(-.29,.96,.44,g);p.userData.dyn=1;box(p,lm,.58,1.86,.025,.29,0,0,.006);for(let k=0;k<4;k++)box(p,dark,.36,.012,.03,.29,.62+k*.05,.005,.002);box(p,steel,.03,.14,.03,.52,0,.02,.006);
   mesh(new T.PlaneGeometry(.2,.2),M({map:ct(128,128,(q,w)=>{q.fillStyle='#f1ead6';q.fillRect(0,0,w,w);q.fillStyle='#20242a';q.textAlign='center';q.textBaseline='middle';font(q,100);q.fillText(i+1,w/2,70)},0),roughness:.5}),.29,.35,.014,p);dl.push(p);
   const cm2=free({color:coat[i],roughness:.8,emissive:coat[i],emissiveIntensity:.25},5);box(g,cm2,.38,.8,.1,0,1.2,.2,.04);box(g,cm2,.1,.5,.09,-.2,1.3,.2,.03);box(g,cm2,.1,.5,.09,.2,1.3,.2,.03);if(i===3)mesh(new T.PlaneGeometry(.3,.19),numT('7'),0,.45,.25,g)}
  hit('logik',W.E,2.7,2,.6,-.42,1,.3);FO.logik=[P(2.6,1.05,-.42),[-1,.06,0],2.85,2.1];ticks.push((t,A)=>dl.forEach(p=>p.rotation.y=-A.lg[0]*1.7));REC.push([cx+2.5,cx+3,cz-1.75,cz+.9])}
 /* Rechner */
 {const g=grp(.9,0,2.42,G,PI);{const q=prop('x.table',0,0,0);g.add(q)}box(g,cream,.52,.42,.42,0,1.02,-.05,.03,0,3);box(g,dark,.44,.34,.01,0,1.03,.162,.01);box(g,cream,.5,.03,.18,0,.815,.24,.008);
  let tx=['GEHEIMTEXT:','R V T L A','','PASSWORT?'];const [sm,st]=screen(512,400,(q,w,h)=>{q.fillStyle='#03130c';q.fillRect(0,0,w,h);q.fillStyle='#5dff9a';q.textAlign='center';tx.forEach((s,i)=>{font(q,i===1?82:50);q.fillText(s,w/2,90+i*92)})});mesh(new T.PlaneGeometry(.42,.32),sm,0,1.03,.168,g);
  api.term=l=>{tx=l;st.redraw()};hit('term',g,1.2,1.2,.9,0,1.0,0);FO.term=[P(.9,1.03,2.3),[0,.1,-1],.95,.75];syncs.push(f=>{if(f.t5)api.term(['ZUGANG FREI','','KOMET','✔'])});REC.push([cx+.3,cx+1.5,cz+2,cz+2.8]);at(G,'stool.bar-metal',.9,0,1.5,0,.75);CIR.push([cx+.9,cz+1.5,.2])}
 /* Hinweise: Pinnwand, Buch, Notiz */
 const paper=(w,h,lines,head)=>ct(w,h,(g,W2,H2)=>{g.fillStyle='#ece2c6';g.fillRect(0,0,W2,H2);blot(g,W2,H2,10,'150,110,60',.15);g.fillStyle='#2a2f38';g.textAlign='left';font(g,30);g.fillText(head,24,50);font(g,22);lines.forEach((s,i)=>g.fillText(s,24,96+i*34))},0);
 {const o=grp(1.5,1.6,0,W.S);box(o,w2,.98,.74,.03,0,0,.015,.008,1);mesh(new T.PlaneGeometry(.92,.68),M({map:ct(256,256,(g,w)=>{g.fillStyle='#a9783f';g.fillRect(0,0,w,w);grain(g,w,w,9000,.16)}),roughness:.95}),0,0,.031,o);for(const [x,y,r] of [[-.24,.1,.06],[.2,.12,-.05],[-.02,-.16,.03]]){const n=mesh(new T.PlaneGeometry(.34,.24),M({map:paper(340,240,['~~~~~ ~~~ ~~~~','~~~ ~~~~~ ~~','~~~~ ~~ ~~~~~'],'Notiz'),roughness:.9}),x,y,.034,o);n.rotation.z=r;sph(o,red,.012,x,y+.1,.04)}hit('c1',W.S,1.05,.85,.2,1.5,1.6,.06);FO.c1=[P(-1.5,1.6,2.75),[0,0,-1],1.05,.85]}
 {at(G,'chair.arm-classic',-2.35,0,-.75,PI/2+.25);at(G,'table.side-tall',-2.5,0,-1.7,0,.95);const b=grp(-2.5,.722,-1.7,G,.5);box(b,red,.3,.02,.22,0,.01,0,.006);box(b,cream,.14,.02,.2,-.072,.028,0,.006);box(b,cream,.14,.02,.2,.072,.028,0,.006);hit('c2',G,.55,.5,.55,-2.5,.9,-1.7);FO.c2=[P(-2.5,.74,-1.7),[.55,1,.45],.6,.5];CIR.push([cx-2.35,cz-.75,.42],[cx-2.5,cz-1.7,.22])}
 {sign(W.N,.5,.62,2.38,1.6,paper(400,496,['~~~ ~~~~ ~~','~~~~~ ~~~','~~ ~~~~~ ~~~','~~~~ ~~~'],'Merkzettel'),w1);hit('c3',W.N,.7,.8,.2,2.38,1.6,.06);FO.c3=[P(2.38,1.6,-2.75),[0,0,1],.7,.8]}
 at(G,'shelf.steel-frame',-2.65,0,-2.5);at(G,'x.books',-2.75,.58,-2.5,.2);at(G,'x.books',-2.55,1.09,-2.5,-.3);at(G,'decor.vase-brass',-2.7,1.6,-2.5,0,.6);at(G,'shelf.steel-frame',-.3,0,2.52,PI);at(G,'x.books',-.2,1.09,2.52,PI);at(G,'x.books',-.42,.58,2.52,PI+.2);at(G,'decor.vase-ceramic',-.3,1.6,2.52,0,.8);at(G,'plant.floor-tall',2.55,0,2.35,1);at(G,'x.suitcase',-2.55,0,.35,PI/2-.2);
 REC.push([cx-3,cx-2.3,cz-2.8,cz-2.2],[cx-.65,cx+.05,cz+2.2,cz+2.8]);CIR.push([cx+2.55,cz+2.35,.3])}

/* ---------- Raum 6: Lager mit Schiebe-Roboter ---------- */
{const wm=F('concrete',[1.15,1.15,1.12],2.6,0,.8),fm=F('concrete',[.62,.62,.6],3.1,1,.7,.7),cm=F('concrete',[.9,.9,.9],2.4,0,.5);
 const {G,W,P,cx,cz}=shell(6,wm,fm,cm,{S:[[-1.22,1,2.14]],W:[[1.36,1,2.14]]});frame(W.S,-1.22,0);frame(W.W,1.36,1);slab(W.W,'t6',1.36);seal(W.W,1.36,'■ 9','t6');hitO('t6','t6',W.W,1.1,2.2,.3,1.36,1.1,0);FO.t6=[P(-2.95,1.15,-1.36),[1,.05,0],1.3,2.4];
 led(G,-1.3,.9,1.4,.16);led(G,1.2,-1.3,1.4,.16);for(let i=0;i<3;i++)box(G,dark,.16,.2,5.6,-2+i*2,H-.1,0,.012);
 /* Spielfeld 7 x 6 */
 const CS=.44,X0=x=>-.08+x*CS,Z0=y=>-2.48+y*CS,WL=[6,11,12,14,16,21,28],GO=[13,31,39];
 {const t=ct(1024,878,(g,w,h)=>{g.fillStyle='#3d5a50';g.fillRect(0,0,w,h);blot(g,w,h,40,'0,0,0',.12);blot(g,w,h,20,'255,255,255',.06);const s=w/7;g.strokeStyle='rgba(235,240,230,.55)';g.lineWidth=4;for(let i=0;i<=7;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s,h);g.stroke()}for(let i=0;i<=6;i++){g.beginPath();g.moveTo(0,i*s);g.lineTo(w,i*s);g.stroke()}for(const k of GO){const x=k%7*s,y=(k/7|0)*s;g.fillStyle='#f2c21a';g.fillRect(x+14,y+14,s-28,s-28);g.fillStyle='#17191a';g.textAlign='center';g.textBaseline='middle';font(g,84);g.fillText('Z',x+s/2,y+s/2+6)}grain(g,w,h,12000,.06)},0);
  const f=mesh(new T.PlaneGeometry(7*CS,6*CS),M({map:t,roughness:.6}),X0(3),.004,Z0(2.5),G);f.rotation.x=-PI/2;
  box(G,warn,7*CS+.12,.1,.06,X0(3),.05,Z0(5.5)+.03,.006,1);box(G,warn,.06,.1,6*CS,X0(-.5)-.03,.05,Z0(2.5),.006);box(G,warn,7*CS+.12,.1,.06,X0(3),.05,Z0(-.5)-.03,.006,1);box(G,warn,.06,.1,6*CS,X0(6.5)+.03,.05,Z0(2.5),.006);
  for(const k of WL){box(G,w1,.41,.41,.41,X0(k%7),.205,Z0(k/7|0),.014,k%2);box(G,dark,.425,.03,.425,X0(k%7),.36,Z0(k/7|0),.006)}}
 const bx=[0,1,2].map(()=>{const o=grp(0,0,0,G),m=free({color:'#2f7fe0',roughness:.45,clearcoat:.4,emissive:'#143a70',emissiveIntensity:.5},6);box(o,m,.36,.3,.36,0,.15,0,.03,0,3);box(o,free({color:'#4f9df2',roughness:.4,emissive:'#1b4f96',emissiveIntensity:.5},6),.38,.04,.38,0,.3,0,.01);box(o,free({color:'#eef4ff',roughness:.5,emissive:'#8090a0',emissiveIntensity:.4},6),.13,.012,.13,0,.325,0);return o});
 const rb=grp(0,0,0,G);{const y=free({color:'#f2b61a',roughness:.4,clearcoat:.5,emissive:'#6b4a00',emissiveIntensity:.45},6),k=free({color:'#1c2022',roughness:.6},6);box(rb,y,.3,.14,.32,0,.13,0,.04,0,3);box(rb,k,.34,.08,.1,0,.05,.1,.02);box(rb,k,.34,.08,.1,0,.05,-.1,.02);cyl(rb,k,.012,.012,.16,.08,.28,.06,10)}const eye=basic(.2,.02,.02);sph(rb,eye,.035,0,.2,-.1);sph(rb,eye,.014,.08,.37,.06);
 let sk={p:[1,2],b:[[1,1],[2,1],[1,3]]},skOn=0;api.soko=(st,on)=>{sk=st;skOn=on};const cons=grp(-.75,0,-.25,G,PI/2);box(cons,dark,.5,.86,.34,0,.43,0,.02);box(cons,M({color:'#40484c',metalness:.6,roughness:.45,roughnessMap:scr}),.56,.05,.42,0,.885,0,.012);
 const zc=grp(.17,.95,.05,cons);cyl(zc,free({color:'#1c2324',roughness:.3,clearcoat:1},6),.03,.03,.1,0,0,0,24);cyl(zc,free({color:'#51e08a',roughness:.2,emissive:'#2fd070',emissiveIntensity:1.2},6),.031,.031,.04,0,0,0,24);const beac=basic(.3,.12,.02);sph(cons,beac,.04,-.17,.95,-.08);cyl(cons,brass,.036,.04,.03,.17,.905,.05,24);
 hit('soko',cons,.7,1.3,.6,0,.65,0);hit('soko',G,7*CS,.5,6*CS,X0(3),.25,Z0(2.5));FO.soko=[P(X0(3),.05,Z0(2.5)),[0,1,.62],3.3,2.9];
 ticks.push((t,A,k)=>{bx.forEach((o,i)=>{o.position.x+=(X0(sk.b[i][0])-o.position.x)*k;o.position.z+=(Z0(sk.b[i][1])-o.position.z)*k});const tx=X0(sk.p[0]),tz=Z0(sk.p[1]),dx=tx-rb.position.x,dz=tz-rb.position.z;if(Math.hypot(dx,dz)>.02)rb.rotation.y=Math.atan2(-dx,-dz);rb.position.x+=dx*k;rb.position.z+=dz*k;const on=skOn?1:0;eye.color.setRGB(.2+on*.6,.02+on*7,.02+on*5);beac.color.setRGB(.3+on*8*(.5+.5*Math.sin(t*6)),.12+on*3*(.5+.5*Math.sin(t*6)),.02)});
 syncs.push(f=>{zc.visible=!!f.rb;skOn=!!f.rb;if(f.t6)sk={p:[5,2],b:[[6,1],[3,4],[4,5]]}});
 /* Prüfstand mit Waage und neun Zellen */
 {const g=grp(-1.6,0,2.42,G,PI);{const q=prop('x.table',0,0,0);g.add(q)}cyl(g,dark,.1,.12,.03,0,.815,0,32);cyl(g,brass,.014,.014,.42,0,1.02,0,16);const bm=grp(0,1.23,0,g);box(bm,brass,.72,.02,.03,0,0,0,.006);const pans=[-1,1].map(s=>{const p=grp(s*.34,0,0,bm);cyl(p,brass,.004,.004,.24,0,-.12,0,6);cyl(p,brass,.13,.11,.02,0,-.25,0,32);return p});bm.traverse(o=>{if(o.isMesh)o.material=free({color:'#d3a34c',metalness:1,roughness:.25},6)});
  box(g,w2,.5,.05,.1,0,.825,.24,.008,1);const cm1=free({color:'#1c2324',roughness:.3,clearcoat:1},6),cm3=free({color:'#d3a34c',metalness:1,roughness:.25},6);const ze=Array.from({length:9},(_,i)=>{const o=grp(0,0,0,g);cyl(o,cm1,.02,.02,.075,0,.0375,0,20);cyl(o,cm3,.0205,.0205,.02,0,.065,0,20);return o});
  let wg={L:[],R:[],t:0};api.wiege=st=>{wg=st};ticks.push((t,A,k)=>{bm.rotation.z+=(wg.t*.16-bm.rotation.z)*k;pans.forEach(p=>p.rotation.z=-bm.rotation.z);ze.forEach((o,i)=>{const l=wg.L.indexOf(i),r=wg.R.indexOf(i);if(l<0&&r<0)o.position.set(-.2+i*.05,.85,.24);else{const s=l>=0?-1:1,n=l>=0?l:r,a=bm.rotation.z;o.position.set(s*.34*Math.cos(a)+(n%3-1)*.045,1.23+s*.34*Math.sin(a)-.24,((n/3|0)-.5)*.045)}})});
  hit('wiege',g,1.3,1.2,.9,0,1.05,0);FO.wiege=[P(-1.6,1.04,2.42),[0,.3,-1],1.25,.8];REC.push([cx-2.2,cx-1,cz+2,cz+2.8])}
 at(G,'x.drum1',-2.6,0,-2.4,.4);at(G,'x.drum2',-2.0,0,-2.46,2.1);at(G,'x.crate2',-2.62,0,.75,.03);at(G,'x.crate1',-2.62,.46,.7,PI/2+.1);at(G,'x.carton',-2.6,0,1.75,.3);at(G,'x.jerry',-2.1,0,1.2,1.2);at(G,'shelf.steel-frame',2.72,0,1.25,-PI/2);at(G,'x.toolbox',2.72,.58,1.25,-PI/2+.2);at(G,'x.carton',2.72,1.09,1.3,-PI/2,.8);at(G,'x.jug',2.72,.06,1.2,2);at(G,'x.barrel1',2.5,0,2.3,.6,.9);at(G,'x.ubox',-.15,0,2.52,PI);{const t=at(G,'x.tyre',-2.9,-.01,-.3,PI/2);t.rotation.order='YXZ';t.rotation.x=-.2}
 sign(W.N,1.2,.42,-2,1.9,ct(800,280,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.fillStyle='#17191a';g.textAlign='center';font(g,76);g.fillText('LAGER 6',w/2,100);font(g,36);g.fillText('Der Roboter schiebt nur.',w/2,170);g.fillText('Ziehen kann er nicht!',w/2,220)},0),dark);
 REC.push([cx-.4,cx+2.86,cz-2.8,cz-.02],[cx-.95,cx-.4,cz-.55,cz+.05],[cx-3,cx-2.3,cz-2.8,cz-2.1],[cx-2.3,cx-1.7,cz-2.8,cz-2.2],[cx-3,cx-2.3,cz+.15,cz+2.05],[cx+2.4,cx+3,cz+.9,cz+2.8],[cx-.65,cx+.35,cz+2.25,cz+2.8]);CIR.push([cx-2.1,cz+1.2,.15])}

/* ---------- Raum 7: Schaltzentrale ---------- */
{const wm=F('plaster',[.8,1.02,.98],2,0,SE.plaster[3]),fm=F('tiles',[.36,.38,.42],2,0,1,.6),cm=F('concrete',[.55,.55,.58],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(7,wm,fm,cm,{E:[[-1.36,1,2.14]],W:[[-1.24,1,2.14]]});frame(W.E,-1.36,0);frame(W.W,-1.24,1);slab(W.W,'t7',-1.24);seal(W.W,-1.24,'◆ 4','t7');hitO('t7','t7',W.W,1.1,2.2,.3,-1.24,1.1,0);FO.t7=[P(-2.95,1.15,1.24),[1,.05,0],1.3,2.4];
 led(G,-1.3,.4,1,.25,[5,6.4,9]);led(G,1.4,.4,1,.25,[5,6.4,9]);box(G,dark,5.6,.06,.3,0,H-.2,-2.2,.01);for(let i=0;i<5;i++)box(G,steel,.03,.2,.03,-2.4+i*1.2,H-.1,-2.2,.004);
 /* Leitungstafel 6x6 */
 {const g=grp(-.4,1.5,0,W.N),CS=.23,NC=[[2.2,.35,.25],[.3,.9,2.6],[2.4,1.9,.2],[.3,2,.5],[1.7,.4,2.4]],EP={0:0,11:0,6:1,23:1,12:2,29:2,25:3,35:3,27:4,30:4};
  box(g,M({map:paint('#2c3438'),metalness:.5,roughness:.5,roughnessMap:scr}),1.62,1.62,.1,0,0,.05,.016,0,3);const ti=Array.from({length:36},(_,i)=>{const x=(i%6-2.5)*CS,y=(2.5-(i/6|0))*CS,m=basic(.05,.06,.07);mesh(new T.PlaneGeometry(CS-.03,CS-.03),m,x,y,.102,g);if(i in EP){mesh(new T.TorusGeometry(.07,.012,10,28),brass,x,y,.108,g);mesh(new T.CircleGeometry(.055,24),basic(...NC[EP[i]].map(v=>v*1.6)),x,y,.106,g)}hit(i,g,CS,CS,.12,x,y,.12,'nz');return m});
  api.netz=cells=>ti.forEach((m,i)=>{const k=cells?cells[i]:-1;m.color.setRGB(...(k<0?[.05,.06,.07]:NC[k]))});hit('netz',g,1.7,1.7,.3,0,0,.1);FO.netz=[P(-.4,1.5,-2.7),[0,0,1],1.75,1.75]}
 /* Rechenmaschine mit Kugeln */
 {const g=grp(.6,0,2.38,G,PI);box(g,M({map:paint('#3c4a52'),metalness:.5,roughness:.5,roughnessMap:scr}),1.5,.8,.62,0,.4,0,.02,0,3);box(g,dark,1.4,.5,.1,0,1.05,-.24,.014);box(g,w2,1.1,.03,.34,0,.815,.1,.008,1);for(const s of [-1,1])box(g,w2,.03,.05,.34,s*.55,.84,.1,.006);box(g,w2,1.1,.05,.03,0,.84,.27,.006,1);
  let nt=['RECHENMASCHINE','KEIN STROM',''];const [sm,st]=screen(640,220,(q,w,h)=>{q.fillStyle='#07101c';q.fillRect(0,0,w,h);q.fillStyle='#7fd0ff';q.textAlign='center';nt.forEach((s,i)=>{font(q,i?46:40);q.fillText(s,w/2,58+i*66)})});mesh(new T.PlaneGeometry(1.24,.42),sm,0,1.06,-.188,g);
  const bm=free({color:'#e0b050',metalness:1,roughness:.18},7),ba=Array.from({length:24},(_,i)=>mesh(new T.SphereGeometry(.034,20,14),bm,-.46+(i%12)*.084,.866,.04+(i/12|0)*.1,g));
  api.nim=(n,txt)=>{ba.forEach((b,i)=>b.visible=i<n);if(txt){nt=txt;st.redraw()}};hit('nim',g,1.6,1.4,.9,0,.8,0);FO.nim=[P(.6,.95,2.3),[0,.5,-1],1.5,1.05];REC.push([cx-.2,cx+1.4,cz+1.95,cz+2.8]);
  syncs.push(f=>{if(f.t7)api.nim(0,['RECHENMASCHINE','DU HAST GEWONNEN',':-('])})}
 /* Schränke mit Lämpchen, Pult mit Bildschirmen */
 for(let i=0;i<3;i++){const g=grp(.6+i*.68,0,0,W.W);box(g,dark,.62,2.02,.5,0,1.01,.25,.014);box(g,M({color:'#1b2226',metalness:.6,roughness:.4,roughnessMap:scr}),.54,1.86,.02,0,1.01,.505,.004);for(let k=0;k<10;k++)mesh(new T.PlaneGeometry(.03,.03),basic(...(((k*7+i*3)%4)?[.2,3.5,.8]:[4,1.6,.2])),-.2+(k%5)*.1,1.7-(k/5|0)*.5-i*.12,.518,g)}
 {at(G,'x.desk',2.5,0,1.35,-PI/2);for(const [z,k] of [[.8,0],[1.75,1]]){const g=grp(2.62,.79,z,G,-PI/2+(k?.18:-.18));box(g,dark,.5,.34,.05,0,.24,0,.012);box(g,dark,.12,.07,.12,0,.035,0,.01);const [m]=screen(256,160,(q,w,h)=>{q.fillStyle='#06141c';q.fillRect(0,0,w,h);q.strokeStyle=k?'#ffb84a':'#55e6a5';q.lineWidth=4;q.beginPath();for(let x=0;x<w;x+=8)q[x?'lineTo':'moveTo'](x,h/2+Math.sin(x*.07+k)*38*Math.sin(x*.021+1));q.stroke();q.strokeStyle='#28505c';q.lineWidth=1;for(let x=0;x<w;x+=32){q.beginPath();q.moveTo(x,0);q.lineTo(x,h);q.stroke()}});mesh(new T.PlaneGeometry(.45,.29),m,0,.24,.027,g)}at(G,'stool.bar-metal',1.75,0,1.3,1,.75);REC.push([cx+2,cx+3,cz+.3,cz+2.4]);CIR.push([cx+1.75,cz+1.3,.2])}
 sign(W.S,1.1,.7,1.9,1.65,ct(720,460,(g,w,h)=>{g.fillStyle='#13303a';g.fillRect(0,0,w,h);g.strokeStyle='#e9d9a6';g.lineWidth=8;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#fff3cf';g.textAlign='center';font(g,56);g.fillText('Leitungsplan',w/2,90);font(g,33);g.fillText('Verbinde die zwei Punkte',w/2,170);g.fillText('jeder Farbe.',w/2,214);g.fillText('Leitungen kreuzen sich nie.',w/2,290);g.fillText('Kein Feld darf leer bleiben!',w/2,366)},0),dark);
 tube(G,rubber,[[-2.2,.03,-2.6],[-1,.03,-2.5],[.4,.03,-2.62],[1.6,.03,-2.5],[2.7,.03,-2.6]],.02,40);at(G,'x.toolchest',2.55,0,-2.45,-.3);at(G,'x.exting',-2.8,0,2.45,PI/2);
 REC.push([cx-3,cx-2.45,cz-2.8,cz-.2],[cx+2.15,cx+3,cz-2.8,cz-2.15]);CIR.push([cx-2.8,cz+2.45,.17])}

/* ---------- Raum 8: Reaktor und Ausgang ---------- */
{const wm=F('stone',[.62,.74,.86],SE.stone[1],0,SE.stone[3]),fm=F('tiles',[.4,.44,.5],2,0,1,.45),cm=F('concrete',[.5,.52,.56],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(8,wm,fm,cm,{E:[[1.24,1,2.14]],N:[[0,2.4,2.4]]});frame(W.E,1.24,0);frame(W.N,0,1,2.4,2.4);slab(W.N,'ende',0,2.4,2.4);
 api.out=view.make('dawn',[0,0,-1],[1,0,0],{fog:[.98,.72,.58],sun:1,eye:[cx,1.62,cz-1],r:8,win:[cx,0],yg:0,glass:0,box:[[0,0,0],[1,1,1],[0,0,0]],ex:1.75,shift:0});mesh(new T.PlaneGeometry(2.7,2.7),api.out,0,1.3,-.27,W.N);
 led(G,1.3,-.9,1,.25,[6,7,9]);for(let i=0;i<3;i++)box(G,dark,.16,.2,5.6,-2+i*2,H-.1,0,.012);
 /* Reaktor */
 const core=basic(1,6,8);{const g=grp(-1.4,0,.9,G);cyl(g,dark,.74,.8,.26,0,.13,0,48);cyl(g,warn,.76,.76,.05,0,.27,0,48);cyl(g,steel,.5,.56,.1,0,.33,0,48);mesh(new T.CylinderGeometry(.42,.42,2.1,48,1,true),glass,0,1.42,0,g);cyl(g,core,.11,.11,2.08,0,1.42,0,24);for(let i=0;i<4;i++)mesh(new T.TorusGeometry(.43,.022,10,48),steel,0,.62+i*.55,0,g).rotation.x=PI/2;cyl(g,dark,.52,.46,.28,0,2.6,0,48);cyl(g,steel,.2,.2,.5,0,2.95,0,32);
  tube(G,copper,[[-1.4,3.05,.9],[-1.4,3.05,2.2],[-1.4,3.02,2.66],[.4,3.02,2.66],[2.8,3.02,2.66]],.045,40);tube(G,steel,[[-1.9,2.7,.9],[-2.5,2.7,.9],[-2.82,2.7,.6],[-2.82,2.7,-2.6]],.06,30);CIR.push([cx-1.4,cz+.9,.84])}
 ticks.push(t=>{const k=.8+.2*Math.sin(t*2.2)+.06*Math.sin(t*13);core.color.setRGB(1*k,6*k,8*k)});
 /* Kristallgitter */
 {const g=grp(-2.35,0,-1.3,G,PI/2),CS=.13;box(g,dark,.92,.76,.92,0,.38,0,.02);box(g,steel,1,.05,1,0,.785,0,.012);const tp=mesh(new T.PlaneGeometry(.8,.8),M({map:ct(512,512,(q,w)=>{const s=w/6.15,o=(w-6*s)/2;q.fillStyle='#161c22';q.fillRect(0,0,w,w);for(let i=0;i<36;i++){q.fillStyle=(i+(i/6|0))%2?'#27323c':'#1b232b';q.fillRect(o+(i%6)*s,o+(i/6|0)*s,s,s)}q.strokeStyle='#6fb6cf';q.lineWidth=4;q.strokeRect(o,o,6*s,6*s)},0),metalness:.3,roughness:.4}),0,.8115,0,g);tp.rotation.x=-PI/2;
  const X0=i=>(i%6-2.5)*CS,Z0=i=>((i/6|0)-2.5)*CS,fx=crys(g,'#ffb52e',.62,8);fx.position.set(X0(2),.87,Z0(2));const ks=Array.from({length:5},()=>{const o=crys(g,'#35e0ff',.62,8);o.visible=false;return o});
  for(let i=0;i<36;i++)hit(i,g,CS,.16,CS,X0(i),.86,Z0(i),'gi');api.gitter=(cells,bad)=>ks.forEach((o,i)=>{const k=cells[i];o.visible=k!==undefined;if(o.visible){o.position.set(X0(k),.87,Z0(k));const b=bad&&bad.includes(k);o.m.color.set(b?'#ff3a2a':'#35e0ff');o.m.emissive.set(b?'#ff3a2a':'#35e0ff')}});
  hit('gitter',g,1.05,1.2,1.05,0,.6,0);FO.gitter=[P(-2.35,.82,-1.3),[.55,1,0],.95,.95];REC.push([cx-2.9,cx-1.82,cz-1.82,cz-.78]);syncs.push(f=>{if(f.gt)api.gitter([11,13,22,24,33])});ticks.push(t=>{fx.m.emissiveIntensity=.7+Math.sin(t*2)*.2})}
 /* Code-Knacker */
 {const g=grp(-1,1.38,0,W.S);box(g,M({map:paint('#2e3a42'),metalness:.5,roughness:.5,roughnessMap:scr}),1,1.24,.14,0,0,.07,.02,0,3);let mmS=null;const CL=['#f0503c','#3d8fe0','#ffc928','#4fbf5a','#b06ae0','#f58a2c'];
  const [sm,st]=screen(480,600,(q,w,h)=>{q.fillStyle='#050d12';q.fillRect(0,0,w,h);q.textAlign='center';q.fillStyle='#7fd0ff';font(q,34);if(!mmS){q.fillText('CODE-KNACKER',w/2,70);font(q,26);q.fillText(mmS===0?'ENTSPERRT':'GESPERRT',w/2,120);return}q.fillText('CODE-KNACKER',w/2,48);mmS.forEach((r,i)=>{const y=96+i*62;r[0].forEach((k,j)=>{q.fillStyle=CL[k];q.beginPath();q.arc(70+j*62,y,22,0,7);q.fill()});q.fillStyle='#fff';font(q,30);q.textAlign='left';q.fillText('●'.repeat(r[1])+'○'.repeat(r[2])||'–',320,y+10);q.textAlign='center'})});
  mesh(new T.PlaneGeometry(.8,1),sm,0,.02,.142,g);api.mm=rows=>{mmS=rows;st.redraw()};hit('code',g,1.1,1.3,.3,0,0,.1);FO.code=[P(1,1.38,2.7),[0,0,-1],1.05,1.25];syncs.push(f=>{if(f.mm)api.mm(0)})}
 /* Tor und Tastenfeld */
 {const g=grp(1.62,1.35,0,W.N);box(g,dark,.34,.46,.06,0,0,.03,.012);const [m]=screen(256,340,(q,w,h)=>{q.fillStyle='#04100e';q.fillRect(0,0,w,h);q.fillStyle='#ffd23f';q.textAlign='center';q.textBaseline='middle';font(q,66);['◆','●','▲','■'].forEach((s,i)=>q.fillText(s,64+(i%2)*128,90+(i/2|0)*150))});mesh(new T.PlaneGeometry(.28,.37),m,0,0,.062,g);
  hitO('ende','tor',W.N,3.9,2.6,.3,.35,1.3,0);FO.tor=[P(.2,1.3,-2.75),[0,.03,1],3.4,2.7]}
 sign(W.S,.9,.5,1.4,1.75,ct(640,360,(g,w,h)=>{g.fillStyle='#f2c21a';g.fillRect(0,0,w,h);g.fillStyle='#17191a';g.textAlign='center';font(g,88);g.fillText('REAKTOR',w/2,130);font(g,34);g.fillText('Kristalle dürfen sich nie',w/2,220);g.fillText('gegenseitig sehen!',w/2,266)},0),dark).position.x=1.6;
 at(G,'x.drum1',2.6,0,-2.4,.4);at(G,'x.drum2',2.62,0,-1.78,2);at(G,'x.exting',2.8,0,.4,-PI/2);at(G,'x.toolchest',2.5,0,2.42,PI+.3);at(G,'x.jerry',-2.7,0,2.5,.5);
 REC.push([cx+2.3,cx+3,cz-2.8,cz-1.5],[cx+2.1,cx+3,cz+2.15,cz+2.8]);CIR.push([cx+2.8,cz+.4,.17])}

/* ====== Tiefenlabor: Räume 9 bis 13. Sie liegen weit weg von den anderen, man kommt mit dem Aufzug hin. ====== */
const RANG=window.QRANG,FARB=['#ffc928','#e04a3a','#2f7fe0','#3fae4a','#b05ad0','#f58a2c','#28b6b0','#d8dde0','#8a5a34','#e86aa0','#5c6f9c','#9bc53d','#c9a25a'];
api.RANG=RANG;
const tafel=(w,h,bg,fg,head,lines,px=42)=>ct(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);blot(g,W2,H2,12,'0,0,0',.1);g.strokeStyle=fg;g.lineWidth=7;g.strokeRect(11,11,W2-22,H2-22);g.fillStyle=fg;g.textAlign='center';font(g,px*1.75);g.fillText(head,W2/2,36+px*1.6);font(g,px);lines.forEach((s,i)=>g.fillText(s,W2/2,36+px*3.2+i*px*1.32))},0);

/* ---------- Raum 9: Rangierhalle ---------- */
{const wm=F('concrete',[1.32,1.28,1.2],2.6,0,.8),fm=F('concrete',[.6,.61,.64],3.1,1,.7,.7),cm=F('concrete',[.85,.85,.85],2.4,0,.5);
 const {G,W,P,cx,cz}=shell(9,wm,fm,cm,{E:[[1.4,1,2.14]]});frame(W.E,1.4,1);slab(W.E,'t9',1.4);seal(W.E,1.4,'★ 7','t9');hitO('t9','t9',W.E,1.1,2.2,.3,1.4,1.1,0);FO.t9=[P(2.95,1.45,1.4),[-1,.05,0],1.3,2.95];
 led(G,-1.4,.5,1.4,.16);led(G,1.4,-.9,1.4,.16);for(let i=0;i<3;i++)box(G,dark,.16,.2,5.6,-2+i*2,H-.1,0,.012);
 /* Aufzug, mit dem man gekommen ist */
 {const g=grp(0,0,0,W.W);frame(g,0,0,1.5,2.2);for(const s of [-1,1]){box(g,slabM,.73,2.18,.04,s*.37,1.09,.012,.004);box(g,dark,.03,2.18,.05,s*.012,1.09,.014,.004)}box(g,dark,1.5,.03,.3,0,.015,.15,.004);
  sign(g,.9,.26,0,2.5,ct(540,156,(q,w,h)=>{q.fillStyle='#17191a';q.fillRect(0,0,w,h);q.fillStyle='#ffd23f';q.textAlign='center';q.textBaseline='middle';font(q,84);q.fillText('▲ AUFZUG ▲',w/2,h/2+6)},0),dark);
  box(g,dark,.14,.26,.04,1.02,1.2,.02,.008);sph(g,basic(4,.5,.2),.022,1.02,1.26,.045);sph(g,basic(.3,.3,.3),.022,1.02,1.15,.045)}
 /* Rangiertisch mit 6 x 6 Feldern, der Ausgang ist rechts */
 const g=grp(0,0,-.35,G),CS=.22,X0=c=>(c-2.5)*CS,TS=1.72;
 box(g,M({color:'#3a4046',metalness:.6,roughness:.5,roughnessMap:scr}),TS+.04,.08,TS+.04,0,.76,0,.012);for(const sx of [-.74,.74])for(const sz of [-.74,.74])cyl(g,steel,.045,.045,.72,sx,.36,sz,20);box(g,dark,1.56,.05,1.56,0,.2,0,.01);
 {const t=ct(1024,1024,(q,w)=>{const o=w*(TS-6*CS)/2/TS,s=w*CS/TS;q.fillStyle='#2b3136';q.fillRect(0,0,w,w);blot(q,w,w,30,'0,0,0',.12);q.fillStyle='#3d464c';q.fillRect(o,o,6*s,6*s);q.strokeStyle='#8fa2ab';q.lineWidth=3;for(let i=0;i<=6;i++){q.beginPath();q.moveTo(o+i*s,o);q.lineTo(o+i*s,o+6*s);q.moveTo(o,o+i*s);q.lineTo(o+6*s,o+i*s);q.stroke()}
   q.fillStyle='#f2c21a';q.fillRect(o+6*s,o+2*s,w-o-6*s,s);q.fillStyle='#17191a';q.beginPath();const ax=o+6*s+10,ay=o+2.5*s;q.moveTo(ax,ay-34);q.lineTo(ax+62,ay);q.lineTo(ax,ay+34);q.fill();grain(q,w,w,9000,.05)},0);
  const tp=mesh(new T.PlaneGeometry(TS,TS),M({map:t,metalness:.3,roughness:.6}),0,.8012,0,g);tp.rotation.x=-PI/2}
 {const y=.826,e=6*CS/2+.025,L=6*CS+.1;box(g,steel,L,.05,.05,0,y,-e,.006,1);box(g,steel,L,.05,.05,0,y,e,.006,1);box(g,steel,.05,.05,6*CS,-e,y,0,.006);box(g,steel,.05,.05,2*CS,e,y,-2*CS,.006);box(g,steel,.05,.05,3*CS,e,y,1.5*CS,.006)}
 const bl=RANG.map(([v,l],i)=>{const o=grp(0,.802,0,g),c=FARB[i%FARB.length],m=free({color:c,roughness:i?.5:.22,metalness:i?0:1,clearcoat:i?.4:0,emissive:c,emissiveIntensity:.25},9),a=l*CS-.03,b=CS-.03;
   box(o,m,v?b:a,.11,v?a:b,0,.056,0,.018,0,2);const d=free({color:'#14181a',roughness:.6},9);for(let k=0;k<l*2-1;k++){const p=(k-(l*2-2)/2)*CS/2;box(o,d,v?b-.05:.012,.012,v?.012:b-.05,v?0:p,.114,v?p:0)}
   if(!i){const s=mesh(new T.CircleGeometry(.05,5),basic(6,4.4,1),0,.1215,0,o);s.rotation.x=-PI/2}return {o,m,v,l}});
 let ru=RANG.map(p=>p[3]),ruS=-1;api.rang=(st,sel)=>{ru=st;ruS=sel??-1};
 ticks.push((t,A,k)=>bl.forEach((b,i)=>{const c=X0(ru[i]+(b.l-1)/2),f=X0(RANG[i][2]),tx=b.v?f:c,tz=b.v?c:f;b.o.position.x+=(tx-b.o.position.x)*k;b.o.position.z+=(tz-b.o.position.z)*k;b.o.position.y=.802+(i===ruS?.012:0);b.m.emissiveIntensity=i===ruS?.85+.25*Math.sin(t*6):.25}));
 hit('rang',g,TS,.5,TS,0,.95,0);FO.rang=[P(0,.82,-.35),[0,1,.42],2.15,2.15];REC.push([cx-.93,cx+.93,cz-1.28,cz+.58]);
 sign(W.N,2.1,.92,0,2,tafel(960,420,'#f2c21a','#17191a','RANGIERHALLE 9',['Der goldene Container muss raus.','Alle fahren nur vor und zurück,','nie zur Seite!']),dark);
 sign(W.S,1.05,1.05,1.75,1.8,ct(420,420,(q,w)=>{q.fillStyle='#22282b';q.fillRect(0,0,w,w);q.fillStyle='#f2c21a';q.beginPath();q.arc(w/2,w/2,170,0,7);q.fill();q.fillStyle='#17191a';q.textAlign='center';q.textBaseline='middle';font(q,250);q.fillText('9',w/2,w/2+18);grain(q,w,w,6000,.06)},0),dark);
 at(G,'x.crate2',-2.55,0,-2.3,.06);at(G,'x.crate1',-2.55,.46,-2.32,PI/2+.14);at(G,'x.crate1',-1.85,0,-2.4,-.2);at(G,'x.drum1',2.55,0,-2.4,.4);at(G,'x.drum2',1.95,0,-2.45,2.1);at(G,'shelf.steel-frame',-.9,0,2.52,PI);at(G,'x.toolbox',-.9,.58,2.52,PI+.2);at(G,'x.carton',-.95,1.09,2.5,PI,.8);at(G,'x.carton',.4,0,2.45,.3);at(G,'x.jerry',-2.7,0,2.45,1.2);at(G,'x.barrel1',2.55,0,2.4,.6,.9);{const t=at(G,'x.tyre',-2.9,-.01,-1.5,PI/2);t.rotation.order='YXZ';t.rotation.x=-.2}
 REC.push([cx-3,cx-1.45,cz-2.8,cz-1.95],[cx+1.6,cx+3,cz-2.8,cz-2.05],[cx-1.25,cx-.55,cz+2.2,cz+2.8],[cx+.1,cx+.75,cz+2.15,cz+2.8],[cx+2.2,cx+3,cz+2.05,cz+2.8]);CIR.push([cx-2.7,cz+2.45,.16])}

/* ---------- Raum 10: Kugelkammer ---------- */
{const wm=F('plaster',[1.55,1.25,.92],2,0,SE.plaster[3]),fm=F('parquet',SE.parquet[0],SE.parquet[1],0,SE.parquet[3],.5),cm=F('ceil',SE.ceil[0],SE.ceil[1],SE.ceil[2],1);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(10,wm,fm,cm,{W:[[-1.4,1,2.14]],E:[[1.5,1,2.14]]});frame(W.W,-1.4,0);frame(W.E,1.5,1);slab(W.E,'t10',1.5);seal(W.E,1.5,'♥ 3','t10');hitO('t10','t10',W.E,1.1,2.2,.3,1.5,1.1,0);FO.t10=[P(2.95,1.45,1.5),[-1,.05,0],1.3,2.95];
 led(G,-1.3,-.5,.9,.3,[10.5,8.6,6]);led(G,1.3,-.5,.9,.3,[10.5,8.6,6]);for(const z of [-2.74,2.74])box(G,w2,5.8,.12,.06,0,H-.06,z,.01,1);
 /* runder Tisch mit dem Kugelbrett */
 const g=grp(0,0,-.55,G),CS=.135;cyl(g,dark,.36,.42,.05,0,.025,0,40);cyl(g,w2,.08,.13,.7,0,.4,0,28);cyl(g,w2,.8,.76,.05,0,.775,0,64);cyl(g,w1,.6,.62,.035,0,.8175,0,64);mesh(new T.TorusGeometry(.6,.014,10,64),brass,0,.835,0,g).rotation.x=PI/2;
 const hole=basic(.02,.015,.01),gm=[0,1,2].map(i=>free({color:['#2a9df4','#35d0c0','#6f7cff'][i],roughness:.06,metalness:.1,clearcoat:1,emissive:['#0b3d78','#0d5a52','#1f2590'][i],emissiveIntensity:.5},10)),gs=free({color:'#ffd23f',roughness:.08,clearcoat:1,emissive:'#ffb000',emissiveIntensity:1.1},10);
 const ku=[];for(let i=0;i<49;i++){const c=i%7,r=i/7|0;if((c<2||c>4)&&(r<2||r>4))continue;const x=(c-3)*CS,z=(r-3)*CS,h=mesh(new T.CircleGeometry(.034,20),hole,x,.8356,z,g);h.rotation.x=-PI/2;const s=mesh(new T.SphereGeometry(.044,24,16),gm[i%3],x,.87,z,g);ku[i]=s}
 let kb=null,kS=-1;api.kugeln=(b,sel)=>{kb=b;kS=sel??-1};ticks.push(t=>{for(let i=0;i<49;i++){const s=ku[i];if(!s)continue;s.visible=kb?kb[i]===1:i!==24;const on=i===kS;s.material=on?gs:gm[i%3];s.position.y=.87+(on?.035+.01*Math.sin(t*6):0)}});
 hit('kugeln',g,1.6,.5,1.6,0,.97,0);FO.kugeln=[P(0,.84,-.55),[0,1,.38],1.45,1.45];CIR.push([cx,cz-.55,.84]);
 sign(W.N,2.1,.92,0,2,tafel(960,420,'#1d3a30','#f3e3b0','KUGELKAMMER 10',['Eine Kugel springt über eine andere.','Die übersprungene Kugel fliegt raus.','Am Ende bleibt eine – in der Mitte!']),w2);
 at(G,'chair.arm-classic',-2.2,0,-1.5,PI/2+.35);at(G,'table.side-tall',-2.55,0,-.45,0,.95);at(G,'plant.table',-2.55,.722,-.45,.4);at(G,'plant.floor-tall',2.55,0,-2.35,1);at(G,'x.chest',2.3,0,-.3,-PI/2);at(G,'x.horse',-2.3,0,2.2,2.4);at(G,'shelf.steel-frame',.55,0,2.52,PI);at(G,'x.books',.65,1.09,2.52,PI);at(G,'x.books',.42,.58,2.52,PI+.2);at(G,'decor.vase-ceramic',.55,1.6,2.52,0,.8);at(G,'plant.floor-02',-.6,0,2.45,.5);
 REC.push([cx+.2,cx+.9,cz+2.2,cz+2.8],[cx+1.9,cx+2.75,cz-.8,cz+.2],[cx-2.85,cx-1.75,cz+1.75,cz+2.65]);CIR.push([cx-2.2,cz-1.5,.42],[cx-2.55,cz-.45,.22],[cx+2.55,cz-2.35,.3],[cx-.6,cz+2.45,.25])}

/* ---------- Raum 11: Springersaal ---------- */
{const wm=F('plaster',[1.05,1.3,1.18],2,0,SE.plaster[3]),fm=F('tiles',[.52,.5,.5],2,0,1,.5),cm=F('ceil',SE.ceil[0],SE.ceil[1],SE.ceil[2],1);
 const {G,W,P,cx,cz}=shell(11,wm,fm,cm,{W:[[-1.5,1,2.14]],N:[[2.2,1,2.14]]});frame(W.W,-1.5,0);frame(W.N,2.2,1);slab(W.N,'t11',2.2);seal(W.N,2.2,'♠ 5','t11');hitO('t11','t11',W.N,1.1,2.2,.3,2.2,1.1,0);FO.t11=[P(2.2,1.45,-2.75),[0,.05,1],1.3,2.95];
 led(G,-.55,-1.3,1.2,.3,[10,9.4,8]);led(G,1.2,1.5,1.2,.3,[10,9.4,8]);
 /* Podest mit Schachfeld 6 x 6 */
 const g=grp(-.55,0,-1.3,G),CS=.44,X0=i=>(i%6-2.5)*CS,Z0=i=>((i/6|0)-2.5)*CS;box(g,dark,2.8,.12,2.8,0,.06,0,.02);box(g,brass,2.72,.012,2.72,0,.121,0,.004);
 {const t=ct(1024,1024,(q,w)=>{const s=w/6;for(let i=0;i<36;i++){q.fillStyle=(i+(i/6|0))%2?'#2a2622':'#e6dcc6';q.fillRect(i%6*s,(i/6|0)*s,s,s)}blot(q,w,w,30,'0,0,0',.1);grain(q,w,w,14000,.06);q.fillStyle='#8a7a5a';q.textAlign='center';q.textBaseline='middle';font(q,34);for(let i=0;i<6;i++){q.fillText('ABCDEF'[i],i*s+s/2,22);q.fillText(i+1,20,i*s+s/2)}},0);
  const tp=mesh(new T.PlaneGeometry(6*CS,6*CS),M({map:t,roughness:.35}),0,.1282,0,g);tp.rotation.x=-PI/2}
 const cm2=Array.from({length:36},(_,i)=>{const m=basic(.1,1.2,1.5),o=mesh(new T.RingGeometry(.1,.155,32),m,X0(i),.1296,Z0(i),g);o.rotation.x=-PI/2;o.visible=false;return o});
 const kn=grp(X0(0),.129,Z0(0),g);{const m=free({color:'#f4efe4',roughness:.25,clearcoat:.7,emissive:'#6a5a30',emissiveIntensity:.35},11);cyl(kn,m,.13,.15,.05,0,.025,0,32);cyl(kn,m,.1,.125,.04,0,.07,0,32);const sh=new T.Shape();[[-.095,0],[.095,0],[.075,.05],[.05,.13],[.07,.2],[.105,.25],[.15,.275],[.165,.32],[.13,.36],[.09,.41],[.06,.47],[.045,.535],[.015,.485],[-.03,.47],[-.075,.42],[-.105,.32],[-.11,.2],[-.08,.11],[-.085,.045]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));const e=new T.ExtrudeGeometry(sh,{depth:.085,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:8});e.translate(0,0,-.0425);const hd=mesh(e,m,0,.09,0,kn);hd.rotation.y=PI/2;for(const z of [-.06,.06])sph(hd,basic(.02,.02,.02),.011,.085,.385,z)}
 let rp=[0],rj=0,rf=[X0(0),Z0(0)];api.ross=p=>{if(p.at(-1)!==rp.at(-1)){rf=[kn.position.x,kn.position.z];rj=1}rp=p};
 ticks.push((t,A,k)=>{const c=rp.at(-1),tx=X0(c),tz=Z0(c);if(k>=1){rj=0;kn.position.set(tx,.129,tz)}else if(rj>0){rj=Math.max(0,rj-.045);const e=1-rj,s=e*e*(3-2*e);kn.position.set(rf[0]+(tx-rf[0])*s,.129+Math.sin(e*PI)*.34,rf[1]+(tz-rf[1])*s);if(Math.hypot(tx-rf[0],tz-rf[1])>.05)kn.rotation.y=Math.atan2(-(tx-rf[0]),-(tz-rf[1]))}cm2.forEach((o,i)=>{const n=rp.indexOf(i);o.visible=n>=0;if(n>=0)n===rp.length-1?o.material.color.setRGB(2.6,1.9,.3):o.material.color.setRGB(.06,.75,.95)})});
 hit('ross',g,2.8,.75,2.8,0,.38,0);FO.ross=[P(-.55,.13,-1.3),[0,1,.6],3.3,3.15];REC.push([cx-2.0,cx+.9,cz-2.8,cz+.15]);
 /* zwei große Bauern als Wächter */
 for(const [x,z,m] of [[2.45,2.25,cream],[2.45,.2,dark]]){const p=grp(x,0,z,G);cyl(p,m,.24,.27,.08,0,.04,0,36);cyl(p,m,.19,.23,.07,0,.115,0,36);mesh(new T.CylinderGeometry(.08,.19,.55,36),m,0,.425,0,p);cyl(p,m,.14,.14,.04,0,.71,0,36);sph(p,m,.13,0,.85,0);CIR.push([cx+x,cz+z,.3])}
 sign(W.S,2.1,.92,-.2,2,tafel(960,420,'#2a2622','#e6dcc6','SPRINGERSAAL 11',['Der Springer geht zwei Felder gerade','und eins zur Seite. Er muss jedes','Feld genau einmal betreten!']),brass);
 at(G,'bench.painted',-1.6,0,2.5,PI);at(G,'plant.floor-02',-2.6,0,2.4,.5);REC.push([cx-2.5,cx-.7,cz+2.2,cz+2.8]);CIR.push([cx-2.6,cz+2.4,.25])}

/* ---------- Raum 12: Lichterraum ---------- */
{const wm=F('plaster',[.5,.58,.78],2,0,SE.plaster[3]),fm=F('tiles',[.3,.32,.37],2,0,1,.4),cm=F('concrete',[.42,.43,.47],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(12,wm,fm,cm,{S:[[-2.2,1,2.14]],W:[[1.3,1,2.14]]});frame(W.S,-2.2,0);frame(W.W,1.3,1);slab(W.W,'t12',1.3);seal(W.W,1.3,'♣ 8','t12');hitO('t12','t12',W.W,1.1,2.2,.3,1.3,1.1,0);FO.t12=[P(-2.95,1.45,-1.3),[1,.05,0],1.3,2.95];
 led(G,-1.6,1.2,.9,.22,[4,5.2,8]);led(G,1.9,1.2,.9,.22,[4,5.2,8]);
 /* Lampenwand 5 x 5 */
 const g=grp(.5,1.5,0,W.N),CS=.39;box(g,M({map:paint('#2a3138'),metalness:.55,roughness:.5,roughnessMap:scr}),2.16,2.16,.1,0,0,.05,.016,0,3);for(const s of [-1,1]){box(g,brass,2.2,.04,.13,0,s*1.07,.065,.008);box(g,brass,.04,2.2,.13,s*1.07,0,.065,.008)}
 const la=Array.from({length:25},(_,i)=>{const x=(i%5-2)*CS,y=(2-(i/5|0))*CS,m=basic(.05,.05,.05);mesh(new T.TorusGeometry(.135,.02,12,36),brass,x,y,.108,g);cyl(g,dark,.13,.13,.02,x,y,.108,32).rotation.x=PI/2;const d=mesh(new T.SphereGeometry(.118,28,14,0,PI*2,0,PI/2),m,x,y,.112,g);d.rotation.x=PI/2;d.scale.y=.55;hit(i,g,CS,CS,.16,x,y,.16,'li');return m});
 let ls=null;api.lichter=s=>{ls=s};const lk=Array(25).fill(0);ticks.push((t,A,k)=>la.forEach((m,i)=>{const on=ls?ls[i]:0;lk[i]+=(on-lk[i])*Math.min(1,k*1.6);const v=lk[i],f=1+.04*Math.sin(t*9+i*2.1);m.color.setRGB(.06+v*9.5*f,.05+v*6.6*f,.04+v*2.2*f)}));
 hit('lichter',W.N,2.3,2.3,.3,.5,1.5,.1);FO.lichter=[P(.5,1.5,-2.75),[0,0,1],2.35,2.35];
 tube(G,rubber,[[1.5,.5,-2.74],[1.9,.2,-2.6],[2.3,.04,-2.2],[2.5,.03,-1.5],[2.45,.03,-.6]],.02,40);tube(G,rubber,[[-.5,.5,-2.74],[-.2,.15,-2.6],[.6,.03,-2.3],[1.6,.03,-2.0],[2.4,.03,-.7]],.016,40);
 {const p=grp(2.5,0,-.35,G,-PI/2);box(p,M({map:paint('#3c4a52'),metalness:.5,roughness:.5,roughnessMap:scr}),.9,.95,.5,0,.475,0,.02,0,3);box(p,dark,.8,.3,.04,0,.72,.255,.01);for(let i=0;i<5;i++)sph(p,basic(...[[.2,3,.6],[3,2,.2],[3,.3,.2],[.2,1.5,3],[.2,3,.6]][i]),.022,-.3+i*.15,.72,.28);box(p,dark,.84,.02,.44,0,.96,0,.006)}
 sign(W.E,2.1,.92,-.9,2,tafel(960,420,'#101a2c','#ffd76a','LICHTERRAUM 12',['Jede Lampe schaltet sich selbst und','ihre Nachbarn um: oben, unten,','links, rechts. Alle sollen leuchten!']),dark);
 at(G,'x.toolchest',-2.5,0,2.42,PI+.3);at(G,'stool.bar-metal',1.6,0,-.6,1,.75);at(G,'x.exting',2.8,0,1.6,-PI/2);at(G,'x.ubox',.3,0,2.52,PI);
 REC.push([cx+2.2,cx+3,cz-.85,cz+.15],[cx-3,cx-2.1,cz+2.15,cz+2.8],[cx-.2,cx+.8,cz+2.25,cz+2.8]);CIR.push([cx+1.6,cz-.6,.2],[cx+2.8,cz+1.6,.17])}

/* ---------- Raum 13: Tresorhalle und der Ausgang ins Freie ---------- */
{const wm=F('stone',[.74,.68,.6],SE.stone[1],0,SE.stone[3]),fm=F('tiles',[.46,.42,.4],2,0,1,.45),cm=F('concrete',[.55,.52,.5],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(13,wm,fm,cm,{E:[[-1.3,1,2.14]],N:[[0,2.4,2.4]]});frame(W.E,-1.3,0);frame(W.N,0,1,2.4,2.4);slab(W.N,'ziel',0,2.4,2.4);
 api.out2=view.make('night',[0,0,-1],[1,0,0],{fog:[.085,.14,.26],eye:[cx,1.62,cz-1],r:13,win:[cx,0],yg:0,glass:0,box:[[0,0,0],[1,1,1],[0,0,0]],ex:1.2,shift:0});mesh(new T.PlaneGeometry(2.7,2.7),api.out2,0,1.3,-.27,W.N);
 led(G,-1.2,.8,1,.25,[10,8.6,6.4]);led(G,1.4,.8,1,.25,[10,8.6,6.4]);for(let i=0;i<3;i++)box(G,dark,.16,.2,5.6,-2+i*2,H-.1,0,.012);
 /* Schiebebild 4 x 4 an der Wand */
 const g=grp(.3,1.5,0,W.W),CS=.33;box(g,M({map:paint('#3a332a'),metalness:.5,roughness:.5,roughnessMap:scr}),1.56,1.56,.08,0,0,.04,.016,0,3);for(const s of [-1,1]){box(g,brass,1.62,.06,.14,0,s*.78,.07,.01);box(g,brass,.06,1.62,.14,s*.78,0,.07,.01)}
 const tm=free({color:'#1d4a44',roughness:.35,clearcoat:.6,emissive:'#0c2a26',emissiveIntensity:.5},13),ti=Array.from({length:15},(_,i)=>{const o=grp(0,0,.085,g);box(o,tm,CS-.02,CS-.02,.05,0,0,.025,.02,0,2);mesh(new T.PlaneGeometry(CS-.05,CS-.05),new T.MeshBasicMaterial({map:ct(128,128,(q,w)=>{q.fillStyle='#12322e';q.fillRect(0,0,w,w);q.fillStyle='#ffe9a8';q.textAlign='center';q.textBaseline='middle';font(q,i>8?74:88);q.fillText(i+1,w/2,w/2+5)},0)}),0,0,.0512,o);return o});
 let sp=null;api.schiebe=a=>{sp=a};ticks.push((t,A,k)=>ti.forEach((o,i)=>{const p=sp?sp.indexOf(i+1):i,tx=(p%4-1.5)*CS,ty=(1.5-(p/4|0))*CS;o.position.x+=(tx-o.position.x)*k;o.position.y+=(ty-o.position.y)*k}));
 hit('schiebe',W.W,1.7,1.7,.3,.3,1.5,.1);FO.schiebe=[P(-2.75,1.5,-.3),[1,0,0],1.75,1.75];
 /* Tastenfeld und Tor */
 {const p=grp(1.62,1.35,0,W.N);box(p,dark,.34,.46,.06,0,0,.03,.012);const [m]=screen(256,340,(q,w,h)=>{q.fillStyle='#04100e';q.fillRect(0,0,w,h);q.fillStyle='#ffd23f';q.textAlign='center';q.textBaseline='middle';font(q,66);['♣','★','♠','♥'].forEach((s,i)=>q.fillText(s,64+(i%2)*128,90+(i/2|0)*150))});mesh(new T.PlaneGeometry(.28,.37),m,0,0,.062,p);
  hitO('ziel','ausgang',W.N,3.9,2.6,.3,.35,1.3,0);FO.ausgang=[P(.2,1.3,-2.75),[0,.03,1],3.4,2.7]}
 /* Quarks Goldschatz */
 {const p=grp(1.9,0,2.2,G,.25),gold=M({color:'#e8b83a',metalness:1,roughness:.28,roughnessMap:scr});box(p,w1,1.1,.12,.8,0,.06,0,.01);let n=0;for(let l=0;l<3;l++)for(let r=0;r<2-(l>1);r++)for(let c=0;c<4-l;c++){const b=box(p,gold,.22,.085,.1,(c-(3-l)/2)*.25,.165+l*.088,(r-(1-(l>1))/2)*.14+(l%2)*.03,.012);b.rotation.y=((n++*37)%7-3)*.02}REC.push([cx+1.25,cx+2.6,cz+1.7,cz+2.7])}
 sign(W.S,2.1,.92,-.6,2,tafel(960,420,'#3a332a','#ffd76a','TRESORHALLE 13',['Schiebe die Zahlen der Reihe nach:','oben 1 2 3 4, unten 13 14 15.','Das leere Feld gehört nach unten rechts.']),brass);
 at(G,'x.chest',-2.3,0,2.3,PI/2+.3);at(G,'x.barrel1',2.55,0,-2.35,.6,.9);at(G,'x.suitcase',-1.5,0,2.45,.2);
 sign(W.E,1.6,1.3,1.25,1.15,ct(640,520,(q,w,h)=>{q.fillStyle='#59646a';q.fillRect(0,0,w,h);blot(q,w,h,20,'0,0,0',.12);for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=10+c*126,y=10+r*127;q.fillStyle='#7d8a90';q.fillRect(x,y,116,117);q.strokeStyle='#2a3033';q.lineWidth=4;q.strokeRect(x,y,116,117);q.fillStyle='#d3a34c';q.beginPath();q.arc(x+58,y+70,11,0,7);q.fill();q.fillStyle='#1a1d1f';q.fillRect(x+55,y+66,6,12);q.fillStyle='#e9eef0';font(q,26);q.textAlign='center';q.fillText(r*5+c+1,x+58,y+38)}grain(q,w,h,9000,.07)},0),steel,.35);
 REC.push([cx-2.8,cx-1.1,cz+1.9,cz+2.8],[cx+2.2,cx+3,cz-2.8,cz-2])}

return {FO,REC,CIR,api,keys,
 frame(t,A,k){for(const [p,key,h] of doors)p.position.y=A[key][0]*h;for(const f of ticks)f(t,A,k)},
 sync(f){for(const k in seals)seals[k].visible=!!f[k];for(const s of syncs)s(f)}}};
