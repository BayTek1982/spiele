/* =================== KAMPF, GEGNER, BOSSE =================== */
const LATERQ=[];function laterMs(f,ms){LATERQ.push({t:(ms||0)/1000,f});}function stepLater(dt){for(let i=LATERQ.length-1;i>=0;i--){const q=LATERQ[i];q.t-=dt;if(q.t<=0){LATERQ.splice(i,1);try{q.f();}catch(e){console.error(e);}}}}
const ENEMIES=[],PROJ=[];let BOSSF=null,TARGET=null,AIMPT=null,CHESTB=null;
function spawnEnemy(tp,x,y,z,tag){const E=ENEMYT[tp];const g=enemyModel(tp);SC.add(g);const e={tp,E,g,p:V3(x,y,z),v:V3(),hp:E.hp*(1+(S.chap>=5?.25:0)),hpMax:E.hp*(1+(S.chap>=5?.25:0)),t:Math.random()*5,cd:1+Math.random()*2,yaw:0,tag:tag||'',down:0,dead:0,alt:y,orb:Math.random()*6.28};if(E.fly&&y<4)e.p.y=e.alt=floorAt(x,999,z)+12+Math.random()*10;ENEMIES.push(e);return e;}
function clearEnemies(tag){for(let i=ENEMIES.length-1;i>=0;i--){const e=ENEMIES[i];if(!tag||e.tag===tag){SC.remove(e.g);ENEMIES.splice(i,1);}}}
function aliveCount(tag){return ENEMIES.filter(e=>!e.dead&&(!tag||e.tag===tag)).length+(BOSSF&&!BOSSF.dead&&(!tag||BOSSF.tag===tag)?1:0);}
function eCenter(e){return e.p.clone().add(V3(0,e.E.fly?0:e.veh?1.6:1.2*(e.E.big||1),0));}
function los(a,b){const d=b.clone().sub(a);const L=d.length();d.normalize();const h=rayCast(a,d,L);return !h||h.t>L-1;}
function stepEnemies(dt){const P=PL;const pc=P.p.clone().add(V3(0,1.1,0));
 for(let i=ENEMIES.length-1;i>=0;i--){const e=ENEMIES[i];e.t+=dt;
  if(e.veh){if(e.dead&&!e.boom){e.boom=1;fxBoom(e.p.clone().add(V3(0,1.5,0)),6);sBoom();shake(.5);e.g.material.color.set('#1a1a1a');}if(e.dead){e.dead+=dt;if(e.dead>6){SC.remove(e.g);ENEMIES.splice(i,1);const j=VANS.indexOf(e);if(j>=0)VANS.splice(j,1);}}continue;}
  if(e.dead){e.dead+=dt;if(e.E.fly){e.v.y-=20*dt;e.p.addScaledVector(e.v,dt);e.g.rotation.z+=dt*5;const g=floorAt(e.p.x,e.p.y+1,e.p.z);if(e.p.y<=g&&!e.boom){e.boom=1;fxBoom(e.p.clone(),3);sBoom();e.g.visible=false;}}else applyPose(e.g,pose('down',0),Math.min(1,dt*8));
   e.g.position.copy(e.p);if(e.dead>3.5){SC.remove(e.g);ENEMIES.splice(i,1);}continue;}
  const d=pc.distanceTo(e.p);const aggro=!e.calm&&(d<(e.E.r+30)||e.aggro);
  if(e.down>0){e.down-=dt;e.v.y-=22*dt;e.v.x*=Math.pow(.2,dt);e.v.z*=Math.pow(.2,dt);e.p.addScaledVector(e.v,dt);collide(e.p,e.v,.4,1.8);const g=floorAt(e.p.x,e.p.y+.5,e.p.z);if(e.p.y<g){e.p.y=g;e.v.y=0;}if(e.g.userData.J)applyPose(e.g,pose('down',0),Math.min(1,dt*10));e.g.position.copy(e.p);continue;}
  if(e.E.fly){e.orb+=dt*.5;const want=P.p.clone().add(V3(Math.cos(e.orb)*22,7+Math.sin(e.t*.7)*3,Math.sin(e.orb)*22));if(!aggro)want.copy(e.p).add(V3(Math.sin(e.t)*2,Math.sin(e.t*1.3),Math.cos(e.t)*2));
   const acc=want.sub(e.p);const L=acc.length();if(L>1)e.v.lerp(acc.normalize().multiplyScalar(Math.min(e.E.sp,L)),Math.min(1,dt*1.5));e.p.addScaledVector(e.v,dt);collide(e.p,e.v,.9,.8);const fl=floorAt(e.p.x,e.p.y+1,e.p.z);if(e.p.y<fl+3)e.p.y=fl+3;
   e.g.position.copy(e.p);e.g.rotation.set(e.v.z*.04,Math.atan2(pc.x-e.p.x,pc.z-e.p.z),-e.v.x*.04);}
  else{const tx=pc.x-e.p.x,tz=pc.z-e.p.z;const hd=Math.hypot(tx,tz);let mv=0;
   if(aggro){e.yaw=Math.atan2(tx,tz);const keep=e.tp==='schwer'?8:16;if(hd>keep+4)mv=1;else if(hd<keep-5)mv=-.6;}
   const sp=e.E.sp*mv;e.v.x+=(Math.sin(e.yaw)*sp-e.v.x)*Math.min(1,dt*6);e.v.z+=(Math.cos(e.yaw)*sp-e.v.z)*Math.min(1,dt*6);e.v.y-=22*dt;e.p.addScaledVector(e.v,dt);collide(e.p,e.v,.4,1.8);const g=floorAt(e.p.x,e.p.y+.5,e.p.z);if(e.p.y<g){e.p.y=g;e.v.y=0;}
   if(e.p.y<-1.5&&overWater(e.p.x,e.p.z)){e.hp=0;killEnemy(e);continue;}
   e.g.position.copy(e.p);e.g.rotation.y=e.yaw;const hs=Math.hypot(e.v.x,e.v.z);applyPose(e.g,hs>.5?pose('run',e.t*8,{sp:.8}):(aggro&&d<e.E.r?pose('aim',e.t):pose('idle',e.t)),Math.min(1,dt*10));}
  // schießen
  if(aggro&&d<e.E.r+10&&P.dead<=0&&!CUT){e.cd-=dt;if(e.cd<=0){e.cd=(e.E.fly?1.3:1.7)+Math.random()*1.2;const mz=e.E.fly?e.p.clone().add(V3(0,-.4,.4)):e.p.clone().add(V3(Math.sin(e.yaw)*.5,1.45*(e.E.big||1),Math.cos(e.yaw)*.5));
    if(los(mz,pc)){const lead=pc.clone().addScaledVector(P.v,d/80*.6);const spread=P.st==='fly'?3:1.4;lead.add(V3((Math.random()-.5)*spread,(Math.random()-.5)*spread,(Math.random()-.5)*spread));const n=e.tp==='schwer'?3:e.E.fly?2:1;
     for(let k=0;k<n;k++)laterMs(()=>{if(!e.dead)eShoot(mz,lead,e.E.dmg,'bullet');},k*110);}}}}}
