/* Steuerung am Fernseher: Fernbedienung (Pfeile, OK, Zurück), Zeiger der Fernbedienung oder Maus, Gamepad.
   Im 3D-Raum: Pfeile laufen und drehen, OK benutzt den Gegenstand mit dem gelben Schild, Zurück öffnet das TV-Menü.
   In Fenstern: Pfeile springen von Knopf zu Knopf, OK drückt, Zurück schließt. */
(function(){
const X=window.TVX,$=i=>document.getElementById(i),now=()=>performance.now();
let cur=null,ziel=null,direkt=0,gew=0;
/* ---------- Größe: Alles so groß, dass man es vom Sofa aus lesen kann ---------- */
const gross=()=>{const z=Math.max(.8,Math.min(3,Math.min(innerHeight/600,innerWidth/1060)));document.documentElement.style.setProperty('--z',z);for(const e of document.querySelectorAll('header,#low,#dlg,#opt,#got,#menu .mbox,#tvm .mbox,#abc .mbox,#tvp,#tvz,#alle'))e.style.zoom=z;window.TVZ=z;$('dlg').style.maxHeight=(innerHeight/z-70)+'px'};
addEventListener('resize',gross);
{const t=document.createElement('div');t.style.cssText='display:flex;flex-direction:column;gap:9px;position:absolute;visibility:hidden';t.innerHTML='<i style="height:0;display:block"></i><i style="height:0;display:block"></i>';document.body.appendChild(t);if(t.scrollHeight<9)document.documentElement.classList.add('keingap');t.remove()}
/* alte TV-Browser kennen aspect-ratio nicht: Höhe von Hand setzen */
const AR=!(window.CSS&&CSS.supports&&CSS.supports('aspect-ratio','1')),quadrat=()=>{if(!AR)return;for(const e of $('body').querySelectorAll('.gr button,.gr i,.rg,.lb button,.lb i,.sb button,.sb i,.sd button,.ng i,.ei i,.ei span')){const w=e.offsetWidth;if(w)e.style.height=w+'px'}};
/* ---------- Welche Ebene ist gerade oben? ---------- */
const ebene=()=>!$('abc').hidden?$('abc'):!$('tvm').hidden?$('tvm'):!$('menu').hidden?$('menu'):X.isOpen()?$('dlg'):null;
const WAHL='button:not([disabled]),input,select,#nz rect[data-c],#ngg i[data-c]';
const liste=()=>{const e=ebene();if(!e)return [];return [].filter.call(e.querySelectorAll(WAHL),b=>{const r=b.getBoundingClientRect();return r.width>1&&r.height>1&&b.id!=='x'})};
const merk=b=>{if(cur===b)return;if(cur)cur.classList.remove('tvf');cur=b;if(!b)return;b.classList.add('tvf');if(b.scrollIntoView&&b.tagName!=='rect')try{b.scrollIntoView({block:'nearest'})}catch(e){b.scrollIntoView(false)}};
/* Nach dem Neuzeichnen eines Rätsels denselben Knopf wiederfinden */
let sig='',eb0=null,ti0='';const kenn=b=>b?b.tagName+(b.id||'')+JSON.stringify(b.dataset||{}):'';
const start=()=>{const e=ebene(),ti=e?e.id+($('dt').textContent||''):'';if(e!==eb0||ti!==ti0){eb0=e;ti0=ti;direktAus();merk(null);sig='';extra()}
 if(!e){merk(null);return}if(e.id==='menu'&&!gew){const w=$('mWeiter');merk(w.disabled?null:w);if(cur)sig=kenn(cur);return}if(cur&&e.contains(cur)&&!cur.disabled){sig=kenn(cur);return}
 const l=liste();if(!l.length)return merk(null);merk((sig&&l.filter(b=>kenn(b)===sig)[0])||l.filter(b=>b.id==='mWeiter'||b.id==='thru'||b.id==='tvd')[0]||l[0]);sig=kenn(cur)};
const mitte=b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]};
const geh=(dx,dy)=>{if(ebene()&&ebene().id==='menu')gew=1;start();if(!cur)return;const a=mitte(cur);let best=null,bw=1e9;for(const b of liste()){if(b===cur)continue;const m=mitte(b),x=m[0]-a[0],y=m[1]-a[1],v=dx?x*dx:y*dy,q=Math.abs(dx?y:x),spalt=Math.max(0,q-((dx?m[3]+a[3]:m[2]+a[2])/2-4));if(v<4)continue;if(dx&&spalt>0&&q>v*1.2)continue;const w=v+spalt*3+q*.25;if(w<bw){bw=w;best=b}}
 if(best){merk(best);sig=kenn(best)}else if(dy){const e=ebene();(e.id==='dlg'?e:e).scrollTop+=dy*140}};
