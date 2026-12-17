/* =================== 3D-VORSCHAU: LACKIERUNG & KABINE, SCHLEIFE, START =================== */
const PV={open:false,sc:null,cam:null,obj:null,yaw:.7,pit:.25,dist:60,tgt:null,kind:'',spin:true};
function openPrev(kind){bootThen(()=>{});PV.kind=kind;PV.open=true;const {sc,hemi,sun}=newScene();PV.sc=sc;hemi.intensity=1.1;sun.position.set(40,80,30);sc.background=new T.Color('#0d1520');
 const fl=new T.Mesh(new T.CircleGeometry(160,48),mat('#2a323d',{roughness:.7,metalness:.2}));fl.rotation.x=-Math.PI/2;sc.add(fl);const ring=new T.Mesh(new T.RingGeometry(40,41,64),glowMat('#38bdf8',.8));ring.rotation.x=-Math.PI/2;ring.position.y=.02;sc.add(ring);
 PV.cam=new T.PerspectiveCamera(45,1,.1,2000);document.body.classList.add('prev','ingame');$('#prevPanel').classList.remove('hidden');resize3d();lastT=0;}
function closePrev(){if(!PV.open)return;PV.open=false;PV.sc=null;PV.obj=null;document.body.classList.remove('prev');if(!FL)document.body.classList.remove('ingame');$('#prevPanel').classList.add('hidden');$('#prevPanel').innerHTML='';if(S)renderTab();}
function prevObj(o,dist,tgt){if(PV.obj)PV.sc.remove(PV.obj);PV.obj=o;PV.sc.add(o);PV.dist=dist;PV.tgt=tgt||new T.Vector3(0,4,0);}
function prevStep(dt){if(!PV.open||!PV.sc)return;if(PV.spin&&!PV.drag)PV.yaw+=dt*.18;const c=PV.cam,t=PV.tgt;const wide=innerWidth>760;c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();
 c.position.set(t.x+Math.sin(PV.yaw)*Math.cos(PV.pit)*PV.dist,t.y+Math.sin(PV.pit)*PV.dist,t.z+Math.cos(PV.yaw)*Math.cos(PV.pit)*PV.dist);c.lookAt(t);
 if(wide)c.setViewOffset(innerWidth,innerHeight,Math.round(innerWidth*.2),0,innerWidth,innerHeight);else c.setViewOffset(innerWidth,innerHeight,0,Math.round(innerHeight*.22),innerWidth,innerHeight);
 if(PV.obj&&PV.obj.userData.body)animPlane(PV.obj,{gear:1,flaps:0,n1:.25,nav:true,bcn:true,stb:true},dt,performance.now()/1000);R.render(PV.sc,c);}
function setupPrevInput(){const cv=$('#cv');let d=null;cv.addEventListener('pointerdown',e=>{if(!PV.open)return;d={x:e.clientX,y:e.clientY};PV.drag=1;});addEventListener('pointermove',e=>{if(!d||!PV.open)return;PV.yaw-=(e.clientX-d.x)*.008;PV.pit=clamp(PV.pit+(e.clientY-d.y)*.005,-.1,1.4);d={x:e.clientX,y:e.clientY};});
 addEventListener('pointerup',()=>{d=null;PV.drag=0;});cv.addEventListener('wheel',e=>{if(PV.open)PV.dist=clamp(PV.dist*(e.deltaY>0?1.1:.9),3,300);},{passive:true});}