function eShoot(from,to,dmg,kind){const v=to.clone().sub(from).normalize().multiplyScalar(kind==='bullet'?85:kind==='orb'?40:30);const m=new T.Mesh(kind==='bullet'?(GEOC.bul||(GEOC.bul=new T.CylinderGeometry(.06,.06,1.6,5).rotateX(Math.PI/2))):GEOC.sp,new T.MeshBasicMaterial({color:kind==='bullet'?'#ffcf5a':kind==='orb'?'#c48bff':'#ff6a3a'}));
 if(kind!=='bullet')m.scale.setScalar(kind==='orb'?.5:.35);m.position.copy(from);m.lookAt(to);SC.add(m);PROJ.push({p:from.clone(),v,m,dmg,kind,from:'e',life:kind==='bullet'?2:6});if(kind==='bullet')sShot();}
function stepProj(dt){const P=PL;const pc=P.p.clone().add(V3(0,1,0));
 for(let i=PROJ.length-1;i>=0;i--){const q=PROJ[i];q.life-=dt;
  if(q.kind==='rocket'||q.kind==='erocket'){const tg=q.tgt&&(q.tgt.dead?null:q.tgt.isBoss?q.tgt.center():eCenter(q.tgt));const aim=q.from==='e'?pc:tg;
   if(aim){const want=aim.clone().sub(q.p).normalize().multiplyScalar(q.v.length());q.v.lerp(want,Math.min(1,dt*(q.from==='e'?1.2:5)));}
   if(q.from==='p')q.v.multiplyScalar(1+dt*.8);if(q.v.length()>140)q.v.setLength(140);if(Math.random()<.6)fxFlame(q.p.clone(),q.v.clone().multiplyScalar(-.05),'#ffd8a0');q.m.lookAt(q.p.clone().add(q.v));}
  const step=q.v.clone().multiplyScalar(dt);const L=step.length();const dir=step.clone().normalize();const h=rayCast(q.p,dir,L);
  let hitP=null;if(h&&h.t<=L)hitP=q.p.clone().addScaledVector(dir,h.t);
  if(q.from==='e'){const cl=closestOnSeg(pc,q.p,q.p.clone().add(step));if(cl.distanceTo(pc)<(q.kind==='bullet'?.9:1.6)&&P.dead<=0){if(P.dodgeT>0||P.inv>0){}else{hurtPlayer(q.dmg,'Treffer');if(q.kind!=='bullet'){fxBoom(pc.clone(),2.5,q.kind==='orb'?'#c48bff':'#ff8a3a');sBoom();}else fxSpark(pc.clone(),'#ffd36b',5,4);}q.life=0;}}
  else{const rr=q.kind==='rocket'?2.8:0;for(const e of ENEMIES){if(e.dead)continue;const c=eCenter(e);const cl=closestOnSeg(c,q.p,q.p.clone().add(step));if(cl.distanceTo(c)<(e.veh?3.2:1.6)+rr){hitP=c;break;}}
   if(BOSSF&&!BOSSF.dead){const c=BOSSF.center();const cl=closestOnSeg(c,q.p,q.p.clone().add(step));if(cl.distanceTo(c)<BOSSF.r)hitP=c;}}
  q.p.add(step);q.m.position.copy(q.p);
  if(hitP||q.life<=0){if(q.from==='p'&&q.kind==='rocket'){explodeAt(hitP||q.p,7,q.dmg);}else if(q.from==='e'&&q.kind!=='bullet'&&hitP){fxBoom(hitP,2,'#ff8a3a');}else if(hitP)fxSpark(hitP,'#ffd36b',4,3);SC.remove(q.m);PROJ.splice(i,1);}}}
