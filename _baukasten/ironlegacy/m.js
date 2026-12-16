/* =================== MODELLE: ADRIAN, RÜSTUNGEN, GEGNER =================== */
function custOf(s){const c=(S&&S.cust&&S.cust[s.id])||{};return {c1:c.c1||s.c1,c2:c.c2||s.c2,lt:c.lt||s.lt,helm:c.helm??(s.id==='sturm'?1:s.id==='polar'?2:s.id==='titan'?0:s.id==='legacy'?3:0),sh:c.sh??(s.id==='titan'?3:s.id==='vulkan'?2:s.id==='mk1'?1:0)};}
const ARMAT={};
function panelTex(lava){return canvasTex(256,256,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=2;const r=rng(lava?77:33);
 for(let i=0;i<9;i++){const X=r()*w,Y=r()*h,W2=40+r()*90,H2=30+r()*80;x.strokeRect(X,Y,W2,H2);}x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke();
 x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<30;i++){x.beginPath();x.arc(r()*w,r()*h,1.6,0,7);x.fill();}});}
function lavaTex(){return canvasTex(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=3;const r=rng(9);for(let i=0;i<16;i++){let X=r()*w,Y=r()*h;x.beginPath();x.moveTo(X,Y);for(let k=0;k<5;k++){X+=(r()-.5)*70;Y+=(r()-.5)*70;x.lineTo(X,Y);}x.stroke();}});}
function armorMats(s){const c=custOf(s);const key=s.id+c.c1+c.c2+c.lt;if(ARMAT[key])return ARMAT[key];
 const pt=GEOC.panel||(GEOC.panel=panelTex());const isMk1=s.id==='mk1';
 const m1=new T.MeshStandardMaterial({color:c.c1,map:pt,metalness:isMk1?.55:.88,roughness:isMk1?.62:.26});
 const m2=new T.MeshStandardMaterial({color:c.c2,map:pt,metalness:isMk1?.5:.8,roughness:isMk1?.7:.32});
 if(s.id==='vulkan'){const lt=GEOC.lava||(GEOC.lava=lavaTex());m1.emissiveMap=lt;m1.emissive=new T.Color(c.lt);m1.emissiveIntensity=1.6;}
 const gl=new T.MeshStandardMaterial({color:c.lt,emissive:c.lt,emissiveIntensity:2.4,roughness:.3});
 const dark=new T.MeshStandardMaterial({color:'#15181d',metalness:.6,roughness:.4});
 const visor=new T.MeshStandardMaterial({color:'#0b1016',emissive:c.lt,emissiveIntensity:1.2,metalness:.8,roughness:.12});
 for(const m of [m1,m2,gl,dark,visor])m.keep=1;return ARMAT[key]={m1,m2,gl,dark,visor,c};}
/* Adrian im Anzug (Kleidung) */
let ADRM=null;
function adrianRig(){if(!ADRM)ADRM={jacket:mat('#1f2533',{roughness:.7}),pants:mat('#252a35',{roughness:.75}),skin:mat('#e2b38f',{roughness:.65}),hair:mat('#2b1d14',{roughness:.9}),shirt:mat('#f2f2f2',{roughness:.6}),shoe:mat('#121212',{roughness:.4})};
 const g=mkRig({m1:ADRM.jacket,m2:ADRM.pants,headM:ADRM.skin,handM:ADRM.skin,footM:ADRM.shoe});const J=g.userData.J;
 const hair=new T.Mesh(GEOC.hs,ADRM.hair);hair.scale.set(.12,.07,.135);hair.position.set(0,.2,-.01);J.neck.add(hair);
 const beard=new T.Mesh(G(),ADRM.hair);beard.scale.set(.09,.04,.03);beard.position.set(0,.03,.11);J.neck.add(beard);
 const shirt=new T.Mesh(G(),ADRM.shirt);shirt.scale.set(.1,.2,.02);shirt.position.set(0,-.12,.125);J.chest.add(shirt);
 const tie=new T.Mesh(G(),mat('#2a5fae'));tie.scale.set(.03,.16,.01);tie.position.set(0,-.14,.137);J.chest.add(tie);
 g.userData.base=[];g.traverse(o=>{if(o.isMesh)g.userData.base.push(o);});g.userData.armor=[];return g;}
