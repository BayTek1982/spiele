/* =================== OBERFLÄCHE, GARAGE, SPEICHERN, SCHLEIFE =================== */
let S=null;
function loadS(){try{const s=JSON.parse(localStorage.getItem(SAVEK));if(s&&s.v===1)return Object.assign(newState(),s);}catch(e){}return null;}
function save(){if(!S||KIT._frozen)return;if(PL&&!MISSION&&!CUT&&PL.dead<=0)S.pos=[Math.round(PL.p.x),Math.round(PL.p.y),Math.round(PL.p.z)];try{localStorage.setItem(SAVEK,JSON.stringify(S));}catch(e){}if(KIT._cloudTouch)KIT._cloudTouch('!'+SAVEK);}
function heroScore(){return S.chap*1000+S.stats.side*60+Object.values(S.stats.races).filter(r=>r.m==='gold').length*250+Object.keys(S.stats.caps).length*20+S.lv*30;}
function toast(t,cls,ms){const d=document.createElement('div');d.className='tst '+(cls||'');d.innerHTML=t;$('#toasts').appendChild(d);setTimeout(()=>d.remove(),ms||2600);while($('#toasts').children.length>3)$('#toasts').firstChild.remove();}
/* ---------- Ton-Ergänzungen ---------- */
let THR=null,BEAMS=null;
function loops(){const a=ac();if(!a||THR)return;const src=a.createBufferSource();src.buffer=NOISE;src.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=300;f.Q.value=.8;const g=a.createGain();g.gain.value=0;src.connect(f);f.connect(g);g.connect(SG);src.start();
 const o=a.createOscillator();o.type='sawtooth';o.frequency.value=90;const og=a.createGain();og.gain.value=0;const of=a.createBiquadFilter();of.type='lowpass';of.frequency.value=500;o.connect(of);of.connect(og);og.connect(SG);o.start();THR={f,g,o,og};
 const b=a.createOscillator();b.type='sawtooth';b.frequency.value=220;const b2=a.createOscillator();b2.type='square';b2.frequency.value=331;const bg=a.createGain();bg.gain.value=0;const bf=a.createBiquadFilter();bf.type='bandpass';bf.frequency.value=1400;b.connect(bf);b2.connect(bf);bf.connect(bg);bg.connect(SG);b.start();b2.start();BEAMS={b,bg};}
function sThrustLoop(k,sp){if(!THR){loops();if(!THR)return;}const t=AC.currentTime;THR.g.gain.setTargetAtTime(k*.5*S.sfx,t,.08);THR.f.frequency.setTargetAtTime(250+k*400+sp*6,t,.1);THR.og.gain.setTargetAtTime(k*.05*S.sfx,t,.1);THR.o.frequency.setTargetAtTime(70+sp*1.2,t,.1);sWind(sp);}
function sBeamLoop(k){if(!BEAMS){loops();if(!BEAMS)return;}BEAMS.bg.gain.setTargetAtTime(k*.12*S.sfx,AC.currentTime,.04);BEAMS.b.frequency.setTargetAtTime(180+k*90+Math.random()*20,AC.currentTime,.02);}
const sThrust=k=>{nz(.6,'lowpass',500,.6*k);osc('sawtooth',90,180,.5,.12);};
const sZap=s=>{const b=s.id==='titan'?420:s.id==='sturm'?1100:s.id==='vulkan'?560:780;osc('sawtooth',b*1.6,b*.6,.12,.09);nz(.08,'highpass',3200,.15);};
const sFlame=()=>nz(.15,'bandpass',600,.25,.6);const sRocket=()=>{nz(.5,'bandpass',900,.4,.7);osc('sawtooth',300,900,.3,.06);};
const sKill=()=>osc('square',300,80,.15,.06);const sPush=()=>{osc('sine',160,40,.5,.5);nz(.5,'lowpass',900,.5);};const sPickup=()=>{osc('sine',660,990,.12,.2);setTimeout(()=>osc('sine',990,1320,.12,.15),90);};
function sSummonStart(s,dir){const st=s.st;if(st==='nano')osc('sine',dir>0?120:600,dir>0?600:120,1.4,.15);else if(st==='ring')osc('triangle',dir>0?300:900,dir>0?900:300,1.6,.12);else if(st==='capsule')nz(1,'lowpass',700,.5);else if(st==='drone')osc('square',880,1100,.25,.04);else if(st==='bolt')osc('square',80,60,.3,.1);else nz(.6,'bandpass',1400,.3);}
function sAttach(s,ord,st,off){const base=[220,330,260,180,300,240,200,280][suitIdx(s.id)]||260;const f=base*(1+ord*.08)*(off?.8:1);
 if(st==='bolt'){osc('square',f*.5,f*.3,.12,.12);nz(.12,'bandpass',2200,.35,2);}else if(st==='nano'||st==='ring'){osc('sine',f*2,f*2.6,.08,.06);}else{osc('square',f,f*.7,.06,.08);nz(.05,'highpass',4000,.2);}}
