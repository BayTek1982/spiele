const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const KIT={get(k,d){try{const r=localStorage.getItem('bs-'+k);if(r!=null&&KIT._cloudSeen)KIT._cloudSeen(k);const v=JSON.parse(r);return v??d;}catch(e){return d;}},set(k,v){if(KIT._frozen)return;let ch=true;try{const j=JSON.stringify(v);ch=localStorage.getItem('bs-'+k)!==j;localStorage.setItem('bs-'+k,j);}catch(e){}if(ch&&KIT._cloudTouch)KIT._cloudTouch(k);if(!KIT.noAuto&&/(^|-)(rec|best|hi)(-|$)/.test(k)){const n=typeof v==='number'?v:(v&&typeof v==='object'&&typeof v.s==='number')?v.s:null;if(n!=null&&n>0)KIT.hs(n);}}};
/* ---------- PC: alles etwas größer zeigen (Handy bleibt gleich) ---------- */
(function(){function pz(){let z=Math.min(1.6,innerWidth/1000,innerHeight/780);z=z<1.1?1:Math.round(z*20)/20;if(KIT.noZoom)z=1;KIT.z=z;document.documentElement.style.setProperty('--pcz',z);}pz();addEventListener('resize',pz);KIT.zoomRefresh=pz;})();
KIT.gid=()=>(location.pathname.split('/').filter(Boolean)[0]||'start').toLowerCase();
/* Highscores: lokal speichern und (wenn angemeldet) in die Online-Bestenliste schreiben */
KIT.hsAll=()=>{try{return JSON.parse(localStorage.getItem('bs-hs'))||{};}catch(e){return {};}};
KIT._up=function(id,r){try{const O=window.ONLINE;if(!O||!O.me||!O.B||!(r.s>0))return;const low=!!r.low;O.B.get('scores/'+id+'/'+O.me.uid).then(old=>{const unitChg=old&&(old.u||'')!==(r.u||'');if(!old||unitChg||old.n!==O.me.name||(low?r.s<old.s:r.s>old.s)){const s=old&&!unitChg&&!(low?r.s<old.s:r.s>old.s)?old.s:r.s;O.B.set('scores/'+id+'/'+O.me.uid,{n:O.me.name,a:O.me.av||'🦊',s,t:Date.now(),l:low?1:0,u:r.u||''});}}).catch(()=>{});}catch(e){}};
KIT.sync=function(){const all=KIT.hsAll();for(const id in all)KIT._up(id,all[id]);};
KIT.hs=function(score,o){o=o||{};score=Math.round(score);if(!(score>0))return false;const id=KIT.gid();const all=KIT.hsAll();const cur=all[id];const better=!cur||(o.low?score<cur.s:score>cur.s);
  if(better){all[id]={s:score,t:Date.now(),low:o.low?1:0,u:o.unit||(cur&&cur.u)||''};try{localStorage.setItem('bs-hs',JSON.stringify(all));}catch(e){}}
  const go=()=>{const O=window.ONLINE;if(!O||!O.available)return;if(O.me){KIT._tm=KIT._tm||{};clearTimeout(KIT._tm[id]);KIT._tm[id]=setTimeout(()=>KIT._up(id,KIT.hsAll()[id]),3000);}else if(better)KIT.nudge(score,all[id].u);};
  if(window.ONLINE&&ONLINE.ready&&ONLINE.ready.then)ONLINE.ready.then(go);else setTimeout(()=>{if(window.ONLINE&&ONLINE.ready)ONLINE.ready.then(go);},1500);return better;};
