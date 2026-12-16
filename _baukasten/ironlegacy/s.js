/* =================== STORY, ZWISCHENSEQUENZEN, AKTIVITÄTEN =================== */
let MISSION=null,ACTIVITY=null,CUT=null,ACTS=[],NPCS=[],RINGS=null;
function setObj(t,d){$('#obj').classList.toggle('hidden',!t);$('#obj').innerHTML=t?`<b>${t}</b>${d||''}`:'';}
let WP=null;function wpTo(p,label){WP=p?{p:p.clone?p.clone():V3(p[0],p[1],p[2]),label}:null;}
function tp(x,y,z,yaw){const P=PL;P.p.set(x,y,z);P.v.set(0,0,0);if(yaw!=null){P.yaw=yaw;CY=yaw+Math.PI;}P.st=y>groundY(V3(x,y+.5,z))+1&&P.suitOn?'hover':'walk';P.tumble=0;}
function addAct(p,r,label,fn,o){const a={p:p.clone?p.clone():V3(...p),r,label,fn,...(o||{})};ACTS.push(a);return a;}
function clearActs(tag){ACTS=tag?ACTS.filter(a=>a.tag!==tag):[];}
function nearAct(){const P=PL;if(!P)return null;let best=null,bd=1e9;for(const a of ACTS){if(a.off)continue;const d=a.p.distanceTo(P.p.clone().add(V3(0,1,0)));if(d<a.r&&d<bd){bd=d;best=a;}}return best;}
function interact(){const a=nearAct();if(a){a.fn(a);if(a.once){ACTS=ACTS.filter(x=>x!==a);}}}
function spawnNPC(kind,x,y,z,yaw,ps){const r=npcRig(kind);r.position.set(x,y,z);r.rotation.y=yaw||0;r.userData.ps=ps||'idle';SC.add(r);NPCS.push(r);r.userData.kind=kind;return r;}
function clearNPCs(){for(const n of NPCS)SC.remove(n);NPCS.length=0;}
function stepNPCs(dt){for(const n of NPCS){n.userData.t=(n.userData.t||0)+dt;applyPose(n,pose2(n.userData.ps,n.userData.t*2.5),Math.min(1,dt*6));}}
/* Funk / Untertitel */
let RADIO_T=0;function say(who,txt,ms){const W=WHO[who]||{n:who,c:'#fff'};$('#radio').innerHTML=`<b style="color:${W.c}">${W.n}:</b> ${txt}`;$('#radio').classList.remove('hidden');RADIO_T=(ms||Math.max(3,txt.length*.065))*1;speak(txt,who);}
function speak(txt,who){try{if(!S.voice||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt.replace(/[„“()]/g,''));u.lang='de-DE';u.rate=1.05;u.pitch=who==='mira'||who==='aria'||who==='sprecher'?1.25:who==='kael'||who==='nox'?.75:1;speechSynthesis.speak(u);}catch(e){}}
function big(t,sub,ms){const b=$('#big');b.innerHTML=`<b>${t}</b>${sub?`<small>${sub}</small>`:''}`;b.classList.remove('hidden');b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(big.t);big.t=setTimeout(()=>b.classList.add('hidden'),ms||2600);}
/* Zwischensequenzen: Kamera-Einstellungen + Untertitel */
function playCut(shots,done){CUT={shots,i:-1,t:0,done};document.body.classList.add('cut');if(PL)PL.v.set(0,0,0);nextShot();}
function nextShot(){const C=CUT;if(!C)return;C.i++;C.t=0;if(C.i>=C.shots.length){endCut();return;}const s=C.shots[C.i];if(s.act)s.act();
 const sub=$('#sub');if(s.txt){const W=WHO[s.who]||{n:'',c:'#fff'};sub.innerHTML=(s.who?`<span class="who" style="color:${W.c}">${W.n}</span>`:'')+s.txt;sub.classList.remove('hidden');speak(s.txt,s.who);}else sub.classList.add('hidden');
 s.d=s.d||Math.max(2.6,(s.txt||'').length*.062+.8);if(s.fade){$('#fade').classList.add('on');}else $('#fade').classList.remove('on');
 const tgt=s.tgt?(typeof s.tgt==='function'?s.tgt:()=>s.tgt):null;
 CAMO=dt=>{const k=Math.min(1,CUT?CUT.t/CUT.shots[CUT.i].d:1);const e=k*k*(3-2*k);let p,l;
  if(s.cam)({p,l}=s.cam(k));else{const f=V3(...(s.from||s.to)),t2=V3(...(s.to||s.from));p=f.lerp(t2,e);l=V3(...(s.look||[0,0,0]));}
  if(typeof s.look==='function')l=s.look();CAM.position.copy(p);CAM.lookAt(l);const fv=s.fov||55;if(CAM.fov!==fv){CAM.fov=fv;CAM.updateProjectionMatrix();}};}
