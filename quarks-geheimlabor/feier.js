/* Die große Feier. Sie läuft, wenn man alle 18 Räume in unter zwei Stunden schafft.
   window.feier({sek, tone, ende, zeile}) legt eine Zeichenfläche über das Spiel:
   goldene Rakete -> Funken bilden die Schrift "UNTER 2 STUNDEN!" (zeile) -> Feuerwerk, Pokal,
   zwei tanzende Roboter und die Zeit, die hochzählt. Antippen beendet die Feier. */
window.feier=o=>{
 const tone=o.tone||(()=>{}),sek=o.sek||0;let zu=0;
 const schluss=()=>{if(zu)return;zu=1;o.ende&&o.ende()};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){schluss();return{stop:schluss}}
 document.exitPointerLock&&document.pointerLockElement&&document.exitPointerLock();
 const cv=document.createElement('canvas'),c=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);
 cv.id='feier';cv.setAttribute('role','img');cv.setAttribute('aria-label','Feuerwerk, eine goldene Rakete und tanzende Roboter feiern deinen Rekord. Tippe, um weiterzumachen.');
 cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:99;touch-action:none;cursor:pointer;transition:opacity .35s';
 document.body.append(cv);
 let W,H,u,t=0,last=performance.now(),raf,tx0=0;
 const size=()=>{W=innerWidth;H=innerHeight;u=Math.min(W,H*.7)/400;cv.width=W*dpr;cv.height=H*dpr};size();
 const R=Math.random,TAU=Math.PI*2,FONT='"Lilita One",Nunito,system-ui,sans-serif',
  FARB=['#ffc928','#f0503c','#2f8fe0','#4fae4a','#ff7ad1','#7df9ff','#b388ff'],
  klein=W<520,T_START=.6,T_KNALL=2.4,T_BUMM=6.4,T_ZAHL=8.6,T_TIPP=11,T_ENDE=26,
  cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),raus=p=>1-Math.pow(1-cl(p),3),
  feder=p=>{p=cl(p);return 1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2)};
 /* leuchtender Funke als kleines Bild, je Farbe einmal gemalt */
 const bild={},funke=col=>{if(bild[col])return bild[col];const k=document.createElement('canvas');k.width=k.height=32;const g=k.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.22,col);r.addColorStop(.55,col+'55');r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,32,32);return bild[col]=k};
 const P=[],SCH=[],KONF=[],einmal={},wenn=(k,T,fn)=>{if(t>=T&&!einmal[k]){einmal[k]=1;fn()}};
 const knall=(x,y,col,n,v,ring)=>{if(P.length>1700)return;const c2=FARB[Math.floor(R()*FARB.length)];for(let i=0;i<n;i++){const a=R()*TAU,s=v*(ring?1:.3+R()*.7);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:0,m:1.1+R()*.9,col:R()<.15?'#ffffff':ring&&i%2?c2:col,s:3.6+R()*3.2,g:95,dr:1.25})}
  tone(70+R()*30,.3,0,'sine');tone(1400+R()*900,.06,.05);tone(1900+R()*900,.05,.12)};
 /* Schrift aus Funken: Zielpunkte aus einem unsichtbaren Schriftbild lesen */
 const schrift=()=>{const k=document.createElement('canvas'),g=k.getContext('2d'),Z=['UNTER',o.zeile||'2 STUNDEN!'];let fs=Math.min(W*.2,H*.11,150);g.font=`${fs}px ${FONT}`;const w0=Math.max(...Z.map(z=>g.measureText(z).width));fs*=Math.min(1,W*.9/w0);
  k.width=Math.ceil(W);k.height=Math.ceil(fs*2.3);g.font=`${fs}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';Z.forEach((z,i)=>g.fillText(z,W/2,fs*(.6+i*1.08)));
  const d=g.getImageData(0,0,k.width,k.height).data,max=klein?850:1300;let st=3,pts;do{pts=[];for(let y=0;y<k.height;y+=st)for(let x=0;x<k.width;x+=st)if(d[(y*k.width+x)*4+3]>130)pts.push([x,y]);st++}while(pts.length>max);
  const oben=H*.3-fs*1.15;tx0=H*.3;for(const[x,y]of pts){const a=R()*TAU,s=120+R()*620;P.push({x:W/2,y:H*.3,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:0,m:9,col:['#ffc928','#ffe58a','#ff9d2e','#ffffff'][Math.floor(R()*4)],s:2.2+R()*1.6,tx:x,ty:y+oben,d:.2+R()*.7,ph:R()*TAU})}};
 const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.fill()},
  kreis=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fill()},
  stern=(x,y,r,dreh=0)=>{c.beginPath();for(let i=0;i<10;i++){const a=dreh-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()};
 /* die goldene Rakete */
 const rakete=(x,y)=>{c.save();c.translate(x,y);c.scale(u*1.25,u*1.25);
  const f=36+R()*22;let g=c.createLinearGradient(0,28,0,28+f);g.addColorStop(0,'#fff6c2');g.addColorStop(.4,'#ff9d2e');g.addColorStop(1,'#f0503c00');c.fillStyle=g;c.beginPath();c.moveTo(-11,28);c.quadraticCurveTo(0,28+f*1.6,11,28);c.fill();
  c.fillStyle='#f0503c';c.beginPath();c.moveTo(-14,6);c.lineTo(-30,34);c.lineTo(-12,28);c.fill();c.beginPath();c.moveTo(14,6);c.lineTo(30,34);c.lineTo(12,28);c.fill();
  g=c.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#dc9d10');g.addColorStop(.45,'#ffe58a');g.addColorStop(1,'#dc9d10');c.fillStyle=g;c.beginPath();c.moveTo(0,-52);c.quadraticCurveTo(20,-22,15,30);c.lineTo(-15,30);c.quadraticCurveTo(-20,-22,0,-52);c.fill();
  c.fillStyle='#12303a';kreis(0,-10,8.5);c.fillStyle='#7df9ff';kreis(0,-10,6);c.fillStyle='#fff';kreis(-2,-12,2);c.restore()};
 /* ein tanzender Roboter: x, y = Füße, s = Größe, ph = versetzt den Takt */
 const robo=(x,y,s,ph)=>{const hupf=Math.abs(Math.sin(t*6+ph))*16,k=Math.sin(t*3+ph)*.13;c.save();c.translate(x,y);
  c.fillStyle='#0006';c.beginPath();c.ellipse(0,2*s,(34-hupf*.5)*s,6*s,0,0,TAU);c.fill();
  c.translate(0,-hupf*s);c.rotate(k);c.scale(s,s);c.lineCap='round';
  c.fillStyle='#b9c2c7';rr(-21,-30,15,30,5);rr(6,-30,15,30,5);
  for(const d of[-1,1]){c.save();c.translate(d*31,-80);c.rotate(-d*(2.55+Math.sin(t*9+ph+d)*.5));c.fillStyle='#b9c2c7';rr(-6,0,12,40,6);c.fillStyle='#f4f6f7';kreis(0,43,8.5);c.restore()}
  c.fillStyle='#f4f6f7';rr(-31,-92,62,68,15);c.fillStyle='#dfe5e8';rr(-31,-40,62,16,8);
  ['#f0503c','#ffc928','#4fae4a'].forEach((f,i)=>{c.fillStyle=(Math.floor(t*6+ph)+i)%3?f+'55':f;kreis(-15+i*15,-58,5.5)});
  c.fillStyle='#f4f6f7';rr(-35,-146,70,52,17);c.fillStyle='#12181c';rr(-27,-138,54,34,11);
  c.strokeStyle='#58e6ff';c.lineWidth=4.5;for(const d of[-1,1]){c.beginPath();c.arc(d*12.5,-117,6.5,Math.PI*1.12,Math.PI*1.88);c.stroke()}
  c.beginPath();c.arc(0,-116,6,Math.PI*.15,Math.PI*.85);c.stroke();
  c.strokeStyle='#b9c2c7';c.lineWidth=3.5;c.beginPath();c.moveTo(0,-146);c.lineTo(0,-162);c.stroke();c.fillStyle=FARB[Math.floor(t*5+ph)%FARB.length];kreis(0,-167,6.5);c.restore()};
 /* der Pokal: x, y = Fuß, s = Größe */
 const pokal=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='#0006';c.beginPath();c.ellipse(0,2,64,9,0,0,TAU);c.fill();
  c.fillStyle='#7a4420';rr(-50,-28,100,28,6);c.fillStyle='#a05c2c';rr(-50,-28,100,9,5);
  let g=c.createLinearGradient(-58,0,58,0);g.addColorStop(0,'#c98a0a');g.addColorStop(.35,'#fff0a8');g.addColorStop(.6,'#ffc928');g.addColorStop(1,'#b97a06');c.fillStyle=g;
  rr(-34,-40,68,13,5);rr(-10,-70,20,32,4);
  c.strokeStyle='#dc9d10';c.lineWidth=11;c.lineCap='round';for(const d of[-1,1]){c.beginPath();c.moveTo(d*54,-160);c.quadraticCurveTo(d*98,-160,d*88,-128);c.quadraticCurveTo(d*78,-100,d*42,-98);c.stroke()}
  c.beginPath();c.moveTo(-58,-178);c.lineTo(58,-178);c.quadraticCurveTo(58,-86,0,-64);c.quadraticCurveTo(-58,-86,-58,-178);c.fill();
  c.fillStyle='#fff8d6';rr(-61,-184,122,12,6);
  c.fillStyle='#fff';c.globalAlpha=.9;stern(0,-128,25+Math.sin(t*5)*2.5,Math.sin(t*2)*.25);c.globalAlpha=1;
  /* Glitzer um den Pokal */
  for(let i=0;i<6;i++){const a=t*1.3+i*TAU/6,r=92+Math.sin(t*3+i)*10,gl=.5+.5*Math.sin(t*7+i*2);c.globalAlpha=gl;c.fillStyle='#fff6c2';stern(Math.cos(a)*r,-118+Math.sin(a)*r*.62,7*gl+2,t)}c.globalAlpha=1;c.restore()};
 const text=(s,x,y,px,fill,rand=px*.16)=>{c.font=`${px}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=rand;c.strokeStyle='#0a0f1ecc';c.strokeText(s,x,y);c.fillStyle=fill;c.fillText(s,x,y)};
 const uhr=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
 function bildMalen(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  /* kurzes Wackeln nach jedem großen Knall */
  const wk=Math.max(0,.4-Math.abs(t-T_KNALL-.2)*2,.45-Math.abs(t-T_BUMM-.22)*2)*26;if(wk>0)c.translate((R()-.5)*wk,(R()-.5)*wk);
  c.fillStyle=`rgba(4,6,20,${.66*cl(t/.5)})`;c.fillRect(-30,-30,W+60,H+60);
  const my=H*(H>W?.82:.9),a2=cl((t-T_BUMM)/1);
  /* drehende Lichtstrahlen */
  if(a2>0){c.save();c.translate(W/2,my-120*u);c.rotate(t*.22);const r=Math.hypot(W,H);for(let i=0;i<14;i++){c.fillStyle=i%2?`rgba(255,201,40,${.13*a2})`:`rgba(125,249,255,${.07*a2})`;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,i*TAU/14,i*TAU/14+TAU/28);c.fill()}c.restore()}
  /* Ablauf */
  wenn('start',T_START,()=>{for(let i=0;i<16;i++)tone(180+i*55,.13,i*.105,'sawtooth')});
  wenn('knall',T_KNALL,()=>{schrift();[523,659,784,1047].forEach((h,i)=>tone(h,.5,i*.07));tone(60,.5,0,'sine');tone(90,.4,.05,'square')});
  wenn('bumm',T_BUMM,()=>{for(const p of P)if(p.tx!==undefined){const dx=p.x-W/2,dy=p.y-tx0,l=Math.hypot(dx,dy)||1,s=160+R()*520;p.vx=dx/l*s;p.vy=dy/l*s-120;p.tx=undefined;p.l=0;p.m=1+R()*1.2;p.g=150;p.dr=1.1}
   tone(55,.6,0,'sine');tone(80,.5,.04,'square');[392,523,659,784,1047,1319].forEach((h,i)=>tone(h,.35,.15+i*.09));for(let i=0;i<(klein?60:90);i++)KONF.push({x:R()*W,y:-R()*H,v:70+R()*110,w:R()*TAU,dw:(R()-.5)*7,col:FARB[i%FARB.length],b:6+R()*6,p:R()*TAU})});
  wenn('pokal',6.9,()=>{[262,330,392,523].forEach((h,i)=>tone(h,.6,i*.02))});
  wenn('lied',8,()=>{[523,523,659,784,659,784,1047].forEach((h,i)=>tone(h,.22,i*.16))});
  wenn('ding',T_ZAHL+1.6,()=>{[1047,1319,1568,2093].forEach((h,i)=>tone(h,.5,i*.05));knall(W/2,H*.33,'#ffc928',klein?50:80,300,1)});
  /* Feuerwerk steigt auf */
  if(t>T_BUMM+.2&&t<T_ENDE-1&&(einmal.nx||0)<t){einmal.nx=t+(t<T_TIPP?.24+R()*.34:.5+R()*.7);SCH.push({x:W*(.08+R()*.84),y1:H*(.1+R()*.38),t0:t,d:.55+R()*.3,col:FARB[Math.floor(R()*FARB.length)],w:(R()-.5)*60})}
  c.globalCompositeOperation='lighter';
  for(let i=SCH.length-1;i>=0;i--){const s=SCH[i],p=(t-s.t0)/s.d;if(p>=1){SCH.splice(i,1);knall(s.x+s.w,s.y1,s.col,klein?64:110,(210+R()*170)*Math.max(.8,Math.min(W,H)/520),R()<.3);continue}const e=raus(p),x=s.x+s.w*e,y=H+(s.y1-H)*e;for(let k=0;k<5;k++){c.globalAlpha=.9-k*.17;c.drawImage(funke(s.col),x-5,y+k*9-5,10,10)}}
  /* Rakete mit Feuerschweif */
  if(t>T_START&&t<T_KNALL){const p=(t-T_START)/(T_KNALL-T_START),x=W/2+Math.sin(t*19)*3*u,y=H+70*u+(H*.3-H-70*u)*p*p;for(let i=0;i<4;i++)P.push({x:x+(R()-.5)*12*u,y:y+44*u,vx:(R()-.5)*50,vy:90+R()*150,l:0,m:.5+R()*.5,col:R()<.5?'#ff9d2e':'#ffc928',s:3+R()*3,g:0,dr:1});c.globalCompositeOperation='source-over';c.globalAlpha=1;rakete(x,y);c.globalCompositeOperation='lighter'}
  /* alle Funken bewegen und malen */
  for(let i=P.length-1;i>=0;i--){const p=P[i];let al;
   if(p.tx!==undefined){if(t-T_KNALL>p.d){p.vx+=((p.tx-p.x)*26-p.vx*7)*dt;p.vy+=((p.ty-p.y)*26-p.vy*7)*dt}else{const k=Math.exp(-2.2*dt);p.vx*=k;p.vy*=k}al=.72+.28*Math.sin(t*9+p.ph)}
   else{p.l+=dt;if(p.l>=p.m){P.splice(i,1);continue}const k=Math.exp(-p.dr*dt);p.vx*=k;p.vy=p.vy*k+p.g*dt;const q=1-p.l/p.m;al=Math.min(1,q*1.7)*(q<.45?.55+.45*Math.sin(t*40+i):1)}
   p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=al;const r=p.s*2.3;c.drawImage(funke(p.col),p.x-r,p.y-r,r*2,r*2)}
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  /* Blitz und Ringe beim Knall */
  for(const T of[T_KNALL,T_BUMM]){const q=t-T;if(q>0&&q<.9){c.strokeStyle=`rgba(255,230,140,${1-q/.9})`;for(let i=0;i<3;i++){c.lineWidth=(9-i*2.5)*u;c.beginPath();c.arc(W/2,H*.3,Math.max(0,q-i*.09)*Math.hypot(W,H)*.9,0,TAU);c.stroke()}c.fillStyle=`rgba(255,246,200,${.75*cl(1-q/.35)})`;c.fillRect(-30,-30,W+60,H+60)}}
  /* Pokal und Roboter */
  if(t>6.8){const s=feder((t-6.8)/.8)*u*(1+Math.sin(t*5)*.012),ab=Math.min(152*u,W/2-44*u);pokal(W/2,my+(1-raus((t-6.8)/.5))*H*.6,s);
   for(const d of[-1,1]){const p=raus((t-7.3-(d>0?.15:0))/.7);robo(W/2+d*(ab+(1-p)*W*.7),my+6*u,u*.86,d>0?1.3:0)}}
  /* Überschrift: jeder Buchstabe hüpft herein und tanzt in Regenbogenfarben */
  if(t>7.9){const S='BLITZ-MEISTER!';let px=Math.min(H*.105,120);c.font=`${px}px ${FONT}`;px*=Math.min(1,W*.92/c.measureText(S).width);c.font=`${px}px ${FONT}`;let x=W/2-c.measureText(S).width/2;const y=H*.15;
   for(let i=0;i<S.length;i++){const w=c.measureText(S[i]).width,p=(t-7.9-i*.06)/.45;if(p>0){const k=feder(p);c.save();c.translate(x+w/2,y+Math.sin(t*4.5+i*.55)*px*.09);c.rotate(Math.sin(t*3+i)*.06);c.scale(k,k);text(S[i],0,0,px,`hsl(${(t*90+i*26)%360} 95% 62%)`);c.restore();c.font=`${px}px ${FONT}`}x+=w}}
  /* die Zeit zählt hoch */
  if(t>T_ZAHL-.3){const p=cl((t-T_ZAHL)/1.6),n=Math.round(sek*raus(p)),px=Math.min(W*.24,H*.115,130),al=cl((t-T_ZAHL+.3)/.3),puls=p>=1?1+Math.max(0,.25-(t-T_ZAHL-1.6))*.9+Math.sin(t*4)*.02:1;c.globalAlpha=al;
   text('Alle 13 Räume in',W/2,H*.245,px*.3,'#fff');c.save();c.translate(W/2,H*.335);c.scale(puls,puls);const g=c.createLinearGradient(0,-px/2,0,px/2);g.addColorStop(0,'#fff6c2');g.addColorStop(.5,'#ffc928');g.addColorStop(1,'#e08a12');text(uhr(n),0,0,px,g);c.restore();
   if(p>=1)text('Minuten. Schneller als zwei Stunden!',W/2,H*.335+px*.72,Math.min(px*.25,W*.05),'#7df9ff');c.globalAlpha=1;
   if(p<1&&Math.floor(t*14)!==einmal.tk){einmal.tk=Math.floor(t*14);tone(900+p*900,.03)}}
  /* Konfetti */
  for(const k of KONF){k.y+=k.v*dt;k.w+=k.dw*dt;if(k.y>H+20){k.y=-20;k.x=R()*W}c.save();c.translate(k.x+Math.sin(t*2+k.p)*22,k.y);c.rotate(k.w);c.scale(1,Math.cos(t*5+k.p));c.fillStyle=k.col;c.fillRect(-k.b/2,-k.b*.75,k.b,k.b*1.5);c.restore()}
  if(t>T_TIPP){c.globalAlpha=.6+.4*Math.sin(t*4);text('Tippe, um weiterzumachen',W/2,H-Math.max(18,H*.028),Math.max(15,Math.min(20,W*.045)),'#fff',4);c.globalAlpha=1}
  if(t>T_ENDE)return stop();
  raf=requestAnimationFrame(bildMalen)}
 const taste=e=>{if(['Escape','Enter',' '].includes(e.key)&&t>1.2){e.preventDefault();e.stopPropagation();stop()}},tipp=e=>{e.preventDefault();if(t>1.2)stop()};
 function stop(){if(zu)return;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('keydown',taste,true);cv.style.opacity=0;cv.style.pointerEvents='none';setTimeout(()=>cv.remove(),380);schluss()}
 addEventListener('resize',size);addEventListener('keydown',taste,true);cv.addEventListener('pointerdown',tipp);
 raf=requestAnimationFrame(bildMalen);
 return{stop,get t(){return t},set t(v){t=v}}};
