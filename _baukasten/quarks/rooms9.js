
/* ====== Tiefenlabor: Räume 9 bis 13. Sie liegen weit weg von den anderen, man kommt mit dem Aufzug hin. ====== */
const RANG=__RANG__,FARB=['#ffc928','#e04a3a','#2f7fe0','#3fae4a','#b05ad0','#f58a2c','#28b6b0','#d8dde0','#8a5a34','#e86aa0','#5c6f9c','#9bc53d','#c9a25a'];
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