function stepCut(dt){const C=CUT;if(!C)return;C.t+=dt;const s=C.shots[C.i];if(s&&s.upd)s.upd(dt,C.t);if(s&&C.t>=s.d)nextShot();}
function endCut(){const C=CUT;CUT=null;CAMO=null;document.body.classList.remove('cut');$('#sub').classList.add('hidden');$('#fade').classList.remove('on');try{speechSynthesis.cancel();}catch(e){}if(C&&C.done)C.done();}
function skipCut(){if(!CUT)return;const C=CUT;for(let i=C.i+1;i<C.shots.length;i++){const s=C.shots[i];if(s.act)s.act();}C.i=C.shots.length;endCut();}
function heroShot(dist,h,ang,lookH){return ()=>{const P=PL.p;const a=PL.yaw+(ang||0);return {p:V3(P.x+Math.sin(a)*dist,P.y+(h||1.6),P.z+Math.cos(a)*dist),l:V3(P.x,P.y+(lookH||1.5),P.z)};};}
function objShot(o,dist,h,ang,lookH){return ()=>{const P=o.position;const a=(o.rotation?o.rotation.y:0)+(ang||0);return {p:V3(P.x+Math.sin(a)*dist,P.y+(h||1.6),P.z+Math.cos(a)*dist),l:V3(P.x,P.y+(lookH||1.5),P.z)};};}
/* Kapitel-Steuerung */
function curChap(){return S.chap+1;}
function chapterDone(n,reward){S.chap=Math.max(S.chap,n);S.step=0;S.cr+=reward||1500;S.tp+=5;addXP(400);checkUnlocks();save();big(`✅ Kapitel ${n} geschafft`,CHAPTERS[n-1].n,3000);try{sWin();}catch(e){}}
function startChapter(n){endMission();S.step=0;MISSION={chap:n};LOCK={};big(`Kapitel ${n}`,CHAPTERS[n-1].n,3200);sMusic('frei');[null,ch1,ch2,ch3,ch4,ch5,ch6,ch7][n]();}
function endMission(){if(MISSION&&MISSION.cleanup)MISSION.cleanup();MISSION=null;LOCK={};setObj('');wpTo(null);clearBeacons();clearActs();clearNPCs();clearEnemies();clearBoss();clearProj();RINGS&&clearRings();if(WORLDX.crowd)WORLDX.crowd.visible=false;}
function heli(col){const g=gunshipModel();g.traverse(o=>{if(o.isMesh&&o.material&&o.material.vertexColors){o.material=new T.MeshStandardMaterial({color:col||'#e8eef4',metalness:.5,roughness:.35});}});SC.add(g);return g;}
/* ---------- Kapitel 1 ---------- */
function ch1(){const st=WORLDX.stage;S.day=.45;WORLDX.crowd.visible=true;suitOffInstant();tp(st.x,st.y,st.z-2,0);LOCK.suit=1;LOCK.fly=1;
 const mira=spawnNPC('mira',st.x+14,st.y,st.z+2,-1.2,'idle'),kael=spawnNPC('kael',st.x-18,0,st.z+18,Math.PI*.8,'idle');
 const H=heli('#e8eef4');const hp=V3(st.x+40,0,st.z-30);H.position.set(hp.x,2.5,hp.z);H.rotation.y=-.6;MISSION.heli=H;MISSION.cleanup=()=>{SC.remove(H);};
 playCut([{d:4.2,from:[st.x-200,160,st.z+260],to:[st.x-30,30,st.z+60],look:[st.x,8,st.z-6],txt:'',act(){}},
  {who:'sprecher',txt:'Meine Damen und Herren – der Gründer von APEX INDUSTRIES: Adrian Starkwell!',d:4,from:[st.x,6,st.z+40],to:[st.x,4,st.z+22],look:[st.x,3,st.z]},
  {who:'adrian',txt:'Danke, Aurora City! Vor zehn Jahren haben wir Raketen gebaut. Heute bauen wir etwas Besseres.',cam:heroShot(4,1.9,0,1.6),act(){LOCK.talk=1;}},
  {who:'adrian',txt:'Die HELIOS-Zelle: so groß wie eine Faust – und sie versorgt ein ganzes Haus eine Woche lang. Saubere Energie für alle!',d:5,from:[st.x+8,9,st.z+20],to:[st.x-8,9,st.z+20],look:[st.x,8,st.z-6]},
  {who:'kael',txt:'(klatscht) Großartig wie immer, Adrian. Die Aktionäre werden begeistert sein.',cam:objShot(kael,3,1.7,0,1.6)},
  {who:'mira',txt:'Adrian! Noch die Ausstellung, dann wartet der Hubschrauber. Die Reise zur Meridian-Plattform ist um drei.',cam:objShot(mira,3,1.7,0,1.6)},
  {who:'adrian',txt:'Schon gut, Mira. Ich bin pünktlich – meistens.',cam:heroShot(3.2,1.8,.4,1.6),act(){LOCK.talk=0;}}],()=>{
  setObj('Kapitel 1 · Die Ausstellung','Schau dir die 3 Stände an (zu Fuß laufen, E drücken).');
  WORLDX.booths.forEach(b=>{b.seen=false;addAct(V3(b.x,1,b.z),5,'Stand ansehen: '+b.n,a=>{if(b.seen)return;b.seen=true;a.off=1;infoBox(`<h2>${b.n}</h2><p>${b.d}</p><p class="note">Adrian: „${['Die Zukunft passt in eine Hand.','Stellt euch vor, das könnte Menschen tragen …','Damit retten wir Leben – nicht das Gegenteil.'][WORLDX.booths.indexOf(b)]}“</p>`);S.cr+=100;
   const left=WORLDX.booths.filter(x=>!x.seen).length;if(left){setObj('Kapitel 1 · Die Ausstellung',`Noch ${left} Stand${left>1?'e':''}.`);}else{setObj('Kapitel 1 · Abflug','Geh zum APEX-Hubschrauber hinter der Bühne.');wpTo(hp,'Hubschrauber');beacon(hp.x,0,hp.z,'#7fd8ff',60);
    addAct(hp.clone().add(V3(0,1,0)),7,'Einsteigen',()=>{chapterDone(1,800);startChapter(2);},{once:1});}},{});});
  wpTo(V3(WORLDX.booths[0].x,1,WORLDX.booths[0].z),'Stand');});}
/* ---------- Kapitel 2 ---------- */
function ch2(){const H=heli('#e8eef4');let hx=CITY.park.x+40,hz=CITY.park.z+30;const rig=RIG;LOCK.suit=1;LOCK.fly=1;suitOffInstant();
 const path=t=>V3(hx+(rig.x+400-hx)*t,60+Math.sin(t*3)*4,hz+(rig.z-hz)*t);let ht=0;H.position.copy(path(0));PL.root.visible=false;MISSION.cleanup=()=>{SC.remove(H);PL.root.visible=true;};
 const up=dt=>{ht=Math.min(1,ht+dt*.06);const p=path(ht);H.position.copy(p);H.lookAt(path(Math.min(1,ht+.01)));H.userData.rot.forEach(r=>r.rotation.y+=dt*30);};
 const chase=k=>{const p=H.position;return {p:V3(p.x+18,p.y+6,p.z+14),l:p.clone()};};
 playCut([{who:'',txt:'Später am Tag – über dem Meer vor Aurora City.',cam:chase,upd:up,d:3.5},
  {who:'adrian',txt:'Meridian Energy will die HELIOS-Zelle auf ihrer Plattform testen. Wenn das klappt, versorgen wir die ganze Küste.',cam:chase,upd:up},
  {who:'ramirez',txt:'(Funk) Hier Fort Granit. APEX-Eins, wir sehen unbekannte Boote auf Ihrem Kurs. Bitte drehen Sie ab!',cam:chase,upd:up},
  {who:'adrian',txt:'Boote? Hier draußen gibt es doch nur …',cam:k=>{const p=H.position;return {p:V3(p.x-10,p.y+2,p.z-30),l:p.clone()};},upd:up,act(){setTimeout(()=>{if(CUT){fxBoom(H.position.clone().add(V3(8,-2,-10)),6);sBoom();shake(1);}},1200);setTimeout(()=>{if(CUT){fxBoom(H.position.clone().add(V3(-2,0,3)),8);sBoom();}},2300);}},
  {who:'',txt:'…',fade:1,d:2.5,cam:chase},
  {who:'',txt:'Stunden später. Station Kessel – eine verlassene Bohrinsel mitten im Meer.',fade:1,d:3.5,cam:chase,act(){SC.remove(H);PL.root.visible=true;const c=WORLDX.cell;tp(c.x,WORLDX.rigY,c.z,Math.PI/2);LOCK.talk=0;}},
  {who:'voss',txt:'Ruhig, ganz ruhig. Sie waren lange bewusstlos. Ich bin Lennart Voss – Ingenieur, genau wie Sie. Willkommen in der Hölle.',cam:heroShot(3,1.6,.6,1),act(){const c=WORLDX.cell;MISSION.voss=spawnNPC('voss',c.x-4,WORLDX.rigY,c.z+3,Math.PI/2,'sit');}},
  {who:'nox',txt:'Starkwell. Wir haben deine Raketen. Jetzt baust du uns die Waffe, die du HELIOS nennst.',from:[WORLDX.cell.door.x+2,WORLDX.rigY+2,WORLDX.cell.door.z+6],to:[WORLDX.cell.door.x,WORLDX.rigY+1.8,WORLDX.cell.door.z+3],look:[WORLDX.cell.x,WORLDX.rigY+1.2,WORLDX.cell.z],act(){MISSION.nox=spawnNPC('pilot',WORLDX.cell.door.x,WORLDX.rigY,WORLDX.cell.door.z+2.5,Math.PI,'idle');}}],()=>{
  setObj('Kapitel 2 · Gefangen','Sieh dich in der Zelle um (3 Dinge untersuchen, E).');const c=WORLDX.cell,Y=WORLDX.rigY;let n=0;const done=()=>{n++;if(n<3){setObj('Kapitel 2 · Gefangen',`Noch ${3-n} Dinge untersuchen.`);return;}
   playCut([{who:'adrian',txt:'Das sind APEX-Raketen. Unsere Seriennummern. Jemand hat sie an NOX verkauft …',cam:heroShot(3,1.7,.9,1.3)},{who:'voss',txt:'Und morgen holen sie Sie in die Werkhalle. Bauen Sie etwas, Starkwell. Aber nicht das, was die wollen.',cam:objShot(MISSION.voss,2.6,1.5,0,1)},
    {who:'',txt:'Am nächsten Morgen – die Werkhalle von Station Kessel.',fade:1,d:3,cam:heroShot(3,1.7,0,1.3)}],()=>{chapterDone(2,800);startChapter(3);});};
  addAct(V3(c.x-4,Y+1,c.z+3),3,'Mit Dr. Voss reden',()=>{say('voss','Seit acht Monaten bin ich hier. Sie zwingen mich, ihre Waffen zu reparieren.');done();},{once:1});
  addAct(V3(c.door.x,Y+1,c.door.z-1),3,'Durch das Gitter schauen',()=>{say('adrian','Da draußen stapeln sich Kisten … mit unserem Logo drauf?!');done();},{once:1});
  addAct(V3(c.x-10,Y+1,c.z-6),3,'Werkzeugkiste untersuchen',()=>{say('adrian','Schraubenschlüssel, Drähte, ein alter Schweißbrenner. Daraus lässt sich etwas machen …');done();},{once:1});});}
