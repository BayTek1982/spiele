/* ======= Gemeinsamer Brettspiel-Motor (Leiterspiel / Gänsespiel) ======= */
const COLS=[{n:'Rot',c:'#e0453a',e:'🔴'},{n:'Blau',c:'#3a8bff',e:'🔵'},{n:'Grün',c:'#2fbf71',e:'🟢'},{n:'Gelb',c:'#ffc93a',e:'🟡'}];
const DEF={who:['me','bot','off','off'],names:['','','',''],speed:1,wins:0,games:0};
let S=Object.assign(JSON.parse(JSON.stringify(DEF)),KIT.get(GAME.key,{}));
const save=()=>KIT.set(GAME.key,S);
let G=null,cv=$('#cv'),ctx=cv.getContext('2d'),SZ=600,DPR=1,online=false,OSEED=0,oWait=false,FX=[],busy=false,overlay=null;
const EC={};function emo(e,sz){const k=e+sz;if(EC[k])return EC[k];const c=document.createElement('canvas');c.width=c.height=Math.ceil(sz*1.3);const x=c.getContext('2d');x.font=`${sz}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,c.width/2,c.height/2+sz*.06);EC[k]=c;return c;}
function drawE(e,x,y,sz,rot,c){c=c||ctx;const m=emo(e,Math.max(6,Math.round(sz)));if(rot){c.save();c.translate(x,y);c.rotate(rot);c.drawImage(m,-m.width/2,-m.height/2);c.restore();}else c.drawImage(m,x-m.width/2,y-m.height/2);}
const wait=ms=>new Promise(r=>setTimeout(r,ms/(S.speed||1)));
function say(t){$('#log').innerHTML=t;}
/* ---------- Spieler-Auswahl ---------- */
function drawSetup(){$('#setup').innerHTML=COLS.map((c,i)=>`<div class="pl"><span class="dot" style="background:${c.c}"></span><input data-n="${i}" maxlength="12" placeholder="${c.n}" value="${esc(S.names[i]||'')}"><div class="seg">${[['me','🙋 Mensch'],['bot','🤖 Computer'],['off','Aus']].map(([k,l])=>`<button data-w="${i}" data-k="${k}" class="${S.who[i]===k?'on':''}">${l}</button>`).join('')}</div></div>`).join('');
  $$('#setup [data-w]').forEach(b=>b.onclick=()=>{const i=+b.dataset.w;S.who[i]=b.dataset.k;if(S.who.filter(w=>w!=='off').length<2){S.who[i]=S.who[i]==='off'?'bot':S.who[i];if(S.who.filter(w=>w!=='off').length<2)S.who[(i+1)%4]='bot';}save();drawSetup();});
  $$('#setup [data-n]').forEach(inp=>inp.oninput=()=>{S.names[+inp.dataset.n]=inp.value.trim();save();});}
/* ---------- Spielstart ---------- */
function start(players){G={P:players.map((p,i)=>({...p,pos:0,skip:0,wait:false,done:false,place:0,first:true})),cur:0,places:0,over:false};FX=[];busy=false;
  $('#setupScr').classList.add('hidden');$('#playScr').classList.remove('hidden');resize();drawPanel();say(`🎲 ${esc(G.P[0].name)} beginnt!`);loopStart();setTimeout(()=>{KIT.fit&&KIT.fit();},100);nextTurnCheck();}
function localStart(){const P=[];S.who.forEach((w,i)=>{if(w!=='off')P.push({id:'p'+i,col:i,name:S.names[i]||(w==='bot'?'Computer '+COLS[i].n:COLS[i].n),bot:w==='bot'});});online=false;start(P);}
$('#go').onclick=localStart;
$('#back').onclick=async()=>{if(G&&!G.over&&!await confirmBox('Spiel wirklich beenden?','Beenden'))return;if(online){online=false;NET.leave();}G=null;$('#playScr').classList.add('hidden');$('#setupScr').classList.remove('hidden');};
$('#rules').onclick=$('#rules2').onclick=()=>infoBox(GAME.rules);
/* ---------- Anzeige ---------- */
function drawPanel(){if(!G)return;$('#plist').innerHTML=G.P.map((p,i)=>`<div class="pp ${i===G.cur&&!G.over?'on':''}" style="--c:${COLS[p.col].c}"><span class="dot" style="background:${COLS[p.col].c}"></span><b>${esc(p.name)}</b>${p.bot?' 🤖':''}<span class="ps">${p.done?['🥇','🥈','🥉','🏅'][p.place-1]:p.pos?'Feld '+p.pos:'Start'}${p.skip?' 💤':''}${p.wait?' ⏳':''}</span></div>`).join('');
  const p=G.P[G.cur];const mine=isMine(p);$('#roll').disabled=busy||G.over||!mine;$('#roll').innerHTML=G.over?'🏁 Ende':busy?'…':mine?`🎲 ${esc(p.name)}: Würfeln!`:`⏳ ${esc(p.name)} ist dran`;$('#roll').style.background=COLS[p.col].c;}
function isMine(p){if(!p||p.bot)return false;if(online)return p.id===NET.myUid();return true;}
function resize(){DPR=Math.min(2,devicePixelRatio||1);const w=Math.min($('#boardWrap').clientWidth,700);SZ=w;cv.width=w*DPR;cv.height=w*DPR*GAME.aspect;cv.style.width=w+'px';cv.style.height=w*GAME.aspect+'px';GAME.layout(SZ,SZ*GAME.aspect);}
addEventListener('resize',()=>{if(G){cv.removeAttribute('data-fit-done');cv.style.maxHeight='';resize();}});
/* ---------- Würfel ---------- */
const DOTS={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]};
let DICE=null;
function drawDice(){if(!DICE)return;const n=DICE.v.length,s=SZ*.13,t=performance.now();const W=SZ,H=SZ*GAME.aspect;DICE.v.forEach((v,i)=>{const x=W/2+(i-(n-1)/2)*s*1.3,y=H/2;let val=v,rot=0;if(DICE.roll){val=1+Math.floor((t/60+i*3)%6);rot=Math.sin(t/50+i)*.6;}ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='#0006';ctx.beginPath();ctx.roundRect(-s/2+4,-s/2+6,s,s,s*.18);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(-s/2,-s/2,s,s,s*.18);ctx.fill();ctx.strokeStyle='#ccc';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#d6302b';for(const [dx,dy] of DOTS[val]){ctx.beginPath();ctx.arc(-s/2+dx*s,-s/2+dy*s,s*.09,0,6.28);ctx.fill();}ctx.restore();});}
async function rollDice(forced){const n=GAME.dice;DICE={v:new Array(n).fill(1),roll:true};for(let i=0;i<8;i++){tone(300+Math.random()*300,.03,0,'square',.05);await wait(70);}const v=forced||Array.from({length:n},()=>1+Math.floor(Math.random()*6));DICE={v,roll:false};tone(520,.06);await wait(450);return v;}
/* ---------- Bewegung ---------- */
let anim=null;// {p, from:{x,y}, to:{x,y}, t, dur, arc}
function tokenXY(p){if(anim&&anim.p===p){const k=Math.min(1,anim.t/anim.dur);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;return{x:anim.a.x+(anim.b.x-anim.a.x)*e,y:anim.a.y+(anim.b.y-anim.a.y)*e-Math.sin(k*Math.PI)*anim.h};}return slotXY(p);}
function slotXY(p){const c=GAME.cell(p.pos);const same=G.P.filter(q=>q.pos===p.pos&&!q.done);const i=same.indexOf(p),n=same.length;if(n<=1)return{x:c.x,y:c.y};const a=i/n*6.28,r=c.r*.42;return{x:c.x+Math.cos(a)*r,y:c.y+Math.sin(a)*r};}
function moveTo(p,to,o){o=o||{};return new Promise(res=>{const a=tokenXY(p);const old=p.pos;p.pos=to;const b=slotXY(p);p.pos=old;anim={p,a,b,t:0,dur:(o.dur||220)/(S.speed||1),h:o.h??SZ*.03,res:()=>{p.pos=to;anim=null;res();}};});}
async function walk(p,steps){const dir=steps>0?1:-1;for(let i=0;i<Math.abs(steps);i++){let np=p.pos+dir;if(np>GAME.N){/* zurückprallen */np=GAME.N-1;}await moveTo(p,np);tone(600+np*4,.03,0,'triangle',.05);}}
async function walkExact(p,d){const N=GAME.N;const target=p.pos+d;if(target<=N){for(let i=0;i<d;i++){await moveTo(p,p.pos+1);tone(600+p.pos*4,.03,0,'triangle',.05);}return;}
  const fwd=N-p.pos,back=target-N;for(let i=0;i<fwd;i++){await moveTo(p,p.pos+1);tone(600+p.pos*4,.03,0,'triangle',.05);}big('↩️ Zurückprallen!',`${back} Feld${back>1?'er':''} zurück`,1200);for(let i=0;i<back;i++){await moveTo(p,p.pos-1);tone(400,.03);}}
/* ---------- Effekte ---------- */
function fxBurst(x,y,e,n,sp){for(let i=0;i<(n||14);i++){const a=Math.random()*6.28,v=(sp||1)*(40+Math.random()*140);FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:1.2,e,sz:SZ*.035+Math.random()*SZ*.02,rot:Math.random()*6});}}
function big(a,b,ms){const el=$('#big3');el.innerHTML=a+(b?`<small>${b}</small>`:'');el.classList.remove('hidden');el.style.animation='none';void el.offsetWidth;el.style.animation='';clearTimeout(big.t);big.t=setTimeout(()=>el.classList.add('hidden'),(ms||1500)/(S.speed||1));}
function overlayAnim(kind,o){overlay={kind,t:0,dur:(o&&o.dur||1.6),o:o||{}};return wait((o&&o.dur||1.6)*1000);}
let lastT=0,rafId=0;
function loopStart(){cancelAnimationFrame(rafId);lastT=performance.now();const f=now=>{if(!G){return;}const dt=Math.min(.05,(now-lastT)/1000);lastT=now;if(anim){anim.t+=dt*1000;if(anim.t>=anim.dur){const r=anim.res;r();}}for(const p of FX){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt;p.l-=dt;p.rot+=dt*3;}FX=FX.filter(p=>p.l>0);if(overlay){overlay.t+=dt*(S.speed||1);if(overlay.t>=overlay.dur)overlay=null;}render(now/1000);rafId=requestAnimationFrame(f);};rafId=requestAnimationFrame(f);}
function render(t){const W=SZ,H=SZ*GAME.aspect;ctx.setTransform(DPR,0,0,DPR,0,0);GAME.drawBoard(ctx,W,H,t);
  // Spielfiguren
  const order=[...G.P].filter(p=>!p.done||p.pos===GAME.N).sort((a,b)=>tokenXY(a).y-tokenXY(b).y);for(const p of order){const {x,y}=tokenXY(p);const r=SZ*.026;const c=COLS[p.col].c;const act=G.P[G.cur]===p&&!G.over;
    ctx.fillStyle='#0006';ctx.beginPath();ctx.ellipse(x,y+r*1.1,r*1.05,r*.38,0,0,6.28);ctx.fill();if(act){ctx.strokeStyle=`rgba(255,255,255,${.5+Math.sin(t*6)*.4})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y+r*.4,r*1.6,0,6.28);ctx.stroke();}
    const g=ctx.createRadialGradient(x-r*.4,y-r*1.1,r*.2,x,y-r*.4,r*1.5);g.addColorStop(0,'#fff');g.addColorStop(.25,c);g.addColorStop(1,shade(c,-40));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-r,y+r);ctx.quadraticCurveTo(x-r*.9,y-r*.2,x-r*.45,y-r*.5);ctx.arc(x,y-r*1.05,r*.62,Math.PI*.8,Math.PI*.2);ctx.quadraticCurveTo(x+r*.9,y-r*.2,x+r,y+r);ctx.closePath();ctx.fill();ctx.strokeStyle='#0007';ctx.lineWidth=1.5;ctx.stroke();
    if(p.skip)drawE('💤',x+r,y-r*2,r*1.2);if(p.wait)drawE('⏳',x+r,y-r*2,r*1.1);}
  for(const p of FX){ctx.globalAlpha=Math.max(0,Math.min(1,p.l));drawE(p.e,p.x,p.y,p.sz,p.rot);}ctx.globalAlpha=1;
  if(overlay)GAME.drawOverlay(ctx,overlay,W,H,t);
  drawDice();}