KIT.fixHs=function(){const a=KIT.hsAll(),id=KIT.gid();if(a[id]&&!a[id].u){delete a[id];try{localStorage.setItem('bs-hs',JSON.stringify(a));}catch(e){}}};
/* Siege zählen (für Brett- und Knobelspiele) */
KIT.win=function(n,u){const k='wins-'+KIT.gid();const v=(KIT.get(k,0)||0)+(n||1);try{localStorage.setItem('bs-'+k,JSON.stringify(v));}catch(e){}KIT.hs(v,{unit:u||'Siege'});return v;};
/* Hinweis: Rekord, aber nicht angemeldet */
KIT.nudge=function(score,u){try{const k='bs-nudge-'+KIT.gid();if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,1);}catch(e){}const d=document.createElement('div');d.className='hsnudge';d.innerHTML=`<span>🏆 Neuer Rekord: <b>${score.toLocaleString('de-DE')}${u?' '+u:''}</b>! Melde dich an, dann stehst du in der Online-Bestenliste.</span><button data-a="1">🔑 Anmelden</button><button data-x="1">✕</button>`;document.body.appendChild(d);const rm=()=>d.remove();d.querySelector('[data-x]').onclick=rm;d.querySelector('[data-a]').onclick=()=>{rm();window.ONLINE&&ONLINE.openPanel&&ONLINE.openPanel('login','Melde dich an oder erstelle ein Konto – dann werden deine Rekorde automatisch in die Bestenliste eingetragen.');};setTimeout(rm,12000);};
/* Bestenliste dieses Spiels anzeigen */
KIT.board=async function(id){id=id||KIT.gid();const O=window.ONLINE;const mine=KIT.hsAll()[id];const fmt=r=>Number(r.s).toLocaleString('de-DE')+(r.u?' '+r.u:'');const fmt2=r=>Number(r.s).toLocaleString('de-DE')+(r.u?'<small>'+esc(r.u)+'</small>':'');
  const box=modal(`<h2>🏆 Bestenliste</h2><div id="kbList"><p class="note">Lade …</p></div><div class="row"><button onclick="location.href='/bestenliste/?spiel=${id}'">🏆 Alle Spiele</button><button class="primary" data-v="1">Schließen</button></div>`);
  const el=document.getElementById('kbList');if(!O||!O.available){el.innerHTML='<p class="note">Online ist gerade nicht erreichbar.</p>';return box;}await O.ready;let rows=[];try{const d=await O.B.get('scores/'+id)||{};rows=Object.entries(d).map(([uid,r])=>({uid,...r}));}catch(e){}
  const low=rows.length?rows[0].l==1:(mine&&mine.low);rows.sort((a,b)=>low?a.s-b.s:b.s-a.s);const me=O.me&&O.me.uid;const medal=i=>['🥇','🥈','🥉'][i]||(i+1)+'.';
  let h=rows.length?`<div class="kbl">${rows.slice(0,30).map((r,i)=>`<div class="kbr ${r.uid===me?'me':''}" data-prof="${r.uid}" style="cursor:pointer"><b>${medal(i)}</b><span>${r.a||'🙂'}</span><span class="kn">${esc(r.n||'?')}${r.uid===me?' (du)':''}</span><b class="ks">${fmt2(r)}</b></div>`).join('')}</div>`:'<p class="note">Noch niemand eingetragen – sei der Erste! 🚀</p>';
  const myPos=rows.findIndex(r=>r.uid===me);if(myPos>=30)h+=`<p class="note">Dein Platz: ${myPos+1}.</p>`;
  h+=`<p class="note">Dein Rekord auf diesem Gerät: <b>${mine?fmt(mine):'noch keiner'}</b>${O.me?'':' · <a href="#" id="kbLog">🔑 Anmelden</a>, damit du online eingetragen wirst.'}</p>`;el.innerHTML=h;const lg=document.getElementById('kbLog');if(lg)lg.onclick=e=>{e.preventDefault();document.querySelectorAll('#modal [data-v]').forEach(b=>b.click());O.openPanel('login','Melde dich an – dann werden deine Rekorde automatisch eingetragen.');};return box;};