/* ---------- Kapitel 3 ---------- */
function ch3(){const h=WORLDX.hall,Y=WORLDX.rigY;LOCK.suit=1;LOCK.fly=1;suitOffInstant();tp(h.x-4,Y,h.z-6,0);const voss=spawnNPC('voss',h.x+6,Y,h.z-10,-.5,'idle');MISSION.respawn=()=>{tp(h.x-4,Y,h.z-6,0);};
 // Wachen vor der Halle (noch friedlich)
 for(let k=0;k<6;k++){const e=spawnEnemy('wache',h.x-30+k*8,Y,h.z+26+(k%2)*6,'w');e.calm=1;e.aggro=0;e.E=Object.assign({},e.E,{r:0});}
 const door=new T.Mesh(G(),mat('#5a4a38',{roughness:.8}));door.scale.set(12,8,.5);door.position.set(h.x,Y+4,h.z+18);SC.add(door);const db=addBox(h.x-6,Y,h.z+17.7,h.x+6,Y+8,h.z+18.3,'door');let doorHp=3;
 MISSION.cleanup=()=>{SC.remove(door);db[4]=-999;db[1]=-999;};
 const parts=[['HELIOS-Kern','🔋',-14,-12],['Panzerplatten','🛡️',-5,-12],['Schubdüsen','🚀',4,-12],['Steuerplatine','🧩',13,-12]];let got=0;
 setObj('Kapitel 3 · Die erste Rüstung','Sammle 4 Bauteile auf den Werkbänken (E).');say('voss','Hier, nehmen Sie, was Sie brauchen. Die Wachen schauen nicht so genau hin.');
 const meshes=[];parts.forEach(([n,e,dx,dz])=>{const m=textSprite([{t:e+' '+n,fs:40}],{sx:3.2});m.position.set(h.x+dx,Y+3,h.z+dz);SC.add(m);meshes.push(m);
  addAct(V3(h.x+dx,Y+1,h.z+dz),3.2,n+' nehmen',a=>{SC.remove(m);got++;sPickup();toast(`${e} ${n} (${got}/4)`,'good');if(got===4)puzzleStep();else setObj('Kapitel 3 · Die erste Rüstung',`Noch ${4-got} Bauteile.`);},{once:1});});
 const oldClean=MISSION.cleanup;MISSION.cleanup=()=>{oldClean();meshes.forEach(m=>SC.remove(m));};
 function puzzleStep(){setObj('Kapitel 3 · Die erste Rüstung','Verkable den HELIOS-Kern an der Werkbank (E).');wpTo(V3(h.x,Y+1,h.z-14),'Werkbank');
  addAct(V3(h.x,Y+1,h.z-14),3.5,'Kern verkabeln (Rätsel)',a=>{wirePuzzle(()=>{ACTS=ACTS.filter(x=>x!==a);buildStep();});});}
 function buildStep(){setObj('Kapitel 3 · Die erste Rüstung','Baue die Rüstung (E an der Werkbank).');addAct(V3(h.x,Y+1,h.z-14),3.5,'Rüstung anlegen',()=>{S.owned.mk1=1;S.suit='mk1';LOCK.suit=0;
   playCut([{who:'voss',txt:'Sie ist hässlich, Starkwell. Aber sie wird halten.',cam:objShot(voss,2.6,1.5,0,1.4)},{who:'adrian',txt:'Hässlich ist mein Lieblingswort. Los geht’s.',cam:heroShot(3,1.7,.3,1.4)}],()=>{startSuitAnim('mk1',1,null,()=>{LOCK.suit=1;testStep();});});},{once:1});}
 function testStep(){setObj('Kapitel 3 · Test','Schlag das Tor der Werkhalle ein (F = Nahkampf).');wpTo(V3(h.x,Y+2,h.z+18),'Tor');
  MISSION.onMelee=(p,d)=>{if(doorHp<=0)return;if(p.distanceTo(V3(h.x,Y+2,h.z+18))<7.5){doorHp--;sBoom();shake(.5);fxSpark(p,'#ffb35a',20,7);door.rotation.x=(3-doorHp)*.12;if(doorHp<=0){door.visible=false;db[4]=-999;db[1]=-999;escape();}}};}
 function escape(){sAlarm();say('nox','Alarm! Starkwell bricht aus! Haltet ihn auf!');sMusic('kampf');setObj('Kapitel 3 · Ausbruch','Besiege die Wachen!');for(const e of ENEMIES){e.calm=0;e.aggro=1;e.E=ENEMYT.wache;}
  for(let k=0;k<3;k++)spawnEnemy('soldat',h.x-40+k*10,Y,h.z+40,'w');MISSION.onKill=()=>{if(aliveCount('w')===0)edge();};}
 function edge(){sMusic('frei');const ex=RIG.x-62,ez=RIG.z;setObj('Kapitel 3 · Flucht','Lauf an den Rand der Plattform und mach einen Schubsprung (Leertaste)!');wpTo(V3(ex+6,Y,ez),'Rand');beacon(ex+6,Y,ez,'#ffb35a',40);say('voss','Ich nehme das Rettungsboot! Springen Sie, Starkwell – JETZT!');
  MISSION.upd=dt=>{if(PL.p.x<ex+8&&PL.st==='air'&&!MISSION.jumped){MISSION.jumped=1;finale();}};MISSION.onWater=()=>{if(!MISSION.jumped){MISSION.jumped=1;finale();}};}
 function finale(){const P=PL;const start=P.p.clone();let ft=0;
  playCut([{who:'adrian',txt:'Komm schon, komm schon … SCHUB!',cam:k=>{ft=k;const p=start.clone().add(V3(-k*80,k*30-k*k*20,0));PL.p.copy(p);PL.st='air';PL.root.rotation.x=-.3;return {p:p.clone().add(V3(14,4,10)),l:p};},d:3,act(){sThrust(1);for(let k=0;k<3;k++)setTimeout(()=>fxBoom(V3(RIG.x+(k-1)*30,Y+8,RIG.z+(k-1)*20),10),k*500);sBoom();}},
   {who:'',txt:'Hinter ihm fliegt das Waffenlager von Station Kessel in die Luft.',from:[RIG.x-200,40,RIG.z+120],to:[RIG.x-170,30,RIG.z+90],look:[RIG.x,Y,RIG.z],d:3.5,act(){for(let k=0;k<6;k++)setTimeout(()=>{if(CUT){fxBoom(V3(RIG.x+(Math.random()-.5)*90,Y+5+Math.random()*10,RIG.z+(Math.random()-.5)*70),12);sBoom();}},k*400);}},
   {who:'',txt:'Die Rüstung stürzt ins Meer …',fade:1,d:2.5,cam:k=>({p:V3(RIG.x-150,20,RIG.z+30),l:V3(RIG.x-110,0,RIG.z)}),act(){sSplash();}},
   {who:'mira',txt:'ADRIAN! Hierher! Wir haben dich – halt dich fest!',d:3.5,act(){suitOffInstant();const H=heli('#56603f');H.position.set(RIG.x-110,14,RIG.z);MISSION.h2=H;const o=MISSION.cleanup;MISSION.cleanup=()=>{o();SC.remove(H);};},cam:k=>({p:V3(RIG.x-90,18,RIG.z+18),l:V3(RIG.x-110,12,RIG.z)})},
   {who:'ramirez',txt:'Fort Granit an alle: Wir haben Starkwell lebend. Und Dr. Voss im Rettungsboot. Bringen wir sie nach Hause.',d:4,cam:k=>({p:V3(RIG.x-130,30,RIG.z-30),l:V3(RIG.x-110,12,RIG.z)})}],()=>{chapterDone(3,1500);startChapter(4);});}}
