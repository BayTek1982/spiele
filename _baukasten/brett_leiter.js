window.HELP=`<h2>🪜 Leiterspiel</h2><p>Würfle und lauf mit deiner Figur von Feld 1 bis Feld 100. Landest du genau am Fuß einer <b>Leiter</b> (rotes Feld), kletterst du sofort nach oben!</p><p>Tippe auf <b>🎲 Würfeln</b> oder direkt aufs Spielbrett. Wer zuerst genau auf 100 kommt, gewinnt.</p>`;
const LADDERS={6:27,14:19,21:53,31:42,33:38,46:62,51:59,57:96,65:85,68:80,70:76};const SLIDE={98:92};const AGAIN=[3];
const LRULES=`<div class="rl"><h2>🪜 Leiterspiel – Anleitung</h2><p><b>Mitspieler:</b> 2 bis 4 · <b>Alter:</b> ab 4 Jahren · <b>Ziel:</b> Wer zuerst Feld 100 erreicht, gewinnt.</p>
<h3>So wird gespielt</h3><ol><li>Alle Figuren stehen am Start (unten links).</li><li>Reihum wird mit <b>einem Würfel</b> gewürfelt. Die Figur zieht so viele Felder weiter, wie der Würfel zeigt.</li><li>Mehrere Figuren dürfen auf demselben Feld stehen.</li></ol>
<h3>Die roten Felder</h3><ul><li>🪜 <b>Leiter:</b> Landest du am unteren Ende einer Leiter, kletterst du sofort ganz nach oben (z. B. von 6 auf 27 oder von 57 auf 96).</li><li>🎲 <b>Feld 3:</b> Du darfst gleich noch einmal würfeln.</li><li>🛝 <b>Feld 98:</b> Oje – du rutschst hinunter auf Feld 92!</li></ul>
<h3>Leitern auf dem Brett</h3><p>6→27 · 14→19 · 21→53 · 31→42 · 33→38 · 46→62 · 51→59 · 57→96 · 65→85 · 68→80 · 70→76</p>
<h3>Das Ziel</h3><p>Du musst <b>genau</b> auf Feld 100 kommen. Würfelst du mehr, läufst du bis 100 und die übrigen Augen wieder zurück.</p><p>Wer zuerst auf 100 steht, hat gewonnen! 🏆</p></div>`;
let CELLS=[];
const GAME={key:'leiter-save',title:'Leiterspiel',N:100,dice:1,aspect:1.08,rules:LRULES,
  layout(W,H){CELLS=[];const m=W*.05,cw=(W-2*m)/10,top=m;for(let i=1;i<=100;i++){const r=Math.floor((i-1)/10),c0=(i-1)%10,c=r%2?9-c0:c0;CELLS[i]={x:m+cw*c+cw/2,y:top+cw*(9-r)+cw/2,r:cw*.44};}CELLS[0]={x:m+cw*.6,y:top+cw*10+(H-top-cw*10)/2,r:cw*.6};},
  cell(i){return CELLS[Math.max(0,Math.min(100,i))];},
  drawBoard(c,W,H,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe8ff');g.addColorStop(.18,'#8fd07a');g.addColorStop(1,'#4f9a3a');c.fillStyle=g;c.fillRect(0,0,W,H);
    // Landschaft
    c.fillStyle='#7cc56a';c.beginPath();c.moveTo(0,H*.16);for(let x=0;x<=W;x+=W/8)c.quadraticCurveTo(x+W/16,H*.09,x+W/8,H*.15);c.lineTo(W,0);c.lineTo(0,0);c.closePath();c.globalAlpha=.0;c.fill();c.globalAlpha=1;
    c.fillStyle='#ffffff'+'b0';for(let i=0;i<3;i++){const x=((t*8+i*W/2.5)%(W+120))-60;c.beginPath();c.ellipse(x,H*.03+i*8,34,10,0,0,6.28);c.fill();}
    const deco=[['🌳',.08,.62],['🌲',.93,.30],['🏡',.86,.78],['🐑',.6,.84],['🐴',.7,.34],['🚜',.4,.12],['🎈',.06,.08],['🦆',.5,.96],['🌻',.25,.55],['🛝',.12,.47]];for(const [e,x,y] of deco)drawE(e,x*W,y*H,W*.06,0,c);
    // Weg
    c.strokeStyle='#e8d29a';c.lineWidth=W*.035;c.lineCap='round';c.lineJoin='round';c.globalAlpha=.55;c.beginPath();for(let i=0;i<=100;i++){const p=CELLS[i];i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);}c.stroke();c.globalAlpha=1;
    // Leitern
    const ladder=(a,b,col)=>{const A=CELLS[a],Bc=CELLS[b];const dx=Bc.x-A.x,dy=Bc.y-A.y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,w=A.r*.55;c.strokeStyle=col;c.lineWidth=A.r*.2;c.lineCap='round';c.shadowColor='#0005';c.shadowBlur=4;
      for(const s of [-1,1]){c.beginPath();c.moveTo(A.x+nx*w*s,A.y+ny*w*s);c.lineTo(Bc.x+nx*w*s,Bc.y+ny*w*s);c.stroke();}const n=Math.max(3,Math.round(L/(A.r*.9)));c.lineWidth=A.r*.15;for(let k=1;k<n;k++){const f=k/n;c.beginPath();c.moveTo(A.x+dx*f+nx*w,A.y+dy*f+ny*w);c.lineTo(A.x+dx*f-nx*w,A.y+dy*f-ny*w);c.stroke();}c.shadowBlur=0;};
    for(const [a,b] of Object.entries(LADDERS))ladder(+a,b,'#ffffff');for(const [a,b] of Object.entries(SLIDE)){const A=CELLS[+a],Bc=CELLS[b];c.strokeStyle='#ffd23f';c.lineWidth=A.r*.55;c.globalAlpha=.85;c.beginPath();c.moveTo(A.x,A.y);c.quadraticCurveTo((A.x+Bc.x)/2+A.r*2,(A.y+Bc.y)/2,Bc.x,Bc.y);c.stroke();c.globalAlpha=1;}
    // Felder
    for(let i=1;i<=100;i++){const p=CELLS[i];const sp=LADDERS[i]||SLIDE[i]||AGAIN.includes(i);c.fillStyle=sp?'#d6202f':'rgba(255,255,255,.35)';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,p.r,0,6.28);c.fill();c.stroke();
      c.fillStyle=sp?'#fff':'#16357a';c.font=`900 ${p.r*.85}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(i,p.x,p.y+1);}
    for(const i of AGAIN)drawE('🎲',CELLS[i].x+CELLS[i].r*.75,CELLS[i].y-CELLS[i].r*.75,CELLS[i].r*.8,0,c);
    // Start & Ziel
    const s=CELLS[0];c.fillStyle='#ffffffd0';c.beginPath();c.roundRect(s.x-s.r*1.1,s.y-s.r*.8,s.r*3.4,s.r*1.6,s.r*.5);c.fill();c.fillStyle='#16357a';c.font=`900 ${s.r*.6}px Nunito,sans-serif`;c.textAlign='left';c.fillText('🏁 START',s.x-s.r*.9,s.y+2);
    const z=CELLS[100];drawE('🏆',z.x,z.y-z.r*1.3,z.r*1.1,Math.sin(t*3)*.15,c);},
  async onRoll(p,v,sum){await walkExact(p,sum);let again=false;const here=GAME.cell(p.pos);
    if(LADDERS[p.pos]){const to=LADDERS[p.pos];say(`🪜 ${esc(p.name)} klettert die Leiter hoch: ${p.pos} → ${to}!`);big('🪜 Leiter!',`${p.pos} → ${to}`,1400);tone(523,.08);tone(659,.08,.08);tone(784,.08,.16);tone(1046,.15,.24);
      const A=GAME.cell(p.pos),Bc=GAME.cell(to);overlay={kind:'climb',t:0,dur:1.4,o:{a:A,b:Bc}};const steps=6;for(let k=1;k<=steps;k++){const f=k/steps;const pt={x:A.x+(Bc.x-A.x)*f,y:A.y+(Bc.y-A.y)*f};await new Promise(r=>{const a0=tokenXY(p);anim={p,a:a0,b:pt,t:0,dur:180/(S.speed||1),h:SZ*.012,res:()=>{anim=null;r();}};});fxBurst(pt.x,pt.y,'✨',3,.5);tone(600+k*80,.04);}p.pos=to;fxBurst(Bc.x,Bc.y,'⭐',16);}
    else if(SLIDE[p.pos]){const to=SLIDE[p.pos];say(`🛝 Oje! ${esc(p.name)} rutscht hinunter auf ${to}.`);big('🛝 Rutsche!',`${p.pos} → ${to}`,1400);tone(900,.35,0,'sine',.08);const A=GAME.cell(p.pos);await moveTo(p,to,{dur:900,h:-SZ*.06});fxBurst(GAME.cell(to).x,GAME.cell(to).y,'💨',10);}
    else if(AGAIN.includes(p.pos)){say(`🎲 Feld ${p.pos}: ${esc(p.name)} darf noch einmal würfeln!`);big('🎲 Nochmal würfeln!','',1200);fxBurst(here.x,here.y,'🎲',8);again=true;}
    await wait(500);return again;},
  drawOverlay(c,o,W,H,t){if(o.kind==='climb'){const k=o.t/o.dur;const A=o.o.a,Bc=o.o.b;c.strokeStyle=`rgba(255,240,120,${1-k})`;c.lineWidth=A.r*.9;c.lineCap='round';c.beginPath();c.moveTo(A.x,A.y);c.lineTo(A.x+(Bc.x-A.x)*Math.min(1,k*1.4),A.y+(Bc.y-A.y)*Math.min(1,k*1.4));c.stroke();}},
  finishFx(){const z=GAME.cell(100);fxBurst(z.x,z.y,'🎉',20,1.5);fxBurst(z.x,z.y,'⭐',16,1.2);}};
// Vorschau im Menü
GAME.preview=function(){const c=$('#pv');const w=c.clientWidth||600,d=Math.min(2,devicePixelRatio||1);const h=Math.min(w*GAME.aspect,420);c.width=w*d;c.height=h*d;c.style.height=h+'px';const x=c.getContext('2d');x.scale(d,d*(h/(w*GAME.aspect)));GAME.layout(w,w*GAME.aspect);GAME.drawBoard(x,w,w*GAME.aspect,0);};