(function(){const css=document.createElement('style');css.textContent='.hsnudge{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:90;background:#0b1018f2;color:#fff;border:1px solid #e8b04b;border-radius:14px;padding:8px 10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end;width:min(440px,94vw);box-sizing:border-box;}.hsnudge span{flex:1 1 100%}.hsnudge{font-size:13.5px;box-shadow:0 8px 24px #0008}.hsnudge button{padding:6px 9px;font-size:13px;border-radius:10px;flex:0 0 auto}.kbl{max-height:52vh;overflow:auto;display:grid;gap:4px;margin:6px 0}.kbr{display:flex;gap:8px;align-items:center;padding:7px 9px;border-radius:11px;background:var(--card2);border:1px solid var(--line)}.kbr.me{border-color:var(--acc);box-shadow:0 0 0 1px var(--acc) inset}.kbr .kn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kbr .ks{font-family:"JetBrains Mono",monospace;text-align:right;font-size:14px;line-height:1.1}.kbr .ks small{display:block;font-size:10px;opacity:.7;font-family:Nunito,sans-serif}';document.head.appendChild(css);
  const add=()=>{const hb=document.querySelector('header .hbtns');if(!hb||document.getElementById('btnBoard'))return;const b=document.createElement('button');b.className='ib';b.id='btnBoard';b.title='Bestenliste';b.textContent='🏆';b.onclick=()=>KIT.board();hb.insertBefore(b,document.getElementById('btnHelp'));};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
  const hook=()=>{const O=window.ONLINE;if(!O||!O.on||O._kitHook)return;O._kitHook=1;let last=null;O.on('change',()=>{if(O.me&&O.me.uid!==last){last=O.me.uid;KIT.sync();}});if(O.ready)O.ready.then(()=>{if(O.me&&O.me.uid!==last){last=O.me.uid;KIT.sync();}});};
  addEventListener('load',hook);setTimeout(hook,2000);})();
/* ---------- Eigene Level veröffentlichen und Level von anderen holen (scores/<art>/<uid>: {n,a,s,t,l:{id:{n,c,t}}}) ---------- */
KIT.lv={max:8,
  async pub(kind,id,name,code){const O=window.ONLINE;if(!O||!O.available){infoBox('<p>Online ist gerade nicht erreichbar.</p>');return false;}await O.ready;if(!O.me){O.openPanel('login','Melde dich an – dann können andere deine Level spielen.');return false;}
    if(code.length>12000){infoBox('<p>Das ist leider zu groß zum Veröffentlichen.</p>');return false;}
    try{const p='scores/'+kind+'/'+O.me.uid,cur=await O.B.get(p)||{},l=cur.l||{};l[id]={n:String(name||'Level').slice(0,30),c:code,t:Date.now()};Object.keys(l).sort((a,b)=>l[b].t-l[a].t).slice(KIT.lv.max).forEach(k=>delete l[k]);
      await O.B.set(p,{n:O.me.name,a:O.me.av||'🦊',s:Object.keys(l).length,t:Date.now(),l});return true;}catch(e){infoBox('<p>Das hat leider nicht geklappt. Bitte versuche es später noch einmal.</p>');return false;}},
  async unpub(kind,id){const O=window.ONLINE;if(!O||!O.available||!O.me)return false;try{const p='scores/'+kind+'/'+O.me.uid,cur=await O.B.get(p);if(!cur||!cur.l||!cur.l[id])return true;delete cur.l[id];const n=Object.keys(cur.l).length;if(n)await O.B.set(p,{...cur,s:n,t:Date.now()});else await O.B.remove(p);return true;}catch(e){return false;}},
  async list(kind){const O=window.ONLINE;if(!O||!O.available)return null;await O.ready;try{const d=await O.B.get('scores/'+kind)||{},out=[];for(const [uid,r] of Object.entries(d))for(const [id,v] of Object.entries((r&&r.l)||{}))if(v&&v.c)out.push({uid,id,by:r.n||'?',av:r.a||'🙂',n:v.n||'Level',c:v.c,t:v.t||0});return out.sort((a,b)=>b.t-a.t);}catch(e){return null;}},
  browse(kind,title,cb){return modal(`<h2>${title}</h2><div id="lvG"><p class="note">Lade …</p></div><div class="row"><button class="primary" data-v="x">Schließen</button></div>`,(box,close)=>{KIT.lv.list(kind).then(L=>{const el=box.querySelector('#lvG');if(!el)return;if(!L){el.innerHTML='<p class="note">Online ist gerade nicht erreichbar.</p>';return;}if(!L.length){el.innerHTML='<p class="note">Noch hat niemand etwas veröffentlicht – sei der Erste! 🚀</p>';return;}
      const me=window.ONLINE&&ONLINE.me&&ONLINE.me.uid;el.innerHTML='<div class="kbl">'+L.slice(0,80).map((x,i)=>`<div class="kbr"><span>${esc(x.av)}</span><span class="kn"><b>${esc(x.n)}</b><br><small style="opacity:.75">von ${esc(x.by)}${x.uid===me?' (du)':''}</small></span><button class="small" data-g="${i}" data-a="play" title="Spielen">▶</button><button class="small" data-g="${i}" data-a="save" title="Bei mir speichern">➕</button></div>`).join('')+'</div><p class="note">▶ spielen · ➕ bei mir speichern</p>';
      el.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const it=L[+b.dataset.g];if(b.dataset.a==='play')close('x');else{b.textContent='✅';b.disabled=true;}cb(it,b.dataset.a);};});});}};