/* --- Lackierung & Logo --- */
function openLivery(p){bootThen(()=>{openPrev('liv');let li=p?p.liv:0;let L=JSON.parse(JSON.stringify(S.liv[li]));let lg=JSON.parse(JSON.stringify(S.logo));let ty=p?p.t:(S.fleet[0]?S.fleet[0].t:'m150');let tab='lack';
 const rebuild=()=>{const pl=mkPlane(ty,{liv:{L,logo:lg,name:S.name},reg:p?p.reg:'D-SKY'});const P=PT[ty];prevObj(pl,P.m.L*1.35+8,new T.Vector3(0,pl.userData.yc,0));};
 const pal=(id,cur)=>`<div class="pal" data-p="${id}">${PAL.map(c=>`<button style="background:${c}" data-c="${c}" class="${c===cur?'on':''}"></button>`).join('')}</div>`;
 const ui=()=>{$('#prevPanel').innerHTML=`<div class="pvh"><b>🎨 Lackierung & Logo</b><button class="tiny" id="pvX">✕</button></div>
  <div class="seg">${S.liv.map((l,i)=>`<button data-li="${i}" class="${i===li?'on':''}">${esc(l.n||'Design '+(i+1))}</button>`).join('')}<button data-li="new">➕ Neu</button></div>
  <div class="seg"><button data-tb="lack" class="${tab==='lack'?'on':''}">🎨 Farben</button><button data-tb="logo" class="${tab==='logo'?'on':''}">🏷️ Logo</button><button data-tb="typ" class="${tab==='typ'?'on':''}">✈️ Vorschau</button></div><div class="pvb">${
  tab==='lack'?`<div class="lbl">Name des Designs</div><input id="lvN" maxlength="18" value="${esc(L.n||'')}"><div class="lbl">Muster</div><div class="seg">${STRIPES.map((s,i)=>`<button data-st="${i}" class="${i===(L.st|0)?'on':''}">${s}</button>`).join('')}</div>
   <div class="lbl">Rumpf</div>${pal('c1',L.c1)}<div class="lbl">Schrift & Streifen</div>${pal('c2',L.c2)}<div class="lbl">Leitwerk</div>${pal('c3',L.c3)}<div class="lbl">Bauch</div>${pal('belly',L.belly)}<div class="lbl">Triebwerke</div>${pal('eng',L.eng)}
   <div class="lbl">Schriftzug</div><input id="lvT" maxlength="22" value="${esc(L.txt||'')}" placeholder="${esc(S.name)}"><label class="chk"><input type="checkbox" id="lvL" ${L.lg!==0?'checked':''}> Logo auf dem Leitwerk</label>`
  :tab==='logo'?`<div class="row wrap">${LOGOE.map(e=>`<button class="emo ${e===lg.e?'on':''}" data-e="${e}">${e}</button>`).join('')}</div><div class="lbl">Form</div><div class="seg">${LOGOSH.map((s,i)=>`<button data-sh="${i}" class="${i===lg.sh?'on':''}">${s}</button>`).join('')}</div>
   <div class="lbl">Hintergrund</div>${pal('bg',lg.bg)}<div class="lbl">Rand</div>${pal('fg',lg.fg)}<p class="note">Das Logo gilt für die ganze Airline.</p>`
  :`<div class="lbl">Flugzeug für die Vorschau</div><div class="col">${[...new Set([...S.fleet.map(x=>x.t),'m150','l350','j450'])].map(t=>`<button data-ty="${t}" class="${t===ty?'primary':''}">${KINDE[PT[t].k]} ${PT[t].n}</button>`).join('')}</div>`}</div>
  <div class="pvf"><button class="primary" id="lvS">💾 Speichern</button>${p?`<button id="lvU">✅ Für ${esc(p.reg)} verwenden</button>`:''}${S.liv.length>1?`<button class="tiny red" id="lvD">🗑️</button>`:''}</div>`;bind();};
 const bind=()=>{$('#pvX').onclick=closePrev;$$('#prevPanel [data-li]').forEach(b=>b.onclick=()=>{if(b.dataset.li==='new'){if(S.liv.length>=8)return toast('Höchstens 8 Designs.');S.liv.push({...JSON.parse(JSON.stringify(L)),n:'Design '+(S.liv.length+1)});li=S.liv.length-1;}else li=+b.dataset.li;L=JSON.parse(JSON.stringify(S.liv[li]));rebuild();ui();});
  $$('#prevPanel [data-tb]').forEach(b=>b.onclick=()=>{tab=b.dataset.tb;ui();});$$('#prevPanel [data-st]').forEach(b=>b.onclick=()=>{L.st=+b.dataset.st;rebuild();ui();});
  $$('#prevPanel .pal').forEach(pp=>pp.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=pp.dataset.p;if(k==='bg'||k==='fg')lg[k]=b.dataset.c;else L[k]=b.dataset.c;rebuild();ui();}));
  $$('#prevPanel [data-e]').forEach(b=>b.onclick=()=>{lg.e=b.dataset.e;rebuild();ui();});$$('#prevPanel [data-sh]').forEach(b=>b.onclick=()=>{lg.sh=+b.dataset.sh;rebuild();ui();});$$('#prevPanel [data-ty]').forEach(b=>b.onclick=()=>{ty=b.dataset.ty;rebuild();ui();});
  const n=$('#lvN');if(n)n.oninput=e=>L.n=e.target.value;const t=$('#lvT');if(t)t.onchange=e=>{L.txt=e.target.value;rebuild();};const l=$('#lvL');if(l)l.onchange=e=>{L.lg=e.target.checked?1:0;rebuild();};
  $('#lvS').onclick=()=>{S.liv[li]=JSON.parse(JSON.stringify(L));S.logo=JSON.parse(JSON.stringify(lg));S.st.liv++;checkQuests();save();topBar();toast('💾 Design gespeichert','good');ui();};
  const u=$('#lvU');if(u)u.onclick=()=>{S.liv[li]=JSON.parse(JSON.stringify(L));S.logo=JSON.parse(JSON.stringify(lg));p.liv=li;S.st.liv++;checkQuests();save();toast(`✅ ${p.reg} bekommt das Design „${esc(L.n||'')}“`,'good');};
  const d=$('#lvD');if(d)d.onclick=()=>confirmBox('Dieses Design löschen?','Löschen').then(y=>{if(!y)return;S.liv.splice(li,1);S.fleet.forEach(x=>{if(x.liv===li)x.liv=0;else if(x.liv>li)x.liv--;});li=0;L=JSON.parse(JSON.stringify(S.liv[0]));save();rebuild();ui();});};
 rebuild();ui();});}
