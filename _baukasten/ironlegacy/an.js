/* =================== ANZUG BESCHWÖREN / ABLEGEN =================== */
const ease=u=>u<0?0:u>1?1:1-Math.pow(1-u,3);const easeIn=u=>u<0?0:u>1?1:u*u;
function canSuit(){const P=PL;if(!P||P.anim||P.dead>0||P.tumble>0)return 'Gerade nicht möglich.';if(LOCK.suit)return 'In dieser Szene kannst du den Anzug nicht wechseln.';return null;}
function toggleSuit(){const why=canSuit();if(why){toast('🔒 '+why,'bad');return;}
 if(PL.suitOn){if(PL.p.y>groundY(PL.p)+2.5&&!SUITMAP[PL.suitId].hop){toast('🛬 Erst landen – sonst fällst du ohne Rüstung herunter!','bad');return;}startSuitAnim(PL.suitId,-1);}
 else{const id=S.suit;if(!id||!S.owned[id]){toast('🦾 Noch kein Anzug freigeschaltet.','bad');return;}if(PL.st!=='walk'){toast('Erst auf festem Boden stehen.','bad');return;}startSuitAnim(id,1);}}
function suitIdx(id){return SUITS.findIndex(s=>s.id===id);}
function startSuitAnim(id,dir,rig,onDone,preview){const s=SUITMAP[id];const R0=rig||PL.rig;const st=s.st;if(dir>0)addArmor(R0,s);
 const root=R0.parent||R0;root.updateMatrixWorld(true);const A=R0.userData.armor;const J=R0.userData.J;const W=new T.Vector3();
 const AS=preview?GAR.sc:SC;const center=R0.localToWorld(V3(0,1.1,0));const core=J.chest.localToWorld(V3(0,-.06,.17));const items=[];const extra={};const R=rng(Date.now()%100000);
 const tw=a=>J[a.j].localToWorld(a.p.clone());
 for(const a of A){const it={a,d:0,tt:.5,done:0,from:null,q0:new T.Quaternion().setFromEuler(new T.Euler(R()*6,R()*6,R()*6))};const t=tw(a);
  if(st==='fly'){it.d=(dir>0?a.ord:9-a.ord)*.2+R()*.08;it.tt=.55;const ang=R()*6.28;it.from=center.clone().add(V3(Math.cos(ang)*16,5+R()*10,Math.sin(ang)*16));}
  else if(st==='drone'){it.d=(dir>0?a.ord:9-a.ord)*.24+R()*.1;it.tt=.9;it.from=center.clone().add(V3((R()-.5)*16,26+R()*6,(R()-.5)*16));}
  else if(st==='capsule'){it.d=(dir>0?1.25:.95)+(dir>0?a.ord:9-a.ord)*.08+R()*.04;it.tt=.3;}
  else if(st==='nano'){const dd=t.distanceTo(core);it.d=dir>0?.35+dd*1.5:.2+(1.6-dd)*1.1;it.tt=.32;}
  else if(st==='ring'){it.y=t.y;it.tt=.18;}
  else if(st==='bolt'){it.d=(dir>0?a.ord:9-a.ord)*.32+R()*.1;it.tt=.42;it.from=center.clone().add(V3((R()-.5)*3,-1.2,(R()-.5)*3));}
  items.push(it);if(dir>0){a.m.visible=false;}}
 if(st==='ring'){const ys=items.map(i=>i.y);extra.y0=Math.max(...ys)+.25;extra.y1=Math.min(...ys)-.25;const L=dir>0?1.7:1.2;items.forEach(i=>{const u=(extra.y0-i.y)/(extra.y0-extra.y1);i.d=.3+(dir>0?u:1-u)*L;});
  const rg=new T.Mesh(new T.TorusGeometry(.95,.05,8,48),new T.MeshBasicMaterial({color:custOf(s).lt,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));rg.rotation.x=Math.PI/2;AS.add(rg);extra.ring=rg;extra.L=L;}
 if(st==='capsule'){const cg=new T.Group();const b=new MB();b.box(1.6,2.6,1.4,'#3a3f46',0,0,0);b.box(1.7,.3,1.5,'#d9761c',0,2.6,0);b.cone(.9,.8,'#2a2e33',0,2.9,0,8);b.box(1.8,.4,1.6,'#22262c',0,-.2,0);const cm=b.mesh();cg.add(cm);
  const door=new T.Group();const dm=new T.Mesh(G(),mat('#56603f',{metalness:.6,roughness:.4}));dm.scale.set(1.5,2.4,.12);dm.position.set(.75,1.3,0);door.add(dm);door.position.set(-.75,0,.72);cg.add(door);extra.door=door;
  const fl=new T.Mesh(new T.ConeGeometry(.6,2.5,10,1,true),new T.MeshBasicMaterial({color:'#ffb35a',transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));fl.rotation.x=Math.PI;fl.position.y=-1.4;cg.add(fl);extra.fl=fl;
  const back=V3(-Math.sin(PL&&!preview?PL.yaw:0),0,-Math.cos(PL&&!preview?PL.yaw:0));const base=R0.localToWorld(V3(0,0,0)).add(preview?V3(0,0,-2.4):back.multiplyScalar(2.6));cg.position.copy(base);cg.rotation.y=Math.atan2(center.x-base.x,center.z-base.z);AS.add(cg);extra.cap=cg;extra.base=base;
  items.forEach(i=>{i.from=null;});}
 if(st==='drone'){extra.drones=items.map(()=>{const d=new T.Group();const b=new MB();b.box(.4,.1,.4,'#2b2f36',0,0,0);for(const [x,z] of [[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]])b.cyl(.14,.14,.02,'#9aa3ad',x,.1,z,10);b.ball(.05,custOf(s).lt,0,-.04,.2);d.add(b.mesh());d.visible=false;AS.add(d);return d;});}
 if(st==='nano'){fxRing(core,1.2,custOf(s).lt);}
 let dur=0;for(const i of items)dur=Math.max(dur,i.d+i.tt);dur+=st==='capsule'?(dir>0?1.3:1.6):.5;
 const an={id,s,st,dir,t:0,dur,items,extra,rig:R0,center,core,onDone,preview,lt:custOf(s).lt};
 if(!preview){PL.anim=an;LOCK.cam=1;startSuitCam(an);sSummonStart(s,dir);}else{GAR.anim=an;sSummonStart(s,dir);}
 if(dir<0&&st==='bolt'){/* Platten fallen ab: in die Welt lösen */}
 return an;}
function stepSuitAnim(dt,an){an=an||PL.anim;if(!an)return;an.t+=dt;const R0=an.rig;(R0.parent||R0).updateMatrixWorld(true);const J=R0.userData.J;const t=an.t;const ex=an.extra;
 const toLocal=(a,w)=>J[a.j].worldToLocal(w.clone());const tw=a=>J[a.j].localToWorld(a.p.clone());
 if(an.st==='capsule'&&ex.cap){const base=ex.base;let y;if(an.dir>0){y=t<.8?base.y+60*(1-easeIn(t/.8)):base.y;if(t>=.8&&!ex.hit){ex.hit=1;fxBoom(base.clone().add(V3(0,.5,0)),3,'#ffb35a');shake(.6);sBoom();}ex.door.rotation.y=-Math.min(1.9,Math.max(0,(t-.95)*6));ex.fl.visible=t<.8;
   if(t>an.dur-.9){y=base.y+easeIn((t-(an.dur-.9))/.9)*80;ex.fl.visible=true;ex.door.rotation.y=-1.9+Math.min(1.9,(t-(an.dur-.9))*6);}}
  else{y=t<.9?base.y+50*(1-easeIn(t/.9)):base.y;if(t>=.9&&!ex.hit){ex.hit=1;fxBoom(base.clone().add(V3(0,.5,0)),2.5,'#ffb35a');shake(.5);sBoom();}ex.door.rotation.y=-Math.min(1.9,Math.max(0,(t-.9)*6));ex.fl.visible=t<.9;if(t>an.dur-.8){y=base.y+easeIn((t-(an.dur-.8))/.8)*80;ex.fl.visible=true;ex.door.rotation.y=-1.9+Math.min(1.9,(t-(an.dur-.8))*7);}}
  ex.cap.position.y=y;}
 if(an.st==='ring'&&ex.ring){const L=ex.L;const u=Math.max(0,Math.min(1,(t-.3)/L));const yy=an.dir>0?ex.y0+(ex.y1-ex.y0)*u:ex.y1+(ex.y0-ex.y1)*u;const c=R0.localToWorld(V3(0,0,0));ex.ring.position.set(c.x,yy,c.z);ex.ring.scale.setScalar(1+Math.sin(t*12)*.05);ex.ring.material.opacity=t>an.dur-.4?Math.max(0,(an.dur-t)/.4):.95;}
 an.items.forEach((it,k)=>{const a=it.a;const u=(t-it.d)/it.tt;const m=a.m;
  if(an.dir>0){if(u<0){m.visible=false;if(an.st==='drone'){const d=ex.drones[k];if(t>it.d-.6){d.visible=true;const w=it.from.clone();w.y+=(1-(t-(it.d-.6))/.6)*4;d.position.copy(w);}}return;}
   m.visible=true;const T1=tw(a);
   if(an.st==='nano'||an.st==='ring'){m.position.copy(a.p);m.quaternion.copy(a.q);m.scale.copy(a.s).multiplyScalar(ease(u));}
   else{const from=it.from||(ex.cap?ex.cap.position.clone().add(V3(0,1.3,0)):T1);const e=an.st==='bolt'?easeIn(Math.min(1,u)):ease(u);const w=from.clone().lerp(T1,e);
    if(an.st==='fly'){const side=V3(-(T1.z-from.z),0,T1.x-from.x).normalize();w.addScaledVector(side,Math.sin(Math.min(1,u)*Math.PI)*2.5);w.y+=Math.sin(Math.min(1,u)*Math.PI)*1.5;}
    m.position.copy(u>=1?a.p:toLocal(a,w));m.quaternion.copy(it.q0).slerp(a.q,Math.min(1,e));m.scale.copy(a.s);
    if(an.st==='drone'){const d=ex.drones[k];d.visible=true;if(u<1)d.position.copy(w).add(V3(0,.3,0));else{const v=(t-it.d-it.tt);d.position.copy(T1).add(V3(0,.3+v*14,v*3));if(v>1.2)d.visible=false;}}}
   if(u>=1&&!it.done){it.done=1;m.position.copy(a.p);m.quaternion.copy(a.q);m.scale.copy(a.s);sAttach(an.s,a.ord,an.st);if(an.st!=='nano'&&an.st!=='ring')fxSpark(T1,an.st==='bolt'?'#ffb35a':an.lt,an.st==='bolt'?14:6,an.st==='bolt'?6:3);else if(k%3===0)fxSpark(T1,an.lt,4,2);if(an.st==='bolt'&&!an.preview)shake(.18);}}
  else{ // ablegen
   if(u<0)return;const T1=tw(a);
   if(an.st==='nano'||an.st==='ring'){m.scale.copy(a.s).multiplyScalar(1-ease(u));if(u>=1)m.visible=false;if(!it.done){it.done=1;if(k%3===0)fxSpark(T1,an.lt,4,2);sAttach(an.s,a.ord,an.st,1);}}
   else if(an.st==='bolt'){if(!it.done){it.done=1;sAttach(an.s,a.ord,'bolt',1);const wq=new T.Quaternion();m.getWorldQuaternion(wq);const ws=new T.Vector3();m.getWorldScale(ws);m.parent.remove(m);m.position.copy(T1);m.quaternion.copy(wq);m.scale.copy(ws);SC.add(m);LOOSE.push({m,v:V3((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3),w:V3(Math.random()*4,Math.random()*4,0),t:6});}}
   else{if(!it.done){it.done=1;it.start=T1.clone();sAttach(an.s,a.ord,an.st,1);const ang=Math.random()*6.28;it.to=an.st==='capsule'?ex.cap.position.clone().add(V3(0,1.3,0)):an.center.clone().add(V3(Math.cos(ang)*18,an.st==='drone'?28:12+Math.random()*8,Math.sin(ang)*18));}
    const e=an.st==='capsule'?ease(u):easeIn(u);const w=it.start.clone().lerp(it.to,Math.min(1,e));m.position.copy(toLocal(a,w));m.quaternion.copy(a.q).slerp(it.q0,Math.min(1,e));if(u>=1)m.visible=false;
    if(an.st==='drone'){const d=ex.drones[k];d.visible=u<1.1;d.position.copy(w).add(V3(0,.3,0));}}}});
 if(t>=an.dur)finishSuitAnim(an);}
function finishSuitAnim(an){const ex=an.extra;const rm=o=>o&&o.parent&&o.parent.remove(o);rm(ex.ring);rm(ex.cap);if(ex.drones)ex.drones.forEach(rm);
 if(an.dir>0){armorShow(an.rig,true);}else{removeArmorMeshes(an.rig);}
 if(an.preview){GAR.anim=null;if(an.onDone)an.onDone();return;}
 PL.anim=null;LOCK.cam=0;CAMO=null;if(an.dir>0){PL.suitOn=true;PL.suitId=an.id;PL.en=maxEn();PL.hp=maxHp();setFlameColor(an.lt);document.body.classList.add('armored');say('aria',ARIA_HELLO[an.id]||'Systeme online.');sSuitReady(an.s);}
 else{PL.suitOn=false;PL.suitId=null;PL.hp=100;document.body.classList.remove('armored');}
 if(an.onDone)an.onDone();if(MISSION&&MISSION.onSuit)MISSION.onSuit(an.dir>0);}
const ARIA_HELLO={mk1:'MK-I läuft. Langsam, aber er hält was aus.',aegis:'Aegis online. Alle Flugsysteme bereit, Adrian.',sturm:'Sturmvogel bereit. Halt dich fest – der ist schnell!',titan:'Titan-Panzerung verriegelt. Waffensysteme geladen.',schatten:'Schattenläufer aktiv. Nano-Schicht stabil.',polar:'Polarlicht bereit. Energiekern bei hundert Prozent.',vulkan:'Vulkan online. Achtung, heiße Oberfläche!',legacy:'Vermächtnis online. Das ist unser bester Anzug, Adrian.'};
/* lose Teile (MK-I fällt ab) */
const LOOSE=[];function stepLoose(dt){for(let i=LOOSE.length-1;i>=0;i--){const l=LOOSE[i];l.t-=dt;l.v.y-=18*dt;l.m.position.addScaledVector(l.v,dt);l.m.rotation.x+=l.w.x*dt;l.m.rotation.y+=l.w.y*dt;const g=floorAt(l.m.position.x,l.m.position.y+.3,l.m.position.z);if(l.m.position.y<g+.05){l.m.position.y=g+.05;l.v.y*=-.3;l.v.x*=.6;l.v.z*=.6;l.w.multiplyScalar(.6);}
  if(l.t<1)l.m.scale.multiplyScalar(Math.pow(.05,dt));if(l.t<=0){SC.remove(l.m);LOOSE.splice(i,1);}}}
/* Kinokamera während der Beschwörung */
function startSuitCam(an){let ang=PL.yaw+.4;const P=PL.p.clone();CAMO=dt=>{ang+=dt*(an.st==='bolt'?.25:.55);const r=an.st==='capsule'?6:an.st==='drone'?5:4;const h=an.st==='capsule'||an.st==='drone'?2.6:1.7;
 const want=V3(P.x+Math.sin(ang)*r,P.y+h,P.z+Math.cos(ang)*r);const tg=V3(P.x,P.y+1.1+(an.st==='drone'?.6:0),P.z);const dir=want.clone().sub(tg);const L=dir.length();dir.normalize();const hit=rayCast(tg,dir,L);if(hit&&hit.t<L)want.copy(tg).addScaledVector(dir,Math.max(1,hit.t-.3));
 CAM.position.lerp(want,Math.min(1,dt*4));if(SHAKE>0){SHAKE=Math.max(0,SHAKE-dt*1.5);CAM.position.x+=(Math.random()-.5)*SHAKE;CAM.position.y+=(Math.random()-.5)*SHAKE;}CAM.lookAt(tg);if(CAM.fov!==55){CAM.fov=55;CAM.updateProjectionMatrix();}};}
