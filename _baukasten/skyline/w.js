/* =================== WELT: BODEN, FLUGHÄFEN, HIMMEL, WOLKEN, WETTER =================== */
let WORLD=null;
function seasonColors(se){return se==='Winter'?{g:'#dfe6ee',g2:'#c9d3dd',f:'#7d8b80',tr:'#6f7f74',snow:1}:se==='Herbst'?{g:'#7d8a46',g2:'#9b7b3c',f:'#a0582a',tr:'#8a5a2a'}:se==='Frühling'?{g:'#6aa548',g2:'#8cbf5a',f:'#3f7a35',tr:'#4f8f3c'}:se==='Trockenzeit'?{g:'#a89a5c',g2:'#bfae6c',f:'#6f7a3a',tr:'#5e6c32'}:{g:'#5f9440',g2:'#7aa64c',f:'#386b2f',tr:'#3d7231'};}
function groundTex(se,des){return canvasTex(512,512,(x)=>{const C=seasonColors(se);const base=des?'#d8b980':C.g;x.fillStyle=base;x.fillRect(0,0,512,512);const r=rng(7);
 for(let i=0;i<70;i++){const w=30+r()*120,h=30+r()*120;x.fillStyle=des?['#cfae74','#e2c48e','#c49f66'][i%3]:[C.g2,C.f,C.g,'#a89a5c','#8a7a4a'][i%5];x.globalAlpha=.55+r()*.4;x.fillRect(r()*512,r()*512,w,h);}
 x.globalAlpha=1;if(!des)for(let i=0;i<500;i++){x.fillStyle=C.tr;x.globalAlpha=.6;x.beginPath();x.arc(r()*512,r()*512,1.5+r()*3,0,7);x.fill();}x.globalAlpha=.25;x.strokeStyle='#5a5040';for(let i=0;i<10;i++){x.beginPath();x.moveTo(r()*512,0);x.lineTo(r()*512,512);x.stroke();}});}
function rwyTex(){return canvasTex(128,256,(x)=>{x.fillStyle='#3b3e43';x.fillRect(0,0,128,256);const r=rng(3);for(let i=0;i<400;i++){x.fillStyle=r()<.5?'#44484e':'#33363b';x.fillRect(r()*128,r()*256,2,2);}
 x.fillStyle='#e8e8e8';x.fillRect(62,20,4,110);x.fillRect(4,0,3,256);x.fillRect(121,0,3,256);});}
function threshTex(num){return canvasTex(256,512,(x)=>{x.fillStyle='#3b3e43';x.fillRect(0,0,256,512);x.fillStyle='#f2f2f2';for(let i=0;i<8;i++){const xx=12+i*30+(i>=4?8:0);x.fillRect(xx,8,14,120);}
 x.font='900 120px Arial';x.textAlign='center';x.save();x.translate(128,230);x.fillText(num,0,0);x.restore();x.fillRect(110,330,36,10);x.fillRect(40,400,24,90);x.fillRect(192,400,24,90);x.fillRect(4,0,4,512);x.fillRect(248,0,4,512);});}