/* --- Kabine --- */
function openCabin(p){bootThen(()=>{openPrev('cab');const P=PT[p.t];const c=JSON.parse(JSON.stringify(p.cab));let view='top';PV.spin=false;
 const tmp=()=>({...p,cab:c});const cost=()=>Object.keys(CAB_X).reduce((a,k)=>a+(c.x[k]&&!p.cab.x[k]?CAB_X[k].p*Math.max(1,seatTot(tmp())/50):0),0);
 const rebuild=()=>{const g=mkCabin(tmp(),true);g.traverse(o=>{if(o.userData.top)o.visible=view!=='top';});const len=g.userData.len;if(view==='top'){PV.yaw=.0001;PV.pit=1.35;prevObj(g,len*.62+6,new T.Vector3(0,0,0));}else{PV.yaw=0;PV.pit=.02;prevObj(g,len*.48,new T.Vector3(0,g.userData.floorY+1.4,0));}};
 const ui=()=>{const s=seatsOf(tmp());const maxF=Math.floor(P.seat*LAYOUT[c.lay].f/3*.25),maxB=Math.floor(P.seat*LAYOUT[c.lay].f/2*.4);const isV=P.k==='vip';
  $('#prevPanel').innerHTML=`<div class="pvh"><b>🪑 Kabine ${esc(p.reg)}</b><button class="tiny" id="pvX">✕</button></div><div class="seg"><button data-vw="top" class="${view==='top'?'on':''}">👁️ Von oben</button><button data-vw="in" class="${view==='in'?'on':''}">🚶 Im Gang</button></div><div class="pvb">
  <div class="kv sm"><span>Sitze</span><b>${isV?s.v+' VIP':`${s.f} First · ${s.b} Business · ${s.e} Economy`}</b><span>Komfort</span><b>😊 ${Math.round(comfort(tmp()))} / 100</b></div>
  ${isV?'':`<div class="lbl">Sitzanordnung</div><div class="seg">${LAYOUT.map((l,i)=>`<button data-ly="${i}" class="${i===c.lay?'on':''}">${l.n}${l.f!==1?` (${l.f>1?'+':''}${Math.round((l.f-1)*100)} % Sitze)`:''}</button>`).join('')}</div>
  <div class="lbl">First Class (1 Platz = 3 Economy)</div><div class="row"><button class="tiny" data-cf="-2">−</button><b>${c.f}</b><button class="tiny" data-cf="2">+</button><small>bis ${maxF}</small></div>
  <div class="lbl">Business Class (1 Platz = 2 Economy)</div><div class="row"><button class="tiny" data-cb="-4">−</button><b>${c.b}</b><button class="tiny" data-cb="4">+</button><small>bis ${maxB}</small></div>`}
  <div class="lbl">Sitzfarbe</div><div class="pal">${SEATCOL.map((x,i)=>`<button style="background:${x}" data-sc="${i}" class="${i===c.sc?'on':''}"></button>`).join('')}</div>
  <div class="lbl">Teppich</div><div class="pal">${CARPET.map((x,i)=>`<button style="background:${x}" data-cp="${i}" class="${i===c.cp?'on':''}"></button>`).join('')}</div>
  <div class="lbl">Beleuchtung</div><div class="seg">${LIGHTS.map((l,i)=>`<button data-li="${i}" class="${i===c.li?'on':''}">${l.n}</button>`).join('')}</div>
  <div class="lbl">Ausstattung</div>${Object.keys(CAB_X).map(k=>`<label class="chk"><input type="checkbox" data-x="${k}" ${c.x[k]?'checked':''}> ${CAB_X[k].e} ${CAB_X[k].n} <small>(+${CAB_X[k].c} Komfort${p.cab.x[k]?'':' · '+fmtE(CAB_X[k].p*Math.max(1,seatTot(tmp())/50))})</small></label>`).join('')}
  <p class="note">Mehr Komfort = zufriedenere Passagiere. Business und First bringen das 3- bzw. 6-fache Ticket, werden aber vor allem auf langen Strecken gebucht.</p></div>
  <div class="pvf"><button class="primary" id="cbS">💾 Übernehmen${cost()?` (${fmtE(cost())})`:''}</button></div>`;
  const B=(q,f)=>$$('#prevPanel '+q).forEach(b=>b.onclick=()=>{f(b);rebuild();ui();});$('#pvX').onclick=closePrev;B('[data-vw]',b=>view=b.dataset.vw);B('[data-ly]',b=>c.lay=+b.dataset.ly);
  B('[data-cf]',b=>c.f=clamp(c.f+ +b.dataset.cf,0,maxF));B('[data-cb]',b=>c.b=clamp(c.b+ +b.dataset.cb,0,maxB));B('[data-sc]',b=>c.sc=+b.dataset.sc);B('[data-cp]',b=>c.cp=+b.dataset.cp);B('[data-li]',b=>c.li=+b.dataset.li);
  $$('#prevPanel [data-x]').forEach(i=>i.onchange=()=>{c.x[i.dataset.x]=i.checked?1:0;rebuild();ui();});
  $('#cbS').onclick=()=>{const k=cost();if(k>S.money)return toast('Zu wenig Geld.');if(k)spend(k,'other');p.cab=JSON.parse(JSON.stringify(c));S.st.cab++;checkQuests();save();toast('🪑 Kabine eingerichtet!','good');closePrev();};};
 rebuild();ui();});}
