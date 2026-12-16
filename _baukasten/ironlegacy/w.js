/* =================== WELT-ERGÄNZUNGEN: STRAND, MILITÄRBASIS, BOHRINSEL, PRÄSENTATION =================== */
const V3=(x,y,z)=>new T.Vector3(x||0,y||0,z||0);
let WORLDX={};
function buildExtras(){const g=new T.Group();
 // Strand im Westen
 const sand=new T.Mesh(new T.PlaneGeometry(BEACH.x1-BEACH.x0,BEACH.z1-BEACH.z0).rotateX(-Math.PI/2),mat('#e3cf9a',{roughness:1}));sand.position.set((BEACH.x0+BEACH.x1)/2,-1.1,(BEACH.z0+BEACH.z1)/2);g.add(sand);
 addBox(BEACH.x0,-4,BEACH.z0,BEACH.x1,-1.1,BEACH.z1,'b');const bm=new MB();const R=rng(5);
 for(let i=0;i<40;i++){const x=BEACH.x0+10+R()*(BEACH.x1-BEACH.x0-20),z=BEACH.z0+20+R()*(BEACH.z1-BEACH.z0-40);if(i%2){bm.cyl(.06,.06,2.4,'#ddd',x,-1.1,z,6);bm.cone(1.6,.7,['#ff6a6a','#3a78d2','#ffd23f','#2fbf71'][i%4],x,1.1,z,10);bm.box(1.8,.08,.7,['#ffffff','#ff6fb5','#7dfff0'][i%3],x+1.4,-1.05,z);}
  else{bm.cyl(.28,.38,7,'#8a6a42',x,-1.1,z,7);for(let k=0;k<6;k++){const a=k/6*6.28;bm.box(3.4,.12,.9,'#2f8f3a',x+Math.cos(a)*1.6,5.6,z+Math.sin(a)*1.6,-a);}}}
 g.add(bm.mesh());
 // Militärbasis „Fort Granit“
 const fb=new MB();const X=BASE.x,Z=BASE.z;fb.box(520,4,380,'#8c8d88',X,-4,Z);addBox(X-260,-4,Z-190,X+260,0,Z+190,'b');
 fb.box(480,.05,40,'#3a3d40',X,0,Z+120);for(let k=-220;k<220;k+=24)fb.box(10,.06,1.2,'#f2f2f2',X+k,0,Z+120);
 for(let k=0;k<3;k++){const hx=X-170+k*90,hz=Z-110;fb.box(70,22,50,'#6b7060',hx,0,hz);fb.box(74,2,54,'#4e5246',hx,22,hz);fb.box(40,16,.3,'#2a2c28',hx,0,hz+25.2);addBox(hx-35,0,hz-25,hx+35,24,hz+25,'b');}
 fb.box(14,40,14,'#bdbdb5',X+180,0,Z-120);fb.box(20,8,20,'#3a4a5a',X+180,40,Z-120);addBox(X+173,0,Z-127,X+187,48,Z-113,'b');
 fb.cyl(.8,.8,12,'#888',X+120,0,Z-40,8);fb.cyl(9,9,.6,'#d9d9d9',X+120,12,Z-40,20);
 for(let k=0;k<6;k++){const tx=X-60+k*22,tz=Z+40;fb.box(9,3,5,'#56603f',tx,0,tz);fb.box(5,1.8,4,'#4b5436',tx-.5,3,tz);fb.box(6,.6,.6,'#3a4030',tx+4,4,tz);addBox(tx-4.5,0,tz-2.5,tx+4.5,4.8,tz+2.5,'b');}
 for(let k=-250;k<=250;k+=10){fb.box(.3,3,.3,'#666',X+k,0,Z-189);fb.box(.3,3,.3,'#666',X+k,0,Z+189);}
 const fm=fb.mesh();fm.castShadow=true;fm.receiveShadow=true;g.add(fm);
 const flag=textSprite([{t:'FORT GRANIT',fs:54}],{bg:'rgba(40,60,30,.95)',sx:16});flag.position.set(X,30,Z-140);g.add(flag);
 // Bohrinsel „Station Kessel“
 const rb=new MB();const rx=RIG.x,rz=RIG.z,DY=18;
 for(const [lx,lz] of [[-48,-38],[48,-38],[-48,38],[48,38],[0,-38],[0,38]]){rb.cyl(2.4,2.8,DY+6,'#6b5a45',rx+lx,-6,rz+lz,10);for(let h=0;h<DY;h+=7)rb.box(96,.6,.6,'#5a4a38',rx,h,rz+lz);}
 rb.box(120,2,96,'#5c5f63',rx,DY-2,rz);addBox(rx-60,-30,rz-48,rx+60,DY,rz+48,'b');
 // Zellenblock (vorne links)
 const cx=rx-38,cz=rz-28;rb.box(30,8,.6,'#4a4d52',cx,DY,cz-10);rb.box(.6,8,20,'#4a4d52',cx-15,DY,cz);rb.box(30,.6,20,'#3a3d42',cx,DY+8,cz);
 addBox(cx-15,DY,cz-10.3,cx+15,DY+8,cz-9.7,'b');addBox(cx-15.3,DY,cz-10,cx-14.7,DY+8,cz+10,'b');addBox(cx-15,DY+8,cz-10,cx+15,DY+8.6,cz+10,'b');
 for(let k=-14;k<=14;k+=1.2){if(Math.abs(k-2)<3.6)continue;rb.box(.12,8,.12,'#9aa0a6',cx+k,DY,cz+10);}rb.box(.6,8,20,'#4a4d52',cx+15,DY,cz);addBox(cx+14.7,DY,cz-10,cx+15.3,DY+8,cz+10,'b');
 addBox(cx-15,DY,cz+9.8,cx-1.6,DY+8,cz+10.2,'b');addBox(cx+5.6,DY,cz+9.8,cx+15,DY+8,cz+10.2,'b');
 rb.box(3,.5,1.6,'#7a6a55',cx-10,DY,cz-6);
 // Werkhalle (rechts)
 const hx=rx+28,hz=rz-20;rb.box(44,12,.6,'#585c61',hx,DY,hz-18);rb.box(.6,12,36,'#585c61',hx+22,DY,hz);rb.box(44,.6,36,'#43474c',hx,DY+12,hz);
 addBox(hx-22,DY,hz-18.3,hx+22,DY+12,hz-17.7,'b');addBox(hx+21.7,DY,hz-18,hx+22.3,DY+12,hz+18,'b');addBox(hx-22,DY+12,hz-18,hx+22,DY+12.6,hz+18,'b');
 for(let k=0;k<4;k++){rb.box(6,1.2,2.4,'#6d5a40',hx-14+k*9,DY,hz-12);addBox(hx-17+k*9,DY,hz-13.2,hx-11+k*9,DY+1.2,hz-10.8,'b');}
 // Kisten, Kran, Wachturm, Landeplatz
 for(let k=0;k<12;k++){const x=rx-50+(k%6)*10+(k>5?3:0),z=rz+26+(k>5?8:0);rb.box(6,3,3,['#4b5436','#5a3a2a','#3a4a5a'][k%3],x,DY,z);addBox(x-3,DY,z-1.5,x+3,DY+3,z+1.5,'b');}
 rb.box(1.5,30,1.5,'#d9761c',rx+50,DY,rz+30);rb.box(30,1.5,1.5,'#d9761c',rx+36,DY+30,rz+30);
 rb.box(6,14,6,'#4a4d52',rx-52,DY,rz+40);rb.box(8,4,8,'#3a3d42',rx-52,DY+14,rz+40);addBox(rx-55,DY,rz-37+77,rx-49,DY+18,rz+43,'b');
 rb.cyl(10,10,.4,'#3a3d42',rx+30,DY,rz+28,20);
 const rm=rb.mesh();rm.castShadow=true;g.add(rm);
 const sign=textSprite([{t:'STATION KESSEL',fs:52},{t:'NOX',fs:40,c:'#ff6a6a'}],{bg:'rgba(30,30,30,.92)',sx:14});sign.position.set(rx,DY+22,rz-49);g.add(sign);
 WORLDX.rigY=DY;WORLDX.cell={x:cx-6,z:cz,door:{x:cx+2,z:cz+10}};WORLDX.hall={x:hx,z:hz};
 // Präsentationsbühne im Zentralpark
 const P0=CITY.park;const sx=P0.x,sz=P0.z+60;const st=new MB();st.box(40,1.6,16,'#22262e',sx,0,sz);st.box(42,.3,18,'#1c2638',sx,1.6,sz);st.box(42.4,.32,.4,'#4dd2ff',sx,1.6,sz+9);for(const x of [-21,21])st.box(1,12,1,'#555',sx+x,0,sz-7);st.box(44,1,1,'#555',sx,12,sz-7);
 addBox(sx-20,0,sz-8,sx+20,1.6,sz+8,'b');const sm=st.mesh();g.add(sm);
 const scr=new T.Mesh(new T.PlaneGeometry(30,10),new T.MeshBasicMaterial({map:canvasTex(768,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#0b1430');gr.addColorStop(1,'#1d4fa8');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='900 92px Nunito,sans-serif';x.textAlign='center';x.fillText('APEX INDUSTRIES',w/2,112);x.font='700 46px Nunito,sans-serif';x.fillStyle='#7fd8ff';x.fillText('HELIOS-Zelle · Saubere Energie für alle',w/2,190);})}));scr.position.set(sx,8,sz-6.9);g.add(scr);
 WORLDX.stage={x:sx,z:sz,y:1.6};
 // Publikum (Instanzen)
 const crowdN=180;const cg=new T.CapsuleGeometry(.25,1,3,6);cg.translate(0,.75,0);const crowd=new T.InstancedMesh(cg,new T.MeshStandardMaterial({roughness:.8}),crowdN);const M=new T.Matrix4();const cr=rng(4);
 for(let i=0;i<crowdN;i++){const x=sx+(cr()-.5)*60,z=sz+16+cr()*40;M.makeTranslation(x,0,z);crowd.setMatrixAt(i,M);crowd.setColorAt(i,new T.Color(['#c0392b','#2980b9','#27ae60','#f39c12','#8e44ad','#ecf0f1','#34495e','#e67e22'][i%8]));}
 g.add(crowd);WORLDX.crowd=crowd;crowd.visible=false;
 // Ausstellungs-Stände
 WORLDX.booths=[];[[-26,30,'HELIOS-Zelle','Eine Energiezelle so groß wie eine Faust – sie versorgt ein ganzes Haus eine Woche lang.'],[0,46,'Schwebe-Plattform','Magnetische Schubdüsen heben 300 kg Fracht – leise und ohne Abgase.'],[26,30,'Rettungsdrohne','Findet Verschüttete mit Wärmekameras und bringt Medikamente.']].forEach(([dx,dz,n,d],i)=>{const b=new MB();b.box(6,1,4,'#2a2e36',sx+dx,0,sz+dz);b.box(5,.1,3,'#2a7fff',sx+dx,1,sz+dz);const m=b.mesh();g.add(m);
  const obj=i===0?new T.Mesh(GEOC.hex||(GEOC.hex=new T.CylinderGeometry(.06,.06,.03,6)),glowMat('#7fd8ff',2.5)):i===1?new T.Mesh(new T.CylinderGeometry(1.2,1.2,.3,20),mat('#c3ccd6',{metalness:.8,roughness:.2})):enemyModel('drohne');
  if(i===0){obj.scale.set(8,20,8);}obj.position.set(sx+dx,2.4,sz+dz);g.add(obj);const lab=textSprite([{t:n,fs:44}],{sx:4});lab.position.set(sx+dx,4.6,sz+dz);g.add(lab);WORLDX.booths.push({x:sx+dx,z:sz+dz,n,d,obj,seen:false});});
 SC.add(g);WORLDX.g=g;}
/* Leuchtsäulen für Ziele */
const BEACONS=[];
function beacon(x,y,z,col,h){const g=new T.Group();const m=new T.Mesh(new T.CylinderGeometry(2.2,2.2,h||260,16,1,true),new T.MeshBasicMaterial({color:col||'#ffd23f',transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide,fog:false}));m.position.y=(h||260)/2;g.add(m);
 const r=new T.Mesh(new T.TorusGeometry(3.2,.25,6,24),new T.MeshBasicMaterial({color:col||'#ffd23f',fog:false}));r.rotation.x=Math.PI/2;r.position.y=.6;g.add(r);g.position.set(x,y,z);SC.add(g);g.userData.r=r;BEACONS.push(g);return g;}
function clearBeacons(){for(const b of BEACONS)SC.remove(b);BEACONS.length=0;}
/* =================== EFFEKTE =================== */
const FX=[];let LIGHTP=null;
function initFx(){LIGHTP=new T.PointLight('#ffb35a',0,60,2);SC.add(LIGHTP);}
function fxBeam(a,b,col,w,life){const L=a.distanceTo(b);if(L<.01)return;const m=new T.Mesh(GEOC.beam||(GEOC.beam=new T.CylinderGeometry(1,1,1,8,1,true).rotateX(Math.PI/2)),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));
 m.position.copy(a).lerp(b,.5);m.lookAt(b);m.scale.set(w,w,L);SC.add(m);const core=new T.Mesh(GEOC.beam,new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.9,depthWrite:false}));core.scale.set(.35,.35,1);m.add(core);FX.push({m,t:0,life:life||.12,k:'beam',w});return m;}
function fxBoom(p,size,col){const m=new T.Mesh(GEOC.sp,new T.MeshBasicMaterial({color:col||'#ffb35a',transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false}));m.position.copy(p);m.scale.setScalar(.3);SC.add(m);FX.push({m,t:0,life:.5,k:'boom',s:size||4});
 const sm=new T.Mesh(GEOC.sp,new T.MeshStandardMaterial({color:'#3a3a3a',transparent:true,opacity:.7,roughness:1,depthWrite:false}));sm.position.copy(p);sm.scale.setScalar(size*.5);SC.add(sm);FX.push({m:sm,t:0,life:1.6,k:'smoke',s:size*1.6});
 if(LIGHTP){LIGHTP.position.copy(p);LIGHTP.intensity=Math.max(LIGHTP.intensity,size*400);}fxSpark(p,'#ffd36b',14,size*3);}
function fxSpark(p,col,n,sp){const pos=[],vel=[];for(let i=0;i<n;i++){pos.push(p.x,p.y,p.z);const v=V3(Math.random()-.5,Math.random()-.2,Math.random()-.5).normalize().multiplyScalar((sp||6)*(.4+Math.random()));vel.push(v);}
 const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));const m=new T.Points(gg,new T.PointsMaterial({color:col,size:.18,map:GEOC.dot||(GEOC.dot=canvasTex(32,32,(x)=>{const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.4,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);})),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));SC.add(m);FX.push({m,t:0,life:.6,k:'spark',vel});}