function closestOnSeg(p,a,b){const ab=b.clone().sub(a);const t=Math.max(0,Math.min(1,p.clone().sub(a).dot(ab)/Math.max(1e-6,ab.lengthSq())));return a.clone().addScaledVector(ab,t);}
function explodeAt(p,r,dmg){fxBoom(p.clone(),r*.7);sBoom();shake(Math.max(0,.6-PL.p.distanceTo(p)/80));for(const e of ENEMIES){if(e.dead)continue;const d=eCenter(e).distanceTo(p);if(d<r){hitEnemy(e,dmg*(1-d/r*.5),eCenter(e).sub(p).normalize(),10);}}
 if(BOSSF&&!BOSSF.dead&&BOSSF.center().distanceTo(p)<r+BOSSF.r)BOSSF.hurt(dmg*.8,'rocket');if(MISSION&&MISSION.onBlast)MISSION.onBlast(p,r,dmg);}
function hitEnemy(e,dmg,dir,kb){if(e.dead)return;e.hp-=dmg;e.aggro=1;fxSpark(eCenter(e),'#ffd36b',5,4);if(dmg>=14)popTxt(Math.round(dmg),'#ffd36b');
 if(kb&&dir&&!e.veh){e.v.addScaledVector(dir,kb);if(!e.E.fly&&kb>=8){e.down=1.2;e.v.y=Math.max(e.v.y,kb*.4);}}
 if(e.hp<=0)killEnemy(e);}