function perfTex(){return canvasTex(256,256,(x)=>{x.fillStyle='#f4f6f8';x.fillRect(0,0,256,256);x.fillStyle='#b9c3cc';for(let i=0;i<9;i++)for(let j=0;j<9;j++){const ox=(j%2)*14;x.beginPath();x.arc(i*28+ox+6,j*28+8,6,0,7);x.fill();}});}
function winTex(){return canvasTex(64,128,(x)=>{x.fillStyle='#2b3038';x.fillRect(0,0,64,128);const r=rng(11);for(let i=0;i<4;i++)for(let j=0;j<12;j++){x.fillStyle=r()<.55?'#ffd98a':'#151a20';x.fillRect(4+i*15,4+j*10,10,6);}});}
/* Punkte-Lichter */
function lightPts(pts,col,size){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));const m=new T.PointsMaterial({color:col,size:size||4,map:glowTex(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true,fog:false});const p=new T.Points(g,m);p.userData.lp=1;return p;}
/* Flughafen bauen. Lokal: Bahn entlang z (Start bei +L/2, Richtung −z), Rollweg bei x=+200, Vorfeld/Terminal bei größerem x */
function buildAirport(code,ox,oz,isDest){const a=AP[code],s=a.s,L=RWLEN[s],W=s>=4?60:45;const hdg=a.rw*D2R;const g=new T.Group();g.position.set(ox,0,oz);g.rotation.y=-hdg;
 const r=rng(hsh(code));const se=seasonAt(code);const C=seasonColors(se);
 const fl=(w,d,col,x,z,y)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),typeof col==='string'?mat(col,{roughness:.95}):col);m.rotation.x=-Math.PI/2;m.position.set(x,y||.05,z);m.receiveShadow=true;g.add(m);return m;};
 /* Flughafen-Rasen */fl(2600+L*.0,L+1400,mat(C.snow?'#e8edf2':'#6f9a4e',{roughness:1}),500,0,.02);
 /* Bahn */const rt=rwyTex();rt.wrapT=T.RepeatWrapping;rt.repeat.set(1,L/90);fl(W,L,new T.MeshStandardMaterial({map:rt,roughness:.85}),0,0,.08);
 const num=n=>String(Math.round(((n%360)+360)%360/10)||36).padStart(2,'0');
 const t1=fl(W,W*2,new T.MeshStandardMaterial({map:threshTex(num(a.rw)),roughness:.85}),0,L/2-W,.1);t1.rotation.z=Math.PI;
 fl(W,W*2,new T.MeshStandardMaterial({map:threshTex(num(a.rw+180)),roughness:.85}),0,-L/2+W,.1);
 /* Rollwege */const tw=mat('#4a4e54',{roughness:.9});const TX=200;fl(30,L,tw,TX,0,.07);for(const z of [L/2-20,0,-L/2+20,L/4,-L/4])fl(TX,25,tw,TX/2,z,.07);
 const tl=mat('#e8c23a',{roughness:.6});fl(.6,L,tl,TX,0,.09);
 const AD=s<=2?130:s===3?200:260,AX=260;const np=[0,0,0,1,2,3][s];const hallX=AX+AD+(np?40:20),hallL=s<=2?220:s===3?520:720;
 fl(hallX+70-TX,hallL+260,mat(C.snow?'#9aa0a6':'#6a6e74',{roughness:.9}),(TX+hallX+70)/2,0,.06);fl(60,hallL+200,tw,AX+10,0,.07);
 /* Terminal */const glass=new T.MeshStandardMaterial({color:'#8fb8d4',roughness:.1,metalness:.3,transparent:true,opacity:.75,emissive:'#ffd9a0',emissiveIntensity:0});glass.userData.night=1;
 const pt=perfTex();pt.wrapS=pt.wrapT=T.RepeatWrapping;const roofM=new T.MeshStandardMaterial({map:pt,roughness:.5,metalness:.1,side:T.DoubleSide});
 const hall=(cx,cz,lx,lz,h,ax)=>{const b=new T.Mesh(G(),glass);b.scale.set(lx,h,lz);b.position.set(cx,h/2,cz);g.add(b);
  const rg=GEOC.hcyl||(GEOC.hcyl=new T.CylinderGeometry(1,1,1,24,1,true,0,Math.PI));const ro=new T.Mesh(rg,roofM);if(ax==='z'){ro.rotation.set(Math.PI/2,0,Math.PI/2,'ZYX');ro.scale.set(h*.55,lz*1.04,lx*.62);}else{ro.rotation.set(0,0,Math.PI/2);ro.scale.set(h*.6,lx,lz*.65);}
  ro.position.set(cx,h-1,cz);pt.repeat.set(8,40);g.add(ro);return b;};
 hall(hallX+30,0,70,hallL,s>=4?26:16,'z');
 /* Piers & Gates */const gates=[];const GW=s>=4?62:48;
 if(np===0){const n=Math.min(GATES[s],Math.floor(hallL/GW));for(let i=0;i<n;i++){const z=-hallL/2+GW/2+i*GW;gates.push({x:hallX-8,z,dir:[1,0],lane:[AX+10,z],side:'h'});}}
 else{const sp=hallL/np;for(let k=0;k<np;k++){const zp=-hallL/2+sp*(k+.5);const px0=AX+60,plen=hallX-px0;hall(px0+plen/2,zp,plen,24,12,'x');const n=Math.floor(plen/GW);
  for(let i=0;i<n;i++){const x=px0+GW/2+i*GW;for(const sd of [1,-1])gates.push({x,z:zp+sd*12,dir:[0,-sd],lane:[x,zp+sd*sp/2],side:'p',zp});}}}
 /* Turm, Hangar, Parkhaus */const mb=new MB();const tx=hallX+60,tz=hallL/2+120;mb.cyl(4,5,s>=4?70:40,'#d8dde2',tx,0,tz,12);mb.cyl(9,8,8,'#2b3d4f',tx,s>=4?70:40,tz,12);mb.cyl(10,10,1.2,'#e6eaee',tx,(s>=4?78:48),tz,12);
 mb.box(90,22,70,'#c8ced6',hallX-30,0,-hallL/2-140);mb.box(60,16,120,'#b8bec6',hallX+140,0,0);
 for(let i=0;i<4;i++)mb.box(30,5,40,'#8a9098',hallX+90+i*35,0,hallL/2+30);
 g.add(mb.mesh());const tower={x:tx,y:(s>=4?74:44),z:tz};
 /* Autos auf dem Parkplatz */const cars=new T.InstancedMesh(G(),mat('#ffffff'),220);const mm=new T.Matrix4(),cc=new T.Color();let ci=0;for(let i=0;i<220;i++){const x=hallX+80+(i%14)*6,z=-hallL/2+20+Math.floor(i/14)*12;if(z>hallL/2)break;mm.compose(new T.Vector3(x,.7,z),new T.Quaternion(),new T.Vector3(1.8,1.4,4.2));cars.setMatrixAt(ci,mm);cars.setColorAt(ci,cc.set(['#c0392b','#ecf0f1','#2c3e50','#7f8c8d','#2980b9','#16a085','#111'][i%7]));ci++;}cars.count=ci;g.add(cars);
 /* Lichter: Bahnränder, Mittellinie, Anflug, Rollweg, PAPI */const ep=[],cp=[],ap=[],tp=[],rp=[];for(let z=-L/2;z<=L/2;z+=60){ep.push(-W/2-1,.5,z,W/2+1,.5,z);}for(let z=-L/2+15;z<L/2;z+=30)cp.push(0,.3,z);
 for(let d=60;d<=900;d+=30){for(let k=-3;k<=3;k++)if(d%150===0||k===0)ap.push(k*3.5,.8,L/2+d);}for(let z=-L/2;z<=L/2;z+=50)tp.push(TX-16,.4,z,TX+16,.4,z);for(let k=-6;k<=6;k++)rp.push(k*W/12,.6,L/2+2);
 const LG=new T.Group();LG.add(lightPts(ep,'#fff4d0',5),lightPts(cp,'#ffffff',3),lightPts(ap,'#fff2c0',6),lightPts(tp,'#3a8bff',3.5),lightPts(rp,'#30ff60',5));g.add(LG);
 const papi=[];for(let k=0;k<4;k++){const p=lightPts([-W/2-18-k*9,1,L/2-300],'#ffffff',9);p.material=p.material.clone();g.add(p);papi.push(p);}
 /* Stadt in der Nähe */const city=buildCity(code,r,s,se,hallX);g.add(city);
 /* Meer */if(a.sea){const sea=new T.Mesh(new T.PlaneGeometry(60000,60000),mat('#2f6d8f',{roughness:.25,metalness:.3}));sea.rotation.x=-Math.PI/2;sea.position.set(-W-1600-30000,.04,0);g.add(sea);}
 g.updateMatrixWorld(true);const toW=(x,z)=>{const v=new T.Vector3(x,0,z).applyMatrix4(g.matrixWorld);return [v.x,v.z];};
 return {code,g,L,W,hdg,TX,AX,hallX,hallL,gates,papi,tower:new T.Vector3(...(()=>{const v=new T.Vector3(tower.x,tower.y,tower.z).applyMatrix4(g.matrixWorld);return [v.x,v.y,v.z];})()),toW,
  dir:[Math.sin(hdg),-Math.cos(hdg)],thrA:toW(0,L/2),thrB:toW(0,-L/2),night:[glass],lights:LG,used:{}};}