/* ---------- Spielstand im Konto sichern (users/<uid>/saves/<spiel>: {t,dev,d}) – so geht es auf Handy und PC gleich weiter ----------
   Schlüssel werden automatisch gemerkt (KIT.get/KIT.set). Regeln beim Öffnen eines Spiels:
   kein Stand im Konto → hochladen · gleicher Stand → Änderungen hochladen · neuerer Stand im Konto und hier nichts Eigenes/nichts geändert → laden · beides geändert → fragen. */
(function(){const GLOB=/^(theme|sound|music|season|help-seen-|cloud|keys-|dev$|hs$|fav$|recent$|played$|days$|night$|early$|badges$|hub$|daily$|open$|mock|nudge|wins-|turnier)/;
  const cid=()=>KIT.cloudAs||KIT.gid(),lsG=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d;}catch(e){return d;}},lsS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
  let DEV=lsG('bs-dev',null);if(!DEV){DEV=Math.random().toString(36).slice(2,12);lsS('bs-dev',DEV);}
  let keys=null,dirty=false,pre=false,ready=false,had=false,busy=false,lastUp=0,tm=0,asked=false;
  const skip=k=>GLOB.test(k)||(KIT.cloudSkip||[]).includes(k),reg=()=>keys||(keys=lsG('bs-keys-'+cid(),[])),st=()=>lsG('bs-cloud-'+cid(),{u:'',t:0,d:0}),raw=k=>k[0]==='!'?k.slice(1):'bs-'+k;
  const add=k=>{const r=reg();if(!r.includes(k)){r.push(k);lsS('bs-keys-'+cid(),r);}};
  const plan=()=>{if(!tm)tm=setTimeout(()=>{tm=0;sync();},Math.max(20000,120000-(Date.now()-lastUp)));};
  /* ein gespeicherter Wert wurde gelesen: Auf diesem Gerät gab es schon einen Spielstand */
  KIT._cloudSeen=function(k){try{if(KIT.noCloud||skip(k))return;add(k);if(!pre&&!dirty)had=true;}catch(e){}};
  KIT.cloudHas=function(list){try{for(const k of list)if(localStorage.getItem(raw(k))!=null){add(k);had=true;}}catch(e){}};
  KIT._cloudTouch=function(k){try{if(KIT.noCloud||KIT._frozen||skip(k))return;add(k);if(!ready){pre=true;return;}if(!dirty){dirty=true;const s=st();if(!s.d){s.d=1;lsS('bs-cloud-'+cid(),s);}}plan();}catch(e){}};
  function blob(){const o={};let n=0;for(const k of reg()){const v=localStorage.getItem(raw(k));if(v!=null){o[k]=v;n+=v.length;}}return n?{o,n}:null;}
  function note(html,btns,ms){document.querySelectorAll('.cloudbar').forEach(e=>e.remove());const d=document.createElement('div');d.className='hsnudge cloudbar';d.innerHTML=`<span>${html}</span>`+(btns||[]).map((b,i)=>`<button data-i="${i}">${b[0]}</button>`).join('');document.body.appendChild(d);d.querySelectorAll('button').forEach(b=>b.onclick=()=>{d.remove();const f=btns[+b.dataset.i][1];if(f)f();});if(ms)setTimeout(()=>d.remove(),ms);return d;}
  async function push(O,p,keep){const b=blob();if(!b||b.n>900000)return;if(keep)try{const old=await O.B.get(p);if(old&&old.d)await O.B.set(p+'~alt',old);}catch(e){}
    const t=Date.now();await O.B.set(p,{t,dev:DEV,d:JSON.stringify(b.o)});lsS('bs-cloud-'+cid(),{u:O.me.uid,t,d:0});dirty=false;pre=false;lastUp=t;}
  async function pull(O,p,ct){const o=JSON.parse(await O.B.get(p+'/d')||'{}');const ks=Object.keys(o);if(!ks.length)return;KIT._frozen=true;try{const b=blob();if(b&&b.n<400000)lsS('bs-cloudbak-'+cid(),b.o);}catch(e){}
    for(const k of ks)try{localStorage.setItem(raw(k),o[k]);}catch(e){}lsS('bs-keys-'+cid(),[...new Set([...reg(),...ks])]);lsS('bs-cloud-'+cid(),{u:O.me.uid,t:ct,d:0});try{sessionStorage.setItem('bs-cloudmsg','1');}catch(e){}location.reload();}
  async function sync(){const O=window.ONLINE;if(busy||KIT.noCloud||KIT._frozen||!O||!O.available||!O.B||!O.me)return;busy=true;
    try{const p='users/'+O.me.uid+'/saves/'+cid(),s=st(),mine=s.u===O.me.uid,ct=(await O.B.get(p+'/t'))||0,local=blob(),changed=dirty||!!s.d;
      if(!ct){if(local)await push(O,p);}
      else if(mine&&ct===s.t){if(changed||pre)await push(O,p);}
      else if(window.NET&&NET.roomId){/* mitten im Online-Spiel nichts austauschen */}
      else if(!local||(!had&&!s.u&&!changed)||(mine&&!changed))await pull(O,p,ct);
      else if(!asked){asked=true;const when=new Date(ct).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
        note(`☁️ In deinem Konto liegt ein anderer Spielstand von diesem Spiel (gespeichert am ${when} Uhr). Welchen möchtest du behalten?`,[['☁️ Den aus dem Konto',()=>{busy=true;pull(O,p,ct).catch(()=>{busy=false;});}],['📱 Den von diesem Gerät',()=>{busy=true;push(O,p,true).catch(()=>{}).then(()=>{busy=false;});}]]);}
    }catch(e){}busy=false;if(!ready){ready=true;if(pre&&!KIT._frozen){dirty=true;plan();}}}
  KIT.cloudSync=sync;setTimeout(()=>{if(!ready){ready=true;}},9000);
  try{if(sessionStorage.getItem('bs-cloudmsg')){sessionStorage.removeItem('bs-cloudmsg');setTimeout(()=>note('☁️ Dein Spielstand aus dem Konto wurde geladen.',[['OK']],6000),600);}}catch(e){}
  const hook=()=>{const O=window.ONLINE;if(!O||!O.ready||!O.ready.then||O._cloudHook)return;O._cloudHook=1;let last=null;const go=()=>{if(O.me&&O.me.uid!==last){last=O.me.uid;asked=false;sync();}else if(!O.me)last=null;};O.ready.then(go);if(O.on)O.on('change',go);};
  addEventListener('load',hook);setTimeout(hook,2500);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&dirty)sync();});})();
