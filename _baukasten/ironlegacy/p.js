/* =================== HELD: BEWEGUNG, FLUG, KAMERA, EINGABE =================== */
let PL=null,CY=0,CP=-.12,CAMO=null,camD=6,camFov=62;
const IN={mx:0,my:0,up:0,down:0,boost:0,fire:0,chest:0,rkP:0,meleeP:0,pushP:0,dodgeP:0,suitP:0,actP:0,lx:0,ly:0};
function suitObj(){return PL&&PL.suitOn?SUITMAP[PL.suitId]:null;}
function stat(k){const s=suitObj();if(!s)return 0;const u=(S.ups[s.id]||{})[k]||0;return Math.min(1.25,s[k]+u*.1);}
function maxEn(){return 60+stat('en')*90;}function maxHp(){return PL&&PL.suitOn?120+stat('def')*180:100;}
function makePlayer(){const root=new T.Group();const rig=adrianRig();rig.position.y=-1;root.add(rig);SC.add(root);
 // Schubdüsen-Flammen
 const fm=new T.MeshBasicMaterial({color:'#9fe8ff',transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false});const fg=new T.ConeGeometry(.07,.5,10,1,true);fg.translate(0,-.25,0);const fl=[];
 const J=rig.userData.J;for(const [j,y] of [['knL',-.5],['knR',-.5],['elL',-.36],['elR',-.36]]){const f=new T.Mesh(fg,fm);f.position.set(0,y,0);J[j].add(f);f.visible=false;fl.push(f);}
 for(const x of [-.08,.08]){const f=new T.Mesh(fg,fm);f.position.set(x,-.43,-.2);J.chest.add(f);f.visible=false;fl.push(f);}
 PL={root,rig,p:V3(),v:V3(),yaw:0,st:'walk',suitOn:false,suitId:null,hp:100,en:100,t:0,cdRk:0,cdPush:0,cdDodge:0,dodgeT:0,inv:0,atkT:0,atkN:0,beamT:0,chestT:0,fireHand:0,flames:fl,fm,ground:true,roll:0,pitch:0,anim:null,carry:null,tumble:0,landT:0,airT:0,lastY:0,dead:0,poseN:'idle',hurtT:0};
 return PL;}
function setFlameColor(c){if(PL)PL.fm.color.set(c);}
function applySuitInstant(id){if(!id){removeArmorMeshes(PL.rig);PL.suitOn=false;PL.suitId=null;PL.hp=Math.min(PL.hp,100);setFlameColor('#9fe8ff');document.body.classList.remove('armored');return;}
 const s=SUITMAP[id];addArmor(PL.rig,s);PL.suitOn=true;PL.suitId=id;PL.en=maxEn();PL.hp=maxHp();setFlameColor(custOf(s).lt);document.body.classList.add('armored');}
/* Kollision mit allen Kästen der Welt */
function collide(p,v,r,h){let hit=0,ny=0;for(const i of boxesNear(p.x,p.z,r+2)){const b=BOXES[i];if(p.x<b[0]-r||p.x>b[3]+r||p.z<b[2]-r||p.z>b[5]+r||p.y>=b[4]||p.y+h<=b[1])continue;
  const up=b[4]-p.y,dn=p.y+h-b[1],xl=p.x-(b[0]-r),xr=b[3]+r-p.x,zl=p.z-(b[2]-r),zr=b[5]+r-p.z;const mn=Math.min(up,dn,xl,xr,zl,zr);
  if(mn===up&&up<1.3){p.y=b[4];if(v.y<0){hit=Math.max(hit,-v.y);v.y=0;}ny=1;}else if(mn===dn&&dn<1.5){p.y=b[1]-h;if(v.y>0)v.y=0;}
  else if(mn===xl){p.x=b[0]-r;hit=Math.max(hit,Math.max(0,v.x));v.x=Math.min(0,v.x);}else if(mn===xr){p.x=b[3]+r;hit=Math.max(hit,Math.max(0,-v.x));v.x=Math.max(0,v.x);}
  else if(mn===zl){p.z=b[2]-r;hit=Math.max(hit,Math.max(0,v.z));v.z=Math.min(0,v.z);}else{p.z=b[5]+r;hit=Math.max(hit,Math.max(0,-v.z));v.z=Math.max(0,v.z);}}
 return {hit,ny};}