function killEnemy(e){e.dead=.01;e.hp=0;S.stats.kills++;addXP(e.E.xp);S.cr+=e.E.cr;if(e.E.fly){e.v.y=2;}sKill();if(MISSION&&MISSION.onKill)MISSION.onKill(e);if(ACTIVITY&&ACTIVITY.onKill)ACTIVITY.onKill(e);}
/* Zielerfassung */
function findTarget(maxAng,range){const cf=camFwd();const cp=CAM.position;let best=null,bs=1e9;const cand=ENEMIES.filter(e=>!e.dead).map(e=>({e,c:eCenter(e)}));if(BOSSF&&!BOSSF.dead)cand.push({e:BOSSF,c:BOSSF.center()});
 for(const {e,c} of cand){const d=c.clone().sub(cp);const L=d.length();if(L>range)continue;const ang=Math.acos(Math.max(-1,Math.min(1,d.normalize().dot(cf))));if(ang>maxAng)continue;const sc=ang*3+L/range;if(sc<bs&&los(PL.p.clone().add(V3(0,1.5,0)),c)){bs=sc;best=e;}}return best;}
function aimPoint(){const cf=camFwd();const o=CAM.position.clone();const h=rayCast(o,cf,400);return h?o.addScaledVector(cf,h.t):o.addScaledVector(cf,300);}
function targetsInFront(n){const cf=camFwd();const cp=CAM.position;const L=[];for(const e of ENEMIES){if(e.dead)continue;const c=eCenter(e);const d=c.clone().sub(cp);const dl=d.length();if(dl>320)continue;if(d.normalize().dot(cf)<.55)continue;if(!los(PL.p.clone().add(V3(0,1.5,0)),c))continue;L.push({e,s:dl});}
 if(BOSSF&&!BOSSF.dead)L.unshift({e:BOSSF,s:0});L.sort((a,b)=>a.s-b.s);return L.slice(0,n).map(x=>x.e);}