try{const id=KIT.gid();const P=JSON.parse(localStorage.getItem('bs-played'))||{};P[id]=(P[id]||0)+1;localStorage.setItem('bs-played',JSON.stringify(P));const d=new Date(),ds=d.toISOString().slice(0,10);const D=JSON.parse(localStorage.getItem('bs-days'))||[];if(!D.includes(ds)){D.push(ds);localStorage.setItem('bs-days',JSON.stringify(D.slice(-60)));}const h=d.getHours();if(h>=21)localStorage.setItem('bs-night','1');if(h<8&&h>=4)localStorage.setItem('bs-early','1');}catch(e){}
try{const id=KIT.gid();let r=JSON.parse(localStorage.getItem('bs-recent'))||[];r=[id,...r.filter(x=>x!==id)].slice(0,8);localStorage.setItem('bs-recent',JSON.stringify(r));}catch(e){}
let theme=KIT.get('theme','dark'),soundOn=KIT.get('sound',true);
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function applyTheme(){document.documentElement.dataset.theme=theme;$('#btnTheme').textContent=theme==='dark'?'☀️':'🌙';if(window.onTheme)window.onTheme();}
$('#btnTheme').onclick=()=>{theme=theme==='dark'?'light':'dark';KIT.set('theme',theme);applyTheme();};
$('#btnSound').onclick=()=>{soundOn=!soundOn;KIT.set('sound',soundOn);if(window.onSound)try{window.onSound()}catch(e){};$('#btnSound').textContent=soundOn?'🔊':'🔇';};
$('#btnSound').textContent=soundOn?'🔊':'🔇';
let actx=null;
document.addEventListener('pointerdown',()=>{try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();}catch(e){}},{passive:true});
document.addEventListener('keydown',()=>{try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();}catch(e){}});
function tone(f,d=.1,delay=0,type='triangle',v=.18){if(!soundOn||!actx||actx.state!=='running')return;try{const t=actx.currentTime+delay,o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+d+.03);}catch(e){}}
const sWin=()=>[523,659,784,1046].forEach((f,k)=>tone(f,.18,k*.12));
const sLose=()=>[392,330,262].forEach((f,k)=>tone(f,.22,k*.15,'sine'));
function confetti(){try{
  const c=document.createElement('canvas'),dpr=window.devicePixelRatio||1;c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:80';document.body.appendChild(c);
  const ctx=c.getContext('2d'),W=c.width=innerWidth*dpr,H=c.height=innerHeight*dpr,cols=['#e8b04b','#21c3e6','#e0453a','#2fa35a','#f2c21b','#ffffff','#7b5cff'];
  const ps=Array.from({length:150},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.4,vx:(Math.random()-.5)*W*.03,vy:-Math.random()*H*.028-H*.008,r:Math.random()*6,vr:(Math.random()-.5)*.3,s:(6+Math.random()*7)*dpr,c:cols[Math.random()*cols.length|0]}));
  let t=0;(function f(){t++;ctx.clearRect(0,0,W,H);for(const p of ps){p.vy+=H*.0008;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore();}if(t<170)requestAnimationFrame(f);else c.remove();})();
}catch(e){}}
function modal(html,setup,dismiss=true){return new Promise(res=>{const m=$('#modal'),old=$('#modalBox'),box=old.cloneNode(false);/* frische Box: sonst sammeln sich Klick-Handler früherer Fenster an */old.replaceWith(box);box.innerHTML=html;m.classList.remove('hidden');
  const close=v=>{m.classList.add('hidden');box.innerHTML='';m.onclick=null;res(v);};
  box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>close(b.dataset.v));if(setup)setup(box,close);
  m.onclick=e=>{if(e.target===m&&dismiss)close(null);};});}
