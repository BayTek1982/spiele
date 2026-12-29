
/* ====== Quarks Raumstation: Räume 14 bis 18. Man kommt mit der Rakete hin, die hinter dem Tor von Raum 13 steht. ====== */
const ST=window.QST;api.ST=ST;
/* Blick ins All: Sterne, auf Wunsch mit der Erde am unteren Rand */
const allT=(erde,w=512,h=512)=>ct(w,h,(q,W2,H2)=>{q.fillStyle='#02030a';q.fillRect(0,0,W2,H2);for(let i=0;i<W2*H2/900;i++){const x=(i*197.3+i*i*.37)%W2,y=(i*i*31.7+i*89.1)%H2,r=.5+((i*7)%10)/9*1.2;q.fillStyle=`rgba(${220+i%36},${225+i%30},255,${.35+((i*13)%10)/15})`;q.beginPath();q.arc(x,y,r,0,7);q.fill()}
 if(erde){const R=W2*1.15,ex=W2*.5,ey=H2*.62+R;q.save();q.beginPath();q.arc(ex,ey,R,0,7);q.clip();const g=q.createRadialGradient(ex,ey,R*.8,ex,ey,R);g.addColorStop(0,'#0f4fae');g.addColorStop(.9,'#2f86dc');g.addColorStop(1,'#bfe4ff');q.fillStyle=g;q.fillRect(0,0,W2,H2);
   for(let i=0;i<9;i++){q.fillStyle=i%2?'rgba(60,140,70,.85)':'rgba(150,130,80,.8)';q.beginPath();q.ellipse(W2*((i*.23+.08)%1),H2*(.72+((i*37)%10)/40),W2*(.07+(i%3)*.05),H2*(.03+(i%2)*.03),(i%4-1.5)*.25,0,7);q.fill()}
   for(let i=0;i<16;i++){q.fillStyle='rgba(255,255,255,.5)';q.beginPath();q.ellipse(W2*((i*.17+.03)%1),H2*(.68+((i*53)%10)/32),W2*(.05+(i%4)*.03),H2*.014,(i%5-2)*.07,0,7);q.fill()}q.restore();
   q.strokeStyle='rgba(140,200,255,.55)';q.lineWidth=H2*.016;q.beginPath();q.arc(ex,ey,R+H2*.006,0,7);q.stroke()}},0);
const allM=(erde,w,h)=>new T.MeshBasicMaterial({map:allT(erde,w,h)});
/* rundes Fenster (Bullauge) an einer Wand */
const bull=(p,x,y,r,erde)=>{const o=grp(x,y,0,p);mesh(new T.CircleGeometry(r,48),allM(erde),0,0,.02,o);mesh(new T.TorusGeometry(r,.055,12,48),steel,0,0,.035,o);for(let i=0;i<8;i++)sph(o,dark,.022,Math.cos(i*PI/4)*(r+.005),Math.sin(i*PI/4)*(r+.005),.085);return o};
/* leuchtendes Band unter der Decke in der Farbe des Raums */
const band=(G,c)=>{const m=basic(...c);for(const z of [-2.785,2.785])box(G,m,5.96,.035,.02,0,2.97,z);for(const x of [-2.985,2.985])box(G,m,.02,.035,5.56,x,2.97,0)};
const metall=c=>M({map:paint(c),metalness:.55,roughness:.5,roughnessMap:scr});