function buildCity(code,r,s,se,hallX0){const g=new T.Group();const n=[0,60,120,260,420,600][s];const wt=winTex();wt.wrapS=wt.wrapT=T.RepeatWrapping;
 const m=new T.MeshStandardMaterial({color:'#c7c2b8',map:wt,emissiveMap:wt,emissive:'#ffcf80',emissiveIntensity:0,roughness:.8});m.userData.night=1;
 const im=new T.InstancedMesh(G(),m,n);const mm=new T.Matrix4();const RC=900+s*350;const cx=hallX0+700+RC+r()*800,cz=(r()-.5)*3000;
 for(let i=0;i<n;i++){const rr2=Math.pow(r(),.7)*(900+s*350);const a2=r()*Math.PI*2;const x=cx+Math.cos(a2)*rr2,z=cz+Math.sin(a2)*rr2;const tall=Math.max(8,(1-rr2/(900+s*350))*(s>=4?220:90)*r()+8);const w=14+r()*26;
  mm.compose(new T.Vector3(x,tall/2,z),new T.Quaternion(),new T.Vector3(w,tall,w*(.6+r()*.8)));im.setMatrixAt(i,mm);}
 g.add(im);const lp=[];for(let i=0;i<n*3;i++){const rr2=r()*(1300+s*400),a2=r()*Math.PI*2;lp.push(cx+Math.cos(a2)*rr2,3,cz+Math.sin(a2)*rr2);}const sl=lightPts(lp,'#ffc870',14);g.add(sl);g.userData.sl=sl;return g;}