const confirmBox=(text,yes='Ja',no='Abbrechen')=>modal(`<p>${text}</p><div class="row"><button data-v="0">${no}</button><button class="primary" data-v="1">${yes}</button></div>`).then(v=>v==='1');
const infoBox=(html,btn='OK')=>modal(html+`<div class="row"><button class="primary" data-v="1">${btn}</button></div>`);
// Swipe-Hilfe
function onSwipe(el,cb){let sx=0,sy=0,act=false;
  el.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;act=true;},{passive:true});
  el.addEventListener('touchmove',e=>{if(!act)return;const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>22){cb(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));act=false;}e.preventDefault();},{passive:false});
  el.addEventListener('touchend',()=>act=false);}
setTimeout(()=>{if(!(window.claude&&window.claude.use))$('#hubLink').classList.remove('hidden');},1500);

function showHelp(){if(!window.HELP)return;return modal(`<div class="help">${window.HELP}</div><div class="row"><button class="primary" data-v="1">Los geht's!</button></div>`);}
$('#btnHelp').onclick=showHelp;
function initHelp(id){if(window.HELP&&!KIT.get('help-seen-'+id,false)){KIT.set('help-seen-'+id,true);setTimeout(showHelp,350);}}

/* iPhone: langes Drücken auf Knöpfe/Spielfeld soll kein Menü öffnen */
document.addEventListener('contextmenu',e=>{if(e.target.closest('button,canvas,svg,.wrap,.ctrl,.pads,.dpd,.keys,.nums,.board'))e.preventDefault();});
document.addEventListener('selectstart',e=>{if(e.target.closest&&e.target.closest('button,canvas,svg,.wrap,.ctrl,.pads,.dpd,.board'))e.preventDefault();});
/* ---------- Spielfeld an die Bildschirmhöhe anpassen und ins Bild holen ---------- */
(function(){const seen=new WeakMap();
  function inFixed(e){for(let p=e;p&&p!==document.body;p=p.parentElement){const ps=getComputedStyle(p).position;if(ps==='fixed'||ps==='absolute'&&p!==e)return true;}return false;}
  function below(e){let h=0;for(let n=e;n&&!['MAIN','SECTION','BODY'].includes(n.tagName)&&n.id!=='app';n=n.parentElement){let s=n.nextElementSibling;while(s){if(s.offsetParent&&getComputedStyle(s).position!=='absolute'&&getComputedStyle(s).position!=='fixed')h+=s.getBoundingClientRect().height+8;s=s.nextElementSibling;}}return Math.min(h,260);}
  function fit(){if(document.body.classList.contains('ingame'))return;const H=innerHeight;document.querySelectorAll('canvas,[data-fit]').forEach(c=>{if(c.closest('header,#modal,.on-ov')||KIT.noFit)return;const r=c.getBoundingClientRect();const vis=c.offsetParent&&r.width>150&&r.height>150;if(!vis){seen.delete(c);return;}if(inFixed(c))return;
      const ex=below(c);const avail=Math.max(260,H-16-ex);const zz=document.body.classList.contains('ingame')?1:(KIT.z||1);
      if(c.tagName==='CANVAS'&&r.height>avail+2&&!c.dataset.fitDone){const ar=r.width/r.height;c.dataset.fitDone=1;c.style.width='auto';c.style.height='auto';c.style.maxWidth='100%';c.style.maxHeight=(avail/zz)+'px';c.style.marginLeft='auto';c.style.marginRight='auto';if(getComputedStyle(c).display==='inline')c.style.display='block';
        const r2=c.getBoundingClientRect();if(Math.abs(r2.width/r2.height-ar)>.04||r2.width<100){c.style.width='';c.style.height='';c.style.maxWidth='';c.style.maxHeight='';c.style.marginLeft='';c.style.marginRight='';}}
      else if(c.dataset.fitDone&&c.style.maxHeight&&Math.abs(parseFloat(c.style.maxHeight)-avail/zz)>20)c.style.maxHeight=(avail/zz)+'px';
      if(!seen.get(c)){seen.set(c,1);const r3=c.getBoundingClientRect();const tot=r3.height+ex;if(r3.top<0||r3.top+tot>H){const y=scrollY+r3.top-(tot<H-16?Math.max(8,(H-tot)/2):8);scrollTo({top:Math.max(0,y),behavior:'smooth'});}}});}
  KIT.fit=fit;setInterval(fit,700);addEventListener('resize',()=>{document.querySelectorAll('[data-fit-done]').forEach(c=>{});setTimeout(fit,200);});})();