/* OK auf einem Knopf, Feld oder Auswahl */
const druck=b=>{if(!b)return;if(b.tagName==='INPUT')return abc(b);if(b.tagName==='SELECT'){b.selectedIndex=(b.selectedIndex+1)%b.options.length;for(const n of ['input','change']){const e=document.createEvent('Event');e.initEvent(n,true,false);b.dispatchEvent(e)}return}
 if(b.dataset&&b.dataset.c!==undefined&&b.tagName!=='BUTTON'){let p=b.parentNode;while(p&&!p.onpointerdown)p=p.parentNode;if(p){const m=mitte(b),ev={target:b,clientX:m[0],clientY:m[1],pointerId:-1,preventDefault(){}};try{p.onpointerdown(ev)}catch(e){}try{p.onpointerup&&p.onpointerup(ev)}catch(e){}}return}
 b.click();if(b.parentNode&&b.parentNode.id==='sdg'&&!b.classList.contains('fx'))zahl()};
/* Bei Schiebe-Rätseln direkt mit den Pfeilen spielen */
const extra=()=>{if(!X.isOpen())return;if(!liste().length){const d=document.createElement('div');d.className='row';d.innerHTML='<button id="tvs">Schließen</button>';$('body').appendChild(d);d.firstChild.onclick=e=>{e.stopPropagation();X.back()};return}const k=X.keyFn;if(!k)return;const t=String(k);if(!/ArrowUp/.test(t)||!/\bmove\(|\bzug\(|\bx\s*\+=/.test(t))return;const d=document.createElement('div');d.className='row';d.innerHTML='<button id="tvd">🎮 Mit den Pfeiltasten spielen</button>';$('body').insertBefore(d,$('body').firstChild.nextSibling);d.firstChild.onclick=e=>{e.stopPropagation();direkt=1;$('dlg').classList.add('direkt');d.firstChild.textContent='Pfeile bewegen · OK = fertig'}};
const direktAus=()=>{direkt=0;$('dlg').classList.remove('direkt');const b=$('tvd');if(b)b.textContent='🎮 Mit den Pfeiltasten spielen'};
/* ---------- Buchstaben und Zahlen eingeben ---------- */
let feld=null,zf=null;const zahl=()=>{zf=cur;feld=null;$('abt').textContent='Welche Zahl?';$('abk').innerHTML='123456789'.split('').map(c=>'<button class="q" data-z="'+c+'">'+c+'</button>').join('')+'<button class="q" data-z="0">⌫</button>';$('abc').hidden=false;eb0=null;start()};
const abc=i=>{feld=i;const zahl=i.id.indexOf('n-')===0||i.inputMode==='numeric'||i.getAttribute('inputmode')==='numeric';$('abt').textContent=i.value||'–';$('abk').innerHTML=(zahl?'1234567890':'ABCDEFGHIJKLMNOPQRSTUVWXYZ').split('').map(c=>'<button class="q" data-b="'+c+'">'+c+'</button>').join('')+'<button class="q" data-b="<">⌫</button><button data-b="ok">Fertig</button>';$('abc').hidden=false;eb0=null;start()};
$('abk').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.z!==undefined){$('abc').hidden=true;const d=$('body').querySelector('.sn [data-n="'+b.dataset.z+'"]');eb0=$('dlg');if(d)d.click();merk(zf);return}if(!feld)return;const c=b.dataset.b,i=feld;if(c==='ok'){$('abc').hidden=true;const n=$(i.id);eb0=$('dlg');merk(n);return}const max=i.maxLength>0?i.maxLength:20;let v=i.value;v=c==='<'?v.slice(0,-1):max===1?c:v.length<max?v+c:v;i.value=v;const ev=document.createEvent('Event');ev.initEvent('input',true,false);i.dispatchEvent(ev);$('abt').textContent=i.value||'–';if(max===1&&c!=='<'){$('abc').hidden=true;eb0=$('dlg');merk(i);geh(1,0)}};
document.addEventListener('focusin',e=>{if(e.target.tagName==='INPUT'){e.target.blur()}});
document.addEventListener('click',e=>{if(e.target.tagName==='INPUT'&&e.target.closest('#dlg'))abc(e.target)},true);
/* ---------- TV-Menü: Tasche, Tipp und alles andere ---------- */
const menue=()=>{const l=[].slice.call($('bag').querySelectorAll('button'));$('tvb').innerHTML=l.length?'<p><b>Tasche:</b> Nimm etwas in die Hand und benutze es dann im Raum.</p><div class="row">'+l.map((b,i)=>'<button class="'+(b.getAttribute('aria-pressed')==='true'?'':'q')+'" data-t="'+i+'">'+b.innerHTML+'</button>').join('')+'</div>':'<p>Deine Tasche ist noch leer.</p>';$('tvm').hidden=false;stopp();eb0=null;start();merk($('tvw'))};
const zu=()=>{$('tvm').hidden=true;eb0=null;start()};
$('tvm').onclick=e=>{const b=e.target.closest('button');if(!b)return;zu();if(b.dataset.t!==undefined){const k=$('bag').querySelectorAll('button')[+b.dataset.t];if(k)k.click()}else if(b.dataset.k)$(b.dataset.k).click()};
/* ---------- Laufen und Drehen: Auch ein kurzer Druck bewegt dich ein Stück ---------- */
const lauf={},MIN={w:330,s:330,arrowleft:200,arrowright:200};
const an=k=>{if(!window.Lab)return;const o=lauf[k];lauf[k]={t:o?o.t:now(),z:now(),auf:0,rep:!!o};Lab.key(k,1);X.go()},aus=k=>{if(lauf[k])lauf[k].auf=1},stopp=()=>{for(const k in lauf)delete lauf[k];if(window.Lab)Lab.keysOff()};
const PF={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'arrowleft',ArrowRight:'arrowright'};
for(const b of $('tvp').querySelectorAll('button')){const k=b.dataset.l,un=e=>{e.preventDefault();e.stopPropagation();if(k)an(k)},up=e=>{e.preventDefault();if(k)aus(k)};if(!k)continue;b.addEventListener('mousedown',un);b.addEventListener('mouseup',up);b.addEventListener('mouseleave',up);b.addEventListener('touchstart',un);b.addEventListener('touchend',up)}
$('tvo').onclick=()=>ok();
/* ---------- OK und Zurück ---------- */
const ok=()=>{if(direkt)return direktAus();if(ebene()){start();const b=cur;if(b){sig=kenn(b);druck(b);setTimeout(()=>{quadrat();start()},30)}return}
 if(Lab.focused)return X.back();if(ziel)return X.pick(ziel.id);menue()};