/* Landschaft zwischen den Flughäfen */
function nearRwy(Ap,x,z){const dx=x-Ap.g.position.x,dz=z-Ap.g.position.z;const [ux,uz]=[Math.sin(Ap.hdg),-Math.cos(Ap.hdg)];const al=dx*ux+dz*uz,lat=Math.abs(-dx*uz+dz*ux);return Math.abs(al)<26000&&lat<4500;}
function buildLand(A,B,seed){const g=new T.Group();const r=rng(seed);const se=seasonAt(A.code);const C=seasonColors(se);
 const hills=new MB();const [ax,az]=[A.g.position.x,A.g.position.z],[bx,bz]=[B?B.g.position.x:ax,B?B.g.position.z:az];const dx=bx-ax,dz=bz-az,dl=Math.hypot(dx,dz)||1;
 for(let i=0;i<46;i++){const t=r()*1.3-.15,off=(r()<.5?-1:1)*(3500+r()*14000);const x=ax+dx*t+(-dz/dl)*off,z=az+dz*t+(dx/dl)*off;const h=150+r()*650,rad=h*(2+r()*2);
  if(Math.hypot(x-ax,z-az)<9000||Math.hypot(x-bx,z-bz)<9000||nearRwy(A,x,z)||(B&&nearRwy(B,x,z)))continue;hills.cone(rad,h,C.snow?'#d6dde4':'#5e7a4a',x,0,z,7);if(h>450)hills.cone(rad*.32,h*.32,'#f4f7fa',x,h*.68,z,7);}
 g.add(hills.mesh(mat('#ffffff',{vertexColors:true,flatShading:true,roughness:.9})));
 /* Dörfer mit Lichtern */const lp=[];const vm=new MB();for(let i=0;i<34;i++){const t=r(),off=(r()-.5)*16000;const x=ax+dx*t+(-dz/dl)*off,z=az+dz*t+(dx/dl)*off;if(Math.hypot(x-ax,z-az)<4000||Math.hypot(x-bx,z-bz)<4000)continue;
  for(let k=0;k<22;k++){const hx=x+(r()-.5)*500,hz=z+(r()-.5)*500;vm.box(8+r()*8,6+r()*6,8+r()*8,['#d9cbb3','#c2b49a','#e6ddd0'][k%3],hx,0,hz);vm.box(10,3,10,['#8a3b2a','#5a5f66','#7a4b2a'][k%3],hx,8,hz);lp.push(hx,4,hz);}}
 g.add(vm.mesh());const vl=lightPts(lp,'#ffcf7a',10);g.add(vl);g.userData.vl=vl;
 /* Wälder */const tr=new T.InstancedMesh(GEOC.co8||(GEOC.co8=new T.ConeGeometry(1,1,8)),mat(C.tr,{roughness:1}),2600);const mm=new T.Matrix4();let ti=0;
 for(let f=0;f<60;f++){const t=r()*1.2-.1,off=(r()-.5)*24000;const x=ax+dx*t+(-dz/dl)*off,z=az+dz*t+(dx/dl)*off;if(Math.hypot(x-ax,z-az)<3500||Math.hypot(x-bx,z-bz)<3500)continue;
  for(let k=0;k<42&&ti<2600;k++){const h=10+r()*14;mm.compose(new T.Vector3(x+(r()-.5)*600,h/2,z+(r()-.5)*600),new T.Quaternion(),new T.Vector3(h*.32,h,h*.32));tr.setMatrixAt(ti++,mm);}}
 tr.count=ti;g.add(tr);return g;}