/* ---------- Zurück-Taste (Handy): erst Fenster schließen, nicht die App ---------- */
(function(){if(window.__bk)return;window.__bk=1;let guard=false;
  const kitModal=()=>{const m=document.getElementById('modal');return m&&!m.classList.contains('hidden')?m:null;};
  const sheetEl=()=>document.querySelector('.on-ov');
  const ingame=()=>document.body.classList.contains('ingame');
  const anyOpen=()=>!!(sheetEl()||kitModal()||ingame());
  function arm(){if(!guard&&anyOpen()){guard=true;try{history.pushState({bk:1},'');}catch(e){}}}
  function handle(){const s=sheetEl();if(s){const x=s.querySelector('[data-x]');if(x)x.click();else s.remove();return true;}
    const m=kitModal();if(m){const ev=new MouseEvent('click',{bubbles:true});m.dispatchEvent(ev);if(!kitModal())return true;for(const v of ['w','0','m','1','ok','x']){const b=m.querySelector(`[data-v="${v}"]`);if(b){b.click();return true;}}const b=m.querySelector('[data-v],button');if(b){b.click();return true;}return true;}
    if(ingame()){const sc=document.getElementById('shClose');if(sc&&sc.offsetParent){sc.click();return true;}for(const id of ['gMenu','gBack','gHome','gPause','back','pauseBtn']){const b=document.getElementById(id);if(b&&b.offsetParent){b.click();return true;}}const b=document.querySelector('.hb2');if(b){b.click();return true;}}return false;}
  addEventListener('popstate',e=>{if(!guard)return;guard=false;if(handle()){setTimeout(arm,60);}else{history.back();}});
  const mo=new MutationObserver(()=>arm());const start=()=>{mo.observe(document.body,{childList:true,subtree:false,attributes:true,attributeFilter:['class']});const m=document.getElementById('modal');if(m)mo.observe(m,{attributes:true,attributeFilter:['class']});};
  if(document.body)start();else addEventListener('DOMContentLoaded',start);})();