function groundY(p){return floorAt(p.x,p.y+.5,p.z);}
function camFwd(){return V3(-Math.sin(CY)*Math.cos(CP),Math.sin(CP),-Math.cos(CY)*Math.cos(CP));}
function stepPlayer(dt){const P=PL;if(!P||P.dead>0){if(P&&P.dead>0){P.dead-=dt;if(P.dead<=0)respawn();}return;}
 P.t+=dt;P.cdRk-=dt;P.cdPush-=dt;P.cdDodge-=dt;P.inv-=dt;P.hurtT-=dt;P.landT-=dt;
 const s=suitObj();const fwd=V3(-Math.sin(CY),0,-Math.cos(CY)),right=V3(Math.cos(CY),0,-Math.sin(CY));
 const wish=fwd.clone().multiplyScalar(IN.my).addScaledVector(right,IN.mx);const wl=Math.min(1,wish.length());if(wl>0)wish.normalize().multiplyScalar(wl);
 if(P.anim){P.flames.forEach(f=>f.visible=false);sThrustLoop(0,0);stepSuitAnim(dt);P.v.multiplyScalar(Math.pow(.02,dt));if(P.st==='hover'||P.st==='fly'){}else{P.v.y-=22*dt;}integ(dt);orient(dt,'summon');return;}
 if(LOCK.move){wish.set(0,0,0);}
 // Energie
 if(s){const rg=(6+(S.tech.regen||0)*3)*(P.st==='fly'?0:1);P.en=Math.min(maxEn(),P.en+rg*dt);}
 const gY=groundY(P.p);const onGround=P.p.y<=gY+.05;
 if(P.tumble>0){P.tumble-=dt;P.v.y-=(s?12:22)*dt;integ(dt);if(P.p.y<=groundY(P.p)+.05&&P.v.y<=0){P.tumble=0;land(Math.abs(P.v.y)+10,true);}orient(dt,'tumble');return;}
 if(P.st==='walk'||P.st==='air'){
  const sp=s?(IN.boost?(s.hop?6:9.5):5.2)*(s.hop?.8:1):(IN.boost?6.8:3.3);const k=onGround?10:2.5;
  P.v.x+=(wish.x*sp-P.v.x)*Math.min(1,k*dt);P.v.z+=(wish.z*sp-P.v.z)*Math.min(1,k*dt);
  if(onGround){P.st='walk';P.airT=0;if(IN.upP){IN.upP=0;if(s&&!s.hop&&!LOCK.fly){takeoff();}else if(s&&s.hop){P.v.y=15;P.st='air';P.hopT=1.2;sThrust(1);fxRing(P.p.clone(),3,custOf(s).lt);}else{P.v.y=5.6;P.st='air';}}}
  else{P.st='air';P.airT+=dt;if(s&&s.hop&&P.hopT>0){P.hopT-=dt;if(IN.up)P.v.y+=16*dt;P.v.x+=wish.x*8*dt;P.v.z+=wish.z*8*dt;}
   if(s&&!s.hop&&IN.upP&&!LOCK.fly){IN.upP=0;P.st='hover';}}
  P.v.y-=22*dt;const fallV=-P.v.y;integ(dt);
  if(P.p.y<=groundY(P.p)+.02&&P.st==='air'&&fallV>0){land(fallV,false);}
 }else{ // schweben / fliegen
  const agi=stat('agi'),spd=stat('spd');const hs=10+agi*12;const vmax=(55+spd*80)*(1+.12*(S.tech.turbo||0));
  if(P.st==='hover'){const vy=(IN.up?9:0)-(IN.down?10:0);const tg=V3(wish.x*hs,vy,wish.z*hs);const kk=Math.min(1,(2.2+agi*3)*dt);P.v.lerp(tg,kk);P.en-=.35*dt;
   if(IN.boost&&P.en>5&&!LOCK.fast)P.st='fly';
   if(IN.down&&P.p.y<=groundY(P.p)+.6){land(Math.abs(P.v.y),false);}}
  else{const d=camFwd();if(IN.my<-.3){P.v.multiplyScalar(Math.pow(.25,dt));if(P.v.length()<hs*1.2)P.st='hover';}
   else{const cur=P.v.length();const sp=Math.min(vmax,Math.max(cur,hs)+(cur<vmax?42+agi*20:-30)*dt);const cd=cur>.5?P.v.clone().normalize():d.clone();cd.lerp(d,Math.min(1,(1.6+agi*3)*dt)).normalize();P.v.copy(cd).multiplyScalar(sp).addScaledVector(right,IN.mx*10*dt*10);}
   P.en-=3*dt;if(!IN.boost||P.en<=0)P.st='hover';}
  const vBefore=P.v.clone();integ(dt);const imp=P.lastHit;
  if(imp>34&&P.inv<=0){crash(imp);}
  if(P.en<=0&&P.st!=='fly'){P.en=0;if(!P.lowE){P.lowE=1;say('aria','Energie leer! Notlandung …');}P.v.y-=8*dt;}else P.lowE=0;
  if(P.p.y<=groundY(P.p)+.02&&P.v.y<-1&&P.st==='hover'&&!IN.up){land(-vBefore.y,false);}
 }
 // Wasser
 if(P.p.y<-1.6&&overWater(P.p.x,P.p.z)){if(s&&!s.hop){if(P.st==='walk'||P.st==='air'){P.st='hover';}P.p.y=-1.6;P.v.y=Math.max(P.v.y,2);}else if(!P.swimT){P.swimT=1;sSplash();toast('🌊 Ins Wasser gefallen! Zurück an Land …','bad');setTimeout(()=>{P.swimT=0;toLand();},1400);}}
 if(P.st==='fly'&&P.v.length()>40){S.stats.flyKm+=P.v.length()*dt/1000;}
 const fwd2=P.v.clone();fwd2.y=0;const pn=poseName();orient(dt,pn);thrusters(dt);}