/* ---------- Raum 14: Rechenkern (Zahlengitter) ---------- */
{const wm=F('concrete',[1.5,1.56,1.68],2.6,0,.8),fm=F('tiles',[.34,.37,.44],2,0,1,.4),cm=F('concrete',[.5,.52,.58],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(14,wm,fm,cm,{E:[[1.4,1,2.14]]});frame(W.E,1.4,1);slab(W.E,'t14',1.4);seal(W.E,1.4,'Ω 4','t14');hitO('t14','t14',W.E,1.1,2.2,.3,1.4,1.1,0);FO.t14=[P(2.95,1.45,1.4),[-1,.05,0],1.3,2.95];
 led(G,-1.3,-.4,1.2,.3,[6.5,9.5,11]);led(G,1.3,.9,1.2,.3,[6.5,9.5,11]);band(G,[.2,2.2,3]);
 /* Luke zur Rakete, mit der man gekommen ist */
 {const g=grp(0,0,0,W.W);cyl(g,steel,.98,.98,.07,0,1.25,.035,56).rotation.x=PI/2;cyl(g,slabM,.84,.84,.05,0,1.25,.08,56).rotation.x=PI/2;mesh(new T.CircleGeometry(.3,40),allM(0),0,1.5,.108,g);mesh(new T.TorusGeometry(.3,.035,10,40),dark,0,1.5,.11,g);box(g,dark,.7,.07,.07,0,.85,.13,.02);for(let i=0;i<12;i++)sph(g,dark,.03,Math.cos(i*PI/6)*.91,1.25+Math.sin(i*PI/6)*.91,.08);
  sign(g,.9,.26,0,2.55,ct(540,156,(q,w,h)=>{q.fillStyle='#17191a';q.fillRect(0,0,w,h);q.fillStyle='#7fe9ff';q.textAlign='center';q.textBaseline='middle';font(q,84);q.fillText('▲ RAKETE ▲',w/2,h/2+6)},0),dark)}
 /* großer Bildschirm mit dem Zahlengitter */
 const SU=ST.sud;let sg=[...SU].map(Number),ssel=-1;
 const [sm,stx]=screen(1024,1024,(q,w)=>{q.fillStyle='#03101a';q.fillRect(0,0,w,w);const o=44,s=(w-2*o)/9;if(ssel>=0){q.fillStyle='#0d4a66';q.fillRect(o+ssel%9*s,o+(ssel/9|0)*s,s,s)}
   q.textAlign='center';q.textBaseline='middle';font(q,74);for(let i=0;i<81;i++){if(!sg[i])continue;q.fillStyle=SU[i]!=='0'?'#f4fbff':'#5fe3ff';q.fillText(sg[i],o+(i%9+.5)*s,o+((i/9|0)+.5)*s+5)}
   for(let i=0;i<=9;i++){q.strokeStyle=i%3?'#1f6d8c':'#7fe9ff';q.lineWidth=i%3?3:8;q.beginPath();q.moveTo(o+i*s,o);q.lineTo(o+i*s,w-o);q.moveTo(o,o+i*s);q.lineTo(w-o,o+i*s);q.stroke()}});
 {const g=grp(-.2,1.6,0,W.N);box(g,metall('#27313a'),2.34,2.34,.08,0,0,.04,.014,0,3);mesh(new T.PlaneGeometry(2.14,2.14),sm,0,0,.083,g);for(const s of [-1,1]){box(g,steel,2.4,.04,.12,0,s*1.19,.06,.008);box(g,steel,.04,2.4,.12,s*1.19,0,.06,.008)}}
 api.sudoku=(a,sel)=>{sg=a;ssel=sel??-1;stx.redraw()};hit('sudoku',W.N,2.5,2.5,.3,-.2,1.6,.1);FO.sudoku=[P(-.2,1.6,-2.75),[0,0,1],2.45,2.45];
 /* Rechnerschränke mit Lämpchen */
 {const rm=metall('#2a3138'),lm=[basic(.2,3,.6),basic(3,2,.2),basic(.2,1.5,3)];for(let i=0;i<3;i++){const p=grp(-2.2+i*.92,0,2.46,G);box(p,rm,.84,2.05,.56,0,1.025,0,.02,0,3);box(p,dark,.74,1.86,.02,0,1.04,-.285,.006);for(let r=0;r<7;r++)for(let c=0;c<4;c++)sph(p,lm[(r*5+c*3+i)%3],.016,-.27+c*.18,.32+r*.25,-.297)}
  REC.push([cx-2.68,cx+.12,cz+2.1,cz+2.8])}
 sign(W.S,2.1,.92,-1.65,2,tafel(960,420,'#06202c','#7fe9ff','RECHENKERN 14',['In jeder Reihe, jeder Spalte und','jedem dicken Kasten steht jede','Zahl von 1 bis 9 genau einmal.']),steel);
 bull(W.E,-1.25,1.75,.46,1);
 at(G,'stool.bar-metal',-.2,0,-1.55,0,.75);at(G,'x.toolbox',2.5,0,-2.35,.4);at(G,'x.ubox',2.35,0,2.42,PI);at(G,'x.carton',1.2,0,2.45,.3);
 REC.push([cx+2.1,cx+2.9,cz-2.75,cz-2.0],[cx+.85,cx+2.8,cz+2.1,cz+2.8]);CIR.push([cx-.2,cz-1.55,.2])}

/* ---------- Raum 15: Bildersaal (Bilderrätsel) ---------- */
{const wm=F('plaster',[1.5,1.42,1.3],2,0,SE.plaster[3]),fm=F('parquet',SE.parquet[0],SE.parquet[1],0,SE.parquet[3],.5),cm=F('ceil',SE.ceil[0],SE.ceil[1],SE.ceil[2],1);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(15,wm,fm,cm,{W:[[-1.4,1,2.14]],E:[[1.5,1,2.14]]});frame(W.W,-1.4,0);frame(W.E,1.5,1);slab(W.E,'t15',1.5);seal(W.E,1.5,'π 9','t15');hitO('t15','t15',W.E,1.1,2.2,.3,1.5,1.1,0);FO.t15=[P(2.95,1.45,1.5),[-1,.05,0],1.3,2.95];
 led(G,-1.3,-.5,.9,.3,[10.5,9,6.6]);led(G,1.3,-.5,.9,.3,[10.5,9,6.6]);band(G,[3,1.9,.3]);
 /* Lichtertafel 12 x 12 mit den Hinweiszahlen */
 const BI=ST.bild,N=12;let bg=Array(144).fill(0),bdone=0;
 const [bm,btx]=screen(1024,1024,(q,w)=>{q.fillStyle='#14100a';q.fillRect(0,0,w,w);const m=252,s=(w-m-20)/N;q.textBaseline='middle';font(q,34);
   for(let i=0;i<N;i++){q.fillStyle='#ffe2a0';q.textAlign='right';q.fillText(BI.R[i].join(' '),m-14,m+(i+.5)*s+3);q.textAlign='center';BI.C[i].forEach((v,k,a)=>q.fillText(v,m+(i+.5)*s,m-22-(a.length-1-k)*40))}
   for(let i=0;i<144;i++){const x=m+i%N*s,y=m+(i/N|0)*s,v=bg[i];q.fillStyle=v===1?(bdone?'#ffd23f':'#4fd8ff'):'#241c12';q.fillRect(x+4,y+4,s-8,s-8);if(v===1){q.fillStyle=bdone?'#fff6c2':'#d6f6ff';q.fillRect(x+13,y+13,s-26,s-26)}else if(v===2){q.strokeStyle='#8a6a4a';q.lineWidth=5;q.beginPath();q.moveTo(x+18,y+18);q.lineTo(x+s-18,y+s-18);q.moveTo(x+s-18,y+18);q.lineTo(x+18,y+s-18);q.stroke()}}
   q.strokeStyle='#c9a25a';q.lineWidth=5;for(let i=0;i<=N;i+=4){q.beginPath();q.moveTo(m+i*s,m);q.lineTo(m+i*s,m+N*s);q.moveTo(m,m+i*s);q.lineTo(m+N*s,m+i*s);q.stroke()}});
 {const g=grp(.15,1.62,0,W.N);box(g,w2,2.44,2.44,.07,0,0,.035,.014);mesh(new T.PlaneGeometry(2.26,2.26),bm,0,0,.073,g);for(const s of [-1,1]){box(g,brass,2.5,.05,.12,0,s*1.24,.06,.01);box(g,brass,.05,2.5,.12,s*1.24,0,.06,.01)}}
 api.bild=(a,done)=>{bg=a;bdone=done?1:0;btx.redraw()};hit('bild',W.N,2.6,2.6,.3,.15,1.62,.1);FO.bild=[P(.15,1.62,-2.75),[0,0,1],2.55,2.55];
 /* kleine Pixelbilder als Schmuck */
 {const pix=(rows,c1,c0)=>ct(240,240,(q,w)=>{q.fillStyle=c0;q.fillRect(0,0,w,w);const n=rows.length,s=w/(n+2);rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='#'){q.fillStyle=c1;q.fillRect((x+1)*s+1,(y+1)*s+1,s-2,s-2)}}))},0);
  sign(W.S,.8,.8,1.7,1.75,pix(['.##.##.','#######','#######','.#####.','..###..','...#...','.......'],'#e53935','#f3e3c8'),brass);sign(W.S,.8,.8,.55,1.75,pix(['...#...','..###..','#######','.#####.','.#####.','.##.##.','.#...#.'],'#f2b01e','#2a3550'),brass);sign(W.S,.8,.8,-.6,1.75,pix(['.#####.','#.....#','#.#.#.#','#.....#','#.###.#','#.....#','.#####.'],'#2a3550','#bfe6c8'),brass)}
 sign(W.S,1.5,.66,-2.05,2.15,tafel(960,420,'#3a2a1a','#ffe2a0','BILDERSAAL 15',['Die Zahlen sagen, wie viele Felder','in der Reihe am Stück leuchten.','Dazwischen ist mindestens eine Lücke.'],40),brass);
 at(G,'bench.painted',-.2,0,1.0,PI);at(G,'plant.floor-02',-2.55,0,2.4,.5);at(G,'decor.vase-brass',2.6,0,2.45,0,1.6);at(G,'plant.floor-tall',2.55,0,-2.35,1);
 REC.push([cx-1.1,cx+.7,cz+.7,cz+1.3]);CIR.push([cx-2.55,cz+2.4,.25],[cx+2.6,cz+2.45,.2],[cx+2.55,cz-2.35,.3])}

