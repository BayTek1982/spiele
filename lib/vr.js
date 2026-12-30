/* =====================================================================
   VR für alle 3D-Spiele (WebXR). Ein Baustein für alle Spiele:
   - lib/three.module.min.js meldet jeden Renderer über window.VRHOOK an
   - im VR-Modus wird die Szene des Spiels für beide Augen gezeichnet
   - die Oberfläche (Knöpfe, Menüs, Anzeigen) schwebt als Tafel davor
   - die VR-Controller drücken die Tasten des Spiels (Tabelle CFG)
   ===================================================================== */
(()=>{'use strict';
const W=window,D=document,RE=[],raf0=W.requestAnimationFrame.bind(W),caf0=W.cancelAnimationFrame.bind(W);
const GAME=(location.pathname.match(/\/([^\/]+)\/(?:index\.html)?$/)||[])[1]||'';
const HS=/OculusBrowser|Quest|PicoBrowser|Pico |Wolvic/i.test(navigator.userAgent);
/* ---------- Belegung je Spiel ----------
   A B X Y  Knöpfe · LT/RT Zeigefinger · LG/RG Griff · LS Stick drücken
   look: drag = Kamera durch Ziehen, lock = Maus gefangen, none
   move: wasd | pan (Karte schieben) · rx/ry = Tasten für den rechten Stick · fp = Blick mit dem Kopf */
const P0={look:'drag',move:'wasd',A:['Space','Springen'],B:['KeyE','Benutzen'],X:['KeyC','Kamera'],Y:['Escape','Menü'],LT:['ShiftLeft','Rennen'],LG:null,RG:['m2','Rechte Maus'],RT:['m1','Zeigen und tippen'],LS:null};
const CFG={
 'air-hockey-pro':{look:'none',A:null,B:null,LT:null,RG:null,mt:'Schläger (oder mit rechts zeigen)'},
 'all-sports-world':{A:['Space','Aktion A'],B:['ShiftLeft','Aktion B'],X:['KeyE','Sportart starten']},
 'bayazit-stadt-3d':{move:'pan',look:'none',rx:['KeyE','KeyQ'],ry:'wheel',A:null,B:null,LT:null,RG:null},
 'zoo-manager-3d':{move:'pan',look:'none',rx:['KeyE','KeyQ'],ry:'wheel',A:null,B:null,X:null,LT:null,RG:null},
 'kronenreich-3d':{move:'pan',look:'none',ry:'wheel',A:null,B:null,X:null,LT:null,RG:null},
 'brawl-arena':{look:'none',A:['Space','Sprint'],B:['KeyE','Superkraft'],X:['Digit1','Gefühl zeigen'],LT:null,RG:['m2','Superkraft'],RT:['m1','Zielen und angreifen']},
 'delivery-empire':{LG:['KeyM','Karte'],B:['KeyE','Laden / Ziel']},
 'diebesfalle':{look:'none',ry:'wheel',A:['KeyE','Aktion'],B:['KeyF','Schneeball'],X:['KeyQ','Anlocken'],LT:null,RG:null},
 'freizeitpark-tycoon':{X:['KeyB','Bauen'],LG:['KeyR','Drehen']},
 'waterpark-tycoon':{X:['KeyB','Bauen'],LG:['KeyR','Drehen']},
 'glasfabrik':{B:null,LT:null,Y:null},
 'himmelsjaeger':{s:1,look:'lock',A:['KeyQ','Rolle'],B:['KeyE','Rakete'],X:['KeyR','Looping'],LG:['KeyF','Täuschkörper'],LT:['ShiftLeft','Vollgas'],LS:['KeyV','Cockpit'],RT:['m1','Schießen'],RG:null},
 'immobilien-koenig':{A:['Space','Würfeln'],B:null,X:null,LT:null,RG:null,mt:'–'},
 'iron-legacy':{s:1,look:'lock',A:['Space','Springen / Steigen'],B:['KeyX','Sinken'],X:['KeyE','Benutzen'],LG:['KeyQ','Rüstung'],LT:['ShiftLeft','Turbo'],RT:['m1','Handstrahl'],RG:['m2','Brust-Strahl']},
 'kanonendonner':{s:1,look:'lock',A:['Digit1','Eisenkugeln'],B:['Digit2','Kettenkugeln'],X:['KeyR','Reparieren'],LG:['KeyF','Pulverfass'],LT:['Digit3','Kartätschen'],LS:['KeyV','Ansicht'],RT:['m1','Halten: zielen, loslassen: Feuer'],RG:['m2','Fernrohr']},
 'kicker-masters':{A:['Space','Schießen'],B:['ShiftLeft','Hochklappen'],LT:null,RG:null},
 'kugel-achterbahn':{A:['Space','Hüpfen'],B:['KeyE','Aussteigen'],LT:null,Y:null,RG:null},
 'mega-ball-soccer':{s:1,look:'lock',B:null,LT:['ShiftLeft','Sprinten'],Y:['KeyP','Pause'],RT:['m1','Halten: Schuss aufladen'],RG:null},
 'mega-labyrinth':{look:'lock',X:['KeyH','Hinweis'],LG:['KeyM','Karte'],LS:['KeyC','Ansicht'],RG:null},
 'netzfalke':{s:1,look:'lock',X:['KeyQ','Anzug wechseln'],B:['KeyE','Benutzen'],LT:['ShiftLeft','Schneller'],LG:['KeyF','Schlag'],RT:['m1','Netz schwingen'],RG:['m2','Zielen']},
 'pizza-panic':{A:['KeyE','Nehmen / Ablegen'],B:['Space','Springen'],LT:null,Y:['KeyP','Pause'],RG:null},
 'schokoladen-imperium':{A:['KeyE','Ein- und Aussteigen'],B:null,LG:['KeyT','Tempo'],LT:null,Y:null,RG:null},
 'stadion-tycoon':{A:['KeyE','Ein- und Aussteigen'],B:null,LT:null,Y:null,RG:null},
 'skyline-airlines':{s:1,ry:['KeyE','KeyQ'],look:'none',A:['Space','Bremse'],B:['KeyG','Fahrwerk'],LG:['KeyF','Klappen raus'],LT:['KeyV','Klappen rein'],LS:['KeyZ','Autopilot'],Y:['KeyP','Pause'],RG:null,lk:'Schub mehr / weniger'},
 'speedboot-rennen':{s:1,look:'none',A:['Space','Turbo'],B:null,RT:['KeyW','Gas'],LT:['KeyS','Bremse'],Y:['KeyP','Pause'],RG:null,mt:'Lenken'},
 'taxi-empire':{s:1,A:['Space','Handbremse'],B:['KeyE','Fahrgast'],LG:['KeyF','Ein- und Aussteigen'],RT:['KeyW','Gas'],LT:['KeyS','Bremse'],RG:['KeyH','Hupe'],LS:['KeyM','Karte'],mt:'Lenken'},
 'stahlgiganten':{s:1,look:'lock',A:['KeyQ','Nebel'],B:['KeyE','Reparieren'],LT:['ShiftLeft','Vollgas'],LS:['KeyV','Ansicht'],X:['KeyC','Nach hinten'],RT:['m1','Schießen'],RG:['m2','Zielfernrohr']},
 'sternen-abwehr-3d':{look:'none',A:['Space','Schießen'],B:null,X:null,Y:null,LT:null,RG:null,keys:['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']},
 'u-bahn-fahrt':{s:1,look:'none',A:['KeyE','Türen'],B:null,LT:null,RG:null,mt:'Vor = Fahren, zurück = Bremsen'},
 'voltsturm':{s:1,look:'lock',fp:1,ry:'wheel',A:['Space','Springen'],B:['KeyC','Ducken / Rutschen'],X:['KeyR','Nachladen'],Y:['Escape','Pause'],LG:['KeyG','Hilfsmittel'],LT:['ShiftLeft','Sprinten'],LS:['KeyV','Nahkampf'],RT:['m1','Auslösen'],RG:['m2','Zielen'],lk:'Drehen · hoch/runter = Gerät wechseln',exp:()=>window.VREXP?window.VREXP():1},
 'wildcraft':{look:'lock',fp:1,ry:'wheel',B:['KeyE','Rucksack'],X:['KeyC','Herstellen'],LG:['KeyB','Baupläne'],LS:['KeyM','Karte'],RT:['m1','Abbauen'],RG:['m2','Benutzen'],lk:'Drehen · hoch/runter = Gegenstand'},
 'quarks-geheimlabor':{look:'none',fp:1,A:null,B:['KeyT','Tipp'],X:null,Y:null,LT:null,RG:null,RT:['m1','Zeigen und antippen'],lk:'Drehen'}};
const C={...P0,...(CFG[GAME]||{}),...(W.VRCFG||{})},IS3D=!!CFG[GAME];
/* 2D-Spiele: In der Brille gibt es keine Tastatur → Knöpfe auf dem Bildschirm anzeigen */
if(HS&&!IS3D){const mm=W.matchMedia.bind(W);W.matchMedia=q=>{const r=mm(q);if(/coarse/.test(q)&&!r.matches||/(fine|hover: *hover)/.test(q)&&r.matches){const v=/coarse/.test(q);return {matches:v,media:q,onchange:null,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){},dispatchEvent:()=>false};}return r;};}
/* ---------- Renderer anmelden ---------- */
let T=null,on=false,ses=null,R=null,ref=null,layer=null,inner=false,tick=0;
W.VRHOOK=(r,t)=>{T=T||t;const o={r,t,render:r.render};RE.push(o);r.render=function(s,c){if(!on||R!==o||inner)return o.render.call(r,s,c);return grabPass(s,c);};btnShow();};
/* ---------- Bildschleife: im VR-Modus im Takt der Brille ---------- */
let rid=1;const RQ=new Map();const natv=id=>raf0(t=>{if(on)return;const e=RQ.get(id);if(e){RQ.delete(id);e(t);}});
W.requestAnimationFrame=cb=>{const id=rid++;RQ.set(id,cb);if(!on)natv(id);return id;};W.cancelAnimationFrame=id=>{RQ.delete(id)||caf0(id);};
for(const [k,v] of [['hidden',false],['visibilityState','visible']]){const d=Object.getOwnPropertyDescriptor(Document.prototype,k);if(d&&d.get)Object.defineProperty(D,k,{configurable:true,get(){return on?v:d.get.call(D);}});}
/* ---------- Durchgänge des Spiels einsammeln ---------- */
let main=null,seen=null,passes=[],hdr=false;const v4={};
function grabPass(s,c){const r=R.r,rt=r.getRenderTarget();if(c.isPerspectiveCamera&&s.isScene!==false){
  if(!rt){r.getViewport(v4.a=v4.a||new T.Vector4());const a=v4.a.z*v4.a.w;if(!seen||seen.rt||a>seen.a*1.2){seen={s,c,a,rt:null};passes=[{s,clear:r.autoClear}];}else if(c===seen.c)passes.push({s,clear:r.autoClear});return;}
  const a=rt.width*rt.height;if(main&&main.rt&&main.c===c&&main.s===s&&rt===main.rt){seen=main;passes=[{s,clear:true}];return;}
  if(!rt.isWebGLCubeRenderTarget&&(!seen||seen.rt&&a>=seen.a)){seen={s,c,a,rt};passes=[{s,clear:true}];}
  return R.render.call(r,s,c);}
 if(!rt)return;if(main&&main.rt&&seen===main)return;return R.render.call(r,s,c);}
/* ---------- Start / Ende ---------- */
let btn=null,ok=false;
function btnShow(){if(!ok||!IS3D||on)return;if(!btn){btn=D.createElement('button');btn.id='vrBtn';btn.type='button';btn.innerHTML='🥽 In VR spielen';btn.style.cssText='position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9000;font:900 16px Nunito,system-ui,sans-serif;padding:12px 18px;min-height:48px;border-radius:14px;border:2px solid #fff;background:#6a3df0;color:#fff;cursor:pointer;box-shadow:0 6px 20px #0008';btn.onclick=e=>{e.stopPropagation();start();};(D.body||D.documentElement).append(btn);}btn.hidden=false;btn.disabled=!RE.length;btn.textContent=RE.length?'🥽 In VR spielen':'🥽 VR: erst ein Spiel starten';btn.style.opacity=RE.length?1:.6;}
if(navigator.xr&&IS3D)navigator.xr.isSessionSupported('immersive-vr').then(v=>{ok=v;W.VROK=v;if(D.body)btnShow();else D.addEventListener('DOMContentLoaded',btnShow);D.dispatchEvent(new Event('vrok'));}).catch(()=>{});
const size=c=>{const b=c.getBoundingClientRect();return b.width*b.height;};
async function start(){if(on||!RE.length)return;let s;try{s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','hand-tracking']});}catch(e){alert('Der VR-Modus konnte nicht gestartet werden. Ist die Brille verbunden und aufgesetzt?');return;}
 R=RE.slice().sort((a,b)=>size(b.r.domElement)-size(a.r.domElement))[0];T=R.t;ses=s;
 try{const gl=R.r.getContext();await gl.makeXRCompatible();let k=W.VRSCALE||.9;try{layer=new XRWebGLLayer(s,gl,{antialias:true,framebufferScaleFactor:k});}catch(e){layer=new XRWebGLLayer(s,gl);}try{layer.fixedFoveation=1;}catch(e){}s.updateRenderState({baseLayer:layer});try{ref=await s.requestReferenceSpace('local');}catch(e){ref=await s.requestReferenceSpace('viewer');}}
 catch(e){console.error(e);try{s.end();}catch(x){}alert('Die Grafik passt nicht zur VR-Brille. Bitte die Seite neu laden und noch einmal versuchen.');return;}
 s.addEventListener('end',ende);on=true;W.VRON=true;main=seen=null;org=null;dn=0;tick=0;snap=0;look.y=null;btn&&(btn.hidden=true);D.documentElement.classList.add('vrmode');build();mo.observe(D.body,{subtree:true,childList:true,attributes:true,characterData:true});dirty=1;help=9;W.dispatchEvent(new Event('vrstart'));s.requestAnimationFrame(xframe);}
function ende(){if(!on)return;on=false;W.VRON=false;for(const k of [...down])key(k,0);relAll();mo.disconnect();const r=R.r;r.setRenderTarget(null);if(sh0!=null)r.shadowMap.autoUpdate=sh0;sh0=null;r.resetState&&r.resetState();D.documentElement.classList.remove('vrmode');if(lockEl)unlock();ses=null;btnShow();for(const id of [...RQ.keys()])natv(id);W.dispatchEvent(new Event('vrende'));W.dispatchEvent(new Event('resize'));}
W.VR={start,stop:()=>ses&&ses.end(),get on(){return on;},cfg:C,recenter:()=>{org=null;},_:()=>({main,passes,R,UI,pan,img,ov,look,org,pos,panC,ctl,scl,game3,down:[...down],lockEl,V})};
/* ---------- 3D-Teile der Tafel ---------- */
let UI=null,rig,pan,img,ov,ovT,ctl=[],eyes=[],hrt=null,blit=null,xrt=null,sh0=null,dot,card,panC,panX,panT;const DIST=2.6;let V=null;
function build(){if(UI&&UI.T===T)return;V=i=>V.a[i]||(V.a[i]=new T.Vector3());V.a=[];V.q=[0,1,2,3,4,5].map(()=>new T.Quaternion());V.m=new T.Matrix4();V.e=new T.Euler(0,0,0,'YXZ');
 UI=new T.Scene();UI.T=T;rig=new T.Group();UI.add(rig);const bm=o=>new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false,...o}),srgb=t=>{if('colorSpace' in t)t.colorSpace='srgb';else t.encoding=3001;t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;return t;};V.srgb=srgb;
 panC=D.createElement('canvas');panC.width=1280;panC.height=800;panX=panC.getContext('2d');panT=srgb(new T.CanvasTexture(panC));pan=new T.Mesh(new T.PlaneGeometry(1,1),bm({map:panT}));pan.renderOrder=10;rig.add(pan);
 ov=new T.Mesh(new T.PlaneGeometry(1,1),bm({}));ov.renderOrder=5;ov.visible=false;rig.add(ov);img=new T.Object3D();rig.add(img);
 dot=new T.Mesh(new T.RingGeometry(.012,.02,24),bm({color:'#ffffff',side:T.DoubleSide}));dot.renderOrder=30;rig.add(dot);const di=new T.Mesh(new T.CircleGeometry(.011,20),bm({color:'#ff5a3a'}));di.renderOrder=31;dot.add(di);
 ctl=[0,1].map(i=>{const g=new T.Group(),h=new T.Mesh(new T.CapsuleGeometry(.018,.07,4,10),bm({color:i?'#ff8a4a':'#4ab0ff',depthTest:true,depthWrite:true,transparent:false}));h.rotation.x=1.2;h.position.set(0,-.012,.03);h.renderOrder=20;const l=new T.Mesh(new T.CylinderGeometry(.0016,.004,1,6,1,true),bm({color:'#ffffff',opacity:.5}));l.geometry.rotateX(-Math.PI/2);l.geometry.translate(0,0,-.5);l.renderOrder=19;const a=new T.Group(),b=new T.Group();a.add(h);b.add(l);g.add(a,b);g.a=a;g.b=b;g.l=l;g.visible=false;rig.add(g);return g;});
 {const c=D.createElement('canvas');c.width=640;c.height=560;const g=c.getContext('2d'),L=[['Linker Stick',C.mt||(C.move==='pan'?'Karte schieben':'Bewegen')],['Rechter Stick',C.lk||(C.look==='none'&&!C.rx?C.ry?'Näher / weiter':'–':C.rx?'Drehen · näher / weiter':'Kamera drehen')],['Zeigefinger rechts',C.RT&&C.RT[1]],['Griff rechts',C.RG&&C.RG[1]],['A',C.A&&C.A[1]],['B',C.B&&C.B[1]],['Zeigefinger links',C.LT&&C.LT[1]],['Griff links',C.LG&&C.LG[1]],['X',C.X&&C.X[1]],['Y',C.Y&&C.Y[1]],['Linken Stick drücken',C.LS?C.LS[1]:'Diese Hilfe'],['Rechten Stick drücken','Blick geradeaus stellen']].filter(q=>q[1]&&q[1]!=='–');
  g.fillStyle='#10182aee';g.beginPath();g.roundRect?g.roundRect(0,0,640,560,34):g.rect(0,0,640,560);g.fill();g.fillStyle='#ffd24a';g.font='900 34px Nunito,sans-serif';g.fillText('🥽 Steuerung',30,50);const h=Math.min(42,480/L.length);L.forEach(([a,b],i)=>{const y=94+i*h;g.font='800 23px Nunito,sans-serif';g.fillStyle='#9fc8ff';g.fillText(a,30,y);g.fillStyle='#fff';g.fillText(b,300,y,320);});
  card=new T.Mesh(new T.PlaneGeometry(.62,.5425),bm({map:srgb(new T.CanvasTexture(c)),side:T.DoubleSide}));card.renderOrder=22;rig.add(card);}
 eyes=[0,1].map(()=>{const c=new T.PerspectiveCamera();c.matrixAutoUpdate=false;c.matrixWorldAutoUpdate=false;return c;});
 hrt=null;xrt=new T.WebGLRenderTarget(4,4);xrt.isXRRenderTarget=true;srgb(xrt.texture);
 const m=new T.ShaderMaterial({uniforms:{t:{value:null},e:{value:1}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D t;uniform float e;vec3 ac(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*(c/.6);c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(B*c,0.,1.);}void main(){vec3 c=ac(max(texture2D(t,v).rgb,0.)*e);c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}'});m.toneMapped=false;
 blit={s:new T.Scene(),c:new T.Camera(),m};const q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;blit.s.add(q);}
/* ---------- Oberfläche des Spiels als Bild ---------- */
let dirty=1,snapT=0,snapBusy=0,snapEmpty=1,css=null,fontCss='';const mo=new MutationObserver(()=>{dirty=1;});const IMG=new Map();
const big=c=>{const b=c.getBoundingClientRect();return b.width>=innerWidth*.88&&b.height>=innerHeight*.85;};
let gb=null;const isBig=c=>{const b=c.getBoundingClientRect(),k=b.width*b.height/(innerWidth*innerHeight);return k>.72||k>.4&&D.body.classList.contains('ingame');};
const b64=async u=>{const b=await (await fetch(u)).blob();return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b);});};
const inl=u=>{if(!u||u.startsWith('data:'))return u;const a=new URL(u,location.href).href;if(!IMG.has(a)){IMG.set(a,'');b64(a).then(d=>{IMG.set(a,d);dirty=1;}).catch(()=>{});}return IMG.get(a);};
async function fonts(){for(const l of D.querySelectorAll('link[href*="fonts.googleapis"]'))try{let t=await (await fetch(l.href)).text();const p=t.split('@font-face').slice(1).filter(x=>/U\+0000-00FF/.test(x)).slice(0,8);let o='';for(const x of p){const u=(x.match(/url\(([^)]+)\)/)||[])[1];if(u)o+='@font-face'+x.replace(u,await b64(u.replace(/['"]/g,'')));}fontCss+=o;css=null;dirty=1;}catch(e){}}
function sheets(){if(css==null){css=fontCss;for(const s of D.styleSheets)try{if(s.ownerNode&&s.ownerNode.tagName==='LINK'&&new URL(s.href).origin!==location.origin)continue;for(const r of s.cssRules)css+=r.cssText+'\n';}catch(e){}css=css.replace(/url\((['"]?)([^'")]+)\1\)/g,(m,q,u)=>/^(data:|#)/.test(u)?m:`url("${inl(u)||'data:,'}")`);css+='*{animation:none!important;transition:none!important;caret-color:transparent}::-webkit-scrollbar{display:none}html.vr3,html.vr3 body,html.vr3 #app,html.vr3 #gameScr,html.vr3 main{background:transparent!important}';}return css;}
let game3=false,ovC=null;
function shot(){snapBusy=1;dirty=0;const w=innerWidth,h=innerHeight,body=D.body;const cv=[...D.querySelectorAll('canvas')];const gl=R.r.domElement;game3=!!gl.isConnected&&isBig(gl);{const b=gl.getBoundingClientRect();gb=game3?{x:b.left,y:b.top,w:b.width,h:b.height}:null;}ovC=null;for(const c of cv)if(c!==gl&&game3&&isBig(c)&&c.offsetParent!==undefined&&getComputedStyle(c).visibility!=='hidden'&&getComputedStyle(c).display!=='none')ovC=c;
 const cl=body.cloneNode(true),A=body.querySelectorAll('*'),B=cl.querySelectorAll('*'),rm=[];
 for(let i=0;i<A.length;i++){const a=A[i],b=B[i];if(!b)break;const t=a.tagName;if(t==='SCRIPT'||t==='STYLE'||t==='LINK'||t==='AUDIO'||t==='VIDEO'||t==='IFRAME'||a.id==='vrBtn'||a.id==='seasonFx'){rm.push(b);continue;}
  if(t==='CANVAS'){const s=D.createElement('img');for(const q of a.attributes)if(q.name!=='width'&&q.name!=='height')try{s.setAttribute(q.name,q.value);}catch(e){}s.style.cssText+=`;width:${a.offsetWidth}px;height:${a.offsetHeight}px`;if(a!==gl&&a!==ovC&&a.offsetWidth&&a.width)try{s.setAttribute('src',a.toDataURL(a.width*a.height>3e5?'image/jpeg':'image/png',.7));}catch(e){}else s.style.visibility='hidden';b.replaceWith(s);continue;}
  if(t==='IMG'){const u=inl(a.currentSrc||a.src);if(u)b.setAttribute('src',u);else b.removeAttribute('src');b.removeAttribute('srcset');b.removeAttribute('loading');}
  if(t==='INPUT'){b.setAttribute('value',a.value);if(a.checked)b.setAttribute('checked','');else b.removeAttribute('checked');}if(t==='SELECT'){[...b.options].forEach((o,j)=>j===a.selectedIndex?o.setAttribute('selected',''):o.removeAttribute('selected'));}if(t==='TEXTAREA')b.textContent=a.value;
  if(a.scrollTop>1&&a.firstElementChild){const f=b.firstElementChild;if(f)f.style.marginTop=`calc(${getComputedStyle(a.firstElementChild).marginTop} - ${a.scrollTop}px)`;b.style.overflow='hidden';}}
 rm.forEach(b=>b.remove());const X=new XMLSerializer().serializeToString(cl).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');const de=D.documentElement;let at='';for(const q of de.attributes)if(q.name!=='class'&&q.name!=='lang'&&q.name!=='style'&&q.name!=='xmlns')at+=` ${q.name}="${q.value.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"`;
 const cls=(de.className+(game3?' vr3':'')).trim();const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"${at} class="${cls}" style="${(de.getAttribute('style')||'').replace(/"/g,"'")}"><style>${sheets().replace(/&/g,'&amp;').replace(/</g,'&lt;')}</style><foreignObject x="0" y="0" width="${w}" height="${h}"><html xmlns="http://www.w3.org/1999/xhtml" class="${cls}"${at} style="${(de.getAttribute('style')||'').replace(/"/g,"'")};display:block;width:${w}px;height:${h}px;overflow:hidden"><div style="position:relative;top:${-scrollY}px;width:${w}px;min-height:${h}px">${X}</div></html></foreignObject></svg>`;
 const im=new Image();im.onload=()=>{snapBusy=0;if(!on)return;const cw=Math.min(1600,w),ch=Math.round(cw*h/w);if(panC.width!==cw||panC.height!==ch){panC.width=cw;panC.height=ch;panT.dispose();}panX.clearRect(0,0,cw,ch);if(!game3){panX.fillStyle='#10141cf2';panX.fillRect(0,0,cw,ch);}panX.drawImage(im,0,0,cw,ch);if(!game3&&gl.isConnected){const b=gl.getBoundingClientRect();if(b.width>40){panX.clearRect(b.left*cw/w,b.top*ch/h,b.width*cw/w,b.height*ch/h);}}panT.needsUpdate=true;snapEmpty=0;};im.onerror=()=>{snapBusy=0;W.VRERR=(W.VRERR||0)+1;W.VRSVG=svg;};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);}
/* ---------- Tasten und Maus nachbilden ---------- */
const down=new Set(),KN={Space:' ',ShiftLeft:'Shift',ControlLeft:'Control',Escape:'Escape',Enter:'Enter',Tab:'Tab'};
function key(code,d){if(d?down.has(code):!down.has(code))return;if(d)down.add(code);else down.delete(code);const k=KN[code]||(/^Key/.test(code)?code[3].toLowerCase():/^Digit/.test(code)?code[5]:code);if(code==='Escape'&&d&&lockEl){D.exitPointerLock();return;}const e=new KeyboardEvent(d?'keydown':'keyup',{code,key:k,bubbles:true,cancelable:true,shiftKey:down.has('ShiftLeft')});(D.activeElement&&D.activeElement!==D.documentElement?D.activeElement:D.body).dispatchEvent(e);}
const PID=9001;for(const k of ['setPointerCapture','releasePointerCapture','hasPointerCapture']){const f=Element.prototype[k];Element.prototype[k]=function(id){if(id>=PID)return k==='hasPointerCapture'?false:undefined;return f.call(this,id);};}
let lockEl=null;const rl0=Element.prototype.requestPointerLock,xl0=Document.prototype.exitPointerLock;Element.prototype.requestPointerLock=function(...a){if(!on)return rl0?rl0.apply(this,a):undefined;if(lockEl!==this){lockEl=this;setTimeout(()=>D.dispatchEvent(new Event('pointerlockchange')),0);}return Promise.resolve();};const unlock=()=>{lockEl=null;D.dispatchEvent(new Event('pointerlockchange'));};Document.prototype.exitPointerLock=function(){if(on){if(lockEl)unlock();return;}return xl0&&xl0.call(D);};{const d=Object.getOwnPropertyDescriptor(Document.prototype,'pointerLockElement');if(d)Object.defineProperty(D,'pointerLockElement',{configurable:true,get(){return on?lockEl:d.get.call(D);}});}
let bt=0;const mev=(el,t,x,y,b,o={})=>{const P=t.startsWith('pointer'),q={bubbles:true,cancelable:true,composed:true,view:W,clientX:x,clientY:y,screenX:x,screenY:y,button:b,buttons:bt,...o};el.dispatchEvent(P?new PointerEvent(t,{...q,pointerId:o.id||PID,pointerType:'mouse',isPrimary:true}):new MouseEvent(t,q));};
const FREE='button,a,input,select,textarea,label,summary,[onclick],[role=button],[data-v],[data-t],[data-k],[data-i]';
/* Was liegt auf der Tafel unter dem Strahl? */
function under(x,y){if(x<0||y<0||x>innerWidth||y>innerHeight)return null;const e=D.elementFromPoint(x,y);if(!e||e===D.documentElement||e===D.body)return game3?null:D.body;if(e.closest(FREE))return e;if(!game3)return e;if(e===R.r.domElement||e===ovC||(big(e)||e.contains(R.r.domElement))&&!e.closest('.modal,.on-ov,#dlg'))return null;const s=getComputedStyle(e);return s.pointerEvents==='none'?null:e;}
let press=null,press2=null;const pos={x:0,y:0,ui:null};
function setSel(e){const n=e.options.length;if(n){e.selectedIndex=(e.selectedIndex+1)%n;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}}
function setRng(e,x){const r=e.getBoundingClientRect(),a=+e.min||0,b=e.max===''?100:+e.max,s=+e.step||1,v=a+(b-a)*Math.max(0,Math.min(1,(x-r.left)/r.width));e.value=Math.round(v/s)*s;e.dispatchEvent(new Event('input',{bubbles:true}));}
function tDown(b){const c=pos;if(c.ui){const e=c.ui;bt|=1;press={el:e,x:c.x,y:c.y,ui:1,s:e.closest('*')};if(e.tagName==='INPUT'&&e.type==='range')setRng(e,c.x);if(e.tagName==='INPUT'||e.tagName==='TEXTAREA')e.focus();mev(e,'pointerdown',c.x,c.y,0);mev(e,'mousedown',c.x,c.y,0);return;}
 const e=lockEl||canv(c.x,c.y),bit=b===2?2:1;bt|=bit;const p={el:e,x:c.x,y:c.y,b,ui:0};if(b===2)press2=p;else press=p;mev(e,'pointerdown',c.x,c.y,b);mev(e,'mousedown',c.x,c.y,b);}
function tUp(b){const p=b===2?press2:press;if(!p)return;if(b===2)press2=null;else press=null;bt&=b===2?~2:~1;const c=p.ui?{x:p.px??p.x,y:p.py??p.y}:pos,e=p.el;mev(e,'pointerup',c.x,c.y,b);mev(e,'mouseup',c.x,c.y,b);if(p.ui){const n=under(c.x,c.y),t=e.isConnected?e:n;if(e.tagName==='INPUT'&&e.type==='range')e.dispatchEvent(new Event('change',{bubbles:true}));else if(e.tagName==='SELECT'||e.tagName==='OPTION')setSel(e.closest('select'));else if(t&&(t===n||n&&(t.contains(n)||n.contains(t))||Math.hypot(c.x-p.x,c.y-p.y)<14)){mev(t,'click',c.x,c.y,0,{detail:1});}dirty=1;snapT=Math.min(snapT,.05);}else if(b===0&&!lockEl&&e.isConnected)mev(e,'click',c.x,c.y,0,{detail:1});}
const relAll=()=>{tUp(0);tUp(2);dragEnd();};
const canv=(x,y)=>{for(const e of D.elementsFromPoint(Math.max(1,Math.min(innerWidth-2,x)),Math.max(1,Math.min(innerHeight-2,y))))if(e.tagName==='CANVAS'&&e.id!=='seasonFx')return e;return R.r.domElement;};
/* Kamera durch gedachtes Ziehen drehen */
let dg=null;function drag(dx,dy){const e=R.r.domElement;if(!dg){dg={x:innerWidth*.62,y:innerHeight*.42,b:bt};mev(e,'pointerdown',dg.x,dg.y,0,{id:PID+1,buttons:1});mev(e,'mousedown',dg.x,dg.y,0,{buttons:1});}dg.x+=dx;dg.y+=dy;mev(e,'pointermove',dg.x,dg.y,-1,{id:PID+1,buttons:1,movementX:dx,movementY:dy});mev(e,'mousemove',dg.x,dg.y,0,{buttons:1,movementX:dx,movementY:dy});}
function dragEnd(){if(!dg)return;const e=R.r.domElement;mev(e,'pointerup',dg.x,dg.y,0,{id:PID+1,buttons:0});mev(e,'mouseup',dg.x,dg.y,0,{buttons:0});dg=null;}
const mmove=(dx,dy)=>{const e=lockEl||R.r.domElement;mev(e,'pointermove',innerWidth/2,innerHeight/2,-1,{movementX:dx,movementY:dy});mev(e,'mousemove',innerWidth/2,innerHeight/2,0,{movementX:dx,movementY:dy});};
let wh=0;const wheel=d=>{R.r.domElement.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaY:d,clientX:innerWidth/2,clientY:innerHeight/2}));};
/* ---------- Controller lesen ---------- */
const st={};let help=9,aimHand='right',snap=0,snL=0;
function edge(n,v,f){const o=!!st[n];if(v!==o){st[n]=v;f(v);}}
const act=(a,n,v)=>edge(n,v,d=>{if(!a)return;const k=a[0];if(k==='m1')return;if(k==='m2'){d?tDown(2):tUp(2);return;}key(k,d);});
function input(fr,dt){let lx=0,ly=0,rx=0,ry=0;const got=[0,0];for(const s of ses.inputSources){const i=s.handedness==='left'?0:1,g=s.gamepad,c=ctl[i];const p=fr.getPose(s.targetRaySpace,ref);if(p){got[i]=1;c.visible=true;relPose(p.transform,c.b);const gp=s.gripSpace&&fr.getPose(s.gripSpace,ref);relPose((gp||p).transform,c.a);}if(!g)continue;const a=g.axes,b=n=>!!(g.buttons[n]&&g.buttons[n].pressed),x=a.length>2?a[2]:a[0]||0,y=a.length>2?a[3]:a[1]||0;
  if(i){rx=x;ry=y;if(b(0))aimHand='right';trig(C.RT,'RT',b(0),i);act(C.RG,'RG',b(1));act(C.A,'A',b(4));act(C.B,'B',b(5));edge('RS',b(3),d=>{if(d)org=null;});}else{lx=x;ly=y;if(s.hand&&b(0))aimHand='left';if(ses.inputSources.length<2||s.hand)trig(C.RT,'LTa',b(0),i);else act(C.LT,'LT',b(0));act(C.LG,'LG',b(1));act(C.X,'X',b(4));act(C.Y,'Y',b(5));C.LS?act(C.LS,'LS',b(3)):edge('LS',b(3),d=>{if(d)help=help>0?0:12;});}}
 if(!got[1]&&got[0])aimHand='left';else if(got[1]&&aimHand==='left'&&!st.LTa)aimHand='right';for(const i of [0,1])if(!got[i])ctl[i].visible=false;help=Math.max(0,help-dt);card.visible=help>0;
 const K=C.keys||['KeyW','KeyS','KeyA','KeyD'],dz=.42;if(C.move==='pan'){if(Math.hypot(lx,ly)>.15)drag(-lx*dt*620,-ly*dt*620);else if(!st.rd)dragEnd();}else{key(K[0],ly<-dz||!!st.RTk&&C.RT[0]===K[0]);key(K[1],ly>dz||!!st.LT&&!!C.LT&&C.LT[0]===K[1]);key(K[2],lx<-dz);key(K[3],lx>dz);}
 const mg=Math.hypot(rx,ry);st.rd=0;
 if(C.fp){if(Math.abs(rx)>.6){if(!snL){snL=1;snap-=Math.sign(rx)*Math.PI/6;}}else if(Math.abs(rx)<.3)snL=0;}
 else if(C.rx){key(C.rx[0],rx>.5);key(C.rx[1],rx<-.5);}else if(C.look==='lock'&&lockEl){if(mg>.12)mmove(rx*Math.abs(rx)*dt*900,(C.ry?0:ry*Math.abs(ry))*dt*620);}else if(C.look!=='none'){if(mg>.18){st.rd=1;drag(-rx*Math.abs(rx)*dt*-760,(C.ry?0:ry*Math.abs(ry))*dt*460);}else if(C.move!=='pan')dragEnd();}
 if(C.ry==='wheel'){if(Math.abs(ry)>.35){wh-=dt;if(wh<=0){wh=C.fp?.22:.05;wheel(Math.sign(ry)*(C.fp?100:Math.abs(ry)*60));}}else wh=0;}else if(C.ry){key(C.ry[0],ry<-.45);key(C.ry[1],ry>.45);}}
function trig(a,n,v,i){edge(n,v,d=>{if(d&&!pos.ui&&a&&a[0]!=='m1'){st.RTk=1;key(a[0],1);return;}if(!d&&st.RTk){st.RTk=0;key(a[0],0);return;}d?tDown(0):tUp(0);});}
/* ---------- Kopf und Kamera ---------- */
let org=null;const look={y:null,p:0,g:.0025};
function relPose(t,o){const p=V(20).set(t.position.x-org.x,t.position.y-org.y,t.position.z-org.z),q=V.q[4].set(t.orientation.x,t.orientation.y,t.orientation.z,t.orientation.w);p.applyQuaternion(org.qi);o.position.copy(p);o.quaternion.copy(org.qi).multiply(q);}
const yawOf=q=>{const f=V(21).set(0,0,-1).applyQuaternion(q);return [Math.atan2(-f.x,-f.z),Math.asin(Math.max(-1,Math.min(1,f.y)))];};
let lastX=0,scl=1,dn=0,df=0;
function xframe(t,fr){if(!on)return;ses.requestAnimationFrame(xframe);const now=performance.now(),dt=Math.min(.05,(now-(lastX||now))/1000)||.011;lastX=now;tick++;const vp=fr.getViewerPose(ref);
 if(vp){if(!org){const q=vp.transform.orientation,p=vp.transform.position,y=yawOf(V.q[0].set(q.x,q.y,q.z,q.w))[0];org={x:p.x,y:p.y,z:p.z,qi:new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-y)};snap=0;look.y=null;}try{input(fr,dt);}catch(e){console.error(e);}}
 /* Spiel einen Schritt weiter */seen=null;passes=[];const L=[...RQ];RQ.clear();for(const [,cb] of L)try{cb(now);}catch(e){console.error(e);}
 if(!on)return;if(seen){main=seen;hdr=!!seen.rt;}if(vp)try{if(!main){if(!V.leer||V.leer.T!==T){V.leer={s:new T.Scene(),c:new T.PerspectiveCamera(60,1.6,.1,200),rt:null,T};V.leer.c.position.y=2;const f=new T.Mesh(new T.CircleGeometry(30,48),new T.MeshBasicMaterial({color:'#1c2a44'}));f.rotation.x=-Math.PI/2;V.leer.s.add(f);}const m0=V.leer;main=m0;hdr=false;passes=[{s:m0.s,clear:true}];draw(vp,fr,dt);main=null;}else draw(vp,fr,dt);}catch(e){console.error(e);W.VRERR2=String(e.stack||e);}
 snapT-=dt;if(!snapBusy&&snapT<=0&&(dirty||snapEmpty)){snapT=.33;try{shot();}catch(e){snapBusy=0;console.error(e);}}}
function draw(vp,fr,dt){const r=R.r,c=main.c;if(c.parent===null&&c.matrixAutoUpdate)c.updateMatrixWorld();const cp=V(0).setFromMatrixPosition(c.matrixWorld),cq=V.q[1].setFromRotationMatrix(V.m.extractRotation(c.matrixWorld));let [y,p]=yawOf(cq);const hq=V.q[2],vq=vp.transform.orientation;hq.copy(org.qi).multiply(V.q[0].set(vq.x,vq.y,vq.z,vq.w));const [hy,hp]=yawOf(hq);
 const rq=rig.quaternion;let keep=0;
let fp=!!C.fp;if(fp&&W.VRLOOK&&W.VRLOOK(0,0,1)===false){fp=false;look.y=null;}
 if(fp){/* Blick mit dem Kopf: Das Spiel dreht seine Kamera hinterher */if(look.y===null)look.y=y-hy;const ry=look.y+snap;rq.setFromAxisAngle(V(1).set(0,1,0),ry);let ey=ry+hy-y,ep=hp-p;ey-=Math.round(ey/6.28318)*6.28318;const H=W.VRLOOK;if(H)H(ry+hy,hp);else if(lockEl||game3&&bt===0){const m=Math.max(-90,Math.min(90,-ey/look.g)),n=Math.max(-90,Math.min(90,-ep/look.g));if(Math.abs(ey)>.004||Math.abs(ep)>.004){const o=look.o;if(o&&Math.abs(o.m)>4){let d=y-o.y;d-=Math.round(d/6.28318)*6.28318;const g=-d/o.m;if(g>2e-4&&g<.02)look.g+=(g-look.g)*.2;}look.o={y,m:m*.8};mmove(m*.8,n*.8);}else look.o=null;}y=ry+hy;p=hp;}
 else{const lim=.35;keep=p<-lim?p+lim:p>lim?p-lim:0;V.e.set(keep,y,0);rq.setFromEuler(V.e);}
 let s=C.s||0;if(!s){s=1;if(p<-.3&&!fp){const d=Math.min(400,Math.abs(cp.y)/Math.max(.25,-Math.sin(p)));s=Math.max(1,Math.min(60,d/7));}}scl+=(s-scl)*(tick<5?1:Math.min(1,dt*3));rig.position.copy(cp);rig.scale.setScalar(scl);
 /* Tafeln in der Bildebene der Spielkamera */const fov=c.fov*Math.PI/180/(c.zoom||1),ih=2*DIST*Math.tan(Math.min(fov,1.45)/2),asp=innerWidth/innerHeight,ga=gb?gb.w/gb.h:asp;const iq=V.q[3];if(fp){iq.copy(rq).invert().multiply(cq);}else{V.e.set(p-keep,0,0);iq.setFromEuler(V.e);}img.quaternion.copy(iq);img.position.set(0,0,-DIST).applyQuaternion(iq);img.h=ih;img.w=ih*ga;
 const ph=game3?Math.min(1.75,ih*.86):1.85;let pd=DIST*.96;const md=D.querySelector('#modal:not(.hidden),.on-ov,#dlg:not([hidden]),#menu:not([hidden])');if(game3&&D.body.classList.contains('ingame')&&!md){pan.quaternion.copy(iq);pan.position.set(0,0,-pd).applyQuaternion(iq);}else{pan.quaternion.identity();pan.position.set(0,-.05,-2.1);}pan.h=ph;pan.w=ph*asp;pan.scale.set(pan.w,pan.h,1);pan.visible=!snapEmpty;
 if(game3&&ovC&&ovC.isConnected){if(!ovT||ovT.image!==ovC){ovT=V.srgb(new T.CanvasTexture(ovC));ov.material.map=ovT;ov.material.needsUpdate=true;ovT.k='';}const k=ovC.width+'x'+ovC.height;if(ovT.k!==k){ovT.dispose();ovT.k=k;}if(tick%2===0)ovT.needsUpdate=true;ov.visible=true;ov.quaternion.copy(iq);ov.position.copy(img.position);ov.scale.set(img.w,img.h,1);}else ov.visible=false;
 rig.updateMatrixWorld(true);if(card.visible){const h=V(30).set(vp.transform.position.x-org.x,vp.transform.position.y-org.y,vp.transform.position.z-org.z).applyQuaternion(org.qi);card.position.set(-1.0,-.12,-.95);V.m.lookAt(h,card.position,V(31).set(0,1,0));card.quaternion.setFromRotationMatrix(V.m);}aim();rig.updateMatrixWorld(true);
 const vs=vp.views;{const n=Math.max(.05,Math.min(c.near,1)),f=c.far;if(dn!==n||df!==f){dn=n;df=f;ses.updateRenderState({depthNear:n,depthFar:f});}}r.setRenderTargetFramebuffer(xrt,layer.framebuffer);const fw=layer.framebufferWidth,fh=layer.framebufferHeight;if(xrt.width!==fw||xrt.height!==fh){xrt.width=fw;xrt.height=fh;xrt.viewport.set(0,0,fw,fh);xrt.scissor.set(0,0,fw,fh);}
 inner=true;const ac=r.autoClear,sa=r.shadowMap;if(sh0===null&&sa.autoUpdate){sh0=true;}if(sh0){sa.autoUpdate=false;sa.needsUpdate=tick%2===0;}const go=(a,b)=>R.render.call(r,a,b);
 try{r.setRenderTarget(xrt);xrt.scissorTest=false;xrt.viewport.set(0,0,fw,fh);r.setRenderTarget(xrt);r.clear(true,true,true);
  vs.forEach((v,i)=>{const e=eyes[i]||eyes[1],w=layer.getViewport(v),t=v.transform;const ep=V(3).set(t.position.x-org.x,t.position.y-org.y,t.position.z-org.z).applyQuaternion(org.qi).multiplyScalar(scl).applyQuaternion(rq).add(cp),eq=V.q[5].copy(rq).multiply(org.qi).multiply(V.q[0].set(t.orientation.x,t.orientation.y,t.orientation.z,t.orientation.w));
   e.matrixWorld.compose(ep,eq,V(4).set(1,1,1));e.matrixWorldInverse.copy(e.matrixWorld).invert();e.position.copy(ep);e.quaternion.copy(eq);e.projectionMatrix.fromArray(v.projectionMatrix);e.projectionMatrixInverse.copy(e.projectionMatrix).invert();e.near=c.near;e.far=c.far;e.fov=c.fov;e.layers.mask=c.layers.mask;
   const vpx=()=>{xrt.viewport.set(w.x,w.y,w.width,w.height);xrt.scissor.set(w.x,w.y,w.width,w.height);xrt.scissorTest=true;r.setRenderTarget(xrt);};
   if(hdr){if(!hrt||hrt.width!==w.width||hrt.height!==w.height){hrt&&hrt.dispose();hrt=new T.WebGLRenderTarget(w.width,w.height,{type:T.HalfFloatType,samples:2,stencilBuffer:false});}r.setRenderTarget(hrt);r.autoClear=false;r.clear(true,true,true);r.autoClear=true;go(main.s,e);vpx();r.autoClear=false;blit.m.uniforms.t.value=hrt.texture;let ex=1;try{ex=C.exp?C.exp():typeof WE!=='undefined'&&WE.exp||1;}catch(x){}blit.m.uniforms.e.value=ex;blit.s.children[0].material=blit.m;go(blit.s,blit.c);}
   else{vpx();passes.forEach((q,j)=>{r.autoClear=j===0||q.clear;go(q.s,e);});}
   r.autoClear=false;sa.needsUpdate=false;e.layers.mask=1;r.clearDepth();go(UI,e);});}
 finally{inner=false;r.autoClear=ac;xrt.scissorTest=false;r.setRenderTarget(null);}}
/* Strahl vom Controller auf die Tafeln */
function hit(o,d,m,w,h){const n=V(10).set(0,0,1).applyQuaternion(m.quaternion),k=d.dot(n);if(k>-1e-4)return null;const t=V(11).copy(m.position).sub(o).dot(n)/k;if(t<0)return null;const p=V(12).copy(d).multiplyScalar(t).add(o),l=V(13).copy(p).sub(m.position).applyQuaternion(V.q[0].copy(m.quaternion).invert());return {t,p,u:l.x/w+.5,v:.5-l.y/h};}
function aim(){const g=ctl[aimHand==='left'?0:1];ctl.forEach(c=>c.l.visible=c===g);if(!g.visible){dot.visible=false;return;}const o=g.b.position,d=V(14).set(0,0,-1).applyQuaternion(g.b.quaternion);let ui=null,len=4,h=snapEmpty?null:hit(o,d,pan,pan.w,pan.h),P=null;if(h&&h.u>=0&&h.u<=1&&h.v>=0&&h.v<=1){const x=h.u*innerWidth,y=h.v*innerHeight,e=under(x,y);if(e||press&&press.ui){ui=e;P=V(15).copy(h.p);len=h.t;pos.x=x;pos.y=y;}}
 if(!P){const q=hit(o,d,img,img.w,img.h);if(q){P=V(15).copy(q.p);len=q.t;pos.x=gb?gb.x+q.u*gb.w:q.u*innerWidth;pos.y=gb?gb.y+q.v*gb.h:q.v*innerHeight;}}pos.ui=ui;dot.visible=!!P&&!(lockEl&&!ui);if(P){dot.position.copy(P);dot.quaternion.copy(img.quaternion);dot.scale.setScalar(ui?.8:1.2);}g.l.scale.set(1,1,len);g.l.visible=!(lockEl&&!ui);
 if(press&&press.ui){press.px=pos.x;press.py=pos.y;const e=press.el;if(e.tagName==='INPUT'&&e.type==='range')setRng(e,pos.x);mev(e,'pointermove',pos.x,pos.y,-1);const sc=scroller(e);if(sc&&Math.abs(pos.y-press.y)>16){press.sc=1;sc.scrollTop-=pos.y-(press.ly??press.y);dirty=1;}press.ly=pos.y;}
 else if(!lockEl&&P&&(!C.fp)){const e=press?press.el:ui||canv(pos.x,pos.y);mev(e,'pointermove',pos.x,pos.y,-1);mev(e,'mousemove',pos.x,pos.y,0);}}
const scroller=e=>{for(;e&&e!==D.body;e=e.parentElement)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return game3?null:D.scrollingElement;};
if(IS3D&&HS)addEventListener('load',()=>setTimeout(fonts,1500));else if(IS3D)addEventListener('vrstart',fonts,{once:true});
})();