function sSuitReady(s){osc('sine',440,880,.25,.15);setTimeout(()=>osc('sine',660,1320,.3,.12),180);}
/* ---------- HUD ---------- */
let uiT=0;
function hud(){const P=PL;if(!P)return;const s=suitObj();const on=!!s;
 $('#hpI').style.width=Math.max(0,P.hp/maxHp()*100)+'%';$('#enI').style.width=on?Math.max(0,P.en/maxEn()*100)+'%':'0%';$('#enRow').style.display=on?'':'none';
 const sp=P.v.length()*3.6,alt=Math.max(0,P.p.y-floorAt(P.p.x,P.p.y+.5,P.p.z));$('#spd').textContent=Math.round(sp)+' km/h';$('#alt').textContent=Math.round(alt)+' m';$('#tele').style.display=on?'':'none';
 $('#crd').textContent=fmt(S.cr);$('#tpd').textContent=S.tp;$('#lvl').textContent='Lv '+S.lv;
 if(on){const cdR=Math.max(0,P.cdRk),cdP=Math.max(0,P.cdPush);$('#sysRk').classList.toggle('cd',cdR>0||!s.rk);$('#sysRk').querySelector('small').textContent=!s.rk?'—':cdR>0?Math.ceil(cdR)+'s':'R';$('#sysPu').classList.toggle('cd',cdP>0);$('#sysPu').querySelector('small').textContent=cdP>0?Math.ceil(cdP)+'s':'G';
  $('#sysHand').classList.toggle('act',P.beamT>0);$('#sysChest').classList.toggle('act',P.chestT>0);$('#sysChest').classList.toggle('cd',!!s.hop);$('#suitN').textContent=s.n;$('#mode').textContent=P.st==='fly'?'TURBO-FLUG':P.st==='hover'?'SCHWEBEN':P.st==='walk'?'BODEN':'LUFT';}
 const a=nearAct();$('#acth').classList.toggle('hidden',!a||!!CUT);if(a){$('#acth').innerHTML=(TOUCHUI?'✋ ':'<kbd>E</kbd> ')+a.label;}$('#bAct').classList.toggle('show',!!a);
 if(BOSSF&&!BOSSF.dead){$('#bossBar').classList.remove('hidden');$('#bossName').textContent=BOSSF.n+(BOSSF.shield&&BOSSF.shield.visible?' · 💠 Schild':'');$('#bossHp').style.width=(BOSSF.hp/BOSSF.hpMax*100)+'%';}else $('#bossBar').classList.add('hidden');
 $('#bSuit').textContent=P.suitOn?'⏏️':'🦾';}
function hudFast(){const P=PL;if(!P)return;// Fadenkreuz, Ziel, Wegpunkt
 const lk=$('#lock');if(TARGET&&P.suitOn&&!CUT){const c=(TARGET.isBoss?TARGET.center():eCenter(TARGET)).project(CAM);if(c.z<1){lk.style.display='block';lk.style.left=((c.x+1)/2*innerWidth)+'px';lk.style.top=((1-c.y)/2*innerHeight)+'px';}else lk.style.display='none';}else lk.style.display='none';
 const w=$('#wp');if(WP&&!CUT){const p=WP.p.clone();const d=Math.round(p.distanceTo(P.p));const v=p.clone().project(CAM);let x=(v.x+1)/2*innerWidth,y=(1-v.y)/2*innerHeight;const behind=v.z>1;if(behind){x=innerWidth-x;y=innerHeight-60;}
  const m=50;const off=x<m||x>innerWidth-m||y<70||y>innerHeight-m||behind;x=Math.max(m,Math.min(innerWidth-m,x));y=Math.max(80,Math.min(innerHeight-m,y));w.style.left=x+'px';w.style.top=y+'px';w.classList.remove('hidden');w.innerHTML=`<i>${off?'➤':'◆'}</i><span>${WP.label} · ${d>=1000?(d/1000).toFixed(1)+' km':d+' m'}</span>`;
  if(off){const ang=Math.atan2(y-innerHeight/2,x-innerWidth/2);w.querySelector('i').style.transform=`rotate(${ang}rad)`;}}else w.classList.add('hidden');
 if(RADIO_T>0){RADIO_T-=1/30;if(RADIO_T<=0)$('#radio').classList.add('hidden');}}
const fmt=n=>Math.round(n).toLocaleString('de-DE');
/* Minikarte */
function drawMap(big){const cv=big?$('#mapBig'):$('#map');const x=cv.getContext('2d');const W=cv.width,H=cv.height;const P=PL.p;const sc=big?W/(HALF*2+2600):W/700;const cx=big?-300:P.x,cz=big?150:P.z;
 x.fillStyle='#163a52';x.fillRect(0,0,W,H);const tx=X=>W/2+(X-cx)*sc,tz=Z=>H/2+(Z-cz)*sc;
 x.fillStyle='#55606b';x.fillRect(tx(-ISLE),tz(-ISLE),ISLE*2*sc,ISLE*2*sc);x.fillStyle='#7a838c';for(let i=0;i<NB;i++)for(let j=0;j<NB;j++){const bx=blockX(i),bz=blockX(j);x.fillRect(tx(bx),tz(bz),BLK*sc,BLK*sc);}
 x.fillStyle='#4f9a4a';const pk=CITY.park;x.fillRect(tx(blockX(PARK.bx0)),tz(blockX(PARK.bz0)),((PARK.bx1-PARK.bx0)*PITCH+BLK)*sc,((PARK.bz1-PARK.bz0)*PITCH+BLK)*sc);
 x.fillStyle='#e3cf9a';x.fillRect(tx(BEACH.x0),tz(BEACH.z0),(BEACH.x1-BEACH.x0)*sc,(BEACH.z1-BEACH.z0)*sc);
 x.fillStyle='#8c8d88';x.fillRect(tx(BASE.x-260),tz(BASE.z-190),520*sc,380*sc);x.fillStyle='#6b5a45';x.fillRect(tx(RIG.x-60),tz(RIG.z-48),120*sc,96*sc);
 x.fillStyle='#2a7fff';x.beginPath();x.arc(tx(CITY.tower.x),tz(CITY.tower.z),big?5:4,0,7);x.fill();
 if(big){x.font='bold 13px Nunito';x.fillStyle='#fff';x.fillText('Aurora City',tx(-120),tz(-HALF+40));x.fillText('Fort Granit',tx(BASE.x-40),tz(BASE.z-200));x.fillText('Station Kessel',tx(RIG.x-50),tz(RIG.z-60));x.fillText('Strand',tx(BEACH.x0),tz(0));x.fillText('APEX-Turm',tx(CITY.tower.x+8),tz(CITY.tower.z));
  CITY.races.forEach((r,k)=>{x.fillStyle='#ff9a3a';x.beginPath();x.arc(tx(r[0][0]),tz(r[0][2]),5,0,7);x.fill();x.fillStyle='#fff';x.fillText('🏁'+(k+1),tx(r[0][0])+6,tz(r[0][2])+4);});
  if(CAPM)for(const k of CAPM)if(k.m.visible){x.fillStyle='#4dd2ff';x.fillRect(tx(k.c.x)-2,tz(k.c.z)-2,4,4);}}
 for(const b of BEACONS){x.fillStyle=b.userData.story?'#ffd23f':'#ff6a3a';x.beginPath();x.arc(tx(b.position.x),tz(b.position.z),big?6:4,0,7);x.fill();}
 x.fillStyle='#ff3b3b';for(const e of ENEMIES)if(!e.dead)x.fillRect(tx(e.p.x)-1.5,tz(e.p.z)-1.5,3,3);if(BOSSF&&!BOSSF.dead){x.beginPath();x.arc(tx(BOSSF.p.x),tz(BOSSF.p.z),5,0,7);x.fill();}
 if(WP){x.strokeStyle='#ffd23f';x.lineWidth=2;x.beginPath();x.arc(tx(WP.p.x),tz(WP.p.z),6,0,7);x.stroke();}
 x.save();x.translate(tx(P.x),tz(P.z));x.rotate(-CY+Math.PI);x.fillStyle='#fff';x.beginPath();x.moveTo(0,-7);x.lineTo(5,6);x.lineTo(-5,6);x.closePath();x.fill();x.restore();}