function shade(h,a){const n=parseInt(h.slice(1),16);const r=Math.max(0,Math.min(255,(n>>16)+a)),g=Math.max(0,Math.min(255,((n>>8)&255)+a)),b=Math.max(0,Math.min(255,(n&255)+a));return`rgb(${r},${g},${b})`;}
/* ---------- Zug ---------- */
async function turn(forced){if(busy||!G||G.over)return;const p=G.P[G.cur];busy=true;drawPanel();
  if(p.skip>0){p.skip--;say(`💤 ${esc(p.name)} setzt diese Runde aus.`);big('💤 Aussetzen',esc(p.name),1200);await wait(1300);busy=false;return next(false);}
  if(p.wait){say(`⏳ ${esc(p.name)} muss warten, bis jemand anderes kommt.`);await wait(1100);busy=false;return next(false);}
  const v=await rollDice(forced);if(online&&isMine(p))NET.emit({k:'r',v,by:p.id,n:G.rolls=(G.rolls||0)+1});
  const sum=v.reduce((a,b)=>a+b,0);say(`🎲 ${esc(p.name)} würfelt ${v.join(' + ')}${v.length>1?' = '+sum:''}`);
  const again=await GAME.onRoll(p,v,sum);DICE=null;
  if(p.pos===GAME.N&&!p.done){p.done=true;G.places++;p.place=G.places;confetti();sWin();big(G.places===1?'🏆 '+esc(p.name)+' gewinnt!':`🏁 ${esc(p.name)} ist im Ziel!`,G.places===1?'Hurra!':`Platz ${G.places}`,2200);GAME.finishFx&&GAME.finishFx();await wait(2200);
    G.P.filter(q=>!q.done).sort((a,b)=>b.pos-a.pos).forEach(q=>{G.places++;q.place=G.places;});return gameOver();}
  busy=false;next(again&&!p.done);}
