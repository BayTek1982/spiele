/* ===== Arcade-Baukasten: Canvas, Knöpfe, Schleife, Rekorde, Online-Wettkampf ===== */
const ARC=(()=>{
const A={k:{},kp:{},W:400,H:700,SC:1,OX:0,OY:0,DPR:1,paused:false,online:false,ptr:new Map(),t:0,bigT:0,bigA:'',bigB:''};
let cv,ctx,raf=0,last=0,cfg=null,netT=0,resT=0;
const st=document.createElement('style');st.textContent=`body.ingame{overflow:hidden;overscroll-behavior:none}body.ingame #app{max-width:none;padding:0}
body.ingame #app>header,body.ingame #app>.back,body.ingame #app>.idea,body.ingame #menuScr,body.ingame #raceBtn{display:none!important}
#gameScr{position:fixed;inset:0;background:#000;touch-action:none;user-select:none;-webkit-user-select:none}#gameScr canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.ahb{position:absolute;top:6px;z-index:7;width:38px;height:38px;border-radius:11px;border:1px solid #ffffff33;background:#0b1018c0;color:#fff;font-size:16px;font-weight:900;padding:0}
.actl{position:absolute;z-index:6;border-radius:50%;background:#ffffff1a;border:2px solid #ffffff60;color:#fff;font-size:28px;font-weight:900;padding:0;touch-action:none;display:flex;align-items:center;justify-content:center;flex-direction:column;line-height:1;-webkit-touch-callout:none}
.actl small{font-size:11px;margin-top:3px}.actl.on{background:#ffffff55;border-color:#fff}.actl.big{background:color-mix(in srgb,var(--acc) 55%,transparent);border-color:var(--acc)}.actl.big.on{background:var(--acc)}
.idea{margin:-6px 2px 14px;font-size:14px;color:var(--mut)}.idea b{color:var(--acc)}`;document.head.appendChild(st);
/* Knopf-Layouts: lr = ◀ ▶ + Aktion; dpad = Steuerkreuz + Aktion */
function layout(kind,act){const L=[];if(kind==='lr'||kind==='lr2'){L.push({id:'l',t:'◀',side:'l',x:12,y:12,s:80,keys:['ArrowLeft','a']},{id:'r',t:'▶',side:'l',x:104,y:12,s:80,keys:['ArrowRight','d']});}
  if(kind==='dpad'){L.push({id:'u',t:'▲',side:'l',x:70,y:128,s:64,keys:['ArrowUp','w']},{id:'l',t:'◀',side:'l',x:8,y:68,s:64,keys:['ArrowLeft','a']},{id:'r',t:'▶',side:'l',x:132,y:68,s:64,keys:['ArrowRight','d']},{id:'d',t:'▼',side:'l',x:70,y:8,s:64,keys:['ArrowDown','s']});}
  (act||[]).forEach((a,i)=>L.push({id:a.id,t:a.t,sub:a.sub,side:'r',x:a.x??12,y:a.y??(12+i*104),s:a.s||96,big:a.big!==false,keys:a.keys||[]}));return L;}
A.setup=function(c){cfg=c;A.W=c.W||400;A.H=c.H||700;const gs=$('#gameScr');gs.innerHTML='<canvas></canvas><button class="ahb" id="aPause" style="right:52px">II</button><button class="ahb" id="aMenu" style="right:8px">🏠</button>';cv=gs.querySelector('canvas');ctx=cv.getContext('2d');A.ctx=ctx;
  A.btns=layout(c.ctl||'none',c.act);A.res=c.ctl==='dpad'?200:c.ctl&&c.ctl!=='none'?112:0;A.sideNeed=c.ctl==='dpad'?205:120;
  for(const b of A.btns){const e=document.createElement('button');e.className='actl'+(b.big?' big':'');e.innerHTML=b.t+(b.sub?`<small>${b.sub}</small>`:'');e.style.width=e.style.height=b.s+'px';e.style[b.side==='l'?'left':'right']=b.x+'px';e.style.bottom=`calc(${b.y}px + env(safe-area-inset-bottom))`;if(b.s<80)e.style.fontSize='24px';gs.appendChild(e);
    const on=ev=>{ev.preventDefault();ev.stopPropagation();if(!A.k[b.id])A.kp[b.id]=true;A.k[b.id]=1;e.classList.add('on');try{e.setPointerCapture(ev.pointerId);}catch(_){}};const off=()=>{A.k[b.id]=0;e.classList.remove('on');};
    e.addEventListener('pointerdown',on);e.addEventListener('pointerup',off);e.addEventListener('pointercancel',off);e.addEventListener('lostpointercapture',off);e.addEventListener('contextmenu',ev=>ev.preventDefault());}
  const lp=ev=>[(ev.clientX-A.OX)/A.SC,(ev.clientY-A.OY)/A.SC];
  cv.addEventListener('pointerdown',ev=>{ev.preventDefault();const [x,y]=lp(ev);A.ptr.set(ev.pointerId,{x,y,sx:x,sy:y,t:performance.now()});try{cv.setPointerCapture(ev.pointerId);}catch(_){}if(cfg.down&&!A.paused)cfg.down(x,y,ev.pointerId);});
  cv.addEventListener('pointermove',ev=>{const p=A.ptr.get(ev.pointerId);if(!p)return;const [x,y]=lp(ev);p.x=x;p.y=y;if(cfg.move&&!A.paused)cfg.move(x,y,ev.pointerId);});
  const up=ev=>{const p=A.ptr.get(ev.pointerId);if(!p)return;A.ptr.delete(ev.pointerId);if(cfg.up&&!A.paused)cfg.up(p.x,p.y,ev.pointerId,p);};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#aPause').onclick=()=>{if(A.online){A.big('Online gibt es keine Pause 😉','',1200);return;}A.paused=!A.paused;$('#aPause').textContent=A.paused?'▶':'II';};
  $('#aMenu').onclick=async()=>{const wp=A.paused;A.paused=true;if(!(await confirmBox('Spiel verlassen?','Verlassen','Weiterspielen'))){A.paused=wp&&!A.online;return;}if(A.online){NET.leave();A.online=false;}A.exit();cfg.menu&&cfg.menu();};
  addEventListener('resize',resize);};
const KM=()=>{const m={};for(const b of A.btns||[])for(const k of b.keys)m[k]=b.id;return m;};
addEventListener('keydown',e=>{if(!cv||!document.body.classList.contains('ingame'))return;const id=KM()[e.key]||KM()[e.key.toLowerCase()];if(id){e.preventDefault();if(!A.k[id])A.kp[id]=true;A.k[id]=1;}if(cfg&&cfg.key)cfg.key(e.key);});
addEventListener('keyup',e=>{const id=KM()[e.key]||KM()[e.key.toLowerCase()];if(id)A.k[id]=0;});
function resize(){if(!cv)return;A.DPR=Math.min(2,devicePixelRatio||1);const VW=innerWidth,VH=innerHeight;A.VW=VW;A.VH=VH;cv.width=VW*A.DPR;cv.height=VH*A.DPR;let sc=Math.min(VW/A.W,VH/A.H);const side=(VW-A.W*sc)/2;const res=side>=A.sideNeed?0:A.res;sc=Math.min(VW/A.W,(VH-res-(res?4:0))/A.H);A.SC=sc;A.OX=(VW-A.W*sc)/2;A.OY=Math.max(0,(VH-res-A.H*sc)/2);}
A.start=function(){document.body.classList.add('ingame');$('#menuScr').classList.add('hidden');$('#gameScr').classList.remove('hidden');A.k={};A.kp={};A.ptr.clear();A.paused=false;$('#aPause').textContent='II';A.t=0;A.bigT=0;A.ended=false;resize();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);};
A.exit=function(){cancelAnimationFrame(raf);raf=0;document.body.classList.remove('ingame');$('#gameScr').classList.add('hidden');$('#menuScr').classList.remove('hidden');};
function loop(now){raf=requestAnimationFrame(loop);const dt=Math.min(.033,(now-last)/1000);last=now;
  if(!A.paused){A.t+=dt;cfg.update(dt);A.kp={};if(A.online&&cfg.score){netT-=dt;if(netT<=0){netT=.3;NET.live({s:cfg.score(),o:A.ended?1:0});}}}
  const c=ctx;c.setTransform(A.DPR,0,0,A.DPR,0,0);c.fillStyle=cfg.bg||'#000';c.fillRect(0,0,A.VW,A.VH);
  c.setTransform(A.DPR*A.SC,0,0,A.DPR*A.SC,A.DPR*A.OX,A.DPR*A.OY);c.save();c.beginPath();c.rect(0,0,A.W,A.H);c.clip();cfg.draw(c,dt);c.restore();
  c.strokeStyle='#ffffff25';c.lineWidth=2/A.SC;c.strokeRect(0,0,A.W,A.H);
  if(A.online){const L=NET.others().map(o=>`${o.name}: ${o.s||0}${o.o?' ✅':''}`).join('   ');if(L){c.font='800 12px Nunito,sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#ffffffb0';c.fillText(L,A.W/2,A.H-6);}}
  if(A.bigT>0){A.bigT-=dt;c.globalAlpha=Math.min(1,A.bigT*2);c.textAlign='center';c.textBaseline='alphabetic';c.font='900 30px Nunito,sans-serif';c.lineWidth=5;c.strokeStyle='#000a';c.strokeText(A.bigA,A.W/2,A.H*.42);c.fillStyle='#fff';c.fillText(A.bigA,A.W/2,A.H*.42);if(A.bigB){c.font='800 16px Nunito,sans-serif';c.strokeText(A.bigB,A.W/2,A.H*.42+30);c.fillText(A.bigB,A.W/2,A.H*.42+30);}c.globalAlpha=1;}
  if(A.paused){c.fillStyle='#000a';c.fillRect(0,0,A.W,A.H);c.fillStyle='#fff';c.font='900 32px Nunito,sans-serif';c.textAlign='center';c.fillText('⏸ Pause',A.W/2,A.H/2);}}
A.big=(a,b,ms)=>{A.bigA=a;A.bigB=b||'';A.bigT=(ms||2000)/1000;};
A.rng=s=>{s=(s>>>0)||1;return()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};};
A.text=(c,t,x,y,size,col,al)=>{c.font=`900 ${size||16}px Nunito,sans-serif`;c.textAlign=al||'left';c.textBaseline='alphabetic';c.fillStyle=col||'#fff';c.fillText(t,x,y);};
A.emoji=(c,e,x,y,size)=>{c.font=`${size}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText(e,x,y);};
/* Spielende: Solo mit Rekord, online mit Rangliste */
A.over=function(o){if(A.ended)return;A.ended=true;
  if(A.online){NET.live({s:o.score,o:1});A.big('⏱ Fertig!','Warte auf die anderen …',60000);const t0=Date.now();const tick=()=>{if(!A.online)return;const ot=NET.others();if((ot.length>=NET.players().length-1&&ot.every(x=>x.o))||Date.now()-t0>90000){A.bigT=0;const L=[{n:'Du',s:o.score},...ot.map(x=>({n:x.name,s:x.s||0}))].sort((a,b)=>b.s-a.s);if(L[0].n==='Du'){sWin();confetti();}else sLose();
      modal(`<div class="big">🏆</div><h2 style="text-align:center">Ergebnis</h2>${L.map((r,i)=>`<p style="text-align:center;font-weight:800">${['🥇','🥈','🥉'][i]||(i+1)+'.'} ${esc(r.n)} – ${r.s}</p>`).join('')}<div class="row">${NET.isHost()?'<button class="primary" data-v="again">🔄 Nochmal</button>':''}<button data-v="leave">Verlassen</button></div>`,null,false).then(async v=>{if(v==='again'){await NET.clearData();NET.again();}else{NET.leave();A.online=false;A.exit();cfg.menu&&cfg.menu();}});return;}setTimeout(tick,500);};tick();return;}
  const R=KIT.get(o.rec,0);const rec=o.score>R&&o.score>0;if(rec)KIT.set(o.rec,o.score);if(o.win||rec){sWin();confetti();}else sLose();
  setTimeout(()=>modal(`<div class="big">${o.emoji||(rec?'🏆':'💥')}</div><h2 style="text-align:center">${o.title||'Game Over'}</h2><p style="text-align:center">${o.text||''}<br><b>${o.score} Punkte</b>${rec?'<br>🏆 Neuer Rekord!':`<br><small>Rekord: ${Math.max(R,o.score)}</small>`}</p><div class="row"><button data-v="menu">Menü</button><button class="primary" data-v="again">🔄 Nochmal</button></div>`,null,false).then(v=>{if(v==='again')o.again();else{A.exit();cfg.menu&&cfg.menu();}}),600);};
A.duel=function(o){if(!(window.NET&&NET.supported()))return;NET.coop({title:o.title,label:o.label||'Online-Wettkampf',note:o.note,min:2,max:o.max||8,start(){NET.evReset();A.online=true;A.ended=false;NET.live({s:0,o:0});o.start(NET.seed());},onData(){},stop(){if(A.online){A.online=false;A.exit();cfg&&cfg.menu&&cfg.menu();}}});};
return A;})();