function openMap(){if(!running)return;const m=$('#mapWrap');m.classList.toggle('hidden');if(!m.classList.contains('hidden')){drawMap(true);}}
/* ---------- Menüs ---------- */
function sheet(title,html,bind){$('#shTitle').innerHTML=title;$('#shBody').innerHTML=html;$('#sheet').classList.remove('hidden');PAUSED=true;if(document.pointerLockElement)document.exitPointerLock();if(bind)bind($('#shBody'));}
function closeSheet(){$('#sheet').classList.add('hidden');PAUSED=false;}
function openMenu(){if(!running)return;if(!$('#sheet').classList.contains('hidden')){closeSheet();return;}if(GAR.open)return;
 sheet('☰ Menü',`<div class="mgrid2">
  <button data-m="go">▶️<b>Weiter</b></button>
  <button data-m="gar" ${S.chap<4&&!S.owned.aegis?'disabled':''}>🛠️<b>Garage</b><small>${S.chap<4?'ab Kapitel 4':'Anzüge'}</small></button>
  <button data-m="map">🗺️<b>Karte</b></button>
  <button data-m="race" ${S.chap<4?'disabled':''}>🏁<b>Flug-Herausforderungen</b></button>
  <button data-m="tech">🔬<b>Forschung</b><small>${S.tp} Tech-Punkte</small></button>
  <button data-m="story">📖<b>Story</b><small>Kapitel ${Math.min(7,curChap())}/7</small></button>
  <button data-m="stats">📊<b>Statistik</b></button>
  <button data-m="set">⚙️<b>Einstellungen</b></button>
  <button data-m="help">❓<b>Steuerung</b></button>
  <button data-m="home">🏠<b>Hauptmenü</b></button></div>`,b=>b.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{const m=x.dataset.m;if(m==='go')closeSheet();else if(m==='gar'){closeSheet();openGarage({});}else if(m==='map'){closeSheet();openMap();}else if(m==='race')raceMenu();else if(m==='tech')techMenu();else if(m==='story')storyMenu();else if(m==='stats')statsMenu();else if(m==='set')setMenu();else if(m==='help')showHelp();else if(m==='home'){save();closeSheet();toMenu();}}));}
function raceMenu(){sheet('🏁 Flug-Herausforderungen',`<p class="note">Flieg durch alle Ringe so schnell du kannst. Gold-Medaillen schalten den Anzug „Polarlicht“ frei (4 Gold).</p><div class="lst">${RACES.map((r,k)=>{const b=S.stats.races[k];return `<div class="li"><span>🏁</span><div><b>${r.n}</b><small>${r.len} Ringe · 🥇 ${r.g} s · 🥈 ${r.s} s${b?` · Bestzeit ${b.t.toFixed(1)} s ${{gold:'🥇',silber:'🥈',bronze:'🥉'}[b.m]}`:''}</small></div><button class="tiny primary" data-r="${k}">Start</button></div>`;}).join('')}</div>`,b=>b.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{closeSheet();startRace(+x.dataset.r);}));}
function techMenu(){sheet('🔬 Forschung',`<p class="note">Tech-Punkte bekommst du von Tech-Kapseln (🔷 überall auf den Dächern), Nebenaktivitäten, Level-Aufstiegen und Kapiteln. Du hast <b>${S.tp}</b>.</p><div class="lst">${TECH.map(t=>{const l=S.tech[t.id]||0;return `<div class="li"><span>${t.e}</span><div><b>${t.n} ${'●'.repeat(l)}${'○'.repeat(t.max-l)}</b><small>${t.d}</small></div>${l>=t.max?'<span class="good">✅</span>':`<button class="tiny primary" data-t="${t.id}" ${S.tp<t.c[l]?'disabled':''}>${t.c[l]} 🔷</button>`}</div>`;}).join('')}</div>`,b=>b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{const t=TECH.find(q=>q.id===x.dataset.t);const l=S.tech[t.id]||0;if(S.tp<t.c[l])return;S.tp-=t.c[l];S.tech[t.id]=l+1;sPower();save();techMenu();}));}
function storyMenu(){sheet('📖 Story',`<div class="lst">${CHAPTERS.map((c,i)=>{const n=i+1;const st=n<=S.chap?'✅':n===curChap()?'▶️':'🔒';return `<div class="li"><span>${st}</span><div><b>Kapitel ${n}: ${c.n}</b><small>${c.d}</small></div>${n===curChap()&&n>=5&&!MISSION?`<button class="tiny primary" data-c="${n}">Starten</button>`:''}${MISSION&&MISSION.chap===n&&!MISSION.hub?`<button class="tiny" data-r="${n}">Neu starten</button>`:''}</div>`;}).join('')}</div><p class="note">Die Kapitel 1–4 laufen nacheinander. Danach findest du die nächste Story-Mission als gelbe Säule auf der Karte.</p>`,
 b=>{b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{closeSheet();startChapter(+x.dataset.c);});b.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{closeSheet();startChapter(+x.dataset.r);});});}