function next(again){if(!G||G.over)return;if(!again){let n=G.cur;do{n=(n+1)%G.P.length;}while(G.P[n].done);G.cur=n;}drawPanel();nextTurnCheck();}
function nextTurnCheck(){if(!G||G.over)return;const p=G.P[G.cur];drawPanel();if(p.bot&&(!online||NET.isHost()))setTimeout(()=>turn(),900/(S.speed||1));else if(p.skip>0||p.wait){setTimeout(()=>turn(),700);}}
$('#roll').onclick=()=>{const p=G&&G.P[G.cur];if(isMine(p))turn();};
cv.addEventListener('click',()=>{const p=G&&G.P[G.cur];if(isMine(p)&&!busy)turn();});
function gameOver(){G.over=true;busy=false;drawPanel();const humans=G.P.filter(p=>!p.bot);const winner=G.P.find(p=>p.place===1);S.games++;if(winner&&!winner.bot&&(!online||winner.id===NET.myUid())){S.wins++;KIT.win();}save();
  modal(`<h2>🏆 ${esc(winner.name)} gewinnt!</h2>${[...G.P].sort((a,b)=>(a.place||9)-(b.place||9)).map(p=>`<div class="pp" style="--c:${COLS[p.col].c}"><span class="dot" style="background:${COLS[p.col].c}"></span><b>${['🥇','🥈','🥉','🏅'][(p.place||4)-1]} ${esc(p.name)}</b></div>`).join('')}<div class="row"><button data-v="m">🏠 Menü</button>${online?(NET.isHost()?'<button class="primary" data-v="again">🔄 Nochmal</button>':''):'<button class="primary" data-v="a">🔄 Nochmal</button>'}</div>`,null,false).then(async v=>{if(v==='a')localStart();else if(v==='again'){await NET.clearData();NET.again();}else{if(online){online=false;NET.leave();}G=null;$('#playScr').classList.add('hidden');$('#setupScr').classList.remove('hidden');}});}