function palm(right){const J=PL.rig.userData.J;return (right?J.elR:J.elL).localToWorld(V3(0,-.4,0));}
function playerCombat(dt){const P=PL;if(!P||P.dead>0||P.anim||CUT){if(CHESTB)CHESTB.visible=false;return;}const s=suitObj();P.beamT-=dt;P.atkT-=dt;P.pushT-=dt;P.dodgeT-=dt;P.chestT-=dt;
 TARGET=s?findTarget(.2,s.hop?60:320):null;AIMPT=null;
 const lt=s?custOf(s).lt:'#fff';
 if(IN.suitP){IN.suitP=0;toggleSuit();}
 if(IN.actP){IN.actP=0;interact();}
 if(IN.dodgeP){IN.dodgeP=0;if(P.cdDodge<=0&&(!s||P.en>=6)){P.cdDodge=.9;P.dodgeT=.42;P.inv=.45;if(s)P.en-=6;const fwd=V3(-Math.sin(CY),0,-Math.cos(CY)),right=V3(Math.cos(CY),0,-Math.sin(CY));let d=fwd.clone().multiplyScalar(IN.my).addScaledVector(right,IN.mx);if(d.lengthSq()<.01)d=right.clone().multiplyScalar(Math.random()<.5?1:-1);d.normalize();P.v.addScaledVector(d,P.st==='walk'?(s?16:9):26);sWhoosh(1);}}
 if(IN.meleeP){IN.meleeP=0;if(P.atkT<-.05){const fast=P.st==='fly'&&P.v.length()>30;let best=null,bd=fast?7:3.4;for(const e of ENEMIES){if(e.dead)continue;const d=eCenter(e).distanceTo(P.p.clone().add(V3(0,1,0)));if(d<bd){bd=d;best=e;}}
   P.atkN=(P.atkN+1)%3;P.atkPose=['punchR','punchL','kick'][P.atkN];P.atkT=.32;const dmg=s?(fast?70:22+(s.id==='titan'?10:0)+(s.hop?14:0)):7;
   if(best){const dir=eCenter(best).sub(P.p).setY(.3).normalize();laterMs(()=>{if(!best.dead){hitEnemy(best,dmg,dir,s?(fast?20:P.atkN===2?14:7):3);sPunch(!!s);shake(s?.2:.05);}},90);if(s&&!fast)P.v.addScaledVector(dir,3);}
   else if(BOSSF&&!BOSSF.dead&&BOSSF.center().distanceTo(P.p)<(BOSSF.r+3)){BOSSF.hurt(dmg*(BOSSF.stun>0?3:1),'melee');sPunch(true);shake(.3);}
   else{sSwing();if(MISSION&&MISSION.onMelee)MISSION.onMelee(P.p.clone().add(V3(-Math.sin(CY)*1.6,1.2,-Math.cos(CY)*1.6)),dmg);}}}
 if(!s){if(CHESTB)CHESTB.visible=false;return;}
 if(IN.pushP){IN.pushP=0;if(P.cdPush<=0&&P.en>=15){P.cdPush=3.5;P.en-=15;P.pushT=.45;shockwave(P.p,13,26,false);}else if(P.cdPush>0)toast('💥 Stoßwelle lädt noch …','',900);}
 if(IN.rkP){IN.rkP=0;if(!s.rk){toast('🎯 Dieser Anzug hat keine Raketen.','bad',1400);}else if(P.cdRk>0){toast('🎯 Raketen laden noch ('+Math.ceil(P.cdRk)+' s)','',900);}else if(P.en<12){toast('🔋 Zu wenig Energie','bad',900);}
  else{P.cdRk=5;P.en-=12;const n=s.rk+2*(S.tech.rak||0);const tg=targetsInFront(1+(S.tech.scan||0)*2);const ap=aimPoint();const J=P.rig.userData.J;
   for(let k=0;k<n;k++){laterMs(()=>{const from=J.chest.localToWorld(V3((k%2?.25:-.25),.1,-.2));const t=tg.length?tg[k%tg.length]:null;const to=t?(t.isBoss?t.center():eCenter(t)):ap;const v=to.clone().sub(from).normalize().multiplyScalar(30).add(V3((Math.random()-.5)*14,8+Math.random()*6,(Math.random()-.5)*14));
    const m=new T.Mesh(GEOC.rk||(GEOC.rk=new T.CylinderGeometry(.08,.1,.7,6).rotateX(Math.PI/2)),mat('#dfe6ee',{metalness:.6}));m.position.copy(from);SC.add(m);PROJ.push({p:from.clone(),v,m,dmg:70,kind:'rocket',from:'p',life:5,tgt:t});sRocket();},k*90);}}}
 // Brust-Strahl
 if(IN.chest&&P.en>2&&!s.hop){P.chestCharge=(P.chestCharge||0)+dt;P.chestT=.15;if(P.chestCharge>.3){P.en-=22*dt;const J=P.rig.userData.J;const from=J.chest.localToWorld(V3(0,-.06,.3));const to=TARGET?(TARGET.isBoss?TARGET.center():eCenter(TARGET)):aimPoint();const dir=to.clone().sub(from).normalize();const h=rayCast(from,dir,400);const L=h?h.t:Math.min(400,from.distanceTo(to)+60);const end=from.clone().addScaledVector(dir,L);
   if(!CHESTB){CHESTB=new T.Mesh(GEOC.beam||(GEOC.beam=new T.CylinderGeometry(1,1,1,8,1,true).rotateX(Math.PI/2)),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));SC.add(CHESTB);}
   CHESTB.visible=true;CHESTB.material.color.set(lt);CHESTB.position.copy(from).lerp(end,.5);CHESTB.lookAt(end);const w=.32+Math.sin(P.t*50)*.05;CHESTB.scale.set(w,w,L);if(Math.random()<.5)fxSpark(end,lt,3,4);
   const dps=(80+(S.tech.brust||0)*35)*(1+stat('en')*.3);beamDamage(from,end,1.6,dps*dt,false);sBeamLoop(1);}else sBeamLoop(.4);}
 else{P.chestCharge=0;if(CHESTB)CHESTB.visible=false;sBeamLoop(0);}
 // Handstrahlen
 P.fireCd=(P.fireCd||0)-dt;if(IN.fire&&P.fireCd<=0&&P.en>=1.2&&!(IN.chest&&P.chestCharge>.3)){const rate=s.id==='sturm'?.15:s.id==='titan'?.3:s.hop?.12:.21;P.fireCd=rate;P.en-=s.hop?.6:1.3;P.fireHand=1-P.fireHand;P.beamT=.35;
  const from=palm(!P.fireHand);const range=s.hop?35:320;let to=TARGET?(TARGET.isBoss?TARGET.center():eCenter(TARGET)):aimPoint();const dir=to.clone().sub(from).normalize();const h=rayCast(from,dir,range);const L=Math.min(h?h.t:range,from.distanceTo(to)+2,range);const end=from.clone().addScaledVector(dir,L);
  if(s.hop){for(let k=0;k<4;k++)fxFlame(from.clone(),dir.clone().multiplyScalar(30).add(V3((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),'#ffb35a');beamDamage(from,end,2.2,9,false);sFlame();}
  else{fxBeam(from,end,lt,.09+(s.id==='titan'?.05:0),.1);fxSpark(end,lt,3,3);beamDamage(from,end,1.3,(s.id==='titan'?22:14)*(1+stat('en')*.2),true);sZap(s);}}}
function beamDamage(a,b,rad,dmg,once){let hit=false;for(const e of ENEMIES){if(e.dead)continue;const c=eCenter(e);if(closestOnSeg(c,a,b).distanceTo(c)<rad+(e.E.fly?.6:0)+(e.veh?1.8:0)){hitEnemy(e,dmg,b.clone().sub(a).normalize(),once?2:0);hit=true;if(once)break;}}
 if(BOSSF&&!BOSSF.dead){const c=BOSSF.center();if(closestOnSeg(c,a,b).distanceTo(c)<BOSSF.r+rad)BOSSF.hurt(dmg,once?'hand':'chest');}if(MISSION&&MISSION.onBeam)MISSION.onBeam(a,b,dmg);return hit;}
function shockwave(p,r,dmg,landing){fxRing(p.clone().add(V3(0,.6,0)),r,'#bfe9ff');fxRing(p.clone().add(V3(0,1.2,0)),r*.7,'#ffffff');sPush();shake(.4);
 for(const e of ENEMIES){if(e.dead)continue;const c=eCenter(e);const d=c.distanceTo(p);if(d<r){const dir=c.clone().sub(p).setY(.4).normalize();hitEnemy(e,dmg*(1-d/r*.5),dir,landing?12:22);}}
 for(const q of PROJ)if(q.from==='e'&&q.p.distanceTo(p)<r){q.life=0;}if(BOSSF&&!BOSSF.dead&&BOSSF.center().distanceTo(p)<r+BOSSF.r)BOSSF.hurt(dmg,'push');}
/* =================== BOSSE =================== */
function bossKrahe(x,y,z,tag){const g=gunshipModel();SC.add(g);const B={isBoss:1,id:'krahe',n:'Kampfhubschrauber „Krähe“',g,p:V3(x,y,z),v:V3(),hp:1100,hpMax:1100,r:5,t:0,tag,cd:3,rk:6,phase:1,drones:0,
 center(){return this.p.clone();},hurt(d,k){if(this.dead)return;this.hp-=d*(k==='rocket'?1.4:1);if(d>=14)popTxt(Math.round(d),'#ffb35a');if(this.hp<=0){this.dead=1;this.hp=0;sBoom();fxBoom(this.p.clone(),6);this.v.set(0,-2,0);if(MISSION&&MISSION.onBoss)MISSION.onBoss(this);}},
 step(dt){this.t+=dt;const g=this.g;g.userData.rot.forEach((r,i)=>r.rotation.y+=dt*(30+i));g.userData.tr.rotation.x+=dt*40;
  if(this.dead){this.v.y-=10*dt;this.p.addScaledVector(this.v,dt);g.rotation.y+=dt*4;g.position.copy(this.p);if(Math.random()<.3)fxFlame(this.p.clone(),V3(0,2,0),'#555');if(this.p.y<=floorAt(this.p.x,this.p.y+2,this.p.z)+1&&!this.boom){this.boom=1;fxBoom(this.p.clone(),10);sBoom();shake(.8);g.visible=false;}return;}
  const P=PL.p;const ang=this.t*.18;const want=V3(P.x+Math.cos(ang)*75,Math.max(45,P.y+22),P.z+Math.sin(ang)*75);const fl=floorAt(want.x,999,want.z);if(want.y<fl+25)want.y=fl+25;
  this.v.lerp(want.sub(this.p).multiplyScalar(.6),Math.min(1,dt));if(this.v.length()>32)this.v.setLength(32);this.p.addScaledVector(this.v,dt);g.position.copy(this.p);g.rotation.set(this.v.z*.01,Math.atan2(P.x-this.p.x,P.z-this.p.z),-this.v.x*.01);
  if(this.hp<this.hpMax*.5&&!this.drones){this.drones=1;for(let k=0;k<3;k++)spawnEnemy('drohne',this.p.x+(k-1)*6,this.p.y,this.p.z,this.tag);say('aria','Er setzt Drohnen ab!');}
  this.cd-=dt;if(this.cd<=0&&PL.dead<=0&&!CUT){const pc=PL.p.clone().add(V3(0,1,0));if(Math.random()<.45){this.cd=5.5;for(let k=0;k<4;k++)laterMs(()=>{if(!this.dead)eShoot(this.p.clone().add(V3((k%2?2:-2),-1.6,1)),pc,16,'erocket');},k*260);toast('⚠️ Raketen! Ausweichen (Q) oder Stoßwelle (G)','bad',1600);}
   else{this.cd=2.4;for(let k=0;k<8;k++)laterMs(()=>{if(!this.dead){const lead=PL.p.clone().add(V3(0,1,0)).add(V3((Math.random()-.5)*4,(Math.random()-.5)*3,(Math.random()-.5)*4));eShoot(this.p.clone().add(V3(0,-2,2)),lead,4,'bullet');}},k*80);}}}};
 BOSSF=B;return B;}
function bossObsidian(x,y,z,tag){const rig=obsidianRig();const root=new T.Group();rig.position.y=-1.45;root.add(rig);SC.add(root);
 const sh=new T.Mesh(GEOC.sp,new T.MeshBasicMaterial({color:'#b86bff',transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false}));sh.scale.setScalar(3.4);root.add(sh);sh.visible=false;
 const B={isBoss:1,id:'obsidian',n:'Viktor Kael · Obsidian-Rüstung',g:root,rig,shield:sh,p:V3(x,y,z),v:V3(),hp:3200,hpMax:3200,r:2.6,t:0,tag,cd:3,phase:1,stun:0,charge:0,laser:0,yaw:0,
 center(){return this.p.clone();},
 hurt(d,k){if(this.dead)return;if(this.shield.visible){if(k==='chest'||k==='push'){this.sh-=d;fxSpark(this.p.clone(),'#c48bff',3,4);if(this.sh<=0){this.shield.visible=false;toast('💠 Schild zerstört!','good');sBoom();}}else{fxSpark(this.p.clone(),'#c48bff',2,3);}return;}
  const m=this.stun>0?2.5:1;this.hp-=d*m;if(d*m>=14)popTxt(Math.round(d*m),this.stun>0?'#ff6a6a':'#ffd36b');
  if(this.phase===1&&this.hp<this.hpMax*.66){this.phase=2;this.shield.visible=true;this.sh=600;say('kael','Netter Versuch. Mein Schild hält mehr aus als deine Spielzeuge!');toast('💠 Schild! Nur der Brust-Strahl (rechte Maustaste) oder die Stoßwelle kommen durch.','',4000);for(let k=0;k<4;k++)spawnEnemy('drohne',this.p.x+(k-1.5)*8,this.p.y+4,this.p.z,this.tag);}
  if(this.phase===2&&this.hp<this.hpMax*.33){this.phase=3;say('kael','Genug! Jetzt zeige ich dir, was Obsidian wirklich kann!');sMusic('boss');}
  if(this.hp<=0){this.hp=0;this.dead=1;fxBoom(this.p.clone(),6,'#c48bff');sBoom();shake(1);if(MISSION&&MISSION.onBoss)MISSION.onBoss(this);}},
 step(dt){this.t+=dt;const P=PL.p;const pc=P.clone().add(V3(0,1,0));const fly=this.rig;
  if(this.dead){this.v.y-=12*dt;this.p.addScaledVector(this.v,dt);const g=floorAt(this.p.x,this.p.y+2,this.p.z);if(this.p.y<g+1.5){this.p.y=g+1.5;this.v.set(0,0,0);}this.g.position.copy(this.p);applyPose(fly,pose2('tumble',this.t*2),.2);return;}
  this.stun-=dt;if(this.stun>0){this.v.multiplyScalar(Math.pow(.1,dt));this.v.y-=6*dt;this.p.addScaledVector(this.v,dt);this.g.position.copy(this.p);applyPose(fly,pose('hit',this.t*4),.2);this.g.rotation.x=.4;return;}
  if(this.charge>0){this.charge-=dt;this.p.addScaledVector(this.v,dt);if(this.p.distanceTo(pc)<4&&!this.hitC){this.hitC=1;hurtPlayer(30,'Rammstoß');PL.v.addScaledVector(this.v.clone().normalize(),25);shake(.8);sBoom();}
   collide(this.p,this.v,1.4,2.5);if(this.charge<=0||this.v.length()<5){this.charge=0;this.stun=2.6;say('aria','Er ist benommen – JETZT angreifen!');big('⚡ Jetzt angreifen!','Nahkampf (F) macht dreifachen Schaden');}this.g.position.copy(this.p);applyPose(fly,pose2('flyfast',this.t*3),.2);this.g.rotation.set(Math.PI/2,Math.atan2(this.v.x,this.v.z),0,'YXZ');return;}
  const ang=this.t*.35;const dist=this.phase===3?26:34;const want=V3(P.x+Math.cos(ang)*dist,Math.max(P.y+6,floorAt(P.x,999,P.z)+8),P.z+Math.sin(ang)*dist);
  this.v.lerp(want.sub(this.p).multiplyScalar(.9),Math.min(1,dt*1.5));if(this.v.length()>40)this.v.setLength(40);this.p.addScaledVector(this.v,dt);collide(this.p,this.v,1.4,2.5);
  this.yaw=Math.atan2(pc.x-this.p.x,pc.z-this.p.z);this.g.position.copy(this.p);this.g.rotation.set(0,this.yaw,0);applyPose(fly,pose2('hover',this.t*2,{fw:.3}),.15);this.shield.rotation.y+=dt;
  if(this.laser>0){this.laser-=dt;const from=this.p.clone().add(V3(0,.6,0));const a=this.laserA+(1-this.laser/3)*1.6*this.laserS;const dir=V3(Math.sin(a),-.12,Math.cos(a)).normalize();const h=rayCast(from,dir,200);const L=h?h.t:200;const end=from.clone().addScaledVector(dir,L);fxBeam(from,end,'#c48bff',.6,.05);
   if(closestOnSeg(pc,from,end).distanceTo(pc)<1.8&&PL.inv<=0)hurtPlayer(40*dt,'Laser');return;}
  this.cd-=dt;if(this.cd<=0&&PL.dead<=0&&!CUT){const r=Math.random();
   if(this.phase>=2&&r<.25){this.charge=1.6;this.hitC=0;this.v.copy(pc.clone().sub(this.p).normalize().multiplyScalar(55));this.cd=3.5;say('kael','Weich mir doch aus!');toast('⚠️ Er rammt dich – ausweichen (Q)!','bad',1400);sWhoosh(1.4);}
   else if(this.phase===3&&r<.5){this.laser=3;this.laserA=this.yaw-.8;this.laserS=1;this.cd=4;toast('⚠️ Laser! Flieg hoch oder runter!','bad',1600);}
   else if(r<.65){this.cd=2.6;for(let k=0;k<5;k++)laterMs(()=>{if(!this.dead&&this.stun<=0)eShoot(this.p.clone().add(V3(0,.8,0)),PL.p.clone().add(V3(0,1,0)).add(V3((Math.random()-.5)*3,(Math.random()-.5)*3,(Math.random()-.5)*3)),9,'orb');},k*160);}
   else{this.cd=4.5;for(let k=0;k<6;k++)laterMs(()=>{if(!this.dead&&this.stun<=0)eShoot(this.p.clone().add(V3((k%2?1:-1),1.5,0)),PL.p.clone().add(V3(0,1,0)),14,'erocket');},k*200);toast('⚠️ Raketenschwarm!','bad',1300);}}}};
 BOSSF=B;return B;}
function stepBoss(dt){if(BOSSF){BOSSF.step(dt);if(BOSSF.dead&&BOSSF.t>0){BOSSF.deadT=(BOSSF.deadT||0)+dt;if(BOSSF.deadT>6&&BOSSF.id==='krahe'){SC.remove(BOSSF.g);BOSSF=null;}}}}
function clearBoss(){if(BOSSF){SC.remove(BOSSF.g);BOSSF=null;}}
function clearProj(){for(const q of PROJ)SC.remove(q.m);PROJ.length=0;}