/* Himmel */
function mkSky(){const g=new T.SphereGeometry(90000,24,14);const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color('#3d7bd6')},hor:{value:new T.Color('#cfe3f5')},sun:{value:new T.Vector3(0,1,0)},sunC:{value:new T.Color('#fff2cc')}},
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,hor,sun,sunC;varying vec3 vP;void main(){float h=clamp(vP.y,0.,1.);vec3 c=mix(hor,top,pow(h,.55));if(vP.y<0.)c=hor*.85;float s=max(dot(vP,normalize(sun)),0.);c+=sunC*(pow(s,600.)*3.+pow(s,8.)*.25);gl_FragColor=vec4(c,1.);}'});
 const sky=new T.Mesh(g,m);sky.renderOrder=-10;return sky;}
let PUFF=null;function puffTex(){if(PUFF)return PUFF;PUFF=canvasTex(128,128,(x)=>{for(let i=0;i<14;i++){const cx=30+Math.random()*68,cy=40+Math.random()*48,r=18+Math.random()*24;const gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);}});PUFF.keep=1;return PUFF;}
function mkClouds(A,B,wx,seed){const g=new T.Group();const r=rng(seed+5);const n={sonne:8,wolken:46,regen:70,nebel:24,schnee:60,gewitter:80}[wx];const dark=wx==='regen'||wx==='gewitter'||wx==='schnee';
 const ax=A.g.position.x,az=A.g.position.z,bx=B?B.g.position.x:ax,bz=B?B.g.position.z:az;const mats=[];
 for(let i=0;i<n;i++){const t=r()*1.3-.15;const x=ax+(bx-ax)*t+(r()-.5)*30000,z=az+(bz-az)*t+(r()-.5)*30000;const y=(wx==='nebel'?250:900)+r()*(dark?1300:1800);const c=new T.Group();c.position.set(x,y,z);
  const sz=900+r()*1600;for(let k=0;k<6;k++){const m=new T.SpriteMaterial({map:puffTex(),color:dark?'#8a9099':'#ffffff',transparent:true,opacity:dark?.9:.8,depthWrite:false});mats.push(m);const sp=new T.Sprite(m);sp.position.set((r()-.5)*sz,(r()-.5)*sz*.18,(r()-.5)*sz);sp.scale.setScalar(sz*(.6+r()*.6));c.add(sp);}g.add(c);}
 g.userData.mats=mats;return g;}