/* ---------- Raum 16: Farblabor (Farbröhren) ---------- */
{const wm=F('plaster',[1.15,1.5,1.42],2,0,SE.plaster[3]),fm=F('tiles',[.5,.53,.52],2,0,1,.5),cm=F('ceil',SE.ceil[0],SE.ceil[1],SE.ceil[2],1);
 const {G,W,P,cx,cz}=shell(16,wm,fm,cm,{W:[[-1.5,1,2.14]],N:[[2.2,1,2.14]]});frame(W.W,-1.5,0);frame(W.N,2.2,1);slab(W.N,'t16',2.2);seal(W.N,2.2,'Σ 1','t16');hitO('t16','t16',W.N,1.1,2.2,.3,2.2,1.1,0);FO.t16=[P(2.2,1.45,-2.75),[0,.05,1],1.3,2.95];
 led(G,-.6,-.6,1.2,.3,[9,10.5,9.6]);led(G,1.2,1.5,1.2,.3,[9,10.5,9.6]);band(G,[.3,3,1.2]);
 /* Labortisch mit zwölf Glasröhren */
 const g=grp(-.6,0,-.6,G),RO=ST.rohr,NT=RO.length,DX=.215,X0=i=>(i-(NT-1)/2)*DX,top=M({color:'#e4e9ec',roughness:.25,metalness:.15,roughnessMap:scr});
 box(g,top,2.9,.06,.86,0,.87,0,.012);for(const sx of [-1.35,1.35])for(const sz of [-.34,.34])box(g,steel,.06,.84,.06,sx,.42,sz,.008);box(g,dark,2.7,.04,.7,0,.2,0,.008);box(g,w2,2.76,.05,.2,0,.925,0,.01);box(g,w2,2.76,.26,.03,0,1.03,-.12,.008);
 const FARBE=['#d81010','#f07000','#f2c800','#1c9a2c','#00a8c0','#1040d0','#6a20c0','#e01880','#6a3a1c','#e8eaec'],fm2=FARBE.map(c=>free({color:c,roughness:.4,emissive:c,emissiveIntensity:.22},16)),gl=free({color:'#bfe4ff',roughness:.04,metalness:0,transparent:true,opacity:.1,depthWrite:false},16),gr2=free({color:'#eaf6ff',roughness:.1,emissive:'#7fd0ff',emissiveIntensity:.0},16);
 const tg=RO.map((_,i)=>{const o=grp(X0(i),.95,.02,g);mesh(new T.CylinderGeometry(.062,.062,.5,24,1,true),gl,0,.25,0,o);mesh(new T.TorusGeometry(.062,.008,8,24),gr2,0,.5,0,o).rotation.x=PI/2;mesh(new T.SphereGeometry(.062,24,10,0,PI*2,PI/2,PI/2),gl,0,0,0,o);const seg=[0,1,2,3].map(k=>mesh(new T.CylinderGeometry(.05,.05,.104,20),fm2[0],0,.062+k*.108,0,o));return {o,seg}});
 let rs=RO.map(a=>a.slice()),rsel=-1;api.rohr=(s,sel)=>{rs=s;rsel=sel??-1};
 ticks.push((t,A,k)=>tg.forEach((q,i)=>{const ty=.95+(i===rsel?.12+.012*Math.sin(t*6):0);q.o.position.y+=(ty-q.o.position.y)*Math.min(1,k*1.5);q.seg.forEach((m,j)=>{const c=rs[i][j];m.visible=c!==undefined;if(m.visible)m.material=fm2[c]})}));
 hit('rohr',g,3,.9,.9,0,1.2,0);FO.rohr=[P(-.6,1.2,-.6),[0,.28,1],2.95,1.15];REC.push([cx-2.1,cx+.9,cz-1.1,cz-.1]);
 sign(W.S,2.1,.92,-.3,2,tafel(960,420,'#0d2a22','#9dffd0','FARBLABOR 16',['Sortiere die Farben: In jeder Röhre','soll am Ende nur eine Farbe sein.','Gießen geht nur auf dieselbe Farbe.']),steel);
 bull(W.E,.2,1.75,.46,0);
 at(G,'shelf.steel-frame',-1.9,0,2.52,PI);at(G,'x.jug',-1.9,.58,2.5,.4);at(G,'x.can',-2.1,1.09,2.5,1);at(G,'x.bucket',-2.6,0,-2.35,0);at(G,'stool.bar-metal',-.6,0,.35,0,.75);at(G,'x.micro',-1.7,1.09,2.52,PI);at(G,'x.exting',2.82,0,1.9,-PI/2);
 REC.push([cx-2.3,cx-1.5,cz+2.2,cz+2.8]);CIR.push([cx-2.6,cz-2.35,.2],[cx-.6,cz+.35,.2],[cx+2.82,cz+1.9,.17])}

