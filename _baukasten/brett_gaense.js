window.HELP=`<h2>🦢 Gänsespiel</h2><p>Das alte Familien-Brettspiel! Würfle mit <b>zwei Würfeln</b> und lauf auf der Spirale bis ins Ziel auf Feld 63.</p><p>Viele Felder haben eine Überraschung – mit eigener Animation: Gänse lassen dich weiterfliegen, die Brücke bringt dich voran, im Labyrinth verläufst du dich …</p><p>Alle Regeln findest du unter <b>📜 Regeln</b>.</p>`;
const GEESE=[5,9,14,18,23,27,32,36,41,45,50,54,59];
const SPEC={6:{e:'🌉',n:'Brücke',c:'#5aa0ff'},19:{e:'🏡',n:'Gasthaus',c:'#e8a33a'},31:{e:'⛲',n:'Brunnen',c:'#3ec1d3'},42:{e:'🌀',n:'Labyrinth',c:'#a35cff'},52:{e:'🔒',n:'Gefängnis',c:'#6b7380'},58:{e:'🌪️',n:'Sturm',c:'#e0453a'},26:{e:'🍀',n:'Glücksfeld',c:'#2fbf71'},53:{e:'🍀',n:'Glücksfeld',c:'#2fbf71'},63:{e:'🏆',n:'Ziel',c:'#ffd23f'}};
const ICONS=['🐓','🌻','🐑','🍎','🌽','🐄','🦊','🍒','🐝','🌾','🐟','🦋','🍐','🐸','🌷','🐞','🥕','🍄','🐇','🌳','🐈','🍇','🐤','🏺','🧺','🌙','🌼','🐌','🦔','🍓'];
const GRULES=`<div class="rl"><h2>🦢 Gänsespiel – Anleitung</h2><p><b>Mitspieler:</b> 2 bis 4 · <b>Alter:</b> ab 5 Jahren · <b>Ziel:</b> Wer zuerst genau auf Feld 63 kommt, gewinnt.</p>
<h3>So wird gespielt</h3><ol><li>Alle Figuren stehen am Start.</li><li>Reihum wird mit <b>zwei Würfeln</b> gewürfelt und die Augensumme gezogen.</li><li>Mehrere Figuren dürfen auf demselben Feld stehen (Ausnahme: Brunnen und Gefängnis, siehe unten).</li></ol>
<h3>Die besonderen Felder</h3><ul>
<li>🦢 <b>Gänse</b> (5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59): Du fliegst noch einmal so viele Felder weiter, wie du gewürfelt hast!</li>
<li>🍀 <b>Glückswurf am Anfang:</b> Würfelst du beim allerersten Wurf <b>6 und 3</b>, darfst du sofort auf Feld 26. Bei <b>5 und 4</b> sogar auf Feld 53!</li>
<li>🌉 <b>Brücke (6):</b> Du gehst über die Brücke direkt auf Feld 12.</li>
<li>🏡 <b>Gasthaus (19):</b> Du machst Pause und setzt einmal aus.</li>
<li>⛲ <b>Brunnen (31):</b> Du bist hineingefallen und musst warten, bis ein anderer Spieler auf den Brunnen kommt und dich befreit. Dann musst er warten.</li>
<li>🌀 <b>Labyrinth (42):</b> Du verläufst dich und musst zurück auf Feld 30.</li>
<li>🔒 <b>Gefängnis (52):</b> Du sitzt fest, bis dich ein anderer Spieler befreit (wie beim Brunnen).</li>
<li>🌪️ <b>Sturm (58):</b> Ein Wirbelsturm weht dich zurück zum Start!</li></ul>
<h3>Das Ziel</h3><p>Du musst <b>genau</b> auf Feld 63 kommen. Würfelst du mehr, läufst du bis 63 und die übrigen Augen wieder zurück.</p><p>Wer zuerst auf 63 steht, hat gewonnen! 🏆</p></div>`;
let CELLS=[];
function spiral(n){const pos=[];let top=0,left=0,bot=n-1,right=n-1;while(top<=bot&&left<=right){for(let c=left;c<=right;c++)pos.push([bot,c]);bot--;for(let r=bot;r>=top;r--)pos.push([r,right]);right--;if(top<=bot){for(let c=right;c>=left;c--)pos.push([top,c]);top++;}if(left<=right){for(let r=top;r<=bot;r++)pos.push([r,left]);left++;}}return pos;}
const SP=spiral(9);
const GAME={key:'gaense-save',title:'Gänsespiel',N:63,dice:2,aspect:1,rules:GRULES,
  layout(W,H){CELLS=[];const m=W*.03,cw=(W-2*m)/9;for(let i=0;i<63;i++){const [r,c]=SP[i];CELLS[i]={x:m+cw*c+cw/2,y:m+cw*r+cw/2,r:cw*.46,cw};}CELLS[63]={x:W/2,y:H/2+cw*.15,r:cw*.8,cw};},
  cell(i){return CELLS[Math.max(0,Math.min(63,i))];},
  drawBoard(c,W,H,t){c.fillStyle='#2d6b2a';c.fillRect(0,0,W,H);c.strokeStyle='#d6302b';c.lineWidth=4;c.strokeRect(5,5,W-10,H-10);c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(10,10,W-20,H-20);
    for(let i=0;i<63;i++){const p=CELLS[i];const s=p.cw*.92;const goose=GEESE.includes(i),sp=SPEC[i];let col=i===0?'#ffffff':goose?'#fff1b0':sp?sp.c:['#f4e2a1','#e9d38a','#cfe8a8','#f2c98a'][i%4];
      c.fillStyle='#0004';c.beginPath();c.roundRect(p.x-s/2+2,p.y-s/2+3,s,s,s*.18);c.fill();c.fillStyle=col;c.beginPath();c.roundRect(p.x-s/2,p.y-s/2,s,s,s*.18);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
      const ic=i===0?'🏁':goose?'🦢':sp?sp.e:ICONS[i%ICONS.length];const bob=goose||sp?Math.sin(t*3+i)*s*.03:0;drawE(ic,p.x,p.y+s*.08+bob,s*.5,0,c);
      if(i>0){c.fillStyle=goose?'#d6302b':sp?'#fff':'#2a2a2a';c.font=`900 ${s*.26}px Nunito,sans-serif`;c.textAlign='left';c.textBaseline='top';c.fillText(i,p.x-s/2+s*.08,p.y-s/2+s*.05);}else{c.fillStyle='#2a2a2a';c.font=`900 ${s*.2}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='top';c.fillText('START',p.x,p.y-s/2+s*.06);}}
    // Ziel in der Mitte
    const z=CELLS[63];const zs=z.cw*2.6;const g=c.createRadialGradient(z.x,z.y,zs*.1,z.x,z.y,zs*.6);g.addColorStop(0,'#fff6c8');g.addColorStop(1,'#ffd23f');c.fillStyle=g;c.beginPath();c.roundRect(z.x-zs/2,z.y-zs/2-z.cw*.15,zs,zs*.95,zs*.2);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
    drawE('🦢',z.x-zs*.12,z.y-zs*.1+Math.sin(t*2)*3,zs*.38,0,c);drawE('🍰',z.x+zs*.2,z.y+zs*.12,zs*.22,0,c);drawE('🚩',z.x+zs*.24,z.y-zs*.24,zs*.2,Math.sin(t*3)*.15,c);c.fillStyle='#d6302b';c.font=`900 ${zs*.16}px Nunito,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('63',z.x-zs*.28,z.y+zs*.28);},
  async onRoll(p,v,sum){const first=p.first;p.first=false;
    if(first&&p.pos===0&&v.length===2&&((v.includes(6)&&v.includes(3))||(v.includes(5)&&v.includes(4)))){const to=v.includes(6)?26:53;say(`🍀 Glückswurf ${v.join('+')}! ${esc(p.name)} darf direkt auf Feld ${to}!`);await overlayAnim('lucky',{dur:1.4});big('🍀 GLÜCKSWURF!',`Direkt auf Feld ${to}`,1500);await moveTo(p,to,{dur:900,h:SZ*.25});fxBurst(GAME.cell(to).x,GAME.cell(to).y,'🍀',18);tone(523,.1);tone(784,.1,.1);tone(1046,.2,.2);await wait(400);return false;}
    await walkExact(p,sum);
    // Gänse (auch mehrmals hintereinander)
    let guard=0;while(GEESE.includes(p.pos)&&guard++<6){const c0=GAME.cell(p.pos);say(`🦢 Gans auf Feld ${p.pos}! ${esc(p.name)} fliegt noch ${sum} Felder weiter!`);big('🦢 GANS!',`Flieg ${sum} Felder weiter!`,1300);tone(880,.08);tone(1175,.1,.08);
      await overlayAnim('goose',{dur:1.3,x:c0.x,y:c0.y});let to=p.pos+sum;if(to>63)to=63-(to-63);const c1=GAME.cell(to);fxBurst(c0.x,c0.y,'🪶',10);await moveTo(p,to,{dur:950,h:SZ*.22});fxBurst(c1.x,c1.y,'🪶',8);await wait(250);}
    const cc=GAME.cell(p.pos);
    if(p.pos===6){say(`🌉 Die Brücke! ${esc(p.name)} läuft rüber auf Feld 12.`);big('🌉 Brücke!','Weiter auf Feld 12',1300);await overlayAnim('bridge',{dur:1.2,a:GAME.cell(6),b:GAME.cell(12)});await moveTo(p,12,{dur:1000,h:SZ*.12});fxBurst(GAME.cell(12).x,GAME.cell(12).y,'💧',12);}
    else if(p.pos===19){say(`🏡 Gasthaus! ${esc(p.name)} macht Pause und setzt einmal aus.`);big('🏡 Gasthaus','Einmal aussetzen 💤',1500);tone(330,.2);await overlayAnim('inn',{dur:1.6,x:cc.x,y:cc.y});p.skip=1;}
    else if(p.pos===31||p.pos===52){const isW=p.pos===31;const other=G.P.find(q=>q!==p&&q.pos===p.pos&&q.wait);if(other){other.wait=false;say(`${isW?'⛲':'🔓'} ${esc(p.name)} befreit ${esc(other.name)}! Jetzt muss ${esc(p.name)} warten.`);}else say(`${isW?'⛲ In den Brunnen gefallen':'🔒 Ins Gefängnis'}! ${esc(p.name)} wartet, bis jemand kommt.`);
      big(isW?'⛲ Brunnen!':'🔒 Gefängnis!',other?esc(other.name)+' ist frei!':'Warten, bis dich jemand befreit',1600);await overlayAnim(isW?'well':'jail',{dur:1.6,x:cc.x,y:cc.y});p.wait=true;if(other)fxBurst(GAME.cell(p.pos).x,GAME.cell(p.pos).y,'🎉',12);}
    else if(p.pos===42){say(`🌀 Labyrinth! ${esc(p.name)} verläuft sich und muss zurück auf Feld 30.`);big('🌀 Labyrinth!','Zurück auf Feld 30',1500);await overlayAnim('maze',{dur:1.5,x:cc.x,y:cc.y});await moveTo(p,30,{dur:900,h:SZ*.1});}
    else if(p.pos===58){say(`🌪️ Sturm! ${esc(p.name)} wird zurück zum Start geweht!`);big('🌪️ STURM!','Zurück zum Start!',1700);tone(150,.6,0,'sawtooth',.12);await overlayAnim('storm',{dur:1.8,x:cc.x,y:cc.y});await moveTo(p,0,{dur:1200,h:SZ*.35});fxBurst(GAME.cell(0).x,GAME.cell(0).y,'🍃',14);}
    else if(p.pos===26||p.pos===53){fxBurst(cc.x,cc.y,'🍀',8);}
    else if(p.pos!==63&&p.pos>0){fxBurst(cc.x,cc.y,'✨',5,.5);}
    await wait(400);return false;},
  drawOverlay(c,o,W,H,t){const k=o.t/o.dur,x=o.o.x,y=o.o.y,cw=CELLS[1].cw;
    if(o.kind==='goose'){const gx=-W*.2+k*W*1.4,gy=H*.45-Math.sin(k*Math.PI)*H*.25;for(let i=0;i<3;i++)drawE('🦢',gx-i*W*.12,gy+i*H*.05,W*.12-i*W*.02,-.2+Math.sin(t*14+i)*.15,c);for(let i=0;i<6;i++)drawE('🪶',gx-W*.1-i*W*.05,gy+Math.sin(t*5+i)*30+i*10,W*.04,t*3+i,c);}
    else if(o.kind==='bridge'){const a=o.o.a,b=o.o.b;c.strokeStyle='#8a5a2b';c.lineWidth=cw*.35;c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2-cw*1.5*Math.min(1,k*2),b.x,b.y);c.stroke();c.strokeStyle='#d4a46a';c.lineWidth=cw*.15;c.stroke();for(let i=0;i<8;i++)drawE('💧',a.x+(b.x-a.x)*i/8,(a.y+b.y)/2+cw*.6+Math.sin(t*8+i)*6,cw*.3,0,c);}
    else if(o.kind==='inn'){c.fillStyle=`rgba(10,15,40,${Math.sin(k*Math.PI)*.55})`;c.fillRect(0,0,W,H);drawE('🌙',W*.8,H*.2,W*.1,0,c);for(let i=0;i<4;i++){const kk=(k*2+i*.25)%1;drawE('💤',x+kk*cw*1.5,y-kk*cw*2.5,cw*(.4+kk*.4),0,c);}drawE('🛏️',x,y,cw*1.3,0,c);}
    else if(o.kind==='well'){for(let i=0;i<24;i++){const a=i/24*6.28+t;const rr=(k*3+i/24)%1;drawE('💧',x+Math.cos(a)*rr*cw*2,y-Math.sin(rr*Math.PI)*cw*2.2+rr*cw,cw*.35,0,c);}drawE('🪣',x,y-cw*1.6+Math.sin(t*6)*cw*.3,cw*.8,0,c);}
    else if(o.kind==='jail'){const drop=Math.min(1,k*2.2);c.strokeStyle='#333';c.lineWidth=cw*.12;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*cw*.25,y-cw*.7-(1-drop)*cw*3);c.lineTo(x+i*cw*.25,y+cw*.7-(1-drop)*cw*3);c.stroke();}c.strokeRect(x-cw*.62,y-cw*.7-(1-drop)*cw*3,cw*1.24,cw*1.4);if(drop>=1)drawE('🔒',x,y+cw*.85,cw*.5,Math.sin(t*12)*.2,c);}
    else if(o.kind==='maze'){c.save();c.translate(x,y);c.rotate(t*5);for(let r=6;r<cw*2.4;r+=7){c.strokeStyle=`hsla(${r*4},80%,60%,${1-k})`;c.lineWidth=3;c.beginPath();c.arc(0,0,r,r*.1,r*.1+4.5);c.stroke();}c.restore();drawE('❓',x+Math.cos(t*4)*cw,y+Math.sin(t*4)*cw,cw*.5,0,c);drawE('❓',x-Math.cos(t*4)*cw,y-Math.sin(t*4)*cw,cw*.5,0,c);}
    else if(o.kind==='storm'){c.fillStyle=`rgba(40,50,70,${Math.sin(k*Math.PI)*.45})`;c.fillRect(0,0,W,H);const sx=x+(W*.1-x)*k,sy=y+(H*.9-y)*k;for(let i=0;i<10;i++){const a=t*10+i;drawE(i%2?'🍃':'🍂',sx+Math.cos(a)*cw*(.6+i*.12),sy-i*cw*.25+Math.sin(a)*cw*.3,cw*.4,a,c);}drawE('🌪️',sx,sy-cw*.6,cw*2.2,Math.sin(t*20)*.1,c);if(Math.random()<.08){c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();let lx=Math.random()*W,ly=0;c.moveTo(lx,ly);for(let i=0;i<6;i++){lx+=(Math.random()-.5)*40;ly+=H/12;c.lineTo(lx,ly);}c.stroke();}}
    else if(o.kind==='lucky'){for(let i=0;i<16;i++){const a=i/16*6.28+t*2;drawE(i%2?'🍀':'⭐',W/2+Math.cos(a)*W*.3*k,H/2+Math.sin(a)*H*.3*k,W*.06,a,c);}}},
  finishFx(){const z=GAME.cell(63);fxBurst(z.x,z.y,'🎉',22,1.6);fxBurst(z.x,z.y,'🦢',6,1.2);fxBurst(z.x,z.y,'⭐',16,1.3);}};
GAME.preview=function(){const c=$('#pv');const w=Math.min(c.clientWidth||600,520),d=Math.min(2,devicePixelRatio||1);c.width=w*d;c.height=w*d;c.style.width=w+'px';c.style.height=w+'px';c.style.margin='0 auto';const x=c.getContext('2d');x.scale(d,d);GAME.layout(w,w);GAME.drawBoard(x,w,w,0);};