/* Rüstungsteile an die Gelenke hängen – jedes Teil einzeln (für die Animationen) */
function addArmor(rig,s,M0){removeArmorMeshes(rig);const J=rig.userData.J;const M=M0||armorMats(s);const c=M.c;const A=[];const mk1=s.id==='mk1';const bulk=s.id==='titan'?1.12:s.id==='sturm'?.94:1;
 const add=(j,mesh,ord,grp)=>{mesh.castShadow=true;J[j].add(mesh);A.push({m:mesh,j,p:mesh.position.clone(),q:mesh.quaternion.clone(),s:mesh.scale.clone(),ord,grp:grp||j});return mesh;};
 const cap=(r,l,m,x,y,z,sx,sz)=>{const k=new T.Mesh(capG(r*bulk,l),m);k.position.set(x,y,z);if(sx)k.scale.set(sx,1,sz||sx);return k;};
 const bx=(w,h,d,m,x,y,z)=>{const k=new T.Mesh(G(),m);k.scale.set(w*bulk,h,d*bulk);k.position.set(x,y,z);return k;};
 // Stiefel + Schienbeine
 for(const sd of ['L','R']){add('kn'+sd,bx(.14,.12,.3,M.m2,0,-.43,.05),0,'fuss'+sd);const fl=new T.Mesh(GEOC.disc||(GEOC.disc=new T.CircleGeometry(.055,14)),M.gl);fl.rotation.x=Math.PI/2;fl.position.set(0,-.495,.02);add('kn'+sd,fl,0,'fuss'+sd);
  add('kn'+sd,mk1?bx(.16,.36,.17,M.m1,0,-.2,0):cap(.078,.26,M.m1,0,-.2,0),1,'bein'+sd);if(!mk1)add('kn'+sd,bx(.06,.18,.04,M.m2,0,-.16,.075),1,'bein'+sd);
  add('kn'+sd,bx(.12,.08,.08,M.m2,0,-.02,.06),1,'bein'+sd);
  add('hip'+sd,mk1?bx(.2,.4,.2,M.m1,0,-.22,0):cap(.092,.28,M.m1,0,-.22,0),2,'ober'+sd);}
 // Becken, Rumpf, Rücken
 add('body',bx(.36,.16,.26,M.m2,0,-.02,0),3,'rumpf');
 if(mk1){add('spine',bx(.46,.52,.34,M.m1,0,.3,0),4,'rumpf');for(let i=0;i<8;i++)add('spine',bx(.03,.03,.02,M.dark,-.18+(i%4)*.12,.12+Math.floor(i/4)*.36,.175),4,'rumpf');}
 else{const t=cap(.2,.3,M.m1,0,.3,0,1.28,.86);add('spine',t,4,'rumpf');for(let i=0;i<3;i++)add('spine',bx(.24-i*.02,.045,.05,M.m2,0,.06+i*.065,.135),4,'rumpf');
  add('chest',bx(.36,.14,.12,M.m2,0,-.02,.12),4,'rumpf');}
 const back=bx(.3,.36,.1,M.m2,0,-.14,-.17);add('chest',back,4,'ruecken');
 for(const x of [-.08,.08]){const n=new T.Mesh(GEOC.noz||(GEOC.noz=new T.CylinderGeometry(.045,.06,.16,10)),M.dark);n.position.set(x,-.34,-.2);add('chest',n,4,'ruecken');const f=new T.Mesh(GEOC.disc,M.gl);f.rotation.x=Math.PI/2;f.scale.setScalar(.8);f.position.set(x,-.425,-.2);add('chest',f,4,'ruecken');}
 // Kern (sechseckig, kein runder Reaktor)
 const core=new T.Mesh(GEOC.hex||(GEOC.hex=new T.CylinderGeometry(.06,.06,.03,6)),M.gl);core.rotation.x=Math.PI/2;core.rotation.y=Math.PI/6;core.position.set(0,-.06,mk1?.18:.17);add('chest',core,5,'kern');
 const ring=new T.Mesh(GEOC.hexr||(GEOC.hexr=new T.TorusGeometry(.075,.012,4,6)),M.m2);ring.position.set(0,-.06,mk1?.185:.175);ring.rotation.z=Math.PI/6;add('chest',ring,5,'kern');
 // Schultern nach Form
 const shp=c.sh;for(const sd of ['L','R']){const sx=sd==='L'?-1:1;let m;
  if(shp===0){m=new T.Mesh(GEOC.hs,M.m2);m.scale.set(.11*bulk,.08,.1*bulk);m.position.set(sx*.03,.02,0);}
  else if(shp===1){m=bx(.17,.07,.2,M.m2,sx*.04,.04,0);m.rotation.z=sx*-.35;}
  else if(shp===2){m=bx(.16,.05,.2,M.m2,sx*.05,.05,0);m.rotation.z=sx*-.6;const bl=bx(.04,.12,.16,M.m1,sx*.11,.1,0);bl.rotation.z=sx*-.4;add('sh'+sd,bl,6,'schulter'+sd);}
  else{m=new T.Mesh(GEOC.noz,M.m2);m.scale.set(1.4,1.1,1.4);m.rotation.z=Math.PI/2;m.position.set(sx*.05,.04,0);const gg=new T.Mesh(GEOC.disc,M.gl);gg.rotation.y=sx*Math.PI/2;gg.position.set(sx*.13,.04,0);add('sh'+sd,gg,6,'schulter'+sd);}
  add('sh'+sd,m,6,'schulter'+sd);
  add('sh'+sd,mk1?bx(.13,.24,.13,M.m1,0,-.14,0):cap(.07,.18,M.m1,0,-.14,0),7,'arm'+sd);
  add('el'+sd,mk1?bx(.13,.24,.13,M.m1,0,-.13,0):cap(.066,.18,M.m1,0,-.13,0),8,'arm'+sd);
  add('el'+sd,bx(.13,.04,.13,M.m2,0,-.06,0),8,'arm'+sd);
  add('el'+sd,bx(.12,.13,.11,M.m2,0,-.29,0),8,'hand'+sd);
  const pa=new T.Mesh(GEOC.disc,M.gl);pa.rotation.x=Math.PI/2;pa.position.set(0,-.358,0);pa.scale.setScalar(.75);add('el'+sd,pa,8,'hand'+sd);}
 // Helm
 if(mk1){add('neck',bx(.26,.3,.27,M.m1,0,.12,0),9,'helm');add('neck',bx(.17,.025,.02,M.gl,0,.15,.14),9,'helm');for(const x of [-.1,.1])add('neck',bx(.03,.03,.02,M.dark,x,.03,.14),9,'helm');}
 else{const d=new T.Mesh(GEOC.hs,M.m1);d.scale.set(.138,.162,.152);d.position.y=.12;add('neck',d,9,'helm');
  const v=new T.Mesh(GEOC.vis2||(GEOC.vis2=new T.SphereGeometry(1,28,6,Math.PI/2-1.1,2.2,1.42,.26)),M.visor);v.scale.set(.143,.166,.157);v.position.y=.12;add('neck',v,9,'helm');
  const jaw=bx(.2,.07,.09,M.m2,0,.02,.09);add('neck',jaw,9,'helm');const ch=bx(.1,.05,.06,M.m2,0,-.01,.12);add('neck',ch,9,'helm');
  if(c.helm===1)add('neck',bx(.03,.06,.26,M.m2,0,.28,-.01),9,'helm');
  if(c.helm===2)for(const x of [-.13,.13]){const a=new T.Mesh(GEOC.ant||(GEOC.ant=new T.CylinderGeometry(.008,.014,.18,6)),M.m2);a.position.set(x,.24,-.04);a.rotation.z=-x*1.6;add('neck',a,9,'helm');}
  if(c.helm===3){const sp=new T.Mesh(GEOC.spk||(GEOC.spk=new T.ConeGeometry(.03,.14,4)),M.m2);sp.rotation.x=Math.PI/2+.3;sp.position.set(0,.24,.11);add('neck',sp,9,'helm');}}
 rig.userData.armor=A;rig.userData.suit=s.id;return A;}