/* ---------- Raum 17: Eiskammer (Eisbahn) ---------- */
{const wm=F('plaster',[.8,1.05,1.5],2,0,SE.plaster[3]),fm=F('concrete',[.95,1.1,1.32],3.1,1,.7,.7),cm=F('concrete',[.5,.56,.68],2.4,0,.5);
 const {G,W,P,cx,cz}=shell(17,wm,fm,cm,{S:[[-2.2,1,2.14]],W:[[1.3,1,2.14]]});frame(W.S,-2.2,0);frame(W.W,1.3,1);slab(W.W,'t17',1.3);seal(W.W,1.3,'Δ 6','t17');hitO('t17','t17',W.W,1.1,2.2,.3,1.3,1.1,0);FO.t17=[P(-2.95,1.45,-1.3),[1,.05,0],1.3,2.95];
 led(G,-1.3,.9,1.2,.25,[6,8.5,12]);led(G,1.5,-.9,1.2,.25,[6,8.5,12]);band(G,[.5,1.4,3.2]);
 /* Eistisch 9 x 9 */
 const E=ST.eis,N=9,g=grp(.5,0,-.4,G),CS=.19,X0=c=>(c-4)*CS,TS=1.92,px=i=>X0(i%N),pz=i=>X0(i/N|0);
 box(g,metall('#39444e'),TS+.04,.08,TS+.04,0,.76,0,.012);for(const sx of [-.8,.8])for(const sz of [-.8,.8])cyl(g,steel,.045,.045,.72,sx,.36,sz,20);box(g,dark,1.7,.05,1.7,0,.2,0,.01);
 {const t=ct(1024,1024,(q,w)=>{const o=w*(TS-N*CS)/2/TS,s=w*CS/TS;q.fillStyle='#2b3640';q.fillRect(0,0,w,w);const gd=q.createLinearGradient(o,o,o+N*s,o+N*s);gd.addColorStop(0,'#7fb4d8');gd.addColorStop(.5,'#5c98c4');gd.addColorStop(1,'#78b0d6');q.fillStyle=gd;q.fillRect(o,o,N*s,N*s);
    q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=2;for(let i=0;i<40;i++){const x=o+(i*137.5)%(N*s),y=o+(i*i*17.3)%(N*s);q.beginPath();q.moveTo(x,y);q.lineTo(x+((i*29)%60)-30,y+((i*13)%50)-25);q.stroke()}
    q.strokeStyle='rgba(20,60,100,.75)';q.lineWidth=4;for(let i=0;i<=N;i++){q.beginPath();q.moveTo(o+i*s,o);q.lineTo(o+i*s,o+N*s);q.moveTo(o,o+i*s);q.lineTo(o+N*s,o+i*s);q.stroke()}
    const ex=o+(E.ex%N)*s,ey=o+(E.ex/N|0)*s;q.fillStyle='#12923c';q.fillRect(ex+5,ey+5,s-10,s-10);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';font(q,58);q.fillText('Z',ex+s/2,ey+s/2+4);grain(q,w,w,6000,.04)},0);
  const tp=mesh(new T.PlaneGeometry(TS,TS),M({map:t,metalness:.1,roughness:.2}),0,.8012,0,g);tp.rotation.x=-PI/2}
 {const y=.826,e=N*CS/2+.025,L=N*CS+.1;for(const s of [-1,1]){box(g,steel,L,.05,.05,0,y,s*e,.006,1);box(g,steel,.05,.05,N*CS,s*e,y,0,.006)}}
 {const rk=M({color:'#59636e',roughness:.85,map:paint('#6b7682')});E.rock.forEach((i,k)=>{const b=box(g,rk,.15,.12+(k%3)*.02,.15,px(i),.862+(k%3)*.01,pz(i),.03);b.rotation.y=(k*37%9-4)*.06})}
 const zm=free({color:'#4dff9a',roughness:.2,emissive:'#19e070',emissiveIntensity:1.2},17),ze=E.cells.map(i=>{const o=grp(px(i),.802,pz(i),g);cyl(o,zm,.035,.035,.1,0,.05,0,16);cyl(o,free({color:'#d8dde0',metalness:.8,roughness:.3},17),.02,.02,.02,0,.11,0,12);return o});
 const pk=grp(px(E.st),.802,pz(E.st),g);{const m=free({color:'#f4f6f7',roughness:.3,clearcoat:.6,emissive:'#60707a',emissiveIntensity:.3},17);cyl(pk,m,.075,.08,.05,0,.025,0,28);mesh(new T.SphereGeometry(.07,28,14,0,PI*2,0,PI/2),m,0,.05,0,pk);const f=free({color:'#12181c',roughness:.3},17);box(pk,f,.09,.04,.02,0,.075,.058,.008);for(const s of [-1,1])sph(pk,basic(.3,2.6,3.2),.011,s*.022,.078,.07);cyl(pk,m,.006,.006,.05,0,.14,0,8);sph(pk,basic(3,.5,.3),.013,0,.17,0)}
 let ep=E.st,em=0;api.eis=(p,m)=>{ep=p;em=m};
 ticks.push((t,A,k)=>{const tx=px(ep),tz=pz(ep),dx=tx-pk.position.x,dz=tz-pk.position.z,d=Math.hypot(dx,dz);if(k>=1||d<.004){pk.position.x=tx;pk.position.z=tz}else{const st=Math.min(d,.05+d*.2);pk.position.x+=dx/d*st;pk.position.z+=dz/d*st;pk.rotation.y=Math.atan2(dx,dz)}ze.forEach((o,i)=>{o.visible=!(em>>i&1);o.position.y=.802+.012*Math.sin(t*3+i)})});
 hit('eis',g,TS,.5,TS,0,.95,0);FO.eis=[P(.5,.82,-.4),[0,1,.42],2.3,2.3];REC.push([cx-.53,cx+1.53,cz-1.43,cz+.63]);
 sign(W.N,2.1,.92,-.6,2,tafel(960,420,'#0c2440','#bfe6ff','EISKAMMER 17',['Auf dem Eis rutscht der Roboter immer','weiter, bis er irgendwo anstößt.','Hole 3 Zellen, dann zum Ziel Z!']),steel);
 bull(W.E,.3,1.75,.46,1);
 at(G,'x.drum1',.3,0,2.42,.4);at(G,'x.crate1',-2.45,0,2.3,.2);at(G,'x.jerry',-1.75,0,2.5,1.2);at(G,'x.barrel1',2.55,0,-2.35,.6,.9);
 REC.push([cx-2.9,cx-1.5,cz+1.9,cz+2.8],[cx+2.2,cx+3,cz-2.8,cz-2]);CIR.push([cx+.3,cz+2.42,.33])}

/* ---------- Raum 18: Kommandobrücke mit der Rettungskapsel ---------- */
{const wm=F('concrete',[1.05,1.12,1.32],2.6,0,.8),fm=F('tiles',[.34,.36,.44],2,0,1,.4),cm=F('concrete',[.4,.42,.5],2.4,0,.5);fm.userData.mir=1;
 const {G,W,P,cx,cz}=shell(18,wm,fm,cm,{E:[[-1.3,1,2.14]],N:[[0,2.4,2.4]]});frame(W.E,-1.3,0);frame(W.N,0,1,2.4,2.4);slab(W.N,'ziel',0,2.4,2.4);
 mesh(new T.PlaneGeometry(2.7,2.7),allM(1,768,768),0,1.3,-.27,W.N);
 led(G,-1.2,.8,1,.25,[7.5,8.6,11]);led(G,1.4,.8,1,.25,[7.5,8.6,11]);band(G,[3,2.2,.4]);
 /* Schaltertafel mit acht Hebeln */
 const NK=ST.kette,g=grp(.2,1.45,0,W.W),DX=.31,X0=i=>(i-(NK-1)/2)*DX;box(g,metall('#2c333b'),NK*DX+.3,1.0,.08,0,0,.04,.016,0,3);for(const s of [-1,1])box(g,brass,NK*DX+.36,.05,.13,0,s*.51,.065,.01);
 mesh(new T.PlaneGeometry(NK*DX+.2,.2),new T.MeshBasicMaterial({map:ct(1024,80,(q,w,h)=>{q.fillStyle='#161b20';q.fillRect(0,0,w,h);q.fillStyle='#ffe2a0';q.textAlign='center';q.textBaseline='middle';font(q,56);for(let i=0;i<NK;i++)q.fillText(i+1,w*(X0(i)/(NK*DX+.2)+.5),h/2+4)},0)}),0,-.36,.082,g);
 const hm=free({color:'#d93a2c',roughness:.3,clearcoat:.6,emissive:'#5a0f08',emissiveIntensity:.4},18),sm2=free({color:'#c9d0d4',metalness:.9,roughness:.3},18);
 const hb=Array.from({length:NK},(_,i)=>{box(g,dark,.16,.34,.03,X0(i),-.04,.092,.01);const o=grp(X0(i),-.04,.1,g);cyl(o,sm2,.016,.016,.2,0,0,.1,12).rotation.x=PI/2;sph(o,hm,.042,0,0,.2);const lm=basic(.05,.05,.05);sph(g,lm,.04,X0(i),.3,.1);mesh(new T.TorusGeometry(.045,.01,8,24),brass,X0(i),.3,.095,g);hit(i,g,DX,.9,.3,X0(i),0,.2,'ke');return {o,lm,v:1}});
 let kb=(1<<NK)-1;api.kette=b=>{kb=b};ticks.push((t,A,k)=>hb.forEach((h,i)=>{const on=kb>>i&1;h.v+=(on-h.v)*Math.min(1,k*1.4);h.o.rotation.x=.75-h.v*1.5;h.lm.color.setRGB(.06+h.v*.3,.05+h.v*3.2,.05+h.v*.9)}));
 hit('kette',W.W,NK*DX+.5,1.2,.3,.2,1.45,.1);FO.kette=[P(-2.75,1.45,-.2),[1,0,0],NK*DX+.5,1.25];
 /* Tastenfeld und Luke zur Rettungskapsel */
 {const p=grp(1.62,1.35,0,W.N);box(p,dark,.34,.46,.06,0,0,.03,.012);const [m]=screen(256,340,(q,w,h)=>{q.fillStyle='#04100e';q.fillRect(0,0,w,h);q.fillStyle='#7fe9ff';q.textAlign='center';q.textBaseline='middle';font(q,70);['Σ','Ω','Δ','π'].forEach((s,i)=>q.fillText(s,64+(i%2)*128,90+(i/2|0)*150))});mesh(new T.PlaneGeometry(.28,.37),m,0,0,.062,p);
  hitO('ziel','kapsel',W.N,3.9,2.6,.3,.35,1.3,0);FO.kapsel=[P(.2,1.3,-2.75),[0,.03,1],3.4,2.7]}
 sign(W.N,1.0,.3,0,2.72,ct(600,180,(q,w,h)=>{q.fillStyle='#17191a';q.fillRect(0,0,w,h);q.fillStyle='#ffd23f';q.textAlign='center';q.textBaseline='middle';font(q,56);q.fillText('RETTUNGSKAPSEL',w/2,h/2+5)},0),dark);
 /* großes Fenster zur Erde und das Steuerpult */
 {const o=grp(-.3,1.95,0,W.S);mesh(new T.PlaneGeometry(3.3,1.25),allM(1,1024,388),0,0,.03,o);for(const s of [-1,1]){box(o,steel,3.42,.07,.1,0,s*.66,.05,.01);box(o,steel,.07,1.39,.1,s*1.68,0,.05,.01)}box(o,steel,.05,1.25,.08,-.55,0,.045,.008);box(o,steel,.05,1.25,.08,.55,0,.045,.008)}
 {const p=grp(.3,0,2.3,G);box(p,metall('#333c46'),3.0,.86,.7,0,.43,0,.02,0,3);const tb=box(p,metall('#232a31'),3.0,.05,.5,0,.93,-.18,.01);tb.rotation.x=.35;const sc=[[.2,2.6,3.2],[3,2,.3],[.3,3,1],[3,.5,.4]];for(let i=0;i<6;i++){const b=box(p,basic(...sc[i%4].map(v=>v*.5)),.36,.012,.22,-1.2+i*.48,.985,-.2);b.rotation.x=.35}REC.push([cx-1.3,cx+1.9,cz+1.85,cz+2.8])}
 at(G,'chair.arm-classic',.3,0,1.2,PI);CIR.push([cx+.3,cz+1.2,.42]);
 sign(W.E,2.0,.88,.95,2,tafel(960,420,'#141c2c','#ffd76a','KOMMANDOBRÜCKE 18',['Schalter 1 geht immer. Ein anderer nur,','wenn der direkt links davon AN ist und','alle weiter links AUS sind. Alle AUS!'],38),brass);
 at(G,'x.toolchest',-2.5,0,2.42,PI+.3);at(G,'x.suitcase',2.6,0,-2.3,.2);REC.push([cx-3,cx-2.1,cz+2.1,cz+2.8],[cx+2.2,cx+3,cz-2.7,cz-1.9])}