/* Verkabelungs-Rätsel: alle 4 Lampen müssen leuchten */
function wirePuzzle(done){let L=[1,0,0,1];const SW=[[0,1],[1,2],[2,3],[0,3]];const draw=()=>`<h2>🧩 HELIOS-Kern verkabeln</h2><p>Jeder Schalter dreht zwei Kabel um. Bring <b>alle 4 Lampen</b> zum Leuchten!</p><div class="lamps4">${L.map((v,i)=>`<span class="${v?'on':''}">💡</span>`).join('')}</div><div class="row wrap">${SW.map((s,i)=>`<button class="tiny" data-s="${i}">Schalter ${i+1} (${s.map(x=>x+1).join('+')})</button>`).join('')}</div><p class="note">Tipp von Dr. Voss: „Probieren Sie Schalter 2 zuerst.“</p><div class="row"><button data-v="x">Später</button></div>`;
 modal(draw(),(box,close)=>{const bind=()=>{box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{for(const i of SW[+b.dataset.s])L[i]^=1;sClick();box.innerHTML=draw();bind();box.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>close(x.dataset.v));if(L.every(x=>x)){setTimeout(()=>{close('ok');toast('⚡ Der Kern leuchtet!','good');sPower();done();},400);}});};bind();});}
/* ---------- Kapitel 4 ---------- */
function ch4(){const c=CITY.tower;suitOffInstant();tp(c.x+6,c.y,c.z+6,Math.PI);LOCK.suit=1;LOCK.fly=1;S.day=.62;
 const mira=spawnNPC('mira',c.x-3,c.y,c.z+8,Math.PI*.9,'idle'),kael=spawnNPC('kael',c.x+9,c.y,c.z-4,-1,'idle');
 playCut([{who:'',txt:'Drei Wochen später. Der APEX-Turm in Aurora City.',from:[c.x-160,c.y+60,c.z+200],to:[c.x-30,c.y+12,c.z+40],look:[c.x,c.y,c.z],d:4},
  {who:'kael',txt:'Schön, dass du lebst, Adrian. Die Presse wartet. Und die Aktionäre wollen wissen, wann wir wieder Raketen liefern.',cam:objShot(kael,3,1.7,0,1.6)},
  {who:'adrian',txt:'Gar nicht, Viktor. APEX baut keine Waffen mehr. Ab heute.',cam:heroShot(3,1.8,.3,1.6)},
  {who:'kael',txt:'… Natürlich. Du bist der Chef.',cam:objShot(kael,2.2,1.7,.3,1.65)},
  {who:'mira',txt:'Was hast du vor? Du hast seit der Rückkehr kaum geschlafen.',cam:objShot(mira,3,1.7,0,1.6),act(){SC.remove(kael);NPCS.splice(NPCS.indexOf(kael),1);}},
  {who:'adrian',txt:'Komm mit nach unten, Mira. Ich zeige dir die Werkstatt. Und jemanden, den ich gebaut habe.',cam:heroShot(3.5,1.7,-.4,1.5)}],()=>{
  openGarage({story:1,done:()=>{
   setObj('Kapitel 4 · Der erste Flug','Beschwöre die Aegis-Rüstung (V oder 🦾).');LOCK.suit=0;say('aria','Ich bin ARIA. Drück V, dann bringe ich dir die Aegis.');S.suit='aegis';
   MISSION.onSuit=on=>{if(on&&PL.suitId==='aegis'&&!MISSION.flyStep){MISSION.flyStep=1;LOCK.fly=0;LOCK.suit=1;setObj('Kapitel 4 · Der erste Flug','Heb ab: Leertaste (Handy: ⤒). Dann flieg durch die Ringe.');say('aria','Leertaste zum Abheben, W A S D zum Steuern, Shift für Turbo.');
     makeRings(ringsAround(c,8),'Trainingsrunde',null,()=>{setObj('Kapitel 4 · Landung','Lande auf dem Landeplatz des APEX-Turms (X = runter).');wpTo(V3(c.x,c.y,c.z),'Landeplatz');beacon(c.x,c.y,c.z,'#7fd8ff',30);
      MISSION.upd=()=>{if(PL.st==='walk'&&PL.p.distanceTo(V3(c.x,c.y,c.z))<14){MISSION.upd=null;LOCK={};say('mira','Adrian … du FLIEGST! Das ist … unglaublich.');chapterDone(4,2500);freeRoamIntro();}};});}};}});});}