function fxRing(p,r,col){const m=new T.Mesh(GEOC.ring||(GEOC.ring=new T.TorusGeometry(1,.08,6,40)),new T.MeshBasicMaterial({color:col||'#7fd8ff',transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=Math.PI/2;m.position.copy(p);SC.add(m);FX.push({m,t:0,life:.6,k:'ring',r});}
function fxFlame(p,dir,col){const m=new T.Mesh(GEOC.sp,new T.MeshBasicMaterial({color:col||'#ffb35a',transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));m.position.copy(p);m.scale.setScalar(.18);SC.add(m);FX.push({m,t:0,life:.25,k:'flame',v:dir.clone()});}
const BOLTS=[];function bolt(a,b,col){const pts=[];const n=10;for(let i=0;i<=n;i++){const p=a.clone().lerp(b,i/n);if(i>0&&i<n){p.x+=(Math.random()-.5)*20;p.z+=(Math.random()-.5)*20;}pts.push(p);}const l=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:col||'#fff',transparent:true}));SC.add(l);BOLTS.push({l,t:.35});}
function stepBolts(dt){for(let i=BOLTS.length-1;i>=0;i--){const b=BOLTS[i];b.t-=dt;b.l.material.opacity=Math.max(0,b.t/.35);if(b.t<=0){SC.remove(b.l);b.l.geometry.dispose();BOLTS.splice(i,1);}}}
function stepFx(dt){if(LIGHTP)LIGHTP.intensity*=Math.pow(.02,dt);
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;const k=f.t/f.life;const m=f.m;
  if(f.k==='beam'){m.material.opacity=.9*(1-k);m.scale.x=m.scale.y=f.w*(1-k*.6);}
  else if(f.k==='boom'){m.scale.setScalar(.3+f.s*Math.sqrt(k));m.material.opacity=1-k;m.material.color.setHSL(.08-k*.06,1,.6-k*.3);}
  else if(f.k==='smoke'){m.scale.setScalar(f.s*(.4+k*.7));m.position.y+=dt*3;m.material.opacity=.6*(1-k);}
  else if(f.k==='ring'){m.scale.setScalar(.5+f.r*k);m.material.opacity=.9*(1-k);}
  else if(f.k==='flame'){m.position.addScaledVector(f.v,dt);m.scale.setScalar(.18+k*.35);m.material.opacity=.6*(1-k);}
  else if(f.k==='spark'){const a=m.geometry.attributes.position;for(let j=0;j<f.vel.length;j++){f.vel[j].y-=12*dt;a.setXYZ(j,a.getX(j)+f.vel[j].x*dt,a.getY(j)+f.vel[j].y*dt,a.getZ(j)+f.vel[j].z*dt);}a.needsUpdate=true;m.material.opacity=1-k;}
  if(f.t>=f.life){SC.remove(m);if(f.k==='spark'||f.k==='beam')m.geometry!==GEOC.beam&&m.geometry.dispose();m.material.dispose();FX.splice(i,1);}}}
let SHAKE=0;function shake(a){SHAKE=Math.max(SHAKE,a);}
function popTxt(t,col,big){const d=document.createElement('div');d.className='pop'+(big?' big':'');d.style.color=col||'#fff';d.textContent=t;d.style.left=(40+Math.random()*20)+'%';d.style.top=(36+Math.random()*12)+'%';$('#pops').appendChild(d);setTimeout(()=>d.remove(),1300);}