function integ(dt){const P=PL;const steps=Math.max(1,Math.ceil(P.v.length()*dt/1.2));P.lastHit=0;for(let i=0;i<steps;i++){P.p.addScaledVector(P.v,dt/steps);const r=collide(P.p,P.v,.4,1.85);if(r.hit>P.lastHit&&!r.ny)P.lastHit=r.hit;}
 const g=groundY(P.p);if(P.p.y<g){P.p.y=g;if(P.v.y<0)P.v.y=0;}
 const L=4200;P.p.x=Math.max(-L,Math.min(L,P.p.x));P.p.z=Math.max(-L,Math.min(L,P.p.z));if(P.p.y>1400){P.p.y=1400;P.v.y=Math.min(0,P.v.y);}}
function takeoff(){const P=PL;P.st='hover';P.v.y=11;P.landT=0;sThrust(1);fxRing(P.p.clone().add(V3(0,.1,0)),4,'#d9e6f2');fxSpark(P.p.clone(),'#cfd8e2',16,6);shake(.25);}
function land(fallV,hard){const P=PL;const s=suitObj();P.st='walk';P.v.y=0;
 if(s&&fallV>18){P.landT=.7;sLand(1.4);shake(.5);fxRing(P.p.clone().add(V3(0,.15,0)),8,custOf(s).lt);fxSpark(P.p.clone(),'#d9d2c4',24,9);if(S.tech.lande)shockwave(P.p,10,70,true);}
 else if(!s&&fallV>17){hurtPlayer((fallV-17)*9,'Sturz');sLand(1);}else if(fallV>4)sLand(Math.min(1,fallV/15));
 if(hard){P.landT=.8;}}
function crash(imp){const P=PL;const s=suitObj();const dmg=(imp-30)*1.2*(1-stat('def')*.5);hurtPlayer(dmg,'Aufprall');P.tumble=1.1;P.st='hover';P.v.multiplyScalar(-.25);P.v.y=Math.max(P.v.y,4);sBoom();shake(.9);fxSpark(P.p.clone().add(V3(0,1,0)),'#ffd36b',30,10);say('aria',imp>70?'Schwerer Aufprall! Stabilisiere …':'Achtung, Gebäude!');}
function hurtPlayer(d,why){const P=PL;if(!P||P.inv>0||P.dead>0||GOD)return;const s=suitObj();d*=(1-(s?stat('def')*.45:0))*(1-(S.tech.schild||0)*.08);P.hp-=d;P.hurtT=.3;$('#hurt').classList.remove('on');void $('#hurt').offsetWidth;$('#hurt').classList.add('on');sHurt();
 if(P.hp<=0){P.hp=0;if(s&&(P.st==='hover'||P.st==='fly')){P.tumble=2.5;}P.dead=3;big('💥 Zu viel Schaden!',s?'Die Rüstung ist zerstört – ARIA startet neu …':'Adrian ist verletzt …');sMusic('frei');}}