function ringsAround(c,n){const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pts.push([c.x+Math.cos(a)*120,c.y-60+Math.sin(i*1.3)*40+i*6,c.z+Math.sin(a)*120]);}return pts;}
function freeRoamIntro(){endMission();setTimeout(()=>{infoBox(`<h2>🌆 Aurora City gehört dir</h2><p>Ab jetzt kannst du frei fliegen. Auf der Karte (M) siehst du:</p><ul><li>⭐ <b>Story-Missionen</b> (gelbe Säulen)</li><li>🚨 <b>Verbrechen und Rettungen</b> – tauchen von selbst auf</li><li>🏁 <b>Flug-Herausforderungen</b> (orange Säulen)</li><li>🔷 <b>Tech-Kapseln</b> für die Forschung</li></ul><p>🛠️ Die <b>Garage</b> findest du im Menü (☰): Anzüge wechseln, verbessern, Farben ändern.</p>`);},800);}
/* ---------- Kapitel 5 ---------- */
const CH5=[{id:'bank',n:'Banküberfall',e:'🏦'},{id:'bruecke',n:'Brücke in Gefahr',e:'🌉'},{id:'trans',n:'Gepanzerter Transporter',e:'🚚'}];
function ch5Spot(id){if(id==='bank'){const x=blockX(8)+BLK/2,z=blockX(7)-STREET/2;return V3(x,0,z);}if(id==='bruecke')return V3(ISLE+200,0,-150);return V3(150,0,ISLE+40);}
function ch5(){S.ch5=S.ch5||{};const left=CH5.filter(m=>!S.ch5[m.id]);if(!left.length){ch5End();return;}MISSION={chap:5,hub:1};setObj('Kapitel 5 · Der erste Held',`Hilf der Stadt: ${left.map(m=>m.e+' '+m.n).join(', ')} (gelbe Säulen).`);
 for(const m of left){const p=ch5Spot(m.id);beacon(p.x,floorAt(p.x,999,p.z),p.z,'#ffd23f',200);addAct(p.clone().add(V3(0,1,0)),14,'Mission starten: '+m.n,()=>ch5Run(m),{once:1});}wpTo(ch5Spot(left[0].id),left[0].n);}
function ch5Run(m){clearBeacons();clearActs();const p=ch5Spot(m.id);MISSION.sub=m.id;sMusic('kampf');const win=()=>{if(MISSION.cleanup){MISSION.cleanup();MISSION.cleanup=null;}S.ch5[m.id]=1;S.cr+=1500;addXP(300);sMusic('frei');big('✅ '+m.n,'Geschafft!');save();laterMs(ch5,2500);};MISSION.respawn=()=>{tp(p.x+40,40,p.z+40);PL.st='hover';};
 if(m.id==='bank'){say('aria','Überfall auf die Aurora-Bank! Sechs Bewaffnete, zwei schwere Einheiten.');for(let k=0;k<6;k++)spawnEnemy('soldat',p.x+(k-3)*5,0,p.z+(k%2?4:-4),'m');spawnEnemy('schwer',p.x-6,0,p.z+10,'m');spawnEnemy('schwer',p.x+6,0,p.z+10,'m');setObj('🏦 Banküberfall','Besiege alle Räuber.');wpTo(p,'Bank');MISSION.onKill=()=>{const n=aliveCount('m');setObj('🏦 Banküberfall',`Noch ${n} Räuber.`);if(!n)win();};}
 else if(m.id==='bruecke'){say('aria','Drohnen greifen die Brücke an! Schütz die Autos!');let wave=0;const W=()=>{wave++;for(let k=0;k<5+wave;k++)spawnEnemy('drohne',p.x+(Math.random()-.5)*60,20,p.z+(Math.random()-.5)*60,'m');setObj('🌉 Brücke in Gefahr',`Welle ${wave}/3 – zerstöre die Drohnen.`);};W();wpTo(p,'Brücke');MISSION.onKill=()=>{if(!aliveCount('m')){if(wave<3){if(!MISSION.wq){MISSION.wq=1;laterMs(()=>{MISSION.wq=0;W();},1500);}}else win();}};}
 else{say('aria','Ein gepanzerter Transporter mit gestohlener APEX-Technik flieht vom Hafen! Zerstör ihn, bevor er die Stadt verlässt.');const van=spawnVan(p,'m');MISSION.van=van;let t=110;spawnEnemy('drohne',p.x,20,p.z,'m');spawnEnemy('drohne',p.x+10,22,p.z,'m');
  MISSION.upd=dt=>{t-=dt;setObj('🚚 Transporter',`Zerstöre den Transporter! ${Math.max(0,Math.ceil(t))} s · Panzerung ${Math.max(0,Math.round(van.hp/van.hpMax*100))} %`);wpTo(van.p,'Transporter');if(van.dead&&!van.won){van.won=1;MISSION.upd=null;win();}if(t<=0&&!van.dead){MISSION.upd=null;big('⏱️ Entkommen!','Versuch es nochmal.');laterMs(()=>{removeVan(van);ch5();},2000);}};
  const oc=MISSION.cleanup;MISSION.cleanup=()=>{oc&&oc();removeVan(van);};}}
function ch5End(){MISSION={chap:5};playCut([{who:'sprecher',txt:'(Nachrichten) Ein fliegender Held in einer Hightech-Rüstung rettet Aurora City – dreimal an einem Tag! Wer steckt dahinter?',from:[CITY.tower.x-200,150,CITY.tower.z+200],to:[CITY.tower.x-120,120,CITY.tower.z+120],look:[CITY.tower.x,200,CITY.tower.z],d:5},
 {who:'mira',txt:'(Funk) Die ganze Stadt redet von dir. Und Adrian … ich habe etwas im Firmenarchiv gefunden. Es geht um Viktor.',cam:heroShot(4,1.8,.3,1.5)}],()=>{chapterDone(5,3000);endMission();});}
/* Fahrzeug für Verfolgungen */
const VANS=[];
function spawnVan(p,tag){const g=new T.Mesh(carGeo('van'),new T.MeshStandardMaterial({vertexColors:true,color:'#3a3f46',metalness:.5,roughness:.4}));g.scale.setScalar(1.3);SC.add(g);
 const v={tp:'van',E:ENEMYT.van,g,p:p.clone(),v:V3(),hp:ENEMYT.van.hp,hpMax:ENEMYT.van.hp,t:0,cd:99,yaw:0,tag,down:0,dead:0,veh:1,aggro:1};v.p.y=0;
 v.ax=0;v.line=Math.max(1,Math.min(NB-1,Math.round((v.p.z+HALF)/PITCH)));v.sgn=-1;v.pos=v.p.x;ENEMIES.push(v);VANS.push(v);return v;}
function removeVan(v){SC.remove(v.g);let i=VANS.indexOf(v);if(i>=0)VANS.splice(i,1);i=ENEMIES.indexOf(v);if(i>=0)ENEMIES.splice(i,1);}
function stepVans(dt){for(const v of VANS){if(v.dead)continue;v.t+=dt;const sp=17;v.pos+=v.sgn*sp*dt;const lim=HALF-20;if(v.pos<-lim||v.pos>lim){v.sgn*=-1;v.ax=1-v.ax;v.line=1+Math.floor(Math.random()*(NB-1));v.pos=v.ax===0?v.p.x:v.p.z;}
  const L=-HALF+v.line*PITCH;if(v.ax===0){v.p.x=v.pos;v.p.z+=(L-v.p.z)*Math.min(1,dt*2);v.g.rotation.y=v.sgn>0?Math.PI/2:-Math.PI/2;}else{v.p.z=v.pos;v.p.x+=(L-v.p.x)*Math.min(1,dt*2);v.g.rotation.y=v.sgn>0?0:Math.PI;}
  v.p.y=0;v.g.position.copy(v.p);if(v.hp<v.hpMax*.5&&Math.random()<dt*8)fxFlame(v.p.clone().add(V3(0,2.4,0)),V3(0,3,0),'#555');}}