/* =================== SCHLEIFE & START =================== */
let booted=false;const bootQ=[];
async function boot(){$('#loading').classList.remove('hidden');try{T=await import('/lib/three.module.min.js');}catch(e){$('#loadTxt').innerHTML='😕 Die 3D-Grafik konnte nicht geladen werden.';return;}
 setupScene();setupFlInput();setupPrevInput();booted=true;$('#loading').classList.add('hidden');while(bootQ.length)bootQ.shift()();}
function bootThen(f){if(booted)f();else{bootQ.push(f);if(!bootQ.st){bootQ.st=1;boot();}}}
let mapRT=0,fleetRT=0,qT=2;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-(lastT||t))/1000)||.016;lastT=t;
 if(flRunning&&FL){flFrame(dt);}else if(PV.open){prevStep(dt);if(simRunning)simStep(dt);}else if(simRunning&&S){simStep(dt);}
 if(ONL.on)netTick(dt);if(!S||!simRunning)return;uiT-=dt;if(uiT<=0){uiT=.5;if(!FL)topBar();}if(!FL&&TAB==='karte')drawMap();
 fleetRT-=dt;if(fleetRT<=0){fleetRT=4;if(!FL&&!PV.open&&TAB==='flotte'&&$('#modal').classList.contains('hidden')&&!document.querySelector('#mBody:hover input'))renderTab();if(!FL&&TAB==='karte'&&!MAP.sel)mapInfoDefault();}
 qT-=dt;if(qT<=0){qT=2;checkQuests();}saveT-=dt;if(saveT<=0){saveT=10;save();if(S.mode==='karriere'&&!S.ro)KIT.hs(value(),{unit:'€ Firmenwert'});}rankT-=dt;if(rankT<=0){rankT=90;pushRanks();}}
function onDayEnd(){const d=S.fin.days[S.fin.days.length-1];if(d){const ex=d.fuel+d.fee+d.staff+d.maint+d.other;if(!FL&&TAB!=='finanzen')toast(`📅 Tagesabschluss: ${d.inc-ex>=0?'+':''}${fmtE(d.inc-ex)}`,d.inc-ex>=0?'good':'bad');}
 const n=need();if(S.staff.pil<n.pil&&Math.random()<.5)toast(`⚠️ Es fehlen ${n.pil-S.staff.pil} Piloten – nicht alle Flugzeuge können fliegen!`,'bad',4000);if(S.money<0)toast('⚠️ Dein Konto ist im Minus! Verkaufe etwas oder senke die Kosten.','bad',4000);}
NET_SETUP();menuInfo();requestAnimationFrame(loop);document.body.classList.toggle('touch',matchMedia('(pointer:coarse)').matches);