function respawn(){const P=PL;P.dead=0;P.hp=maxHp();P.en=maxEn();P.v.set(0,0,0);P.tumble=0;if(MISSION&&MISSION.respawn){MISSION.respawn();return;}const c=CITY.tower;P.p.set(c.x+8,c.y,c.z+8);P.st='walk';}
function toLand(){const P=PL;if(MISSION&&MISSION.onWater){MISSION.onWater();return;}const L=ISLE-5;P.p.x=Math.max(-L,Math.min(L,P.p.x));P.p.z=Math.max(-L,Math.min(L,P.p.z));if(Math.abs(P.p.x)>ISLE||Math.abs(P.p.z)>ISLE){P.p.set(0,0,0);}P.p.y=groundY(V3(P.p.x,999,P.p.z));P.v.set(0,0,0);P.st='walk';}
function poseName(){const P=PL;if(P.landT>0)return 'land';if(P.atkT>0)return P.atkPose||'punchR';if(P.chestT>0)return 'chest';if(P.pushT>0)return 'push';if(P.beamT>0)return P.fireHand?'beamL':'beamR';if(P.dodgeT>0)return 'dodge';
 if(P.st==='fly')return P.v.length()>60?'flyfast':'flyfwd';if(P.st==='hover'){return 'hover';}if(P.st==='air')return PL.suitOn?'takeoff':'jump';
 const hs=Math.hypot(P.v.x,P.v.z);if(hs<.4)return LOCK.talk?'talk':'idle';return PL.suitOn?(SUITMAP[P.suitId].hop||SUITMAP[P.suitId].id==='titan'?'heavy':'walk'):(hs>4.5?'run':'walk');}
function orient(dt,pn){const P=PL;const hs=Math.hypot(P.v.x,P.v.z);const sp=P.v.length();
 let ty=P.yaw;const aim=P.beamT>0||P.chestT>0||P.atkT>0||P.pushT>0;
 if(aim)ty=Math.atan2(-Math.sin(CY),-Math.cos(CY));else if(hs>.6)ty=Math.atan2(P.v.x,P.v.z);
 let dy=ty-P.yaw;while(dy>Math.PI)dy-=Math.PI*2;while(dy<-Math.PI)dy+=Math.PI*2;const turn=dy;P.yaw+=dy*Math.min(1,dt*(P.st==='fly'?4:10));
 let tp=0,tr=0;if(P.st==='fly'&&!aim){tp=Math.PI/2-Math.asin(Math.max(-1,Math.min(1,P.v.y/Math.max(1,sp))));tp*=Math.min(1,sp/30);tr=-turn*1.2;}
 else if(P.st==='hover'&&!aim){const f=V3(Math.sin(P.yaw),0,Math.cos(P.yaw));const fv=P.v.dot(f);tp=Math.max(-.35,Math.min(.4,fv/30));const r2=V3(Math.cos(P.yaw),0,-Math.sin(P.yaw));tr=Math.max(-.4,Math.min(.4,-P.v.dot(r2)/30));}
 if(P.tumble>0){tp=P.t*6;tr=P.t*3;}
 P.pitch+=(tp-P.pitch)*Math.min(1,dt*5);P.roll+=(Math.max(-1,Math.min(1,tr))-P.roll)*Math.min(1,dt*4);
 P.root.position.set(P.p.x,P.p.y+1,P.p.z);P.root.rotation.set(P.pitch,P.yaw,P.roll,'YXZ');
 let P2;if(pn==='hover'){const f=V3(Math.sin(P.yaw),0,Math.cos(P.yaw));const r2=V3(Math.cos(P.yaw),0,-Math.sin(P.yaw));P2=pose2('hover',P.t*2,{fw:P.v.dot(f)/20,sd:P.v.dot(r2)/20});if(P.v.dot(f)<-4)P2=pose2('back',P.t);}
 else if(pn==='walk'||pn==='run'||pn==='heavy')P2=pn==='run'?pose('run',P.t*(4+hs*.9),{sp:1}):pose2(pn,P.t*(3+hs*1.1));
 else P2=pose2(pn,P.t*3);applyPose(P.rig,P2,Math.min(1,dt*12));P.poseN=pn;}