/* ---------- Kapitel 6 ---------- */
function ch6(){const p=V3(220,0,ISLE+105);setObj('Kapitel 6 · Die Wahrheit','Untersuche das Containerlager am Hafen (3 Spuren, E).');wpTo(p,'Hafen');sMusic('frei');let n=0;
 const clues=[[0,0,'Kiste mit APEX-Seriennummern','Die Seriennummern gehören zur Charge, die Viktor Kael „verschrotten“ ließ.'],[22,6,'Lieferliste','Unterschrieben mit „V. K.“ – Empfänger: Station Kessel.'],[-20,10,'Holo-Nachricht','„Starkwell darf nicht zurückkommen. – K.“']];
 clues.forEach(([dx,dz,t,d])=>{const q=V3(p.x+dx,floorAt(p.x+dx,999,p.z+dz)+1,p.z+dz);beacon(q.x,q.y-1,q.z,'#7fd8ff',40);addAct(q,4,'Spur untersuchen: '+t,a=>{n++;sPickup();infoBox(`<h2>🔍 ${t}</h2><p>${d}</p>`);if(n===3){clearBeacons();ambush();}else setObj('Kapitel 6 · Die Wahrheit',`Noch ${3-n} Spuren.`);},{once:1});});
 function ambush(){say('nox','Da ist er! Feuer frei!');sMusic('kampf');setObj('Kapitel 6 · Hinterhalt','Besiege die NOX-Truppe!');for(let k=0;k<6;k++)spawnEnemy(k%3===0?'schwer':'soldat',p.x+(Math.random()-.5)*50,0,p.z+(Math.random()-.5)*30,'m');for(let k=0;k<4;k++)spawnEnemy('drohne',p.x+(Math.random()-.5)*60,25,p.z,'m');
  MISSION.respawn=()=>{tp(p.x,40,p.z-60);PL.st='hover';};MISSION.onKill=()=>{if(!aliveCount('m')&&!MISSION.boss){MISSION.boss=1;boss();}};}
 function boss(){say('aria','Großes Ziel im Anflug – ein Kampfhubschrauber!');sMusic('boss');bossKrahe(p.x+80,70,p.z-40,'m');setObj('Kapitel 6 · Die Krähe','Hol den Kampfhubschrauber vom Himmel! Raketen (R) machen extra Schaden.');
  MISSION.onBoss=()=>{sMusic('frei');laterMs(()=>{playCut([{who:'kael',txt:'(Video-Nachricht) Hallo Adrian. Du hättest auf der Bohrinsel bleiben sollen. APEX gehört mir – und die Obsidian-Rüstung auch.',cam:heroShot(3,1.7,.4,1.5),d:5},{who:'mira',txt:'Er hat die Obsidian-Pläne aus dem Archiv gestohlen. Adrian … er kommt zum Turm!',cam:heroShot(4,2,-.4,1.5)}],()=>{chapterDone(6,4000);endMission();});},2500);};}}
/* ---------- Kapitel 7 ---------- */
function ch7(){const c=CITY.tower;S.day=.78;sMusic('kampf');setObj('Kapitel 7 · Das Vermächtnis','Verteidige den APEX-Turm gegen die Drohnen!');wpTo(V3(c.x,c.y,c.z),'APEX-Turm');MISSION.respawn=()=>{tp(c.x+10,c.y,c.z+10);};
 for(let k=0;k<8;k++)spawnEnemy('drohne',c.x+(Math.random()-.5)*120,c.y-20+Math.random()*40,c.z+(Math.random()-.5)*120,'m');
 MISSION.onKill=()=>{if(!aliveCount('m')&&!MISSION.b){MISSION.b=1;bossIntro();}};
 function bossIntro(){const B=bossObsidian(c.x-30,c.y+40,c.z-30,'m');
  playCut([{who:'kael',txt:'Du hast mir alles genommen, Adrian. Die Firma. Den Ruhm. Jetzt nehme ich mir die Zukunft.',cam:k=>({p:B.p.clone().add(V3(6,1,6)),l:B.p.clone()}),d:4.5},{who:'adrian',txt:'Die Zukunft gehört niemandem, Viktor. Schon gar nicht dir.',cam:heroShot(3.2,1.8,.4,1.5)}],()=>{sMusic('boss');setObj('Kapitel 7 · Obsidian','Besiege Viktor Kael! Ist er benommen, mach Nahkampf (F).');
   MISSION.onBoss=()=>{sMusic('frei');laterMs(ending,2200);};});}
 function ending(){clearBoss();clearEnemies();S.owned.legacy=1;
  playCut([{who:'',txt:'Die Obsidian-Rüstung zerbricht. Soldaten von Fort Granit nehmen Viktor Kael fest.',from:[c.x-80,c.y+20,c.z+80],to:[c.x-40,c.y+10,c.z+40],look:[c.x,c.y,c.z],d:4},
   {who:'mira',txt:'Die Presse will wissen, wer in der Rüstung steckt. Was soll ich ihnen sagen?',cam:heroShot(3,1.8,.5,1.5),d:4},
   {who:'adrian',txt:'Sag ihnen … der Held arbeitet für Aurora City. Und er macht gerade erst Feierabend.',cam:heroShot(3,1.8,-.3,1.6),d:4.5},
   {who:'voss',txt:'(Nachricht) Starkwell, hier Voss. Auf Station Kessel lagen noch mehr Pläne. NOX war nicht allein … Wir müssen reden.',fade:1,d:5,cam:heroShot(6,3,0,1.5)},
   {who:'',txt:'IRON LEGACY – Fortsetzung folgt …  Neue Rüstung freigeschaltet: MK-L „Vermächtnis“',fade:1,d:4,cam:heroShot(6,3,0,1.5)}],()=>{S.done=true;chapterDone(7,10000);endMission();infoBox('<h2>🏆 Story geschafft!</h2><p>Du hast IRON LEGACY durchgespielt. Die Rüstung <b>MK-L „Vermächtnis“</b> wartet in der Garage.</p><p>Aurora City braucht dich weiter: Verbrechen, Rettungen, Flug-Herausforderungen und Tech-Kapseln warten.</p>');});}}
function nextChapterMarker(){if(MISSION||ACTIVITY||CUT)return;const n=curChap();if(n>7)return;if(BEACONS.some(b=>b.userData.story))return;let p;
 if(n===5){ch5();return;}if(n===6)p=V3(220,0,ISLE+105);else if(n===7)p=V3(CITY.tower.x,CITY.tower.y,CITY.tower.z);else return;
 const b=beacon(p.x,p.y,p.z,'#ffd23f',260);b.userData.story=1;STORYAct=addAct(p.clone().add(V3(0,1,0)),16,`⭐ Kapitel ${n} starten: ${CHAPTERS[n-1].n}`,()=>{clearBeacons();startChapter(n);},{once:1,tag:'story'});setObj(`Kapitel ${n} · ${CHAPTERS[n-1].n}`,'Flieg zur gelben Säule (siehe Karte).');wpTo(p,'Kapitel '+n);}