function statsMenu(){const st=S.stats;const golds=Object.values(st.races).filter(r=>r.m==='gold').length;sheet('📊 Statistik',`<div class="kv"><span>⭐ Level</span><b>${S.lv}</b><span>📖 Kapitel</span><b>${S.chap}/7</b><span>🦾 Anzüge</span><b>${Object.keys(S.owned).length}/${SUITS.length}</b><span>🚨 Verbrechen gestoppt</span><b>${st.crimes}</b><span>🆘 Rettungen</span><b>${st.rescues}</b><span>🎯 Nebenaktivitäten</span><b>${st.side}</b><span>🥇 Gold-Medaillen</span><b>${golds}/${RACES.length}</b><span>🔷 Tech-Kapseln</span><b>${Object.keys(st.caps).length}/${CITY.caps.length}</b><span>💥 Besiegte Gegner</span><b>${st.kills}</b><span>✈️ Geflogen</span><b>${st.flyKm.toFixed(1)} km</b><span>🏆 Heldenpunkte</span><b>${fmt(heroScore())}</b></div>`);}
function setMenu(){const seg=(k,opts)=>`<div class="seg" data-k="${k}">${opts.map(([v,n])=>`<button class="${S[k]===v?'on':''}" data-v="${v}">${n}</button>`).join('')}</div>`;
 sheet('⚙️ Einstellungen',`<div class="lbl">Grafik</div>${seg('gfx',[[0,'Niedrig'],[1,'Mittel'],[2,'Hoch (Schatten)']])}<div class="lbl">Sprachausgabe der Dialoge</div>${seg('voice',[[true,'An'],[false,'Aus']])}<p class="note">Die Dialoge stehen immer als Untertitel da. Die Sprachausgabe nutzt die Stimme deines Geräts.</p>
 <div class="lbl">Ton / Musik</div>${seg('sfx',[[0,'Aus'],[.5,'Leise'],[.8,'Normal'],[1,'Laut']])}${seg('music',[[0,'Aus'],[.3,'Leise'],[.6,'Normal'],[1,'Laut']])}
 <div class="lbl">Blick-Empfindlichkeit</div>${seg('sens',[[.6,'Langsam'],[1,'Normal'],[1.5,'Schnell']])}<div class="lbl">Blick nach oben/unten</div>${seg('inv',[[false,'Normal'],[true,'Umgekehrt']])}
 <div class="lbl">Tageszeit</div>${seg('dayMode',[['auto','Automatisch'],['tag','Tag'],['abend','Abend'],['nacht','Nacht']])}<div class="lbl">Wetter</div>${seg('weaMode',[['auto','Automatisch'],['klar','Klar'],['regen','Regen'],['nebel','Nebel'],['gewitter','Gewitter']])}`,
 b=>b.querySelectorAll('.seg button').forEach(x=>x.onclick=()=>{const k=x.parentNode.dataset.k;let v=x.dataset.v;v=v==='true'?true:v==='false'?false:isNaN(+v)?v:+v;S[k]=v;if(k==='gfx')applyGfx();if(k==='dayMode'&&v!=='auto')S.day={tag:.45,abend:.74,nacht:.95}[v];if(k==='weaMode'){forcedWea=v==='auto'?null:v;setWeather(v==='auto'?'klar':v);}save();setMenu();}));}