/* ---------- Tempo ---------- */
$('#spd').onclick=()=>{S.speed=S.speed===1?2:S.speed===2?.6:1;save();$('#spd').textContent=S.speed===1?'🐢🐇 Normal':S.speed===2?'🐇 Schnell':'🐢 Langsam';};$('#spd').textContent=S.speed===1?'🐢🐇 Normal':S.speed===2?'🐇 Schnell':'🐢 Langsam';
/* ---------- Online ---------- */
function onlineGo(){oWait=false;online=true;const ps=NET.players();start(ps.map((p,i)=>({id:p.uid,col:i%4,name:p.name,bot:false})));
  G.pump=setInterval(()=>{if(!G||!online){clearInterval(G&&G.pump);return;}NET.evPump(ev=>{if(ev.k==='r'&&ev.by!==NET.myUid()){const w=()=>{if(!G)return;if(busy){setTimeout(w,150);return;}if(G.P[G.cur].id===ev.by)turn(Array.isArray(ev.v)?ev.v:Object.values(ev.v));};w();}});},150);}
if(window.NET&&NET.supported()){NET.coop({title:GAME.title,label:'Online mit Freunden',note:'2 bis 4 Spieler – jeder würfelt auf seinem eigenen Gerät.',min:2,max:4,
  start(){NET.evReset();onlineGo();},onData(){},stop(){if(online){online=false;G=null;$('#playScr').classList.add('hidden');$('#setupScr').classList.remove('hidden');}}});}
drawSetup();GAME.preview&&GAME.preview();addEventListener('resize',()=>{if(!G&&GAME.preview)GAME.preview();});
