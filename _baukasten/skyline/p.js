/* =================== FLUGZEUG-MODELLE, LACKIERUNG, LOGO, KABINE =================== */
const FAKE_AL=[['Aurora Air','#1d4ed8','#facc15','#1d4ed8','🌅'],['Nordlicht','#ffffff','#14b8a6','#0b1f4d','❄️'],['Sol Express','#ffffff','#f59e0b','#dc2626','☀️'],['Pacifica','#ffffff','#00a3e0','#00a3e0','🌊'],
 ['Atlas Wings','#f2f2f2','#4c1d95','#4c1d95','🌍'],['Bergfalke','#ffffff','#16a34a','#16a34a','🦅'],['Sakura Sky','#ffffff','#db2777','#be123c','🌸'],['Oasis Air','#f2f2f2','#c9a46a','#7a4b2a','🌴']];
function fakeLiv(i){const f=FAKE_AL[i%FAKE_AL.length];return {L:{c1:f[1],c2:f[2],c3:f[3],belly:f[1],eng:'#c8ced6',st:i%STRIPES.length,txt:f[0],lg:1},logo:{e:f[4],sh:0,bg:f[3],fg:'#ffffff'}};}
function myLiv(i){return {L:S.liv[i]||S.liv[0],logo:S.logo,name:S.name};}
/* Logo als Canvas */
function drawLogo(x,lg,sz,cx,cy){const r=sz/2;x.save();x.translate(cx,cy);x.fillStyle=lg.bg;x.strokeStyle=lg.fg;x.lineWidth=sz*.05;
 const sh=lg.sh??0;if(sh===0){x.beginPath();x.arc(0,0,r*.92,0,Math.PI*2);x.fill();x.stroke();}
 else if(sh===1){rr(x,-r*.88,-r*.88,r*1.76,r*1.76,r*.25);x.fill();x.stroke();}
 else if(sh===2){x.beginPath();x.moveTo(-r*.8,-r*.85);x.lineTo(r*.8,-r*.85);x.lineTo(r*.8,r*.1);x.quadraticCurveTo(r*.7,r*.7,0,r*.95);x.quadraticCurveTo(-r*.7,r*.7,-r*.8,r*.1);x.closePath();x.fill();x.stroke();}
 else if(sh===3){x.beginPath();x.moveTo(0,-r*.95);x.lineTo(r*.95,0);x.lineTo(0,r*.95);x.lineTo(-r*.95,0);x.closePath();x.fill();x.stroke();}
 x.font=`${Math.round(sz*(sh===4?.9:.56))}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(lg.e,0,sz*.04);x.restore();}
function logoURL(lg,sz){const c=document.createElement('canvas');c.width=c.height=sz||96;drawLogo(c.getContext('2d'),lg,sz||96,(sz||96)/2,(sz||96)/2);return c.toDataURL();}
/* Rumpf-Textur: x = Länge (0 Nase … W Heck), y = Umfang (0 oben, H/4 rechts, H/2 unten, 3H/4 links) */
function liveryTex(P,lv,name,reg,lo){const W=lo?512:1024,H=lo?256:512;const m=P.m,L=m.L;
 return canvasTex(W,H,(x)=>{const c1=lv.c1,c2=lv.c2,c3=lv.c3,bl=lv.belly||c1;x.fillStyle=c1;x.fillRect(0,0,W,H);
  const st=lv.st|0,sx=s=>s*W;/* Bauch */
  if(st===2||st===5){x.fillStyle=st===5?c2:bl;x.fillRect(0,H*(st===5?.27:.34),W,H*(st===5?.46:.32));}else{x.fillStyle=bl;x.fillRect(0,H*.4,W,H*.2);}
  const band=(y0,y1,col,from,to)=>{x.fillStyle=col;x.fillRect(sx(from??0),y0,sx((to??1)-(from??0)),y1-y0);};
  for(const side of [0,1]){const wy=side?H*.77:H*.23;const dn=side?-1:1;// unterhalb der Fenster liegt näher an der Mitte (H/2)
   if(st===1){band(wy+dn*H*.035,wy+dn*H*.055,c2,.02,.88);}
   if(st===3){x.fillStyle=c2;x.beginPath();x.moveTo(sx(.25),wy+dn*H*.2);x.bezierCurveTo(sx(.55),wy+dn*H*.2,sx(.7),wy+dn*H*.03,sx(1),wy-dn*H*.06);x.lineTo(sx(1),wy+dn*H*.25);x.lineTo(sx(.25),wy+dn*H*.25);x.fill();}
   if(st===4){x.fillStyle=c3;x.beginPath();x.moveTo(sx(.62),side?H:0);x.quadraticCurveTo(sx(.7),wy+dn*H*.1,sx(.9),wy+dn*H*.27);x.lineTo(sx(1),wy+dn*H*.27);x.lineTo(sx(1),side?H:0);x.fill();}
   if(st===6){for(let k=0;k<3;k++)band(wy-dn*H*(.02+k*.045),wy-dn*H*(.04+k*.045),[c2,c3,c2][k],.76,1);}
   if(st===7){const cs=[c2,c3,'#facc15','#16a34a','#db2777'];for(let k=0;k<5;k++){x.fillStyle=cs[k];x.beginPath();x.arc(sx(.3+k*.13),wy+dn*H*.16,H*.12,0,7);x.fill();}}}
  /* Fenster */
  x.fillStyle='#1a2533';const nW=Math.round(L*1.25);for(const side of [0,1]){const wy=side?H*.77:H*.23;const ww=Math.max(2,W/L*.24),wh=H*.03;
   if(P.k!=='cargo')for(let i=0;i<nW;i++){const s=.16+i/nW*.66;if(Math.abs(s-.45)<.012)continue;rr(x,sx(s)-ww/2,wy-wh/2,ww,wh,ww/2);x.fill();}
   if(m.DD&&P.k!=='cargo')for(let i=0;i<nW*.8;i++){const s=.14+i/nW*.66;rr(x,sx(s)-ww/2,wy+(side?1:-1)*H*.075-wh/2,ww,wh,ww/2);x.fill();}
   if(m.HU&&P.k!=='cargo')for(let i=0;i<10;i++){const s=.08+i*.018;rr(x,sx(s)-ww/2,wy+(side?1:-1)*H*.08-wh/2,ww,wh,ww/2);x.fill();}
   /* Türen */x.strokeStyle='#00000055';x.lineWidth=2;for(const s of P.k==='cargo'?[.1]:[.09,.45,.86]){x.strokeRect(sx(s)-W*.008,wy-H*.05,W*.016,H*.12);}
   /* Cockpit */x.fillStyle='#0d141e';const cy=side?H*.86:H*.14;x.beginPath();x.moveTo(sx(.025),cy-H*.03);x.lineTo(sx(.06),cy-H*.035);x.lineTo(sx(.062),cy+H*.02);x.lineTo(sx(.03),cy+H*.03);x.fill();}
  /* Schrift: rechte Seite gespiegelt (Nase zeigt nach rechts), linke Seite auf dem Kopf */
  const txt=(lv.txt||name||'').toUpperCase();if(txt){for(const side of [0,1]){x.save();const wy=side?H*.77:H*.23;const ty=side?wy+H*.085:wy-H*.085;x.translate(sx(.42),ty);if(side)x.scale(1,-1);else x.scale(-1,1);
   let fs=H*.085;x.font=`900 ${fs}px Nunito, Arial, sans-serif`;while(x.measureText(txt).width>W*.42&&fs>8){fs-=2;x.font=`900 ${fs}px Nunito, Arial, sans-serif`;}x.textAlign='center';x.textBaseline='middle';x.fillStyle=(st===5)?c1:c2===c1?c3:c2;x.fillText(txt,0,0);x.restore();}}
  if(reg){for(const side of [0,1]){x.save();x.translate(sx(.82),side?H*.68:H*.32);if(side)x.scale(1,-1);else x.scale(-1,1);x.font=`800 ${H*.03}px monospace`;x.textAlign='center';x.fillStyle='#333a';x.fillText(reg,0,0);x.restore();}}
  if(lo)return;x.globalAlpha=.08;x.fillStyle='#000';for(let i=1;i<14;i++)x.fillRect(sx(i/14),0,1,H);x.globalAlpha=1;});}
function logoTex(lg){return canvasTex(256,256,(x)=>drawLogo(x,lg,236,128,128));}
/* Geometrie-Helfer */
function prism(pts){/* 8 Punkte: 0-3 oben, 4-7 unten (je LE-Wurzel, TE-Wurzel, TE-Spitze, LE-Spitze) */const f=[[0,1,2],[0,2,3],[4,6,5],[4,7,6],[0,4,5],[0,5,1],[1,5,6],[1,6,2],[2,6,7],[2,7,3],[3,7,4],[3,4,0]];const p=[];
 for(const t of f)for(const i of t)p.push(...pts[i]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;}
function wingGeo(rootX,rootZ,rootC,span,tipC,sweep,dih,th,y0){/* rechter Flügel, Vorderkante nach −z */const tx=rootX+span,tz=rootZ+Math.tan(sweep)*span,ty=y0+Math.tan(dih)*span;
 const a=[rootX,y0,rootZ],b=[rootX,y0,rootZ+rootC],c=[tx,ty,tz+tipC],d=[tx,ty,tz];const up=(p,h)=>[p[0],p[1]+h,p[2]];
 return prism([up(a,th),up(b,th*.4),up(c,th*.15),up(d,th*.35),a,b,c,d]);}
function mirrorGeo(g){const h=g.clone();h.scale(-1,1,1);const p=h.attributes.position;for(let i=0;i<p.count;i+=3){for(const k of ['x','y','z']){const t=p['get'+k.toUpperCase()](i+1);p['set'+k.toUpperCase()](i+1,p['get'+k.toUpperCase()](i+2));p['set'+k.toUpperCase()](i+2,t);}}h.computeVertexNormals();return h;}
function fuselageGeo(P,lo){const m=P.m,L=m.L,R=m.R,Ns=lo?18:44,Na=lo?14:30;const pos=[],uv=[],idx=[];const ry=m.DD?1.22:1;
 const rad=s=>{const u=s/L;if(u<.13){const k=u/.13;return R*Math.sqrt(1-(1-k)*(1-k))*.98+R*.02;}if(u>.72){const k=(u-.72)/.28;return R*(1-k*.78);}return R;};
 const up=s=>{const u=s/L;return u>.72?Math.pow((u-.72)/.28,1.6)*R*.75:u<.13?-(1-u/.13)*(1-u/.13)*R*.18:0;};
 const hump=s=>{if(!m.HU)return 0;const u=s/L;return u>.06&&u<.42?Math.sin((u-.06)/.36*Math.PI)**.6*R*.42:0;};
 for(let i=0;i<=Ns;i++){const u=i/Ns,s=Math.pow(u,1)*L;const r=rad(s),yc=up(s);for(let j=0;j<=Na;j++){const a=j/Na*Math.PI*2;const ca=Math.cos(a);
   pos.push(r*Math.sin(a),yc+r*ry*ca+(ca>0?hump(s)*ca:0),-L/2+s);uv.push(u,1-j/Na);}}
 for(let i=0;i<Ns;i++)for(let j=0;j<Na;j++){const a=i*(Na+1)+j,b=a+Na+1;idx.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;}
/* Gesamtes Flugzeug. o:{lo:niedrige Details, liv:{L,logo,name}, reg} → Group mit userData-Teilen */
function mkPlane(t,o){o=o||{};const P=PT[t],m=P.m,L=m.L,R=m.R,S2=m.S/2,lo=!!o.lo;const LV=o.liv||fakeLiv(0);const lv=LV.L;
 const g=new T.Group();const body=new T.Group();g.add(body);
 const gearH=m.HW?R*.55:R*.95;const yc=gearH+R;body.position.y=yc;
 const fm=new T.MeshStandardMaterial({map:liveryTex(P,lv,LV.name||lv.txt,o.reg,lo),roughness:.38,metalness:.12,side:T.DoubleSide});
 const fus=new T.Mesh(fuselageGeo(P,lo),fm);fus.castShadow=!lo;body.add(fus);
 const wm=mat('#d4d9df',{roughness:.45,metalness:.25}),tm=mat(lv.c3,{roughness:.4}),em=mat(lv.eng||'#c8ced6',{roughness:.35,metalness:.3});
 /* Flügel */const sweep=m.P?.03:(P.k==='regio'||P.k==='vip')?.4:.5,dih=m.HW?-.01:.08;const rootC=L*(m.P?.11:.2),tipC=rootC*(m.P?.7:.3);const wy=m.HW?R*.85:-R*.45,wz=m.P?-L*.06:-L*.12,rx=R*.75,span=S2-rx;
 const wg=wingGeo(rx,wz,rootC,span,tipC,sweep,dih,R*.18,wy);const wR=new T.Mesh(wg,wm),wL=new T.Mesh(mirrorGeo(wg),wm);body.add(wR,wL);
 const tipZ=wz+Math.tan(sweep)*span,tipY=wy+Math.tan(dih)*span;
 /* Klappen */const flaps=[];for(const sd of [1,-1]){const fp=new T.Group();fp.position.set(sd*(rx+span*.32),wy+R*.03,wz+rootC*.82+Math.tan(sweep)*span*.32);const fl=new T.Mesh(G(),wm);fl.scale.set(span*.55,R*.05,rootC*.22);fl.position.z=rootC*.11;fp.add(fl);fp.rotation.y=sd*-sweep*.8;body.add(fp);flaps.push(fp);}
 const spoil=[];if(!lo&&!m.P)for(const sd of [1,-1]){const sp=new T.Group();sp.position.set(sd*(rx+span*.3),wy+R*.17,wz+rootC*.62+Math.tan(sweep)*span*.3);const s1=new T.Mesh(G(),wm);s1.scale.set(span*.4,R*.03,rootC*.14);s1.position.z=-rootC*.07;sp.add(s1);sp.rotation.y=sd*-sweep*.8;body.add(sp);spoil.push(sp);}
 if(m.WL){for(const sd of [1,-1]){const w=new T.Mesh(prism([[0,R*.9,0],[0,R*.9,tipC*.7],[0,0,tipC*.95],[0,0,tipC*.2],[sd*.08,R*.9,0],[sd*.08,R*.9,tipC*.7],[sd*.08,0,tipC*.95],[sd*.08,0,tipC*.2]]),tm);w.position.set(sd*S2,tipY,tipZ+tipC*.05);w.rotation.z=-sd*.15;body.add(w);}}
 /* Leitwerk */const finH=R*(m.TT?2.1:2.3)*(m.DD?1.1:1),finC=L*.16,fz=L/2-finC*1.05,fy=R*.65+L*.06;
 const fin=new T.Mesh(prism([[0,fy,fz],[0,fy,fz+finC],[0,fy+finH,fz+finC*1.02],[0,fy+finH,fz+finC*.58],[.001,fy,fz],[.001,fy,fz+finC],[.001,fy+finH,fz+finC*1.02],[.001,fy+finH,fz+finC*.58]].map((p,i)=>[i<4?R*.11:-R*.11,p[1],p[2]])),tm);body.add(fin);
 if(!lo&&lv.lg!==0){const lt=logoTex(LV.logo||S.logo);const lm=new T.MeshBasicMaterial({map:lt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});const sz=Math.min(finH*.78,finC*.75);
  for(const sd of [1,-1]){const d=new T.Mesh(new T.PlaneGeometry(sz,sz),lm);d.position.set(sd*R*.115,fy+finH*.45,fz+finC*.68);d.rotation.y=sd*Math.PI/2;body.add(d);}}
 const sty=m.TT?fy+finH*.96:fy+R*.15,stz=m.TT?fz+finC*.62:fz+finC*.25,stS=m.S*(m.TT?.17:.2),stC=finC*.62;
 const sg=wingGeo(m.TT?R*.1:R*.4,stz,stC,stS,stC*.45,sweep*.9,.05,R*.07,sty-(m.TT?0:fy*0));const stR=new T.Mesh(sg,m.TT?tm:wm),stL=new T.Mesh(mirrorGeo(sg),m.TT?tm:wm);body.add(stR,stL);
 /* Triebwerke */const props=[];const fans=[];
 const engAt=(x,y,z,r,len,prop)=>{const e=new T.Group();e.position.set(x,y,z);const nac=new T.Mesh(new T.CylinderGeometry(r,r*.8,len,lo?8:16,1,!prop),em);nac.rotation.x=Math.PI/2;e.add(nac);
  if(prop){const sp=new T.Mesh(new T.ConeGeometry(r*.45,r*1.2,10),mat('#20242c'));sp.rotation.x=-Math.PI/2;sp.position.z=-len/2-r*.5;e.add(sp);const pr=new T.Group();pr.position.z=-len/2-r*.3;
   for(let k=0;k<4;k++){const bl=new T.Mesh(G(),mat('#1c1f24'));bl.scale.set(r*.35,r*3.3,r*.08);bl.position.y=r*1.65;const h=new T.Group();h.rotation.z=k*Math.PI/2;h.add(bl);pr.add(h);}
   const disc=new T.Mesh(new T.CircleGeometry(r*3.3,20),new T.MeshBasicMaterial({color:'#222',transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));pr.add(disc);pr.userData.disc=disc;e.add(pr);props.push(pr);}
  else{const inn=new T.Mesh(new T.CircleGeometry(r*.92,lo?8:18),mat('#15181d',{side:T.DoubleSide}));inn.position.z=-len/2+.05;e.add(inn);const fan=new T.Mesh(new T.ConeGeometry(r*.32,r*.6,10),mat('#c0c6ce',{metalness:.6,roughness:.3}));fan.rotation.x=-Math.PI/2;fan.position.z=-len/2+.2;e.add(fan);fans.push(fan);
   const ex=new T.Mesh(new T.ConeGeometry(r*.5,len*.35,12),mat('#5a5f66',{metalness:.5}));ex.rotation.x=Math.PI/2;ex.position.z=len/2+len*.12;e.add(ex);}
  body.add(e);return e;};
 const engs=[];if(m.RE){const r=R*.42,len=L*.13;for(const sd of [1,-1]){const e=engAt(sd*(R+r*1.15),R*.55,L*.28,r,len,false);engs.push(e);const py=new T.Mesh(G(),wm);py.scale.set(r*1.2,r*.4,len*.5);py.position.set(sd*(R+r*.2),R*.55,L*.28);body.add(py);}}
 else{const pos=m.E===4?[.3,.58]:[m.P?.22:.33];for(const f of pos)for(const sd of [1,-1]){const sx=rx+span*f,sz=wz+Math.tan(sweep)*span*f,sy=wy+Math.tan(dih)*span*f;
  const r=m.P?R*.34:R*(m.E===4?.36:.5)*(L>55?1.05:1),len=m.P?L*.15:L*.12;const e=engAt(sd*sx,m.P?sy-r*.1:sy-r*1.25,sz-(m.P?len*.15:len*.45),r,len,!!m.P);engs.push(e);
  if(!m.P){const py=new T.Mesh(G(),wm);py.scale.set(r*.25,r*1.1,len*.8);py.position.set(sd*sx,sy-r*.55,sz-len*.15);body.add(py);}}}
 /* Fahrwerk */const gears=[];const wheelM=mat('#16181c',{roughness:.9}),strM=mat('#9aa1aa',{metalness:.6,roughness:.3});
 const leg=(x,z,len0,wheels,big)=>{const gg=new T.Group();gg.position.set(x,-R*(m.HW?.55:.75)+0,z);const wr0=big?Math.max(.45,R*.26):Math.max(.32,R*.19);const len=yc-R*(m.HW?.55:.75)-wr0;const st=new T.Mesh(G(),strM);st.scale.set(.18,len,.18);st.position.y=-len/2;gg.add(st);
  const wr=big?Math.max(.45,R*.26):Math.max(.32,R*.19);for(let k=0;k<wheels;k++){const w=new T.Mesh(new T.CylinderGeometry(wr,wr,.32,lo?8:14),wheelM);w.rotation.z=Math.PI/2;w.position.set(wheels>1?(k%2?.3:-.3):0,-len,(wheels>2?(k<2?-.6:.6):0));gg.add(w);}
  gg.userData.len=len;body.add(gg);gears.push(gg);return gg;};
 const gl=yc-R*(m.HW?.55:.75)-Math.max(.32,R*.19);leg(0,-L/2+L*.11,gl-.05,2,false);const mx=m.HW?R*.9:R*.95+S2*.06,mz=wz+rootC*.55;const nw=L>55?4:2;
 leg(mx,mz,gl,nw,true);leg(-mx,mz,gl,nw,true);if(m.E===4||m.DD){leg(R*.4,mz+2.2,gl,4,true);leg(-R*.4,mz+2.2,gl,4,true);}
 /* Lichter */const lights={};const lb=(c,x,y,z,s)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));sp.position.set(x,y,z);sp.scale.setScalar(s||1.6);body.add(sp);return sp;};
 lights.navR=lb('#ff2a2a',-S2,tipY+.2,tipZ+tipC*.3);lights.navG=lb('#2aff5a',S2,tipY+.2,tipZ+tipC*.3);lights.tail=lb('#ffffff',0,fy+R*.1,L/2+.3,1.2);
 lights.bcn=[lb('#ff3020',0,R*ry2(m)+.4,0,2),lb('#ff3020',0,-R-.2,L*.05,2)];lights.stb=[lb('#ffffff',-S2-.2,tipY+.1,tipZ+tipC*.6,3),lb('#ffffff',S2+.2,tipY+.1,tipZ+tipC*.6,3)];
 lights.land=[lb('#fff6d8',-R*1.3,wy-.2,wz+.2,3.5),lb('#fff6d8',R*1.3,wy-.2,wz+.2,3.5)];
 g.userData={P,body,flaps,spoil,gears,props,fans,lights,engs,yc,gearH,R,L,span:m.S,wingY:wy,tipY,fin:{y:fy+finH,z:fz},fm,cab:null,ext:[fus,wR,wL,fin,stR,stL]};
 return g;}
function ry2(m){return m.DD?1.22:1;}
let GLOWT=null;function glowTex(){if(GLOWT)return GLOWT;GLOWT=canvasTex(64,64,(x)=>{const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);});GLOWT.keep=1;return GLOWT;}
/* Animation: Fahrwerk (0 eingefahren … 1 ausgefahren), Klappen (0…1), Störklappen, Triebwerke */
function animPlane(g,st,dt,t){const u=g.userData;if(!u.body)return;
 for(const gg of u.gears){const k=st.gear;gg.rotation.x=(1-k)*(gg.position.z<0?-1.55:1.55);gg.visible=k>.02;}
 for(const f of u.flaps)f.rotation.x=st.flaps*.5;for(const s of u.spoil)s.rotation.x=-(st.spoil||0)*.9;
 const n1=st.n1||0;for(const p of u.props){p.rotation.z+=dt*(5+n1*60);p.children.forEach(c=>{if(c.type==='Group')c.visible=n1<.35;});p.userData.disc.material.opacity=n1>.3?.28:0;}
 for(const f of u.fans)f.rotation.z+=dt*n1*40;
 const L=u.lights,night=st.night;L.navR.visible=L.navG.visible=L.tail.visible=st.nav!==false;const bk=(t%1.3)<.12;L.bcn.forEach(b=>b.visible=st.bcn&&bk);const sb=(t%1.1)<.06;L.stb.forEach(b=>b.visible=st.stb&&sb);L.land.forEach(b=>{b.visible=!!st.land;b.scale.setScalar(night?6:3.5);});}
/* --- Kabine (innen) --- */
function cabinPlan(p){const P=PT[p.t],s=seatsOf(p),R=P.m.R;const cfg=P.k==='vip'?{v:[1,1]}:P.seat<=20?{e:[1,2]}:R<1.6?{e:[2,2],b:[1,2],f:[1,1]}:R<2.2?{e:[3,3],b:[2,2],f:[1,1]}:{e:[3,3,3],b:[2,2,2],f:[1,1,1]};
 const lay=LAYOUT[p.cab.lay];const pitch={f:2.1,b:1.45,e:.8*(lay.f>1?.9:lay.f<1?1.12:1),v:2.4};const rows=[];
 for(const k of ['f','b','e','v']){if(!cfg[k]&&k!=='e'&&k!=='v')continue;const c=cfg[k]||cfg.e||[2,2];const n=s[k];if(!n)continue;const per=c.reduce((a,b)=>a+b,0);for(let i=0;i<Math.ceil(n/per);i++)rows.push({k,c,pitch:pitch[k]});}
 return {rows,R};}
function mkCabin(p,full){const P=PT[p.t],cab=p.cab;const {rows,R}=cabinPlan(p);const g=new T.Group();const len=rows.reduce((a,r)=>a+r.pitch,0)+(full?7:4);
 const W=R*.92;const acc=S.c2||'#4dd2ff';const lc=LIGHTS[cab.li|0].c==='acc'?acc:LIGHTS[cab.li|0].c;
 /* Wand mit Fenstern */const wt=canvasTex(512,256,(x)=>{x.fillStyle='#e9ecef';x.fillRect(0,0,512,256);x.clearRect(0,0,0,0);for(let i=0;i<8;i++){x.save();x.globalCompositeOperation='destination-out';rr(x,i*64+22,92,22,40,10);x.fill();x.restore();x.strokeStyle='#c3c9d0';x.lineWidth=3;rr(x,i*64+19,89,28,46,12);x.stroke();}x.fillStyle=lc;x.globalAlpha=.55;x.fillRect(0,16,512,10);x.globalAlpha=1;});
 wt.wrapS=T.RepeatWrapping;wt.repeat.set(len/5.2,1);const wallG=new T.CylinderGeometry(W,W,len,24,1,true,Math.PI*.2,Math.PI*1.6);wallG.rotateX(Math.PI/2);
 const wall=new T.Mesh(wallG,new T.MeshStandardMaterial({map:wt,side:T.BackSide,alphaTest:.5,roughness:.8}));wall.rotation.z=Math.PI;wall.userData.top=1;g.add(wall);
 const floorY=-R*.42;const fl=new T.Mesh(new T.PlaneGeometry(W*1.9,len),new T.MeshStandardMaterial({color:CARPET[cab.cp|0],roughness:1}));fl.rotation.x=-Math.PI/2;fl.position.y=floorY;g.add(fl);
 const aisle=new T.Mesh(new T.PlaneGeometry(.55,len),new T.MeshStandardMaterial({color:new T.Color(CARPET[cab.cp|0]).offsetHSL(0,0,.08),roughness:1}));aisle.rotation.x=-Math.PI/2;aisle.position.y=floorY+.005;g.add(aisle);
 const ceil=new T.Mesh(new T.PlaneGeometry(W*1.2,len),new T.MeshStandardMaterial({color:'#f4f5f7',side:T.DoubleSide,emissive:lc,emissiveIntensity:.25}));ceil.rotation.x=Math.PI/2;ceil.position.y=R*.62;ceil.userData.top=1;g.add(ceil);
 for(const sd of [1,-1]){const bin=new T.Mesh(G(),mat('#eceff2'));bin.scale.set(W*.34,R*.28,len);bin.position.set(sd*W*.62,R*.4,0);bin.userData.top=1;g.add(bin);const strip=new T.Mesh(G(),glowMat(lc,1.4));strip.scale.set(.05,.04,len);strip.position.set(sd*W*.42,R*.42,0);strip.userData.top=1;g.add(strip);}
 const pl=new T.PointLight(lc,1.6,len*1.2,1.2);pl.position.set(0,R*.5,0);g.add(pl);
 /* Sitze */const sc=SEATCOL[cab.sc|0];const mb=new MB(),mbs=new MB();let z=-len/2+(full?5:2.6);const seatW={f:.95,b:.7,e:.48,v:1};
 for(const r of rows){const sw=seatW[r.k]*(r.k==='e'&&LAYOUT[cab.lay].f<1?1.08:1);const groups=r.c;const tot=groups.reduce((a,b)=>a+b,0)*sw+(groups.length-1)*.55;let x=-tot/2;
  for(let gi=0;gi<groups.length;gi++){for(let k=0;k<groups[gi];k++){const cx=x+sw/2;const big=r.k==='f'||r.k==='v';
    mb.box(sw*.9,.14,big?1.2:.5,sc,cx,floorY+.42,z+.05);mb.box(sw*.9,big?.85:.72,.12,sc,cx,floorY+.52,z+(big?.6:.28),0,-.18);mb.box(.07,.25,big?1:.45,'#3a3f48',cx-sw*.46,floorY+.4,z+.05);
    mb.box(sw*.5,.42,.35,'#2b3038',cx,floorY,z+.05);if(big)mb.box(.3,.75,1.1,'#d9d2c3',cx+sw*.55,floorY,z+.1);
    if(cab.x.screens&&r.k!=='v'){mbs.box(sw*.42,.24,.03,'#0d1622',cx,floorY+1.02,z+(big?-.5:.36)-.06);}x+=sw;}x+=.55;}
  z+=r.pitch;}
 if(full)z=Math.max(z,len/2-3);g.add(mb.mesh());if(mbs.v){const scr=mbs.mesh(new T.MeshStandardMaterial({vertexColors:true,emissive:'#3a7dff',emissiveIntensity:.6}));g.add(scr);}
 /* Bordküche & Wand vorne */const fz=-len/2+.6;const gm=new MB();gm.box(W*1.7,R*1.05,.25,'#e3e6ea',0,floorY,fz-.4);if(cab.x.galley){for(let k=-2;k<=2;k++)gm.box(.6,1.05,.55,'#b8c0c8',k*.65,floorY,fz+.2);gm.box(W*1.4,.06,.6,'#8d96a1',0,floorY+1.05,fz+.2);}
 g.add(gm.mesh(mat('#ffffff',{vertexColors:true,metalness:.4,roughness:.35})));
 if(cab.x.deco||1){const lt=logoTex(S.logo);const d=new T.Mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshBasicMaterial({map:lt,transparent:true}));d.position.set(0,R*.12,fz-.25+.14);g.add(d);}
 if(cab.x.lounge){const bm=new MB();const bz=len/2-1.6;bm.box(W*1.2,1.05,.6,'#5a3a2a',0,floorY,bz);bm.box(W*1.25,.06,.75,'#c9a46a',0,floorY+1.05,bz);for(let k=-1;k<=1;k++)bm.ball(.12,'#88ccff',k*.5,floorY+1.25,bz);g.add(bm.mesh());}
 if(cab.x.deco){for(let k=0;k<Math.floor(len/6);k++){const st=new T.Mesh(G(),glowMat(acc,.9));st.scale.set(W*1.6,.03,.04);st.position.set(0,floorY+.02,-len/2+3+k*6);g.add(st);}}
 g.userData={len,floorY,R};return g;}