function removeArmorMeshes(rig){for(const a of rig.userData.armor||[]){a.m.parent&&a.m.parent.remove(a.m);}rig.userData.armor=[];}
function armorShow(rig,on){for(const a of rig.userData.armor){a.m.visible=on;a.m.position.copy(a.p);a.m.quaternion.copy(a.q);a.m.scale.copy(a.s);}}
/* zusätzliche Posen für den Flug */
function pose2(name,t,o){o=o||{};const P={};const s=Math.sin(t);
 switch(name){
  case 'hover':{const fw=o.fw||0,sd=o.sd||0;P.spine=[.18*fw,0,-.15*sd];P.neck=[-.1*fw,0,0];P.shL=[.15-fw*.25,0,-.32];P.shR=[.15-fw*.25,0,.32];P.elL=[-.25,0,0];P.elR=[-.25,0,0];P.hipL=[-.12+s*.06,0,-.06];P.hipR=[-.04-s*.06,0,.06];P.knL=[.35,0,0];P.knR=[.2,0,0];return P;}
  case 'flyfast':P.neck=[-1.0,0,0];P.shL=[.25,0,-.32];P.shR=[.25,0,.32];P.elL=[-.05,0,0];P.elR=[-.05,0,0];P.hipL=[.05,0,-.05];P.hipR=[.05,0,.05];P.knL=[.12+s*.04,0,0];P.knR=[.1-s*.04,0,0];return P;
  case 'flyfwd':P.neck=[-1.0,0,0];P.shL=[-3.0,0,-.15];P.shR=[.25,0,.3];P.elL=[0,0,0];P.elR=[-.1,0,0];P.hipL=[.05,0,0];P.hipR=[.05,0,0];P.knL=[.12,0,0];P.knR=[.25,0,0];return P;
  case 'back':P.spine=[-.35,0,0];P.neck=[.2,0,0];P.shL=[-.6,0,-.5];P.shR=[-.6,0,.5];P.elL=[-.4,0,0];P.elR=[-.4,0,0];P.hipL=[-.5,0,0];P.hipR=[-.3,0,0];P.knL=[.9,0,0];P.knR=[.7,0,0];return P;
  case 'takeoff':P.spine=[.3,0,0];P.shL=[.3,0,-.5];P.shR=[.3,0,.5];P.elL=[-.3,0,0];P.elR=[-.3,0,0];P.hipL=[-.9,0,0];P.hipR=[-.9,0,0];P.knL=[1.6,0,0];P.knR=[1.6,0,0];return P;
  case 'summon':P.spine=[-.05,0,0];P.neck=[-.1,0,0];P.shL=[0,0,-.75];P.shR=[0,0,.75];P.elL=[-.15,0,0];P.elR=[-.15,0,0];P.hipL=[0,0,-.12];P.hipR=[0,0,.12];P.knL=[.03,0,0];P.knR=[.03,0,0];return P;
  case 'tumble':P.spine=[s*.6,0,Math.cos(t)*.5];P.shL=[-1.5+s,0,-1];P.shR=[-1.5-s,0,1];P.hipL=[-.6,0,-.3];P.hipR=[-1,0,.3];P.knL=[1.2,0,0];P.knR=[.6,0,0];return P;
  case 'chest':P.spine=[-.15,0,0];P.shL=[-.2,0,-1.2];P.shR=[-.2,0,1.2];P.elL=[-.3,0,0];P.elR=[-.3,0,0];P.hipL=[-.2,0,0];P.hipR=[-.2,0,0];P.knL=[.3,0,0];P.knR=[.3,0,0];return P;
  case 'push':P.spine=[.2,0,0];P.shL=[-1.4,0,-.2];P.shR=[-1.4,0,.2];P.elL=[0,0,0];P.elR=[0,0,0];P.hipL=[-.4,0,0];P.knL=[.6,0,0];P.hipR=[.2,0,0];P.knR=[.2,0,0];return P;
  case 'beamR':P.spine=[0,.25,0];P.shR=[-1.55,0,.05];P.elR=[0,0,0];P.shL=[-.2,0,-.35];P.elL=[-.6,0,0];P.hipL=[-.1,0,0];P.knL=[.2,0,0];P.hipR=[-.1,0,0];P.knR=[.2,0,0];return P;
  case 'beamL':P.spine=[0,-.25,0];P.shL=[-1.55,0,-.05];P.elL=[0,0,0];P.shR=[-.2,0,.35];P.elR=[-.6,0,0];P.hipL=[-.1,0,0];P.knL=[.2,0,0];P.hipR=[-.1,0,0];P.knR=[.2,0,0];return P;
  case 'walk':{P.spine=[.05,s*.05,0];P.hipL=[-s*.55,0,0];P.hipR=[s*.55,0,0];P.knL=[.2+Math.max(0,s)*.8,0,0];P.knR=[.2+Math.max(0,-s)*.8,0,0];P.shL=[s*.45,0,-.12];P.shR=[-s*.45,0,.12];P.elL=[-.4,0,0];P.elR=[-.4,0,0];return P;}
  case 'heavy':{P.spine=[.12,s*.08,0];P.hipL=[-s*.4,0,-.1];P.hipR=[s*.4,0,.1];P.knL=[.3+Math.max(0,s)*.6,0,0];P.knR=[.3+Math.max(0,-s)*.6,0,0];P.shL=[s*.25,0,-.3];P.shR=[-s*.25,0,.3];P.elL=[-.5,0,0];P.elR=[-.5,0,0];return P;}
  case 'talk':P.shL=[.05,0,-.12];P.shR=[-.4+s*.15,0,.2];P.elR=[-1.1,0,0];P.elL=[-.15,0,0];P.spine=[0,s*.05,0];P.neck=[0,s*.1,0];return P;
  case 'sit':P.hipL=[-1.5,0,-.1];P.hipR=[-1.5,0,.1];P.knL=[1.5,0,0];P.knR=[1.5,0,0];P.shL=[.1,0,-.2];P.shR=[.1,0,.2];P.elL=[-.8,0,0];P.elR=[-.8,0,0];P.spine=[.15,0,0];return P;
 }
 return pose(name,t,o);}
