/* =================== 3D-FLUG =================== */
const g0=9.81;
let FL=null;const KEYS={};const STK={x:0,y:0,on:false};
function toLocalA(A,x,z){const v=new T.Vector3(x,0,z);v.applyMatrix4(new T.Matrix4().copy(A.g.matrixWorld).invert());return [v.x,v.z];}
function dirW(A,lx,lz){const c=Math.cos(-A.hdg),s=Math.sin(-A.hdg);return [lx*c+lz*s,-lx*s+lz*c];}
const hdgOf=(wx,wz)=>Math.atan2(wx,-wz);
const angD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d;};
/* Szene vorbereiten */
function setupScene(){const cv=$('#cv');R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',logarithmicDepthBuffer:true});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 CAM=new T.PerspectiveCamera(60,1,.3,120000);applyGfx();addEventListener('resize',resize3d);}
function applyGfx(){if(!R)return;const q=S?S.gfx:1;R.setPixelRatio(Math.min(devicePixelRatio||1,q===0?.7:q===1?1.15:1.6));resize3d();}
function resize3d(){if(!R)return;R.setSize(innerWidth,innerHeight,false);if(CAM){CAM.aspect=innerWidth/innerHeight;CAM.updateProjectionMatrix();}}
function newScene(){const sc=new T.Scene();const hemi=new T.HemisphereLight('#cfe6ff','#5a5040',.9);const sun=new T.DirectionalLight('#fff4dd',2.2);sc.add(hemi,sun,sun.target);return {sc,hemi,sun};}
/* --- Flug starten ---
 o:{mode:'career'|'free'|'chal', plane:Fleet-Objekt|null, t:Typ, from, to, wx, hour, liv, chal} */
function startFlight(o){if(FL)endFlight(true);const {sc,hemi,sun}=newScene();SC=sc;HEMI=hemi;SUN=sun;
 const A=buildAirport(o.from,0,0);SC.add(A.g);let B=null,Ds=0;const kmR=o.to?km(o.from,o.to):0;
 if(o.to){Ds=40000+Math.min(60000,kmR*6);const br=bearing(AP[o.from],AP[o.to])*D2R;B=buildAirport(o.to,Math.sin(br)*Ds,-Math.cos(br)*Ds,true);SC.add(B.g);}
 const seed=hsh(o.from+(o.to||''));const wx=o.wx||wxAt(o.from),wxB=o.to?(o.wxB||o.wx||wxAt(o.to)):wx;
 const ground=new T.Mesh(new T.PlaneGeometry(240000,240000),new T.MeshStandardMaterial({map:groundTex(seasonAt(o.from),['AE','QA','EG'].includes(AP[o.from].cc)),roughness:1}));ground.material.map.wrapS=ground.material.map.wrapT=T.RepeatWrapping;ground.material.map.repeat.set(160,160);ground.rotation.x=-Math.PI/2;SC.add(ground);
 const land=buildLand(A,B,seed);SC.add(land);const sky=mkSky();SC.add(sky);const clouds=mkClouds(A,B,wx,seed);SC.add(clouds);
 const t=o.t||(o.plane&&o.plane.t);const P=PT[t];const liv=o.plane?myLiv(o.plane.liv):o.liv||(S?myLiv(0):fakeLiv(1));
 const pl=mkPlane(t,{liv,reg:o.plane?o.plane.reg:'D-FREE'});SC.add(pl);
 /* geparkte Flugzeuge */const park=(Ap,skip)=>{const types=PLANES.filter(p=>p.ap<=AP[Ap.code].s&&p.k!=='vip'&&p.k!=='cargo').map(p=>p.id);const r=rng(hsh(Ap.code)+3);const cache={};
  Ap.gates.forEach((gt,i)=>{if(i===skip||r()<.3)return;const ty=types[Math.floor(r()*types.length)];const P2=PT[ty];const fk=Math.floor(r()*8);const key=ty+fk;
   const base=cache[key]||(cache[key]=(()=>{const b=mkPlane(ty,{lo:true,liv:fakeLiv(fk)});animPlane(b,{gear:1,flaps:0,n1:0,nav:false},0,0);return b;})());const m=base.clone();m.userData={};const st=standOf(Ap,gt,P2.m.L);m.position.set(st.x,0,st.z);m.rotation.y=-st.h;Ap.g.parent.add(m);});};
 const gA=pickGate(A,P);park(A,gA);let gB=-1;if(B){gB=pickGate(B,P);park(B,gB);}
 const st=standOf(A,A.gates[gA],P.m.L);
 FL={o,mode:o.mode,A,B,Ds,kmR,P,ty:t,pl,sky,clouds,land,ground,wx,wxB,gA,gB,pos:new T.Vector3(st.x,0,st.z),psi:st.h,th:0,phi:0,gam:0,v:0,onG:true,thr:0,n1:0,eng:0,flaps:0,gear:1,gearK:1,spoil:0,brake:1,
  phase:'board',ph0:0,t:0,clock:0,path:null,pi:0,autoTaxi:false,at:true,ap:false,apAlt:0,apHdg:0,cam:0,camY:0,camP:.15,camD:1,stall:false,maxG:1,landed:null,crash:null,boardT:0,
  pax:o.plane?seatTot(o.plane):(P.seat||P.t||0),hour:o.hour??localHour(o.from),cruiseAlt:clamp(kmR*.55,1300,4000),traffic:mkGroundTraffic(A),traffic2:B?mkGroundTraffic(B):null,people:mkPeople(60),rings:null,msgs:[],tStart:0,plan:0,
  precip:null,flash:0,wind:{x:0,z:0},gust:0,sky0:null,cab:null,rbump:0,chk:{}};
 SC.add(FL.traffic);if(FL.traffic2)SC.add(FL.traffic2);SC.add(FL.people);FL.precip=mkPrecip(wx);if(FL.precip)SC.add(FL.precip);
 const wsp={sonne:3,wolken:5,regen:7,nebel:2,schnee:8,gewitter:12}[wx];const wd=rnd(0,Math.PI*2);FL.wind={x:Math.sin(wd)*wsp,z:-Math.cos(wd)*wsp,s:wsp};
 if(B){FL.plan=(Ds/(Math.min(P.v/3.6*.95,240)))*1.35+260;}
 /* Kabine im Rumpf */if(o.plane&&P.k!=='cargo'){const cab=mkCabin(o.plane,false);const u=pl.userData;const fit=P.m.L*.62/cab.userData.len;cab.scale.set(1,1,Math.min(1,fit));cab.position.set(0,0,-P.m.L*.04);cab.visible=false;u.body.add(cab);FL.cab=cab;}
 SC.fog=new T.Fog('#cfe3f5',8000,70000);applyEnv(true);if(B)mkRings();
 say('🎧 Bodenkontrolle',`${S?S.code:'SKY'} ${100+Math.floor(Math.random()*800)}, Boarding läuft. Melden Sie sich, wenn Sie bereit sind.`);
 document.body.classList.add('ingame','flying');$('#flyScr').classList.remove('hidden');$('#mgmtScr').classList.add('hidden');$('#menuScr').classList.add('hidden');
 document.body.classList.toggle('real',S?S.ctrl===1:false);ac();engLoop(true);resize3d();flRunning=true;lastT=0;updButtons();
 if(o.mode==='chal'&&o.chal&&o.chal.goal!=='climb'&&o.chal.goal!=='race'){skipToApproach(true);}}
function pickGate(A,P){const ok=A.gates.map((g,i)=>i);const r=rng(hsh(A.code)+7);for(let k=0;k<40;k++){const i=Math.floor(r()*ok.length);return ok[i];}return 0;}
function standOf(A,gt,L){let lx,lz,dx,dz;if(gt.side==='h'){dx=1;dz=0;lx=A.hallX-5-3-L*.5;lz=gt.z;}else{dx=0;dz=gt.dir[1];lx=gt.x;lz=gt.zp-dz*(12+3+L*.5);}
 const [x,z]=A.toW(lx,lz);const [wx,wz]=dirW(A,dx,dz);return {x,z,h:hdgOf(wx,wz),lx,lz,ldx:dx,ldz:dz};}
/* Rollwege */
function depPath(){const A=FL.A,gt=A.gates[FL.gA],L=A.L,st=standOf(A,gt,FL.P.m.L);const lane=gt.side==='h'?[A.AX+10,gt.z]:gt.lane;
 const pts=[[A.TX,lane[1]],[A.TX,L/2-20],[30,L/2-20],[0,L/2-60],[0,L/2-110]];return {push:[[st.lx,st.lz],lane],pts:pts.map(p=>A.toW(p[0],p[1]))};}
function arrPath(){const B=FL.B,L=B.L;const [lx,lz]=toLocalA(B,FL.pos.x,FL.pos.z);const cs=[L/4,0,-L/4,-L/2+20].filter(z=>z<lz-120);const zc=cs.length?cs[0]:-L/2+20;const gt=B.gates[FL.gB];const st=standOf(B,gt,FL.P.m.L);
 const lane=gt.side==='h'?[B.AX+10,gt.z]:gt.lane;const pts=[[0,Math.max(zc+50,Math.min(lz-10,zc+120))],[50,zc],[B.TX,zc],[B.TX,lane[1]],lane,[st.lx,st.lz]];return pts.map(p=>B.toW(p[0],p[1]));}
/* Anflug-Ringe */
function mkRings(){const B=FL.B;const g=new T.Group();const m=new T.MeshBasicMaterial({color:'#38e8a0',transparent:true,opacity:.55,depthWrite:false,fog:false});const geo=new T.TorusGeometry(26,1.6,6,24);
 for(let d=14000;d>=900;d-=1000){const [x,z]=B.toW(0,B.L/2-300+d);const r=new T.Mesh(geo,m);r.position.set(x,Math.tan(3*D2R)*d+18,z);r.rotation.y=-B.hdg;g.add(r);}g.visible=false;SC.add(g);FL.rings=g;}
/* Licht / Tageszeit */
function applyEnv(first){const near=FL.B&&FL.pos.distanceTo(FL.B.g.position)<FL.pos.distanceTo(FL.A.g.position)?FL.B.code:FL.A.code;const h=FL.o.hour!=null?(FL.o.hour+FL.clock/3600*(S?S.tempo:1)*0)%24:localHour(near);
 const el=Math.sin((h-6)/12*Math.PI);const day=clamp(el*2+.25,0,1);FL.night=day<.35;const wx=FL.pos.distanceTo(FL.A.g.position)<(FL.Ds||1)/2?FL.wx:FL.wxB;const dark=wx==='regen'||wx==='gewitter'||wx==='schnee';
 const sk=FL.sky.material.uniforms;const top=new T.Color('#0a1530').lerp(new T.Color(dark?'#6c7a8c':'#2f6fd0'),day);const hor=new T.Color('#1a2238').lerp(new T.Color(dark?'#a9b2bd':wx==='nebel'?'#d5dbe0':'#cfe3f5'),day);
 if(el>-.15&&el<.25&&!dark)hor.lerp(new T.Color('#ff9a5a'),(1-Math.abs(el-.05)/.2)*.55);sk.top.value.copy(top);sk.hor.value.copy(hor);
 const az=(h/24)*Math.PI*2;const sv=new T.Vector3(Math.sin(az)*Math.cos(el),Math.max(-.3,el),Math.cos(az)*Math.cos(el)).normalize();sk.sun.value.copy(sv);sk.sunC.value.set(dark?'#000':el>0?'#fff2cc':'#000');
 SUN.position.copy(FL.pos).addScaledVector(sv,5000);SUN.target.position.copy(FL.pos);const sI=(dark?.9:2.4)*clamp(el*3,0,1);SUN.intensity=Math.max(sI,.32);SUN.color.set(sI<.32?'#9fb4ff':el<.2?'#ffc890':'#fff4dd');if(sI<.32)SUN.position.copy(FL.pos).add(new T.Vector3(-2000,4000,1500));HEMI.intensity=.38+day*(dark?.42:.62);HEMI.color.set(FL.night?'#6a7ab0':'#cfe6ff');
 SC.fog.color.copy(hor);const vis=wx==='nebel'?[60,1800]:wx==='schnee'?[200,6000]:dark?[400,14000]:[6000,70000];SC.fog.near=vis[0];SC.fog.far=vis[1];R.setClearColor(hor);
 const lightOn=FL.night||wx==='nebel'||dark;SC.traverse(o=>{if(o.userData&&o.userData.lp){o.material.opacity=lightOn?1:.25;}if(o.material&&o.material.userData&&o.material.userData.night){o.material.emissiveIntensity=FL.night?(o.material.map?1.1:.35):0;}});
 for(const c of FL.clouds.userData.mats)c.color.set(FL.night?'#3a4050':dark?'#8a9099':'#ffffff');}
/* --- Eingabe --- */
function inp(){const k=KEYS;let x=STK.x,y=STK.y;if(k.a||k.arrowleft)x=-1;if(k.d||k.arrowright)x=1;if(k.w||k.arrowup)y=(S&&S.inv?-1:1);if(k.s||k.arrowdown)y=(S&&S.inv?1:-1);return {x,y};}
/* --- Physik --- */
function physStep(dt){const F=FL,P=F.P,vs0=P.vs,vs=vs0*[1,.9,.84,.78,.72][F.flaps],vc=Math.min(P.v/3.6*.95,240),vmax=vc*1.1,Am=P.k==='prop'?2.3:2.6;const I=inp();const simple=!S||S.ctrl!==1;
 const tgtN=F.eng===2?(.22+.78*F.thr):F.eng===1?.22*clamp(F.ph0/6,0,1):0;F.n1+=(tgtN-F.n1)*Math.min(1,dt*(F.eng===1?.5:.7));
 const at=Am*Math.max(0,F.n1-.2)/.8*(1-.35*F.v/vmax);const kd=Am*.78*(1-.35*vc/vmax)/(vc*vc);const ad=kd*F.v*F.v*(1+.25*F.flaps+(F.gearK>.5?.35:0)+F.spoil*1.6);
 const wet=F.wx==='regen'||F.wx==='gewitter'?.7:F.wx==='schnee'?.45:1;let a=at-ad-g0*Math.sin(F.gam);
 if(F.onG)a-=g0*(.015+F.brake*.34*wet)*(F.v>.2?1:0)+(F.onG&&F.spoil&&F.thr<.05&&F.v>20?1.2:0);
 F.v=Math.max(0,F.v+a*dt);const am=.26;
 if(F.onG){/* Boden */const vr=vs*1.12;if(F.v>vr*.95&&I.y>.2){F.th=Math.min(.2,F.th+.09*dt*(1+I.y));}else F.th=Math.max(0,F.th-.12*dt);
  const sr=F.v<30?.38:F.v<60?.12:.05;F.psi+=I.x*sr*dt*(F.v>.5?1:0)*Math.min(1,F.v/3+.2);
  const n=(F.v/vs)**2*clamp(F.th/am,0,1.2);if(n>1.02&&F.th>.06){F.onG=false;F.gam=.01;onLiftoff();}F.phi*=.9;}
 else{const al=F.th-F.gam;let n=(F.v/vs)**2*(al/am);F.stall=al>am||F.v<vs*.93;if(al>am)n=(F.v/vs)**2*Math.max(.2,1-(al-am)*3)*.75;
  if(simple){const lvl=am/Math.max(1,(F.v/vs)**2)+.006;if(I.y)F.gHold=null;if(F.gHold==null&&!I.y)F.gHold=F.gam;if(!I.y&&F.gHold>0&&F.pos.y>F.cruiseAlt)F.gHold=Math.max(0,F.gHold-.03*dt);const atP=F.at?Am*Math.max(F.n1,.95)*(1-.35*F.v/vmax):at;const gSus=Math.asin(clamp((atP-ad)/g0,-.5,.3))+.02-Math.max(0,1.45-F.v/vs)*.5;let gt=I.y?F.gam+I.y*.12:F.gHold;gt=clamp(Math.min(gt,gSus),-.3,.26);if(F.gHold!=null)F.gHold=Math.min(F.gHold,Math.max(gSus,-.3));let tgt=lvl+gt;if(F.ap){const dAlt=F.apAlt-F.pos.y;tgt=lvl+clamp(dAlt/900,-.08,.07)-F.gam*.6;}
   if(F.stall)tgt=Math.min(tgt,F.gam);F.th+=clamp(tgt-F.th,-.25*dt,.25*dt)*(1+(F.ap?0:1));
   let tb=I.x*.5;if(F.ap&&!I.x){tb=clamp(angD(F.apHdg,F.psi)*1.4,-.45,.45);}F.phi+=clamp(tb-F.phi,-.7*dt,.7*dt);}
  else{F.th+=I.y*.22*dt;F.phi+=I.x*.75*dt;if(F.ap){const dAlt=F.apAlt-F.pos.y;const lvl=am/Math.max(1,(F.v/vs)**2);F.th+=clamp(lvl+clamp(dAlt/900,-.08,.07)-F.gam*.6-F.th,-.1*dt,.1*dt);if(!I.x)F.phi+=clamp(clamp(angD(F.apHdg,F.psi)*1.4,-.45,.45)-F.phi,-.5*dt,.5*dt);}
   if(!I.x&&Math.abs(F.phi)<.04)F.phi*=.98;}
  F.th=clamp(F.th,-.45,.55);F.phi=clamp(F.phi,-1.1,1.1);
  /* Landehilfe (einfach): kurz über der Bahn sanft abfangen */
  if(simple&&F.B&&F.pos.y<14&&F.gam<0&&!F.ap){const onR=onRunway(F.B,F.pos.x,F.pos.z,30);if(onR)F.gam=Math.max(F.gam,-lerp(.012,.04,F.pos.y/14)*(70/Math.max(40,F.v)));}
  F.gam+=(g0/Math.max(20,F.v))*(n*Math.cos(F.phi)-Math.cos(F.gam))*dt;F.gam=clamp(F.gam,-.6,.5);if(F.stall)F.th-=.15*dt;
  F.psi+=g0*n*Math.sin(F.phi)/(Math.max(30,F.v)*Math.cos(F.gam))*dt*.9;F.maxG=Math.max(F.maxG,n);
  if(F.wx==='gewitter'||F.wx==='schnee'||F.wx==='regen'){const tb=F.wx==='gewitter'?1:.35;F.phi+=(Math.random()-.5)*.02*tb;F.gam+=(Math.random()-.5)*.004*tb;}}
 const cg=Math.cos(F.gam);F.pos.x+=F.v*dt*cg*Math.sin(F.psi)+(F.onG?0:F.wind.x*dt*.35);F.pos.z+=-F.v*dt*cg*Math.cos(F.psi)+(F.onG?0:F.wind.z*dt*.35);F.pos.y+=F.v*dt*Math.sin(F.gam);
 if(!F.onG&&F.pos.y<=0)touchdown();if(F.onG)F.pos.y=0;
 /* Autoschub */if(F.at&&F.eng===2&&!F.autoTaxi&&F.phase!=='push'){let ts=null;if(F.phase==='roll')F.thr=1;else if(!F.onG){ts=F.ap?vc*.92:F.phase==='appr'||F.flaps>=3?vs*1.32:F.flaps>=1?vs*1.6:F.pos.y<1500?Math.min(vc*.75,vs*2.4):vc*.92;}
  else if(F.phase==='land')F.thr=0;if(ts){F.thr=clamp(F.thr+(ts-F.v)*.02*dt*4,0,1);}}
 if(simple&&!F.onG){/* Fahrwerk & Klappen automatisch */if(F.phase==='air'&&F.pos.y>60&&F.gear)setGear(0,true);if(F.phase==='air'&&F.pos.y>400&&F.flaps>0)F.flaps=0;
  if(F.phase==='appr'){const vt=vs*1.32;if(F.v>vt*1.18+8)F.spoil=1;else if(F.v<vt*1.08)F.spoil=0;const want=F.pos.y<250?4:F.pos.y<500?3:F.pos.y<900?2:1;if(F.flaps<want)F.flaps=want;if(F.pos.y<450&&!F.gear)setGear(1,true);}}}
function onRunway(Ap,x,z,margin){const [lx,lz]=toLocalA(Ap,x,z);return Math.abs(lx)<Ap.W/2+(margin||0)&&Math.abs(lz)<Ap.L/2+5;}
function onLiftoff(){FL.phase='air';FL.gHold=null;say('🎧 Turm','Gute Reise! Steigen Sie auf Reiseflughöhe. Fahrwerk einfahren (G).');sfx('lift');}
function setGear(v,auto){if(FL.onG&&!v)return;FL.gear=v;sfx('gear');if(!auto)toast(v?'⬇️ Fahrwerk ausgefahren':'⬆️ Fahrwerk eingefahren');}
function touchdown(){const F=FL;const vsp=F.v*Math.sin(F.gam);const fpm=Math.round(-vsp*196.85);const Ap=F.B&&F.pos.distanceTo(F.B.g.position)<F.pos.distanceTo(F.A.g.position)?F.B:F.A;
 const [lx,lz]=toLocalA(Ap,F.pos.x,F.pos.z);const onR=Math.abs(lx)<Ap.W/2+2&&Math.abs(lz)<Ap.L/2;F.onG=true;F.pos.y=0;F.gam=0;
 if(F.gearK<.9)return doCrash('Bauchlandung! Das Fahrwerk war nicht ausgefahren.');if(fpm>950)return doCrash(`Viel zu harte Landung (${fmt(fpm)} ft/min).`);if(Math.abs(F.phi)>.22)return doCrash('Eine Tragfläche hat den Boden berührt.');
 if(!onR)return doCrash('Landung neben der Landebahn.');
 const aim=Ap.L/2-300-lz;F.landed={fpm,cl:Math.abs(lx),aim,Ap:Ap.code,hard:fpm>600,night:F.night};F.phase='land';F.spoil=1;F.thr=0;F.brake=S&&S.ctrl===1?F.brake:.55;
 sfx('td');if(fpm>600){shake(.6);say('🎧 Turm','Autsch – harte Landung! Die Technik schaut sich das an.');}else say('🎧 Turm',fpm<150?'Butterweich! Willkommen am Boden.':'Gute Landung! Bremsen und die Bahn verlassen.');}
function doCrash(why){const F=FL;F.crash=why;F.phase='crash';F.v=0;F.n1=0;F.eng=0;sfx('crash');shake(1.4);$('#fade').classList.add('on');setTimeout(()=>finishFlight(),1600);}
/* --- Ablauf --- */
const PHT={board:'Boarding',ready:'Triebwerke starten',push:'Zurückschieben',taxi:'Zur Startbahn rollen',line:'Startbahn',roll:'Startlauf',air:'Steigflug',cruise:'Reiseflug',appr:'Anflug',land:'Landung',taxiin:'Zum Gate rollen',park:'Parken',done:'Fertig',crash:'Notfall'};
function flowStep(dt){const F=FL;F.ph0+=dt;
 if(F.phase==='board'){F.boardT+=dt;stepPeopleBoard(dt);if(F.boardT>9)setPhase('ready');}
 if(F.phase==='ready'&&F.eng===1&&F.ph0>6){F.eng=2;sfx('ready');say('🎧 Bodenkontrolle','Triebwerke laufen. Zurückschieben genehmigt.');startPush();}
 if(F.phase==='push')stepPush(dt);
 if(F.phase==='taxi'||F.phase==='taxiin'){if(F.autoTaxi)stepAutoTaxi(dt);else if(F.eng===2){F.at=false;}}
 if(F.phase==='taxi'){const [lx,lz]=toLocalA(F.A,F.pos.x,F.pos.z);if(Math.abs(lx)<8&&lz<F.A.L/2-40&&lz>F.A.L/2-300&&Math.abs(angD(F.psi,F.A.hdg))<.25){setPhase('line');F.autoTaxi=false;F.v=Math.min(F.v,3);say('🎧 Turm','Start frei! Vollen Schub geben (E oder Schub-Regler).');}}
 if(F.phase==='line'&&(F.thr>.6||(F.at&&KEYS.e))){setPhase('roll');F.brake=0;F.at=!S||S.ctrl!==1;}
 if(F.phase==='line'&&F.thr>.6)setPhase('roll');
 if(F.phase==='air'&&F.pos.y>F.cruiseAlt*.85){setPhase('cruise');say('🎧 Flugsicherung',F.B?'Reiseflughöhe erreicht. Mit ⏩ kannst du den Reiseflug abkürzen.':'Reiseflughöhe erreicht. Viel Spaß beim freien Fliegen!');}
 if((F.phase==='cruise'||F.phase==='air')&&F.B){const d=F.pos.distanceTo(F.B.g.position);if(d<24000&&F.pos.distanceTo(F.A.g.position)>6000){setPhase('appr');F.rings.visible=!S||S.rings!==false;say('🎧 Anflugkontrolle',`Sinkflug freigegeben. Folge den grünen Ringen zur Bahn ${String(Math.round(AP[F.B.code].rw/10)).padStart(2,'0')}.`);}}
 if(F.phase==='land'){if(F.v<20&&!F.onG===false){F.spoil=1;}if(F.v<14){setPhase('taxiin');F.spoil=0;F.brake=0;F.flaps=0;say('🎧 Bodenkontrolle',`Willkommen in ${AP[F.B?F.B.code:F.A.code].n}! Rollen Sie zum Gate (Auto-Rollen oder selbst).`);}}
 if(F.phase==='taxiin'){const gt=F.B&&F.B.gates[F.gB];if(gt){const st=standOf(F.B,gt,F.P.m.L);if(Math.hypot(F.pos.x-st.x,F.pos.z-st.z)<14&&F.v<1.5){setPhase('park');F.eng=0;F.thr=0;F.v=0;F.autoTaxi=false;sfx('chime');say('🎧 Bodenkontrolle','Parkposition erreicht. Triebwerke aus – die Passagiere steigen aus.');}}}
 if(F.phase==='park'&&F.ph0>4)finishFlight();
 if(F.mode==='chal'&&F.o.chal.goal==='climb'&&F.pos.y>600&&!F.done){F.done=1;F.landed={climb:1};finishFlight();}
 if(F.onG&&F.phase==='land'&&F.v<0.5&&F.o.chal&&F.o.chal.goal!=='land'&&F.o.chal.goal!=='prec')0;
 if(F.mode==='chal'&&(F.o.chal.goal==='land'||F.o.chal.goal==='prec')&&F.phase==='taxiin'&&!F.done){F.done=1;finishFlight();}
 if(F.mode==='chal'&&F.o.chal.goal==='race'&&F.phase==='taxiin'&&!F.done){F.done=1;finishFlight();}}
function setPhase(p){FL.phase=p;FL.ph0=0;updButtons();}
function startEngines(){const F=FL;if(F.eng||F.phase!=='ready'&&F.phase!=='board')return;if(F.phase==='board'){F.boardT=99;setPhase('ready');}F.eng=1;F.ph0=0;if(!S||S.ctrl!==1)F.flaps=2;sfx('start');say('🎧 Bodenkontrolle','Triebwerke werden gestartet …');}
function startPush(){const F=FL;const p=depPath();setPhase('push');F.pushP=p;F.pushT=0;F.brake=0;
 const tug=new T.Mesh(G(),mat('#f2c230'));tug.scale.set(2.4,1.6,4.5);SC.add(tug);F.tug=tug;}
function stepPush(dt){const F=FL,A=F.A;F.pushT+=dt;const [a,b]=F.pushP.push;const d=Math.hypot(b[0]-a[0],b[1]-a[1]);const T1=Math.max(6,d/5);const k=clamp(F.pushT/T1,0,1);
 const lx=lerp(a[0],b[0],k),lz=lerp(a[1],b[1],k);const [x,z]=A.toW(lx,lz);F.pos.set(x,0,z);F.v=0;
 if(k>=1){const [wx,wz]=dirW(A,-1,0);const th=hdgOf(wx,wz);F.psi+=clamp(angD(th,F.psi),-.35*dt,.35*dt);if(Math.abs(angD(th,F.psi))<.02){SC.remove(F.tug);F.tug=null;F.path=F.pushP.pts;F.pi=0;setPhase('taxi');F.autoTaxi=true;F.brake=0;say('🎧 Bodenkontrolle','Zurückschieben fertig. Rollen Sie zur Startbahn – ich schalte Auto-Rollen ein.');}}
 if(F.tug){const fx=Math.sin(F.psi),fz=-Math.cos(F.psi);const off=F.P.m.L*.5+3;F.tug.position.set(F.pos.x+fx*off,.8,F.pos.z+fz*off);F.tug.rotation.y=-F.psi;}}
function stepAutoTaxi(dt){const F=FL;if(!F.path||F.pi>=F.path.length){F.autoTaxi=false;return;}const [tx,tz]=F.path[F.pi];const dx=tx-F.pos.x,dz=tz-F.pos.z,d=Math.hypot(dx,dz);
 const want=hdgOf(dx,dz);const da=angD(want,F.psi);F.psi+=clamp(da,-.32*dt,.32*dt);const last=F.pi===F.path.length-1;let vt=Math.abs(da)>.4?4:last&&d<60?Math.max(1.5,d/12):12;if(F.phase==='taxi'&&last)vt=Math.min(vt,6);
 F.v+=clamp(vt-F.v,-2*dt,1.2*dt);F.thr=F.v<vt?.12:0;F.brake=0;if(d<(last?3:14)){F.pi++;if(F.pi>=F.path.length){F.autoTaxi=false;if(F.phase==='taxiin'){F.v=0.5;}}}}
function toggleAutoTaxi(){const F=FL;if(F.phase==='taxi'){if(!F.path){F.path=depPath().pts;F.pi=0;}F.autoTaxi=!F.autoTaxi;}else if(F.phase==='taxiin'){if(F.autoTaxi){F.autoTaxi=false;}else{F.path=arrPath();F.pi=0;F.autoTaxi=true;}}else return;toast(F.autoTaxi?'🚕 Auto-Rollen an':'🚕 Auto-Rollen aus – selbst steuern (A/D, Schub, Bremse)');updButtons();}
function skipToApproach(silent){const F=FL;if(!F.B)return;if(!silent&&(F.onG||F.pos.y<300))return toast('Erst nach dem Start ab 300 m Höhe.');const B=F.B;const d=17000;const [x,z]=B.toW(0,B.L/2-300+d);const [dx,dz]=dirW(B,0,-1);
 F.pos.set(x,Math.tan(3*D2R)*d+40,z);F.psi=hdgOf(dx,dz);F.onG=false;F.gam=-.045;F.phi=0;F.v=PT[F.ty].vs*.84*1.35;F.th=.02;F.eng=2;F.n1=.5;F.thr=.45;F.gear=0;F.gearK=0;F.flaps=1;F.at=!S||S.ctrl!==1;F.ap=false;F.gHold=F.gam;setPhase('appr');F.rings.visible=!S||S.rings!==false;
 F.cp=null;if(!silent)toast('⏩ Reiseflug abgekürzt – du bist im Anflug!');F.skipped=(F.skipped||0)+1;say('🎧 Anflugkontrolle','Im Anflug. Folge den grünen Ringen, fahre Fahrwerk (G) und Klappen (F) aus.');}
/* Boarding-Passagiere */
function stepPeopleBoard(dt){const F=FL,im=F.people;const A=F.A,gt=A.gates[F.gA],st=standOf(A,gt,F.P.m.L);const u=F.pl.userData;const fx=Math.sin(F.psi),fz=-Math.cos(F.psi),rx=Math.cos(F.psi),rz=Math.sin(F.psi);
 const door=[F.pos.x+fx*(u.L*.41)-rx*(u.R+2),F.pos.z+fz*(u.L*.41)-rz*(u.R+2)];const [sx,sz]=A.toW(gt.side==='h'?A.hallX-6:gt.x,gt.side==='h'?gt.z+20:gt.zp+gt.dir[1]*-1*12);
 const n=Math.min(60,Math.max(8,Math.round(F.pax/4)));im.count=n;const mm=new T.Matrix4();for(let i=0;i<n;i++){const k=clamp((F.boardT*.16-i*.012)%1.2,0,1);const x=lerp(sx,door[0],k)+Math.sin(i*7)*1.2,z=lerp(sz,door[1],k)+Math.cos(i*5)*1.2;
  mm.makeTranslation(x,(k>=1?-5:.85)+Math.abs(Math.sin(F.boardT*8+i))*.08,z);im.setMatrixAt(i,mm);}im.instanceMatrix.needsUpdate=true;}
/* --- Kamera --- */
const CAMN=['Verfolger','Cockpit','Außen frei','Turm','Flügel','Kabine'];
function updCam(dt){const F=FL,u=F.pl.userData;const fx=Math.sin(F.psi)*Math.cos(F.th),fy=Math.sin(F.th),fz=-Math.cos(F.psi)*Math.cos(F.th);const L=u.L;const ext=F.cam!==1&&F.cam!==5;
 u.ext.forEach(m=>m.visible=ext||F.cam===1&&m!==u.ext[0]);u.engs.forEach(e=>e.visible=ext||F.cam===1);if(F.cab)F.cab.visible=F.cam===5;u.gears.forEach(g=>{if(!ext)g.visible=false;});
 const P=F.pos,c=CAM;let fov=60;if(F.cam===0){const d=L*1.25+18+F.v*.05;const tp=new T.Vector3(P.x-Math.sin(F.psi+F.camY)*d,P.y+u.yc+L*.32+6+F.camP*d*.5,P.z+Math.cos(F.psi+F.camY)*d);if(!F.cp)F.cp=tp.clone();F.cp.lerp(tp,1-Math.exp(-dt*4));c.position.copy(F.cp);c.lookAt(P.x+fx*L*.3,P.y+u.yc+L*.08,P.z+fz*L*.3);}
 else if(F.cam===1){const p=new T.Vector3(0,u.yc+u.R*.45,-L/2+u.R*1.1);F.pl.localToWorld(p);c.position.copy(p);const q=F.pl.quaternion.clone();c.quaternion.copy(q);c.rotateY(-F.camY*.6);c.rotateX(-.06+F.camP*.3);fov=68;}
 else if(F.cam===2){const d=(L*1.6+20)*F.camD;c.position.set(P.x+Math.sin(F.camY)*d*Math.cos(F.camP),P.y+u.yc+Math.sin(F.camP)*d+3,P.z+Math.cos(F.camY)*d*Math.cos(F.camP));c.lookAt(P.x,P.y+u.yc,P.z);}
 else if(F.cam===3){const Ap=F.B&&P.distanceTo(F.B.g.position)<P.distanceTo(F.A.g.position)?F.B:F.A;c.position.copy(Ap.tower);c.lookAt(P.x,P.y+u.yc,P.z);const dd=c.position.distanceTo(P);fov=clamp(2*Math.atan(L*1.4/dd)/D2R,2,60);}
 else if(F.cam===4){const p=new T.Vector3(u.R*1.2,u.yc+u.R*1.4,-L*.02);F.pl.localToWorld(p);c.position.copy(p);const t=new T.Vector3(u.span*.45,u.yc+u.wingY,L*.12);F.pl.localToWorld(t);c.lookAt(t);fov=70;}
 else if(F.cam===5){const p=new T.Vector3(.4,u.yc+u.R*.12,(F.cab?F.cab.position.z+F.cab.userData.len*F.cab.scale.z*.42:L*.2));F.pl.localToWorld(p);c.position.copy(p);c.quaternion.copy(F.pl.quaternion);c.rotateY(-F.camY*.6);c.rotateX(-.08);fov=72;}
 if(c.fov!==fov){c.fov=fov;c.updateProjectionMatrix();}if(SHK>0){c.position.x+=(Math.random()-.5)*SHK;c.position.y+=(Math.random()-.5)*SHK;SHK=Math.max(0,SHK-dt*2);}
 if(F.cam===0||F.cam===2||F.cam===3||F.cam===4){if(c.position.y<.8)c.position.y=.8;}
 $('#cockpit').classList.toggle('hidden',F.cam!==1);}
let SHK=0;function shake(v){SHK=Math.max(SHK,v);}
/* --- Bild für Bild --- */
let flRunning=false,lastT=0;
function flFrame(dt,norender){const F=FL;if(!F)return;inputStep(dt);F.t+=dt;F.clock+=dt;const sub=dt>1/40?2:1;for(let i=0;i<sub;i++){if(F.phase!=='push'&&F.phase!=='board'&&F.phase!=='crash'&&F.phase!=='park')physStep(dt/sub);else if(F.phase!=='crash'){const tgtN=F.eng===2?.22:F.eng===1?.22*clamp(F.ph0/6,0,1):0;F.n1+=(tgtN-F.n1)*Math.min(1,dt/sub*.6);}}
 flowStep(dt);F.gearK+=clamp(F.gear-F.gearK,-dt/5,dt/5);
 const p=F.pl;p.position.copy(F.pos);p.rotation.set(F.th,-F.psi,-F.phi,'YXZ');
 animPlane(p,{gear:F.gearK,flaps:F.flaps/4,spoil:F.spoil,n1:F.n1,nav:F.eng>0||F.phase!=='board',bcn:F.eng>0,stb:!F.onG||F.phase==='roll'||F.phase==='line',land:(F.night||F.wx==='nebel')&&(F.pos.y<900&&(F.phase==='roll'||F.phase==='line'||F.phase==='air'||F.phase==='appr'||F.phase==='land')),night:F.night},dt,F.t);
 if(F.phase!=='board'&&F.people.count){F.people.count=0;}
 stepGroundTraffic(F.traffic,dt);if(F.traffic2)stepGroundTraffic(F.traffic2,dt);if(simRunning)simStep(dt);
 if(F.wx==='gewitter'){F.flash-=dt;if(F.flash<=0){F.flash=4+Math.random()*9;flashSky();}}
 /* PAPI */const B=F.B;if(B&&F.phase==='appr'){const [lx,lz]=toLocalA(B,F.pos.x,F.pos.z);const dist=lz-(B.L/2-300);const ang=Math.atan2(F.pos.y,Math.max(1,dist))/D2R;B.papi.forEach((pp,i)=>pp.material.color.set(ang>[3.5,3.17,2.83,2.5][i]?'#ffffff':'#ff2020'));}
 engSnd();if(norender)return;stepPrecip(F.precip,CAM,dt,F.v);F.sky.position.copy(CAM.position);F.ground.position.set(Math.round(CAM.position.x/1500)*1500,0,Math.round(CAM.position.z/1500)*1500);
 updCam(dt);envT-=dt;if(envT<=0){envT=2;applyEnv();}R.render(SC,CAM);hudT-=dt;if(hudT<=0){hudT=.1;flHud();}if(S&&S.ctrl===1||F.cam===1)drawPFD();ndT-=dt;if(ndT<=0){ndT=.2;drawND();}if(typeof netFlight==='function')netFlight(dt);}
let envT=0,hudT=0,ndT=0;
function flashSky(){const old=HEMI.intensity;HEMI.intensity=4;setTimeout(()=>{if(HEMI)HEMI.intensity=old;},90);setTimeout(()=>sfx('thunder'),600+Math.random()*1200);}
/* --- Flug beenden & Ergebnis --- */
function landScore(l){if(!l||l.climb)return 100;let s=100;s-=clamp((l.fpm-120)/8,0,45);s-=clamp(l.cl*2.2,0,25);s-=clamp(Math.abs(l.aim-150)/25,0,20);s-=clamp((FL.maxG-1.3)*20,0,10);return Math.round(clamp(s,0,100));}
function finishFlight(){const F=FL;if(!F||F.fin)return;F.fin=1;flRunning=false;engLoop(false);const l=F.landed;const ok=!F.crash&&(l||F.phase==='park');const sc=ok?landScore(l):0;const stars=sc>=88?3:sc>=70?2:sc>=40?1:0;
 const tim=F.clock;let html=`<h2>${F.crash?'🚨 Notfall':'🛬 Flug beendet'}</h2>`;let pay=0;
 if(F.crash){html+=`<p>${esc(F.crash)}</p><p>Zum Glück ist niemand verletzt – das Flugzeug muss aber in die Werkstatt.</p>`;if(F.o.plane&&S&&!S.ro){F.o.plane.cond=Math.max(5,F.o.plane.cond-45);F.o.plane.st='idle';const c=Math.round(PT[F.ty].cost*.04);spend(c,'maint');html+=`<p>🔧 Reparatur: <b>${fmtE(c)}</b></p>`;}}
 else{const rows=[];if(l&&!l.climb){rows.push(['Aufsetzen',`${fmt(l.fpm)} ft/min ${l.fpm<150?'🧈':l.fpm<350?'👍':l.fpm<600?'😬':'💥'}`],['Mittellinie',`${l.cl.toFixed(1)} m daneben`],['Aufsetzzone',`${Math.round(l.aim)} m ${Math.abs(l.aim-150)<250?'✅':'⚠️'}`],['Höchste Last',F.maxG.toFixed(2)+' g']);}
  rows.push(['Flugzeit',`${Math.floor(tim/60)}:${String(Math.floor(tim%60)).padStart(2,'0')} min`]);html+=`<div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p class="big3">${sc} Punkte</p><div class="kv">${rows.map(r=>`<span>${r[0]}</span><b>${r[1]}</b>`).join('')}</div>`;
  if(F.mode==='career'&&F.o.plane&&S){const p=F.o.plane;const late=F.plan&&tim>F.plan*1.6+60;const R2=legResult(p,F.o.from,F.o.to,1+sc/250);pay=R2.inc;p.st='turn';p.tl=turnH(p);p.loc=F.o.to;p.cond=Math.max(0,p.cond-legHours(p,F.o.from,F.o.to)*.8);
   spend(R2.fuel,'fuel');spend(R2.fee,'fee');earn(pay);S.st.pax+=R2.np;S.st.manual++;S.st.legs++;S.visited[F.o.to]=1;if(l&&l.fpm<200)S.st.butter++;if(l&&l.night)S.st.night++;if(R2.r){R2.r.pax=(R2.r.pax||0)+R2.np;R2.r.rev=(R2.r.rev||0)+pay;R2.r.legs=(R2.r.legs||0)+1;}
   late?S.st.late++:S.st.ontime++;S.punct=S.punct*.95+(late?0:100)*.05;S.sat=clamp(S.sat*.95+(sc*.5+comfort(p)*.3+service()*.2)*.05,0,100);addXP(40+Math.round(sc/2));
   html+=`<div class="kv"><span>👥 Passagiere${R2.pax.c?' / 📦 Fracht':''}</span><b>${fmt(R2.np)}${R2.pax.c?' / '+R2.pax.c+' t':''}</b><span>💶 Einnahmen (+${Math.round(sc/2.5)} % Landebonus)</span><b class="good">${fmtE(pay)}</b><span>⛽ Sprit + Gebühren</span><b>−${fmtE(R2.fuel+R2.fee)}</b><span>⏱️ Pünktlich</span><b>${late?'❌ verspätet':'✅ ja'}</b></div>`;
   logE(`🧑‍✈️ Selbst geflogen: ${F.o.from} → ${F.o.to} · ${fmtE(pay)}`);save();}
  if(F.mode==='chal'){const best=KIT.get('sky-chal',{});const id=F.o.chal.id;let v=sc;if(F.o.chal.goal==='race'){v=Math.round(tim);html+=`<p>⏱️ Zeit: <b>${v} s</b> ${best[id]?`(Bestzeit ${best[id]} s)`:''}</p>`;if(!best[id]||v<best[id]){best[id]=v;html+='<p class="good">🏆 Neue Bestzeit!</p>';}}
   else if(!best[id]||v>best[id]){best[id]=v;html+='<p class="good">🏆 Neuer Rekord für diese Herausforderung!</p>';}best[id+'s']=Math.max(best[id+'s']||0,stars);KIT.set('sky-chal',best);const tot=CHAL.reduce((a,c)=>a+(best[c.id+'s']||0),0);KIT.hs(tot,{unit:'Sterne'});}
  if(stars===3)confetti();sWin();}
 if(S&&!S.ro)checkQuests&&checkQuests();
 modal(html+`<div class="row"><button data-v="0">🔁 Nochmal</button><button class="primary" data-v="1">${F.mode==='career'?'🏢 Zur Leitstelle':'↩️ Zurück'}</button></div>`,null,false).then(v=>{const o=F.o;endFlight();if(v==='0'){if(o.mode==='career'&&o.plane){const p=o.plane;const r=S.routes.find(x=>x.id===p.r);if(p.st==='turn'||p.st==='idle'){const to=r?(p.loc===r.a?r.b:r.a):o.from;startCareerFlight(p,to);return;}}startFlight(o);}else backFromFlight(o.mode);});}
function endFlight(keep){if(!FL)return;flRunning=false;engLoop(false);if(FL.o.plane&&FL.o.plane.st==='manual'){FL.o.plane.st='idle';}if(SC){const gk=new Set(Object.values(GEOC));SC.traverse(o=>{if(o.geometry&&!o.geometry.keep&&!gk.has(o.geometry))o.geometry.dispose();const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms){if(m.keep)continue;if(m.map&&!m.map.keep)m.map.dispose();if(m.emissiveMap&&m.emissiveMap!==m.map&&!m.emissiveMap.keep)m.emissiveMap.dispose();m.dispose();}});}SC=null;FL=null;
 $('#fade').classList.remove('on');document.body.classList.remove('flying','ingame');$('#flyScr').classList.add('hidden');}
function abortFlight(){confirmBox('Flug wirklich abbrechen? Die Passagiere bekommen ihr Geld zurück und es gibt keine Einnahmen.','Abbrechen','Weiterfliegen').then(y=>{if(!y)return;const m=FL.o.mode;endFlight();backFromFlight(m);});}