function thrusters(dt){const P=PL;const on=P.suitOn&&(P.st==='hover'||P.st==='fly'||(P.st==='air'&&P.hopT>0)||P.anim&&P.anim.dir<0&&false);const fast=P.st==='fly';
 P.flames.forEach((f,i)=>{const hand=i===2||i===3,back=i>3;f.visible=on&&!(hand&&(fast||P.beamT>0||P.chestT>0))&&(!back||fast);const k=fast?(back?2.4:1.6):1+Math.sin(P.t*40+i)*.15;f.scale.set(1,k*(1+Math.random()*.25),1);});
 sThrustLoop(on?(fast?1:.45):0,P.v.length());}
/* =================== KAMERA =================== */
function updCam(dt){if(CAMO){CAMO(dt);return;}const P=PL;if(!P)return;const sp=P.v.length();
 let base=P.suitOn?(P.st==='walk'?5.4:7):4.2;if(P.st==='fly')base=7.5+Math.min(4,sp*.035);if(P.carry)base+=1.5;if(BOSSF)base+=3;camD+=(base-camD)*Math.min(1,dt*3);
 const fv=62+(P.st==='fly'?Math.min(24,sp*.14):0);camFov+=(fv-camFov)*Math.min(1,dt*3);if(Math.abs(CAM.fov-camFov)>.05){CAM.fov=camFov;CAM.updateProjectionMatrix();}
 if(P.st==='fly'&&!LOOKING&&TOUCHUI){const ty=Math.atan2(-P.v.x,-P.v.z);let d=ty-CY;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;CY+=d*Math.min(1,dt*.8);}
 const tgt=V3(P.p.x,P.p.y+1.55,P.p.z);const r=V3(Math.cos(CY),0,-Math.sin(CY));const aim=P.beamT>0||P.chestT>0;tgt.addScaledVector(r,aim||P.st==='walk'?.7:.35);
 const d=camFwd();let want=tgt.clone().addScaledVector(d,-camD);const dir=want.clone().sub(tgt);const L=dir.length();dir.normalize();const hit=rayCast(tgt,dir,L);if(hit&&hit.t<L)want=tgt.clone().addScaledVector(dir,Math.max(.6,hit.t-.4));
 const fl=floorAt(want.x,want.y+1,want.z);if(want.y<fl+.4)want.y=fl+.4;
 CAM.position.copy(want);if(SHAKE>0){SHAKE=Math.max(0,SHAKE-dt*1.5);CAM.position.x+=(Math.random()-.5)*SHAKE;CAM.position.y+=(Math.random()-.5)*SHAKE;}
 CAM.lookAt(tgt.clone().addScaledVector(d,8));}