let STORYAct=null;
/* =================== AKTIVITÄTEN =================== */
let actT=40;
const ACTTYPES=[{id:'ueberfall',n:'Überfall',e:'🚨'},{id:'rettung',n:'Rettung',e:'🆘'},{id:'verfolgung',n:'Verfolgung',e:'🚚'},{id:'drohnen',n:'Drohnen-Angriff',e:'🤖'},{id:'verteidigen',n:'Gebäude verteidigen',e:'🏢'},{id:'untersuchen',n:'Verdächtige Aktivität',e:'🔍'},{id:'test',n:'Anzug-Test',e:'🦾'}];
function stepActivities(dt){if(S.chap<4||CUT)return;if(ACTIVITY){if(ACTIVITY.upd)ACTIVITY.upd(dt);return;}if(MISSION&&!MISSION.hub)return;if(!MISSION)nextChapterMarker();
 actT-=dt;if(actT<=0&&PL.suitOn){actT=45+Math.random()*40;offerActivity();}}
function rndStreet(near,r){for(let k=0;k<40;k++){const bx=Math.floor(Math.random()*NB),bz=Math.floor(Math.random()*NB);const x=-HALF+bx*PITCH,z=blockX(bz)+BLK/2;if(near&&Math.hypot(x-near.x,z-near.z)>(r||600))continue;if(inPark(x,z))continue;return V3(x,0,z);}return V3(0,0,0);}
function offerActivity(type){const T0=type?ACTTYPES.find(a=>a.id===type):ACTTYPES[Math.floor(Math.random()*ACTTYPES.length)];const p=T0.id==='test'?V3(BASE.x,0,BASE.z):rndStreet(PL.p,700);
 const b=beacon(p.x,floorAt(p.x,999,p.z),p.z,T0.id==='rettung'?'#ff6a6a':'#ff9a3a',220);sAlarm();say('aria',`${T0.e} ${T0.n} gemeldet! Flieg zur roten Säule.`);
 ACTIVITY={type:T0,p,b,offer:1,t:90,upd(dt){this.t-=dt;wpTo(this.p,T0.n);if(this.t<=0){toast('⏱️ '+T0.n+' – andere Helfer waren schneller.','',2500);endActivity();}if(PL.p.distanceTo(this.p)<60){SC.remove(this.b);BEACONS.splice(BEACONS.indexOf(this.b),1);runActivity(this);}}};}
function endActivity(){if(!ACTIVITY)return;if(ACTIVITY.cleanup)ACTIVITY.cleanup();if(ACTIVITY.b){SC.remove(ACTIVITY.b);const i=BEACONS.indexOf(ACTIVITY.b);if(i>=0)BEACONS.splice(i,1);}clearEnemies('a');ACTIVITY=null;wpTo(null);if(!MISSION)setObj('');sMusic('frei');}
function actWin(cr,tp,crime){const A=ACTIVITY;S.cr+=cr;S.tp+=tp;S.stats.side++;if(crime)S.stats.crimes++;addXP(150);big('✅ '+A.type.n,`+${cr} Credits · +${tp} Tech-Punkte`);try{sWin();}catch(e){}checkUnlocks();save();endActivity();}
function runActivity(A){A.offer=0;const p=A.p,id=A.type.id;sMusic('kampf');
 if(id==='ueberfall'){for(let k=0;k<5;k++)spawnEnemy(k===4?'schwer':'soldat',p.x+(Math.random()-.5)*20,0,p.z+(Math.random()-.5)*20,'a');setObj('🚨 Überfall','Besiege die Räuber.');A.onKill=()=>{if(!aliveCount('a'))actWin(600,2,1);};A.upd=()=>{};}
 else if(id==='drohnen'){for(let k=0;k<6;k++)spawnEnemy('drohne',p.x+(Math.random()-.5)*40,25,p.z+(Math.random()-.5)*40,'a');setObj('🤖 Drohnen-Angriff','Zerstöre alle Drohnen.');A.onKill=()=>{if(!aliveCount('a'))actWin(600,2,1);};A.upd=()=>{};}
 else if(id==='verteidigen'){let hp=100,t=60,w=0;const bld=CITY.roofs.filter(r=>Math.hypot(r.x-p.x,r.z-p.z)<120).sort((a,b)=>b.y-a.y)[0]||{x:p.x,z:p.z,y:20};const c=V3(bld.x,bld.y,bld.z);A.p=c;
  const wave=()=>{w++;for(let k=0;k<3+w;k++)spawnEnemy(k%2?'drohne':'soldat',c.x+(Math.random()-.5)*40,k%2?c.y+10:bld.y,c.z+(Math.random()-.5)*40,'a');};wave();
  A.upd=dt=>{t-=dt;const n=aliveCount('a');hp-=n*.35*dt;setObj('🏢 Gebäude verteidigen',`Halte ${Math.ceil(t)} s durch · Gebäude ${Math.max(0,Math.round(hp))} %`);wpTo(c,'Gebäude');if(n===0&&t>8)wave();if(hp<=0){big('😞 Gebäude zu stark beschädigt');endActivity();}else if(t<=0)actWin(900,3,0);};}
 else if(id==='verfolgung'){const v=spawnVan(p,'a');A.cleanup=()=>removeVan(v);let t=90;setObj('🚚 Verfolgung','Halte den Fluchtwagen auf!');A.upd=dt=>{t-=dt;wpTo(v.p,'Fluchtwagen');setObj('🚚 Verfolgung',`Zerstöre den Fluchtwagen! ${Math.ceil(t)} s · ${Math.round(v.hp/v.hpMax*100)} %`);if(v.dead&&!v.won){v.won=1;actWin(800,2,1);}else if(t<=0){big('⏱️ Entkommen!');endActivity();}};}
 else if(id==='rettung'){const roofs=CITY.roofs.filter(r=>r.y>25&&Math.hypot(r.x-p.x,r.z-p.z)<300);const r=roofs[Math.floor(Math.random()*roofs.length)]||{x:p.x,z:p.z,y:30};const pos=V3(r.x,r.y,r.z);const npc=spawnNPC('pilot',pos.x,pos.y,pos.z,0,'cheer');NPCS.pop();const fire=[];for(let k=0;k<3;k++)fire.push(V3(pos.x+(Math.random()-.5)*8,pos.y+.5,pos.z+(Math.random()-.5)*8));
  const amb=rndStreet(pos,250);const ab=new MB();ab.box(2.3,2.4,6,'#f2f2f2',0,0,0);ab.box(2.32,.4,6.02,'#e74c3c',0,1.2,0);ab.box(.8,.3,.4,'#3a78d2',0,2.4,0);const am=ab.mesh();am.position.copy(amb);SC.add(am);
  A.cleanup=()=>{SC.remove(npc);SC.remove(am);};let st=0;setObj('🆘 Rettung','Jemand sitzt auf einem brennenden Dach fest! Hol die Person (E).');
  A.upd=dt=>{if(Math.random()<.5)fire.forEach(f=>fxFlame(f,V3(0,4,0),'#ff7a2a'));applyPose(npc,pose('cheer',performance.now()/200),.2);
   if(st===0){wpTo(pos,'Person');if(PL.p.distanceTo(pos)<4&&IN.actP2){}if(!A.a){A.a=addAct(pos.clone().add(V3(0,1,0)),4,'Person tragen',()=>{st=1;PL.carry=npc;sPickup();setObj('🆘 Rettung','Bring die Person zum Krankenwagen.');},{once:1});}}
   else if(st===1){npc.position.copy(PL.p).add(V3(0,.2,0));npc.rotation.y=PL.yaw;wpTo(amb,'Krankenwagen');if(PL.p.distanceTo(amb)<10&&PL.st==='walk'){st=2;PL.carry=null;npc.position.copy(amb).add(V3(2,0,0));S.stats.rescues++;say('aria','Gerettet! Gut gemacht.');actWin(700,3,0);}}};}
 else if(id==='untersuchen'){const spots=[0,1,2].map(()=>p.clone().add(V3((Math.random()-.5)*60,0,(Math.random()-.5)*60)));let n=0;setObj('🔍 Verdächtige Aktivität','Untersuche 3 Stellen (E).');spots.forEach(s0=>{s0.y=floorAt(s0.x,999,s0.z);const b=beacon(s0.x,s0.y,s0.z,'#7fd8ff',30);addAct(s0.clone().add(V3(0,1,0)),4,'Untersuchen',()=>{n++;SC.remove(b);sPickup();if(n===3){say('aria','Ein NOX-Versteck! Achtung, Hinterhalt!');for(let k=0;k<4;k++)spawnEnemy('soldat',p.x+(Math.random()-.5)*30,0,p.z+(Math.random()-.5)*30,'a');A.onKill=()=>{if(!aliveCount('a'))actWin(900,4,1);};}else setObj('🔍 Verdächtige Aktivität',`Noch ${3-n} Stellen.`);},{once:1,tag:'a'});});A.cleanup=()=>{clearActs('a');};A.upd=()=>{};}
 else if(id==='test'){const pad=V3(BASE.x+120,0,BASE.z-40);let t=0;const tgt=V3(BASE.x,0,BASE.z);setObj('🦾 Anzug-Test','Oberst Ramírez testet deinen Anzug: Lande auf dem Radar-Feld von Fort Granit!');say('ramirez','Starkwell! Zeigen Sie uns, was der Anzug kann. Landen Sie neben dem Radar – Zeit läuft!');const bb=beacon(pad.x,0,pad.z,'#c8ff9d',80);A.cleanup=()=>{SC.remove(bb);BEACONS.splice(BEACONS.indexOf(bb),1);};
  A.upd=dt=>{t+=dt;wpTo(pad,'Radar');setObj('🦾 Anzug-Test',`Zeit: ${t.toFixed(1)} s – lande neben dem Radar.`);if(PL.st==='walk'&&PL.p.distanceTo(pad)<15){say('ramirez',t<20?'Beeindruckend! So etwas hat die Armee nicht.':'Nicht schlecht, Starkwell.');actWin(t<20?1200:700,t<20?5:3,0);}};}
 ACTIVITY.onKill=A.onKill||ACTIVITY.onKill;}