/* Regen / Schnee rund um die Kamera */
function mkPrecip(kind){if(kind==='regen'||kind==='gewitter'){const n=1600,p=new Float32Array(n*6);for(let i=0;i<n;i++){const x=(Math.random()-.5)*160,y=Math.random()*120,z=(Math.random()-.5)*160;p.set([x,y,z,x+.3,y-4,z],i*6);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:'#aac4dd',transparent:true,opacity:.45,fog:false}));l.userData.k='r';l.frustumCulled=false;return l;}
 if(kind==='schnee'){const n=1400,p=new Float32Array(n*3);for(let i=0;i<n;i++)p.set([(Math.random()-.5)*160,Math.random()*120,(Math.random()-.5)*160],i*3);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
  const s=new T.Points(g,new T.PointsMaterial({color:'#ffffff',size:.5,map:glowTex(),transparent:true,depthWrite:false,fog:false}));s.userData.k='s';s.frustumCulled=false;return s;}return null;}
function stepPrecip(o,cam,dt,v){if(!o)return;o.position.copy(cam.position);o.position.y-=60;const P=o.geometry.attributes.position,a=P.array,sp=o.userData.k==='r'?60:5;
 for(let i=0;i<a.length;i+=3){a[i+1]-=sp*dt*(o.userData.k==='r'&&i%6===3?1:1);if(o.userData.k==='s'){a[i]+=Math.sin(a[i+1]*.1+i)*dt*.8;}if(a[i+1]<0){a[i+1]+=120;}}
 if(o.userData.k==='r')for(let i=0;i<a.length;i+=6){a[i+4]=a[i+1]-4;a[i+3]=a[i]+.3;a[i+5]=a[i+2];}P.needsUpdate=true;}
/* Bodenfahrzeuge auf dem Vorfeld */
function mkGroundTraffic(A){const n=14;const im=new T.InstancedMesh(G(),mat('#ffffff',{roughness:.6}),n*2);const cc=new T.Color();const veh=[];
 for(let i=0;i<n;i++){const ty=i%3;veh.push({t:Math.random(),sp:.012+Math.random()*.02,ty,lane:i%4});im.setColorAt(i*2,cc.set(['#f2c230','#e8e8e8','#2a7fff'][ty]));im.setColorAt(i*2+1,cc.set('#555'));}
 im.userData={veh,A};im.frustumCulled=false;return im;}
function stepGroundTraffic(im,dt){const {veh,A}=im.userData;const mm=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();const x0=A.AX+10,x1=A.hallX-14,z0=-A.hallL/2-40,z1=A.hallL/2+40;
 veh.forEach((v,i)=>{v.t=(v.t+v.sp*dt)%1;const per=2*((x1-x0)+(z1-z0));let d=v.t*per;let x,z,yaw;const ins=v.lane*6;
  if(d<z1-z0){x=x0+ins;z=z0+d;yaw=0;}else if((d-=z1-z0)<x1-x0){x=x0+d;z=z1-ins;yaw=Math.PI/2;}else if((d-=x1-x0)<z1-z0){x=x1-ins;z=z1-d;yaw=Math.PI;}else{d-=z1-z0;x=x1-d;z=z0+ins;yaw=-Math.PI/2;}
  const [wx,wz]=A.toW(x,z);q.setFromEuler(e.set(0,yaw-A.hdg,0));const len=v.ty===1?12:4;mm.compose(new T.Vector3(wx,1.1,wz),q,new T.Vector3(2.4,v.ty===1?3:1.8,len));im.setMatrixAt(i*2,mm);
  mm.compose(new T.Vector3(wx,.4,wz),q,new T.Vector3(2.5,.6,len+.2));im.setMatrixAt(i*2+1,mm);});im.instanceMatrix.needsUpdate=true;}
/* Menschen (Passagiere) */
function mkPeople(n){const g=new T.CapsuleGeometry?new T.CapsuleGeometry(.25,1.1,3,6):new T.CylinderGeometry(.25,.25,1.6,6);const im=new T.InstancedMesh(g,mat('#ffffff',{roughness:.8}),n);const cc=new T.Color();for(let i=0;i<n;i++)im.setColorAt(i,cc.set(['#e74c3c','#3498db','#f1c40f','#2ecc71','#9b59b6','#ecf0f1','#34495e','#e67e22'][i%8]));im.frustumCulled=false;im.count=0;return im;}