function showHelp(){infoBox(HELP);}
/* =================== GARAGE (eigene 3D-Ansicht) =================== */
const GAR={open:false,sc:null,cam:null,rig:null,sel:null,tab:'werte',yaw:.5,camI:0,anim:null,story:null};
function buildGarage(){const sc=new T.Scene();sc.background=new T.Color('#0b0f16');sc.fog=new T.Fog('#0b0f16',18,40);const cam=new T.PerspectiveCamera(42,1,.1,100);
 sc.add(new T.HemisphereLight('#cfe3ff','#2a2f38',1.6));const key=new T.SpotLight('#ffffff',600,40,.7,.5,1.2);key.position.set(3,7,5);sc.add(key);sc.add(key.target);const fill=new T.DirectionalLight('#ffffff',1.4);fill.position.set(-2,4,6);sc.add(fill);const rim=new T.PointLight('#4dd2ff',60,14,2);rim.position.set(-4,3,-3);sc.add(rim);const rim2=new T.PointLight('#ffb35a',14,14,2);rim2.position.set(4,2,-3);sc.add(rim2);
 const fl=new T.Mesh(new T.CircleGeometry(20,48).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#151a22',metalness:.7,roughness:.25,map:canvasTex(512,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=2;for(let i=0;i<=w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke();}})}));fl.material.map.wrapS=fl.material.map.wrapT=T.RepeatWrapping;fl.material.map.repeat.set(6,6);sc.add(fl);
 const plat=new T.Mesh(new T.CylinderGeometry(1.5,1.7,.25,48),new T.MeshStandardMaterial({color:'#2a313c',metalness:.8,roughness:.3}));plat.position.y=.12;sc.add(plat);const ring=new T.Mesh(new T.TorusGeometry(1.55,.03,8,64),new T.MeshBasicMaterial({color:'#4dd2ff'}));ring.rotation.x=Math.PI/2;ring.position.y=.26;sc.add(ring);GAR.ring=ring;
 const wall=new MB();for(let i=-4;i<=4;i++){const a=i*.28-Math.PI/2;const x=Math.cos(a)*9,z=Math.sin(a)*9;wall.box(2.4,7,.3,'#1e252f',x,0,z,-a-Math.PI/2);}const wm=wall.mesh();sc.add(wm);
 for(let i=-4;i<=4;i++){const a=i*.28-Math.PI/2;const l=new T.Mesh(new T.BoxGeometry(.08,5,.08),new T.MeshBasicMaterial({color:i%2?'#4dd2ff':'#2a7fff'}));l.position.set(Math.cos(a)*8.8,3,Math.sin(a)*8.8);sc.add(l);}
 // Ausstellungs-Buchten mit den anderen Anzügen (Silhouetten)
 GAR.bays=[];[-1,1].forEach((sd,k)=>{const r=adrianRig();r.position.set(sd*4.2,0,-3.2);r.rotation.y=-sd*.5;r.scale.setScalar(.92);sc.add(r);const p2=new T.Mesh(new T.CylinderGeometry(.9,1,.2,32),new T.MeshStandardMaterial({color:'#20262e',metalness:.8,roughness:.3}));p2.position.set(sd*4.2,.1,-3.2);sc.add(p2);r.position.y=.2;GAR.bays.push(r);});
 const rig=adrianRig();rig.position.y=.25;sc.add(rig);GAR.rig=rig;GAR.sc=sc;GAR.cam=cam;if(ENVRT)sc.environment=ENVRT.texture;}
const GCAMS=[{n:'Vorne',p:[0,1.6,4.6],l:[0,1.15,0]},{n:'Seite',p:[4.4,1.5,.6],l:[0,1.1,0]},{n:'Hinten',p:[-.6,1.7,-4.4],l:[0,1.15,0]},{n:'Helm',p:[.2,2.0,1.4],l:[0,1.85,0]},{n:'Oben',p:[0,5.2,2.2],l:[0,.9,0]}];
function openGarage(o){if(!GAR.sc)buildGarage();GAR.open=true;GAR.story=o.story?o:null;GAR.sel=S.suit||Object.keys(S.owned)[0]||'aegis';if(o.story)GAR.sel='aegis';PAUSED=true;if(document.pointerLockElement)document.exitPointerLock();
 $('#garage').classList.remove('hidden');document.body.classList.add('gar');garShow();garUI();if(o.story){GAR.tab='farben';GAR.sstep=0;garUI();}}
function closeGarage(){GAR.open=false;$('#garage').classList.add('hidden');document.body.classList.remove('gar');PAUSED=false;if(GAR.anim)finishSuitAnim(GAR.anim);const st=GAR.story;GAR.story=null;if(st&&st.done)st.done();save();}
function garShow(){const s=SUITMAP[GAR.sel];const own=S.owned[s.id]||(GAR.story&&GAR.sstep>=1&&s.id==='aegis');if(GAR.anim){finishSuitAnim(GAR.anim);}
 if(own||!GAR.story)addArmor(GAR.rig,s);else removeArmorMeshes(GAR.rig);GAR.rig.traverse(o=>{if(o.isMesh&&o.userData.sil)o.material=o.userData.sil;});
 const lock=!S.owned[s.id]&&!(GAR.story);GAR.rig.userData.armor.forEach(a=>{a.m.material=lock?(GEOC.silm||(GEOC.silm=new T.MeshStandardMaterial({color:'#20242b',metalness:.2,roughness:.8}))):a.m.material;});
 const others=SUITS.filter(x=>x.id!==s.id&&S.owned[x.id]);GAR.bays.forEach((r,i)=>{const o=others[i];if(o){addArmor(r,o);r.visible=true;}else{removeArmorMeshes(r);r.visible=false;}});GAR.ring.material.color.set(custOf(s).lt);}
function garUI(){const s=SUITMAP[GAR.sel];const own=!!S.owned[s.id];const c=custOf(s);const ups=S.ups[s.id]||{};const story=GAR.story;
 const list=SUITS.map(x=>`<button class="gs ${x.id===GAR.sel?'on':''} ${S.owned[x.id]?'':'lock'}" data-s="${x.id}"><i style="background:linear-gradient(135deg,${custOf(x).c1},${custOf(x).c2})"></i><span>${x.n}</span><small>${S.owned[x.id]?(S.suit===x.id?'✅ ausgerüstet':'freigeschaltet'):'🔒 '+(UNLOCK_TXT[x.un]||'')}</small></button>`).join('');
 const bar=(v)=>`<div class="sbar"><i style="width:${Math.round(Math.min(1.25,v)/1.25*100)}%"></i></div>`;
 let body='';
 if(GAR.tab==='werte')body=`<p class="d">${s.d}</p><div class="ustats">${UPS.map(u=>{const l=ups[u.id]||0;const v=Math.min(1.25,s[u.id]+l*.1);return `<div class="srow"><span>${u.e} ${u.n}</span>${bar(v)}${own?(l>=4?'<b class="good">MAX</b>':`<button class="tiny" data-u="${u.id}" ${S.cr<upCost(l)?'disabled':''}>+ ${fmt(upCost(l))} ₡</button>`):''}</div>`;}).join('')}</div>
  <div class="kv"><span>🎯 Raketen pro Salve</span><b>${s.rk?s.rk+2*(S.tech.rak||0):'keine'}</b><span>✨ Beschwörung</span><b>${STYLE_N[s.st]}</b><span>⏏️ Ablegen</span><b>${OFF_N[s.st]}</b>${s.hop?'<span>🛫 Flug</span><b>nur Schubsprünge</b>':''}</div>
  ${!own&&s.tp?`<button class="primary" id="gBuy" ${S.tp<s.tp?'disabled':''}>🔓 Mit ${s.tp} Tech-Punkten freischalten (du hast ${S.tp})</button>`:''}${!own?`<p class="note">🔒 Freischalten: ${UNLOCK_TXT[s.un]}${s.tp?' – oder mit Tech-Punkten':''}</p>`:''}`;
 else if(GAR.tab==='farben')body=`<div class="lbl">Hauptfarbe</div><div class="pal">${PALETTE.map(p=>`<button data-c1="${p}" style="background:${p}" class="${c.c1===p?'on':''}"></button>`).join('')}</div><div class="lbl">Zweitfarbe</div><div class="pal">${PALETTE.map(p=>`<button data-c2="${p}" style="background:${p}" class="${c.c2===p?'on':''}"></button>`).join('')}</div><div class="lbl">Licht / Schubdüsen</div><div class="pal">${LIGHTS.map(p=>`<button data-lt="${p}" style="background:${p}" class="${c.lt===p?'on':''}"></button>`).join('')}</div><button class="tiny" id="gReset">↺ Originalfarben</button>`;
 else if(GAR.tab==='form'){const w=S.tech.werk||0;body=s.id==='mk1'?'<p class="note">Die MK-I ist ein Einzelstück aus Schrott – ihre Form lässt sich nicht ändern.</p>':`<div class="lbl">Helm</div><div class="seg">${HELMS.map((h,i)=>`<button data-h="${i}" class="${c.helm===i?'on':''}" ${h.tp>w?'disabled':''}>${h.n}${h.tp>w?' 🔒':''}</button>`).join('')}</div><div class="lbl">Schultern</div><div class="seg">${SHOULDERS.map((h,i)=>`<button data-sh="${i}" class="${c.sh===i?'on':''}" ${h.tp>w?'disabled':''}>${h.n}${h.tp>w?' 🔒':''}</button>`).join('')}</div><p class="note">🔒 Weitere Formen gibt es mit der Forschung „Werkstatt-Ausbau“.</p>`;}
 else body=`<p class="d">Jeder Anzug hat seine eigene Animation.</p><div class="kv"><span>✨ Anlegen</span><b>${STYLE_N[s.st]}</b><span>⏏️ Ablegen</span><b>${OFF_N[s.st]}</b></div><div class="row wrap"><button class="primary" id="gTestOn" ${own||story?'':'disabled'}>▶️ Beschwörung testen</button><button id="gTestOff" ${own||story?'':'disabled'}>⏏️ Ablegen testen</button></div>`;
 const tabs=[['werte','📊 Werte'],['farben','🎨 Farben'],['form','🧩 Form'],['anim','✨ Animation']];
 let foot=own&&!story?`<button class="primary" id="gEquip">${S.suit===s.id?'✅ Ausgerüstet':'🦾 Ausrüsten'}</button>${running&&PL&&!PL.suitOn&&!LOCK.suit?'<button id="gWear">🚀 Ausrüsten & jetzt anlegen</button>':''}`:'';
 if(story){const steps=['1️⃣ Wähle die Farben deiner MK-II (Tab „Farben“). Dann „Weiter“.','2️⃣ Baue die MK-II: Drück „MK-II bauen“ und sieh zu, wie die Teile heranfliegen.','3️⃣ Fertig! Schau sie dir von allen Seiten an. Dann „Zum Landeplatz“.'];foot=`<div class="story">${steps[GAR.sstep]}</div>${GAR.sstep===0?'<button class="primary" id="gNext">Weiter ➜</button>':GAR.sstep===1?'<button class="primary" id="gBuild">🔧 MK-II bauen</button>':'<button class="primary" id="gDone">🚀 Zum Landeplatz</button>'}`;}
 $('#garPanel').innerHTML=`<div class="gh"><b>🛠️ Garage · Geheime Werkstatt</b><span>₡ ${fmt(S.cr)} · 🔷 ${S.tp}</span><button class="tiny" id="gClose" ${story?'style="display:none"':''}>✕</button></div>
  <div class="gl">${story?`<button class="gs on"><i style="background:linear-gradient(135deg,${c.c1},${c.c2})"></i><span>${s.n}</span><small>in Arbeit</small></button>`:list}</div>
  <div class="gt">${tabs.map(([k,n])=>`<button class="${GAR.tab===k?'on':''}" data-tab="${k}">${n}</button>`).join('')}</div><div class="gb"><h3>${s.n}</h3>${body}</div><div class="gf">${foot}</div>
  <div class="gcam">${GCAMS.map((g,i)=>`<button class="${GAR.camI===i?'on':''}" data-cam="${i}">${g.n}</button>`).join('')}</div>`;
 const P=$('#garPanel');const on=(sel,f)=>P.querySelectorAll(sel).forEach(x=>x.onclick=()=>f(x));
 on('[data-s]',x=>{GAR.sel=x.dataset.s;garShow();garUI();});on('[data-tab]',x=>{GAR.tab=x.dataset.tab;garUI();});on('[data-cam]',x=>{GAR.camI=+x.dataset.cam;garUI();});
 const setC=(k,v)=>{S.cust[s.id]=Object.assign({},S.cust[s.id]||{},{[k]:v});garShow();garUI();};
 on('[data-c1]',x=>setC('c1',x.dataset.c1));on('[data-c2]',x=>setC('c2',x.dataset.c2));on('[data-lt]',x=>setC('lt',x.dataset.lt));on('[data-h]',x=>setC('helm',+x.dataset.h));on('[data-sh]',x=>setC('sh',+x.dataset.sh));
 on('#gReset',()=>{delete S.cust[s.id];garShow();garUI();});
 on('[data-u]',x=>{const u=x.dataset.u;const l=(S.ups[s.id]||{})[u]||0;if(S.cr<upCost(l))return;S.cr-=upCost(l);S.ups[s.id]=Object.assign({},S.ups[s.id]||{},{[u]:l+1});sPower();garUI();});
 on('#gBuy',()=>{if(S.tp<s.tp)return;S.tp-=s.tp;S.owned[s.id]=1;sPower();garShow();garUI();});
 on('#gEquip',()=>{S.suit=s.id;garUI();toast('🦾 '+s.n+' ausgerüstet – mit V (🦾) beschwören.','good');});
 on('#gWear',()=>{S.suit=s.id;closeGarage();setTimeout(()=>toggleSuit(),300);});
 on('#gTestOn',()=>{removeArmorMeshes(GAR.rig);startSuitAnim(s.id,1,GAR.rig,null,1);});on('#gTestOff',()=>{addArmor(GAR.rig,s);startSuitAnim(s.id,-1,GAR.rig,()=>setTimeout(()=>{if(GAR.open)garShow();},900),1);});
 on('#gClose',closeGarage);on('#gNext',()=>{GAR.sstep=1;GAR.tab='anim';garUI();removeArmorMeshes(GAR.rig);});
 on('#gBuild',()=>{GAR.sstep=2;S.owned.aegis=1;removeArmorMeshes(GAR.rig);startSuitAnim('aegis',1,GAR.rig,null,1);say('aria','Montage beginnt. Jedes Teil fliegt einzeln zu dir – so kannst du den Anzug überall rufen.');garUI();});
 on('#gDone',()=>{closeGarage();});}
function stepGarage(dt){const c=GCAMS[GAR.camI];const cam=GAR.cam;const tgt=V3(...c.p);const a=GAR.yaw;const rp=V3(tgt.x*Math.cos(a)+tgt.z*Math.sin(a),tgt.y,-tgt.x*Math.sin(a)+tgt.z*Math.cos(a));cam.position.lerp(rp,Math.min(1,dt*4));cam.lookAt(V3(...c.l));
 if(!GAR.drag)GAR.yaw+=dt*.12;GAR.t=(GAR.t||0)+dt;applyPose(GAR.rig,GAR.anim?pose2('summon',GAR.t):pose2('idle',GAR.t),.1);GAR.bays.forEach(r=>applyPose(r,pose2('idle',GAR.t+1),.1));
 if(GAR.anim)stepSuitAnim(dt,GAR.anim);stepFxG(dt);GAR.ring.rotation.z+=dt;const w=innerWidth,h=innerHeight;if(cam.aspect!==w/h){cam.aspect=w/h;cam.updateProjectionMatrix();}
 cam.setViewOffset(w,h,innerWidth>720?Math.min(210,w*.24):0,innerWidth>720?0:h*.2,w,h);R.render(GAR.sc,cam);}
function stepFxG(dt){/* Effekte in der Garage laufen über das Haupt-FX-System nicht mit – Funken entfallen hier */}
/* =================== SCHLEIFE & START =================== */
let running=false,PAUSED=false,lastT=0,booted=false;const bootQ=[];
function loop(t){requestAnimationFrame(loop);if(!booted)return;let dt=Math.min(.05,(t-(lastT||t))/1000)||.016;lastT=t;if(GAR.open){stepGarage(dt);return;}if(!running)return;frame(dt);}
function frame(dt,norender){readInput();if(PL&&PL.dead<=0)S.playT+=dt;
 if(CUT){stepCut(dt);if(PL){PL.root.position.set(PL.p.x,PL.p.y+1,PL.p.z);applyPose(PL.rig,pose2(LOCK.talk?'talk':'idle',PL.t+=dt),.15);}}
 else if(!PAUSED){stepPlayer(dt);playerCombat(dt);if(MISSION&&MISSION.upd)MISSION.upd(dt);}
 if(!PAUSED){stepLater(dt);stepEnemies(dt);stepBoss(dt);stepProj(dt);stepVans(dt);stepNPCs(dt);stepLoose(dt);stepTraffic(dt);stepPeds(dt,PL.p,ENEMIES.some(e=>!e.dead)?{x:PL.p.x,z:PL.p.z,r:60}:null);stepActivities(dt);stepRings(dt);stepCaps(dt);for(const b of BEACONS){b.userData.r.rotation.z+=dt;b.userData.r.scale.setScalar(1+Math.sin(performance.now()/300)*.1);}}
 stepFx(dt);stepBolts(dt);if((S.dayMode||'auto')!=='auto'){S.day={tag:.45,abend:.74,nacht:.95}[S.dayMode];}stepDay(PAUSED?0:dt);updCam(dt);
 if(norender)return;drawTraffic();R.render(SC,CAM);hudFast();uiT-=dt;if(uiT<=0){uiT=.12;hud();}mapT-=dt;if(mapT<=0){mapT=.25;drawMap();if(!$('#mapWrap').classList.contains('hidden'))drawMap(true);}saveT-=dt;if(saveT<=0){saveT=20;save();KIT.hs(heroScore(),{unit:'Heldenpunkte'});}}
let mapT=0,saveT=20;
function setupScene(){const cv=$('#cv');R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.toneMapping=T.ACESFilmicToneMapping;R.outputColorSpace=T.SRGBColorSpace;
 SC=new T.Scene();SC.fog=new T.Fog('#b6d6f2',250,2600);CAM=new T.PerspectiveCamera(62,1,.1,9000);HEMI=new T.HemisphereLight('#ffffff','#4a4038',1);SC.add(HEMI);SUN=new T.DirectionalLight('#fff4e0',2.4);SC.add(SUN,SUN.target);applyGfx();resize3d();addEventListener('resize',resize3d);}
function applyGfx(){if(!R)return;const q=S?S.gfx:1;R.setPixelRatio(Math.min(devicePixelRatio||1,q===0?.75:q===1?1.25:1.75));R.shadowMap.enabled=q>=2;R.shadowMap.type=T.PCFSoftShadowMap;SUN.castShadow=q>=2;if(q>=2){SUN.shadow.mapSize.set(2048,2048);const c=SUN.shadow.camera;c.left=c.bottom=-60;c.right=c.top=60;c.near=10;c.far=800;SUN.shadow.bias=-.0005;}resize3d();}
function resize3d(){if(!R)return;R.setSize(innerWidth,innerHeight,false);CAM.aspect=innerWidth/innerHeight;CAM.updateProjectionMatrix();}
async function boot(){$('#loading').classList.remove('hidden');try{T=await import('/lib/three.module.min.js');}catch(e){$('#loadTxt').innerHTML='😕 Die 3D-Grafik konnte nicht geladen werden.';return;}
 if(!S)S=loadS()||newState();setupScene();$('#loadTxt').textContent='Aurora City wird gebaut …';await new Promise(r=>setTimeout(r,30));buildCity();buildExtras();initSky();initFx();initTraffic(S.gfx===0?70:130);initPeds(S.gfx===0?100:220);initCaps();setupInput();makePlayer();PL.root.visible=false;
 booted=true;$('#loading').classList.add('hidden');S.day=S.day||.42;stepDay(0);requestAnimationFrame(loop);bootQ.splice(0).forEach(f=>f());}
function bootThen(f){if(booted)f();else{bootQ.push(f);if(!bootQ.st){bootQ.st=1;boot();}}}
let FLY=0;function menuFly(dt){FLY+=dt*.05;const c=CITY.tower;CAM.position.set(c.x+Math.cos(FLY)*380,170+Math.sin(FLY*1.3)*40,c.z+Math.sin(FLY)*380);CAM.lookAt(c.x,150,c.z);if(CAM.fov!==55){CAM.fov=55;CAM.updateProjectionMatrix();}stepDay(0);stepTraffic(dt);drawTraffic();}
function enter(isNew){document.body.classList.add('ingame');$('#menuScr').classList.add('hidden');$('#gameScr').classList.remove('hidden');ac();loops();PL.root.visible=true;resize3d();running=true;lastT=0;sMusic('frei');applySuitInstant(null);
 if(S.weaMode&&S.weaMode!=='auto'){forcedWea=S.weaMode;setWeather(S.weaMode);}
 if(isNew||S.chap<4){startChapter(Math.min(4,curChap()));return;}
 const c=CITY.tower;if(S.pos){tp(S.pos[0],S.pos[1]+.2,S.pos[2]);}else tp(c.x+8,c.y,c.z+8,0);if(!KIT.get('help-seen-il',false)){KIT.set('help-seen-il',true);setTimeout(showHelp,400);}
 toast('🦾 Drück V (Handy: 🦾), um deinen Anzug zu rufen.','',4000);}
function toMenu(){running=false;endMission();endActivity();document.body.classList.remove('ingame','cut','armored');$('#menuScr').classList.remove('hidden');$('#gameScr').classList.add('hidden');if(document.pointerLockElement)document.exitPointerLock();if(THR)sThrustLoop(0,0);sBeamLoop(0);PL.root.visible=false;menuInfo();}
function menuInfo(){const s=loadS();const has=s&&(s.chap>0||s.playT>20);$('#mBtns').innerHTML=(has?`<button class="mbtn2 primary" id="mC"><span class="e">▶️</span><span><b>Weiterspielen</b><small>Kapitel ${Math.min(7,s.chap+1)}/7 · Level ${s.lv} · ${Object.keys(s.owned).length} Anzüge</small></span></button>`:'')+
 `<button class="mbtn2 ${has?'':'primary'}" id="mN"><span class="e">🆕</span><span><b>Neues Spiel</b><small>Die Geschichte von Adrian Starkwell beginnt</small></span></button>`+(has&&s.chap>=4?`<button class="mbtn2" id="mG"><span class="e">🛠️</span><span><b>Garage</b><small>Anzüge ansehen, verbessern, Farben ändern</small></span></button>`:'')+`<button class="mbtn2" id="mH"><span class="e">🎮</span><span><b>Steuerung & Hinweise</b><small>PC und Handy</small></span></button>`;
 const c=$('#mC');if(c)c.onclick=()=>bootThen(()=>{S=loadS()||newState();enter(false);});
 $('#mN').onclick=async()=>{if(has&&!await confirmBox('Wirklich neu anfangen? Dein Fortschritt wird gelöscht.','🆕 Neu'))return;bootThen(()=>{S=newState();save();enter(true);});};
 const g=$('#mG');if(g)g.onclick=()=>bootThen(()=>{S=loadS()||newState();openGarage({});});$('#mH').onclick=showHelp;}
window.HELP=`<h2>🦾 IRON LEGACY – Steuerung</h2><p>💡 <b>Ausgesucht von Tekin</b></p>
<p>💻 <b>PC</b> (zuerst ins Bild klicken, dann steuert die Maus die Kamera):<br>
<b>W A S D</b> laufen / fliegen · <b>Leertaste</b> springen, abheben, steigen · <b>X</b> sinken, landen · <b>Shift</b> Turbo-Flug (Blickrichtung) · <b>S</b> im Turbo = bremsen<br>
<b>Linke Maus</b> Handstrahl · <b>rechte Maus</b> Brust-Strahl (halten) · <b>R</b> Raketen · <b>F</b> Nahkampf · <b>G</b> Stoßwelle · <b>Q</b> Ausweichen<br>
<b>V</b> Anzug beschwören / ablegen · <b>Tab</b> Anzug wählen · <b>E</b> benutzen · <b>M</b> Karte · <b>Esc/P</b> Menü · <b>Enter</b> Zwischensequenz überspringen</p>
<p>📱 <b>Handy:</b> linker Daumen = Stick, rechts wischen = Kamera. ⤒/⤓ steigen/sinken, 🚀 Turbo an/aus, ✋ Handstrahl (halten), 💠 Brust-Strahl (halten), 🎯 Raketen, 👊 Nahkampf, 💥 Stoßwelle, 💨 Ausweichen, 🦾 Anzug.</p>
<p>🎯 <b>Tipps:</b> Die Zielerfassung rastet automatisch auf Gegner vor dir ein (gelber Rahmen). Beim Turbo-Flug gegen Wände gibt es Schaden – landen geht am besten mit X. Aus großer Höhe gibt es eine Helden-Landung.</p>
<p>🛠️ <b>Garage</b> (Menü ☰): Anzüge auswählen, verbessern (Credits ₡), Farben und Formen ändern, Beschwörung testen. 🔬 <b>Forschung</b> mit Tech-Punkten 🔷.</p>
<p class="note">Ehrlich gesagt: Spiegelungen kommen aus einer Umgebungs-Karte (kein echtes Raytracing). Dialoge gibt es als Untertitel, auf Wunsch mit der Sprachausgabe deines Geräts.</p>`;
function openSuitPick(){if(!running)return;const own=SUITS.filter(s=>S.owned[s.id]);if(!own.length){toast('🦾 Noch kein Anzug.','bad');return;}sheet('🦾 Anzug wählen',`<div class="lst">${own.map(s=>`<div class="li"><span style="width:26px;height:26px;border-radius:8px;background:linear-gradient(135deg,${custOf(s).c1},${custOf(s).c2})"></span><div><b>${s.n}</b><small>${STYLE_N[s.st]}</small></div><button class="tiny ${S.suit===s.id?'':'primary'}" data-s="${s.id}">${S.suit===s.id?'✅':'Wählen'}</button></div>`).join('')}</div><p class="note">Mit V (🦾) beschwörst du den gewählten Anzug. Trägst du schon einen, leg ihn erst ab.</p>`,b=>b.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{S.suit=x.dataset.s;closeSheet();if(!PL.suitOn&&!LOCK.suit)setTimeout(toggleSuit,200);else toast('Neuer Anzug gewählt – leg den alten ab (V) und ruf den neuen.','',3000);}));}
KIT.noFit=true;menuInfo();
$('#gMenu').onclick=openMenu;$('#gMap').onclick=openMap;$('#mapWrap').onclick=()=>$('#mapWrap').classList.add('hidden');$('#shClose').onclick=closeSheet;$('#skipCut').onclick=skipCut;$('#gSuitPick').onclick=openSuitPick;
(()=>{const gp=$('#garage');let dn=null;gp.addEventListener('pointerdown',e=>{if(e.target.closest('#garPanel'))return;dn=e.clientX;GAR.drag=1;});addEventListener('pointermove',e=>{if(dn!==null){GAR.yaw-=(e.clientX-dn)*.01;dn=e.clientX;}});addEventListener('pointerup',()=>{dn=null;GAR.drag=0;});})();