/* Gegner */
const ENEMYT={
 soldat:{n:'NOX-Soldat',hp:60,dmg:5,sp:4.4,r:40,xp:20,cr:40},
 schwer:{n:'NOX-Panzertrupp',hp:180,dmg:9,sp:3.4,r:35,xp:45,cr:90,big:1.25},
 drohne:{n:'Kampfdrohne',hp:45,dmg:4,sp:14,r:60,xp:20,cr:40,fly:1},
 wache:{n:'Wache',hp:45,dmg:4,sp:4,r:35,xp:15,cr:20},
 van:{n:'Fluchtwagen',hp:700,dmg:0,sp:0,r:0,xp:80,cr:300,veh:1},
};
const EMAT={};
function enemyModel(tp){const E=ENEMYT[tp];if(E.fly){const g=new T.Group();const b=new MB();b.box(1.3,.4,1.3,'#2b2f36',0,-.2,0);b.box(.5,.25,.6,'#1a1d22',0,-.45,.1);for(const [x,z] of [[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){b.cyl(.5,.5,.05,'#555b63',x,.18,z,14);b.box(1,.08,.14,'#3a3f47',x/2,0,z/2,Math.atan2(x,z));}const m=b.mesh();m.castShadow=true;g.add(m);
  const eye=new T.Mesh(GEOC.sp,new T.MeshBasicMaterial({color:'#ff3030'}));eye.scale.setScalar(.14);eye.position.set(0,-.4,.4);g.add(eye);return g;}
 if(!EMAT[tp])EMAT[tp]={m1:mat(tp==='wache'?'#4a4436':'#262a30',{roughness:.8}),m2:mat(tp==='schwer'?'#3a3f46':'#15171b',{roughness:.7,metalness:tp==='schwer'?.5:.1}),skin:mat('#b98a66')};
 const M=EMAT[tp];const g=mkRig({m1:M.m1,m2:M.m2,headM:M.skin,handM:M.m2,bulk:E.big||1});const J=g.userData.J;
 const hel=new T.Mesh(GEOC.hs,M.m2);hel.scale.set(.13,.1,.14);hel.position.y=.18;J.neck.add(hel);const vz=new T.Mesh(G(),mat('#ff3b3b',{emissive:'#ff2020',emissiveIntensity:1.2}));vz.scale.set(.16,.025,.02);vz.position.set(0,.14,.125);J.neck.add(vz);
 const gun=new T.Mesh(G(),mat('#111'));gun.scale.set(.07,.09,.45);gun.position.set(0,-.3,.16);J.elR.add(gun);if(E.big){const sh=new T.Mesh(G(),M.m2);sh.scale.set(.5,.35,.08);sh.position.set(0,.3,.2);J.spine.add(sh);g.scale.setScalar(E.big);}
 return g;}
/* Kampfhubschrauber „Krähe“ */
function gunshipModel(){const g=new T.Group();const b=new MB();b.box(3,2.4,8,'#2a2e33',0,-1.2,0);b.box(2.4,1.2,2.6,'#101418',0,.2,2.2);b.box(.8,.8,7,'#2a2e33',0,-.4,-6.5);b.box(.2,2.2,1.6,'#2a2e33',0,0,-9.8);b.box(6,.3,1.2,'#33383e',0,-1.6,.5);
 for(const x of [-3,3]){b.cyl(.35,.35,1.6,'#444',x,-2.1,.5,8);}b.box(.4,.8,.4,'#111',0,1.2,0);const m=b.mesh();m.castShadow=true;g.add(m);
 const rot=new T.Mesh(new T.BoxGeometry(14,.08,.5),mat('#1a1a1a'));rot.position.y=1.7;g.add(rot);const rot2=rot.clone();rot2.rotation.y=Math.PI/2;g.add(rot2);g.userData.rot=[rot,rot2];
 const tr=new T.Mesh(new T.BoxGeometry(.1,3,.3),mat('#1a1a1a'));tr.position.set(.3,0,-9.8);g.add(tr);g.userData.tr=tr;
 const l=new T.Mesh(GEOC.sp,new T.MeshBasicMaterial({color:'#ff3030'}));l.scale.setScalar(.2);l.position.set(0,-1.2,4);g.add(l);return g;}
/* Boss: Obsidian-Rüstung (Viktor Kael) */
function obsidianRig(){const r=adrianRig();const pt=GEOC.panel||(GEOC.panel=panelTex());const M={m1:new T.MeshStandardMaterial({color:'#18191e',metalness:.9,roughness:.25,map:pt}),m2:new T.MeshStandardMaterial({color:'#3a2f4a',metalness:.8,roughness:.3,map:pt}),gl:new T.MeshStandardMaterial({color:'#c48bff',emissive:'#b86bff',emissiveIntensity:2.6}),dark:mat('#0b0b0e'),visor:new T.MeshStandardMaterial({color:'#000',emissive:'#b86bff',emissiveIntensity:1.6}),c:{c1:'#18191e',c2:'#3a2f4a',lt:'#b86bff',helm:3,sh:2}};
 addArmor(r,{id:'obsidian'},M);r.scale.setScalar(1.45);return r;}
/* NPC-Figuren für Zwischensequenzen */
function npcRig(kind){const cols={mira:['#6b2a4a','#2a2a33','#7a4a34','#3a2414'],voss:['#8a8f95','#3a3d44','#e0b08a','#d9d9d9'],kael:['#2b2b30','#1c1c20','#e8c4a2','#6b6b6b'],pilot:['#4a5a3a','#3a4a2a','#c9946b','#222'],ramirez:['#4b5a3a','#3a4a2a','#b07a52','#1a1a1a']}[kind]||['#555','#333','#c9946b','#222'];
 const g=mkRig({m1:mat(cols[0],{roughness:.7}),m2:mat(cols[1],{roughness:.75}),headM:mat(cols[2]),handM:mat(cols[2])});const J=g.userData.J;const hair=new T.Mesh(GEOC.hs,mat(cols[3],{roughness:.9}));hair.scale.set(.124,kind==='mira'?.12:.075,.14);hair.position.set(0,kind==='mira'?.14:.19,-.02);J.neck.add(hair);
 if(kind==='mira'){const tail=new T.Mesh(capG(.05,.18),mat(cols[3]));tail.position.set(0,.05,-.13);J.neck.add(tail);}
 if(kind==='voss'){const gl=new T.Mesh(G(),mat('#222'));gl.scale.set(.17,.03,.02);gl.position.set(0,.14,.125);J.neck.add(gl);}
 return g;}