/* =================== FLUG-HERAUSFORDERUNGEN =================== */
function makeRings(pts,name,raceId,done){clearRings();const g=new T.Group();SC.add(g);const rs=pts.map((p,i)=>{const m=new T.Mesh(new T.TorusGeometry(7,.5,8,32),new T.MeshBasicMaterial({color:i===0?'#ffd23f':'#7fd8ff',transparent:true,opacity:i===0?1:.55,fog:false}));m.position.set(p[0],p[1],p[2]);g.add(m);return m;});
 for(let i=0;i<rs.length;i++){const a=rs[i].position,b=(rs[i+1]||rs[i-1]).position;rs[i].lookAt(b);}
 RINGS={g,rs,i:0,t:0,name,raceId,done};say('aria',`${name}: ${pts.length} Ringe. Los!`);}
function clearRings(){if(RINGS){SC.remove(RINGS.g);RINGS=null;}}
function stepRings(dt){if(!RINGS)return;const R=RINGS;R.t+=dt;const r=R.rs[R.i];r.rotation.z+=dt;wpTo(r.position,'Ring '+(R.i+1));const P=PL.p.clone().add(V3(0,1,0));
 if(P.distanceTo(r.position)<7.5){sRing();r.visible=false;R.i++;if(R.i>=R.rs.length){const t=R.t,done=R.done,id=R.raceId;clearRings();wpTo(null);if(done)done(t);return;}const n=R.rs[R.i];n.material.color.set('#ffd23f');n.material.opacity=1;}
 setObj('🏁 '+R.name,`Ring ${R.i+1}/${R.rs.length} · ${R.t.toFixed(1)} s`);}
function startRace(k){if(MISSION&&!MISSION.hub||ACTIVITY){toast('Erst die aktuelle Mission beenden.','bad');return;}if(!PL.suitOn){toast('🦾 Leg zuerst einen Anzug an (V).','bad');return;}const pts=CITY.races[k];const Rc=RACES[k];
 tp(pts[0][0],pts[0][1],pts[0][2]-30);PL.st='hover';CY=Math.atan2(-(pts[0][0]-PL.p.x),-(pts[0][2]-PL.p.z));big('🏁 '+Rc.n,`Gold unter ${Rc.g} s · Silber unter ${Rc.s} s`);
 makeRings(pts,Rc.n,k,t=>{const best=S.stats.races[k];const medal=t<=Rc.g?'gold':t<=Rc.s?'silber':'bronze';const me={gold:'🥇',silber:'🥈',bronze:'🥉'}[medal];
  if(!best||t<best.t)S.stats.races[k]={t,m:medal};S.cr+=medal==='gold'?800:medal==='silber'?500:300;S.tp+=medal==='gold'?3:1;S.stats.side++;big(`${me} ${t.toFixed(1)} s`,Rc.n);try{sWin();}catch(e){}checkUnlocks();save();setObj('');});}
/* Tech-Kapseln */
let CAPM=null;function initCaps(){const g=new T.Group();CAPM=[];for(const c of CITY.caps){const m=new T.Mesh(GEOC.hex||(GEOC.hex=new T.CylinderGeometry(.06,.06,.03,6)),glowMat('#4dd2ff',2));m.scale.set(10,30,10);m.position.set(c.x,c.y,c.z);m.visible=!S.stats.caps[c.id];g.add(m);CAPM.push({c,m});}SC.add(g);}
function stepCaps(dt){if(!CAPM)return;const P=PL.p.clone().add(V3(0,1,0));for(const k of CAPM){if(!k.m.visible)continue;k.m.rotation.y+=dt*2;k.m.rotation.x=Math.PI/2;if(P.distanceTo(k.m.position)<3.5){k.m.visible=false;S.stats.caps[k.c.id]=1;S.tp+=2;sPickup();toast(`🔷 Tech-Kapsel (${Object.keys(S.stats.caps).length}/${CITY.caps.length}) · +2 Tech-Punkte`,'good');save();}}}
/* Freischaltungen prüfen */
function checkUnlocks(){const st=S.stats;const golds=Object.values(st.races).filter(r=>r.m==='gold').length;const cond={k3:S.chap>=3,k4:S.chap>=4,k5:S.chap>=5,k6:S.chap>=6,k7:S.chap>=7,side8:st.side>=8,race4:golds>=4,crime15:st.crimes>=15};
 for(const s of SUITS){if(!S.owned[s.id]&&cond[s.un]){S.owned[s.id]=1;big('🦾 Neuer Anzug!',s.n+' ist in der Garage.',3500);}}}
function suitOffInstant(){if(PL&&PL.suitOn){applySuitInstant(null);}}
function addXP(n){S.xp+=n;const need=l=>Math.round(400*Math.pow(l,1.35));while(S.xp>=need(S.lv)){S.xp-=need(S.lv);S.lv++;toast(`⭐ Level ${S.lv}! +3 Tech-Punkte`,'good',3000);S.tp+=3;}}