/* =================== EINGABE =================== */
const KEYS={};let LOOKING=false,TOUCHUI=false,PLOCK=false,LOCK={},GOD=false;
function setupInput(){const cv=$('#cv');TOUCHUI=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;document.body.classList.toggle('touch',TOUCHUI);
 addEventListener('keydown',e=>{if(!running||!document.body.classList.contains('ingame'))return;const k=e.key.toLowerCase();if(['tab',' ','arrowup','arrowdown'].includes(k))e.preventDefault();if(e.repeat&&k!=='w'&&k!=='a'&&k!=='s'&&k!=='d')return;KEYS[k]=1;
  if(k===' ')IN.upP=1;if(k==='r')IN.rkP=1;if(k==='f')IN.meleeP=1;if(k==='g')IN.pushP=1;if(k==='q')IN.dodgeP=1;if(k==='v')IN.suitP=1;if(k==='e')IN.actP=1;if(k==='escape'||k==='p')openMenu();if(k==='m')openMap();if(k==='tab')openSuitPick();if(k==='enter'&&CUT)skipCut();});
 addEventListener('keyup',e=>{KEYS[e.key.toLowerCase()]=0;});addEventListener('blur',()=>{for(const k in KEYS)KEYS[k]=0;MB0.l=MB0.r=0;});
 const MB0={l:0,r:0};window.MB0=MB0;
 cv.addEventListener('mousedown',e=>{if(TOUCHUI)return;if(!PLOCK&&running&&!CUT){try{cv.requestPointerLock();}catch(_){}}if(e.button===0)MB0.l=1;if(e.button===2)MB0.r=1;});
 addEventListener('mouseup',e=>{if(e.button===0)MB0.l=0;if(e.button===2)MB0.r=0;});cv.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{PLOCK=document.pointerLockElement===cv;});
 addEventListener('mousemove',e=>{if(!PLOCK||CUT)return;const k=.0024*(S.sens||1);CY-=e.movementX*k;CP-=e.movementY*k*(S.inv?-1:1);CP=Math.max(-1.35,Math.min(1.2,CP));});
 cv.addEventListener('wheel',e=>{camD=Math.max(3,Math.min(14,camD+e.deltaY*.01));},{passive:true});
 // Touch: links Stick, rechts Blick
 const joy=$('#joy'),knob=joy.querySelector('i');let jid=null,jx=0,jy=0,lid=null,lx=0,ly=0;
 addEventListener('pointerdown',e=>{if(!TOUCHUI||!running||CUT||e.target.closest('.tb,.hb,#sheet,#modal,.hud,#topR,#map,#garage'))return;
  if(e.clientX<innerWidth*.42&&jid===null){jid=e.pointerId;jx=e.clientX;jy=e.clientY;joy.style.left=(jx-65)+'px';joy.style.top=(jy-65)+'px';joy.classList.add('act');}
  else if(lid===null){lid=e.pointerId;lx=e.clientX;ly=e.clientY;LOOKING=true;}});
 addEventListener('pointermove',e=>{if(e.pointerId===jid){let dx=e.clientX-jx,dy=e.clientY-jy;const L=Math.hypot(dx,dy),m=55;if(L>m){dx*=m/L;dy*=m/L;}knob.style.transform=`translate(${dx}px,${dy}px)`;IN.tmx=dx/m;IN.tmy=-dy/m;}
  else if(e.pointerId===lid){const k=.0055*(S.sens||1);CY-=(e.clientX-lx)*k;CP-=(e.clientY-ly)*k*(S.inv?-1:1);CP=Math.max(-1.35,Math.min(1.2,CP));lx=e.clientX;ly=e.clientY;}});
 const up=e=>{if(e.pointerId===jid){jid=null;IN.tmx=IN.tmy=0;knob.style.transform='';joy.classList.remove('act');joy.style.left='';joy.style.top='';}if(e.pointerId===lid){lid=null;LOOKING=false;}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 const hold=(id,k)=>{const b=$(id);if(!b)return;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();IN['t'+k]=1;b.classList.add('on');if(k==='up')IN.upP=1;});const off=()=>{IN['t'+k]=0;b.classList.remove('on');};b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);};
 const tap=(id,k)=>{const b=$(id);if(!b)return;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();IN[k]=1;b.classList.add('on');setTimeout(()=>b.classList.remove('on'),150);});};
 hold('#bUp','up');hold('#bDown','down');hold('#bFire','fire');hold('#bChest','chest');tap('#bRk','rkP');tap('#bMelee','meleeP');tap('#bPush','pushP');tap('#bDodge','dodgeP');tap('#bSuit','suitP');tap('#bAct','actP');
 const bb=$('#bBoost');bb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();IN.tboostT=!IN.tboostT;bb.classList.toggle('on',IN.tboostT);});}
function readInput(){const k=KEYS;IN.mx=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0)+(IN.tmx||0);IN.my=(k.w||k.arrowup?1:0)-(k.s||k.arrowdown?1:0)+(IN.tmy||0);IN.mx=Math.max(-1,Math.min(1,IN.mx));IN.my=Math.max(-1,Math.min(1,IN.my));
 IN.up=k[' ']||IN.tup?1:0;IN.down=k.x||k.control||IN.tdown?1:0;IN.boost=k.shift||IN.tboostT?1:0;IN.fire=(window.MB0&&MB0.l)||IN.tfire?1:0;IN.chest=(window.MB0&&MB0.r)||IN.tchest?1:0;
 if(PL&&PL.st!=='fly'&&PL.st!=='hover'&&IN.tboostT&&TOUCHUI&&!PL.suitOn){}}