const zurueck=()=>{const e=ebene();if(direkt)return direktAus();if(e&&e.id==='abc'){$('abc').hidden=true;eb0=null;return start()}if(e&&e.id==='tvm')return zu();if(e&&e.id==='menu'){if(!$('mWeiter').disabled)$('mWeiter').click();return}if(e||window.Lab&&Lab.focused){X.back();eb0=null;return start()}if(window.Lab)menue()};
const NR={13:'ok',32:'ok',23:'ok',29443:'ok',461:'zu',10009:'zu',27:'zu',166:'zu',4:'zu',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown',403:'tipp',404:'menue',405:'raum',406:'menue',457:'tipp',18:'menue'},
 NA={Enter:'ok',Select:'ok',' ':'ok',Escape:'zu',GoBack:'zu',BrowserBack:'zu',XF86Back:'zu',Back:'zu',ColorF0Red:'tipp',ColorF1Green:'menue',ColorF2Yellow:'raum',ColorF3Blue:'menue',ContextMenu:'menue',Info:'tipp',ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',Left:'ArrowLeft',Right:'ArrowRight',Up:'ArrowUp',Down:'ArrowDown'};
addEventListener('keydown',e=>{let a=NA[e.key]||NR[e.keyCode];if(!a&&e.keyCode===8)a='zu';window.TVK=(e.key||'?')+' / '+e.keyCode;document.body.classList.add('fern');
 if(!a){if(!window.Lab||ebene()&&ebene().id!=='dlg'){return}return}
 e.preventDefault();e.stopImmediatePropagation();if(!window.Lab&&!ebene())return;
 if(a==='ok'){if(!e.repeat)ok();return}if(a==='zu'){if(!e.repeat)zurueck();return}
 if(a==='tipp'||a==='menue'||a==='raum'){if(e.repeat||ebene())return;a==='menue'?menue():$(a==='tipp'?'hint':'new').click();return}
 const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[a];
 if(direkt){if(X.keyFn)X.keyFn({key:a,target:document.body,preventDefault(){}});return}
 if(ebene())return geh(v[0],v[1]);if(Lab.focused)return X.back();an(PF[a])},true);
addEventListener('keyup',e=>{const a=NA[e.key]||NR[e.keyCode];if(PF[a]){e.stopImmediatePropagation();aus(PF[a])}},true);
/* Zurück-Taste, die der Browser selbst auswertet */
try{history.pushState({tv:1},'');addEventListener('popstate',()=>{const e=ebene();if(e&&e.id==='menu')return history.back();history.pushState({tv:1},'');zurueck()})}catch(e){}
/* ---------- Gamepad ---------- */
const gp={};let gpT=0;const pad=dt=>{let l;try{l=navigator.getGamepads?navigator.getGamepads():[]}catch(e){return}let g=null;for(let i=0;i<l.length;i++)if(l[i]&&l[i].connected!==false)g=l[i];if(!g)return;const d=i=>g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5),ax=i=>Math.abs(g.axes[i]||0)>.18?g.axes[i]:0,neu=(k,on,fn,wh)=>{const o=gp[k];if(on&&!o){gp[k]=now()+420;fn()}else if(on&&wh&&now()>o){gp[k]=now()+130;fn()}else if(!on)gp[k]=0};
 neu('a',d(0),ok);neu('b',d(1),zurueck);neu('x',d(2),()=>{if(!ebene())menue()});neu('y',d(3),()=>{if(!ebene())$('hint').click()});neu('st',d(9),()=>{if(!ebene())menue()});
 const e=ebene(),ri=(k,x,y,n)=>neu(k,n,()=>{if(direkt){if(X.keyFn)X.keyFn({key:n===0?'':{'-1,0':'ArrowLeft','1,0':'ArrowRight','0,-1':'ArrowUp','0,1':'ArrowDown'}[x+','+y],target:document.body,preventDefault(){}})}else if(ebene())geh(x,y);else if(Lab.focused)X.back()},1);
 if(e||Lab.focused){Lab.stick(0,0);ri('l',-1,0,d(14)||ax(0)<-.5);ri('r',1,0,d(15)||ax(0)>.5);ri('u',0,-1,d(12)||ax(1)<-.5);ri('d',0,1,d(13)||ax(1)>.5)}
 else{const x=ax(0),y=ax(1)+(d(12)?-1:0)+(d(13)?1:0);if(x||y)X.go();Lab.stick(x,Math.max(-1,Math.min(1,y)));const t=ax(2)+(d(15)?.7:0)-(d(14)?.7:0),u=ax(3);if(t||u)Lab.dreh(t*dt*2.4,u*dt*1.5)}};
/* ---------- Schild am Gegenstand, den OK benutzt ---------- */
const NM=X.namen;let last=now(),n=0;
const tick=()=>{requestAnimationFrame(tick);const t=now(),dt=Math.min(.1,(t-last)/1000);last=t;if(!window.Lab)return;
 for(const k in lauf){const l=lauf[k];if((l.auf&&t-l.t>MIN[k])||!l.auf&&t-l.z>(l.rep?900:6000)){Lab.key(k,0);delete lauf[k]}}
 pad(dt);if(++n%4)return;const e=ebene();$('tvp').hidden=!!e||!!Lab.focused;if(n%12===0)start();
 ziel=e||Lab.focused?null:Lab.ziel();const s=$('tvz');if(!ziel){s.hidden=true;return}s.hidden=false;const tx=(NM[ziel.id]||'Ansehen');if(s.dataset.n!==tx){s.dataset.n=tx;s.innerHTML='<b>OK</b> '+tx}const z=window.TVZ||1,x=Math.max(.12,Math.min(.88,(ziel.x+1)/2)),y=Math.max(.16,Math.min(.72,(1-ziel.y)/2+.07));s.style.left=x*innerWidth/z+'px';s.style.top=y*innerHeight/z+'px'};
$('tvz').onclick=()=>{if(ziel)X.pick(ziel.id)};
if(window.MutationObserver)new MutationObserver(()=>{quadrat();start()}).observe($('body'),{childList:true,subtree:true});
X.nav={geh,liste,merk,start,kenn,get cur(){return cur}};gross();start();tick();
})();
