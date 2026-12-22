/* Infinity Games – saisonale Designs (Weihnachten, Silvester, Winter, Fasching, Ostern, Frühling, Sommer, Herbst, Halloween)
   Wahl: localStorage 'bs-season' = 'auto' | 'aus' | <id>; zum Testen ?saison=<id> */
/* Familien-Turnier: Knopf zurück zum Turnier im ausgelosten Spiel */
(function(){try{var T=JSON.parse(localStorage.getItem('bs-turnier'));if(!T||!T.g||location.pathname.split('/').filter(Boolean)[0]!==T.g)return;
  var a=document.createElement('a');a.href='/familien-turnier/';a.id='turnierBtn';a.textContent='🎉 Zum Turnier';a.style.cssText='position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:40;background:#ffcf4a;color:#14181e;font:900 15px Nunito,system-ui,sans-serif;text-decoration:none;border-radius:999px;padding:10px 16px;box-shadow:0 6px 18px #0008';
  var st=document.createElement('style');st.textContent='body.ingame #turnierBtn{display:none}#app{padding-bottom:70px}';document.head.appendChild(st);document.body.appendChild(a);}catch(e){}})();
(function(){
'use strict';
var SEASONS={
 weihnachten:{n:'Weihnachten',e:'🎄',greet:'🎄 Frohe Weihnachten!',parts:['snow','snow','snow','star'],glow:['#ff3b3b','#1fa050'],garland:1,deco:'🎄'},
 silvester:{n:'Silvester & Neujahr',e:'🎆',greet:'🎆 Guten Rutsch!',parts:['spark'],fireworks:1,glow:['#ffd23f','#b07aff'],deco:'🎆'},
 winter:{n:'Winter',e:'⛄',greet:'⛄ Schöne Winterzeit!',parts:['snow'],glow:['#8fd0ff','#ffffff'],deco:'❄️'},
 fasching:{n:'Fasching',e:'🎭',greet:'🎭 Helau und Alaaf – fröhlichen Fasching!',parts:['confetti','confetti','streamer'],glow:['#ff4fd8','#ffd23f'],deco:'🎭'},
 ostern:{n:'Ostern',e:'🐰',greet:'🐰 Frohe Ostern!',parts:['egg','petal','petal'],glow:['#ffb3d9','#b3ffd1'],deco:'🐣'},
 fruehling:{n:'Frühling',e:'🌸',greet:'🌸 Hallo Frühling!',parts:['petal','petal','butterfly'],glow:['#ff9ed1','#9effb0'],deco:'🌷'},
 sommer:{n:'Sommer',e:'☀️',greet:'☀️ Schöne Sommerzeit!',parts:['bubble','firefly'],sun:1,glow:['#ffcf3f','#3fd0ff'],deco:'🏖️'},
 herbst:{n:'Herbst',e:'🍂',greet:'🍂 Gemütliche Herbstzeit!',parts:['leaf'],glow:['#ff8a1f','#c0392b'],deco:'🍁'},
 halloween:{n:'Halloween',e:'🎃',greet:'🎃 Schaurig-schönes Halloween!',parts:['bat','bat','leaf'],web:1,glow:['#ff7a00','#8a2be2'],deco:'🎃'}
};
var ORDER=['auto','weihnachten','silvester','winter','fasching','ostern','fruehling','sommer','herbst','halloween','aus'];
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da);}
function autoSeason(d){d=d||new Date();var y=d.getFullYear(),m=d.getMonth()+1,day=d.getDate();var t=new Date(y,m-1,day).getTime(),DAY=864e5;
  if(m===12&&day<=26)return 'weihnachten';if(m===12&&day>=27||m===1&&day<=6)return 'silvester';
  if(m===10&&day>=20||m===11&&day<=2)return 'halloween';
  var ea=easter(y).getTime();if(t>=ea-7*DAY&&t<=ea+7*DAY)return 'ostern';if(t>=ea-52*DAY&&t<=ea-47*DAY)return 'fasching';
  if(m===1||m===2)return 'winter';if(m>=3&&m<=5)return 'fruehling';if(m>=6&&m<=8)return 'sommer';if(m>=9&&m<=11)return 'herbst';return 'winter';}
function getChoice(){var q=(location.search.match(/[?&]saison=([a-z]+)/)||[])[1];if(q&&(SEASONS[q]||q==='aus'))return q;try{return JSON.parse(localStorage.getItem('bs-season'))||'auto';}catch(e){return 'auto';}}
function current(){var c=getChoice();if(c==='aus')return null;return c==='auto'?autoSeason():(SEASONS[c]?c:autoSeason());}
var ID=current(),S=ID&&SEASONS[ID];
window.SEASON={id:ID,list:SEASONS,order:ORDER,auto:autoSeason,choice:getChoice,set:function(v){try{localStorage.setItem('bs-season',JSON.stringify(v));}catch(e){}location.reload();}};
var startPage=!!document.getElementById('pcard');
/* ---------- Stil ---------- */
var css='#seasonFx{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0}'+
 'body>#app,body>main{position:relative;z-index:1}body.ingame #seasonFx,body.noSeason #seasonFx{display:none}'+
 '#seasonGarland{position:fixed;left:0;right:0;top:0;height:22px;pointer-events:none;z-index:3;overflow:hidden}body.ingame #seasonGarland{display:none}@media(max-width:700px){body.seasonLights:not(.ingame)>#app{padding-top:27px}}'+
 '#seasonGarland i{position:absolute;top:6px;width:10px;height:14px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;animation:sgBlink 1.6s infinite}'+
 '#seasonGarland:before{content:"";position:absolute;left:0;right:0;top:-12px;height:20px;border-bottom:2px solid #1d6b33;border-radius:0 0 50% 50%/0 0 100% 100%}'+
 '@keyframes sgBlink{0%,100%{opacity:1;filter:drop-shadow(0 0 6px currentColor)}50%{opacity:.35;filter:none}}'+
 '.seasonBar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 14px;padding:10px 14px;border-radius:18px;border:1px solid var(--line,#ffffff22);background:linear-gradient(120deg,color-mix(in srgb,var(--sg1) 22%,var(--card,#111)),color-mix(in srgb,var(--sg2) 18%,var(--card,#111)));font-weight:900;font-size:15px;position:relative;overflow:hidden}'+
 '.seasonBar .sgE{font-size:28px;animation:sgBob 2.4s ease-in-out infinite}.seasonBar small{display:block;font-weight:700;opacity:.75;font-size:12px}'+
 '.seasonBar select{margin-left:auto;border-radius:10px;padding:6px 8px;font-weight:800;background:var(--card2,#222);color:var(--txt,#fff);border:1px solid var(--line,#444);font-size:13px}'+
 '@keyframes sgBob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-4px) rotate(6deg)}}'+
 '.sgDeco{display:inline-block;margin-left:6px;animation:sgBob 2.4s ease-in-out infinite;font-size:.85em}'+
 'html{background:var(--bg2,#141920)}body.seasonOn{background-image:radial-gradient(60vw 40vh at 0% 0%,color-mix(in srgb,var(--sg1) 16%,transparent),transparent 70%),radial-gradient(60vw 40vh at 100% 0%,color-mix(in srgb,var(--sg2) 14%,transparent),transparent 70%),linear-gradient(180deg,var(--bg1,#1f2630),var(--bg2,#141920))!important;background-attachment:fixed!important}'+
 '#seasonWeb{position:fixed;top:0;right:0;width:150px;height:150px;pointer-events:none;z-index:0;opacity:.55}body.ingame #seasonWeb{display:none}'+
 '@media (prefers-reduced-motion:reduce){#seasonFx{display:none}.seasonBar .sgE,.sgDeco,#seasonGarland i{animation:none}}';
function addStyle(){var st=document.createElement('style');st.id='seasonCss';st.textContent=css;document.head.appendChild(st);}
function daysTo(m,d){var n=new Date();var t=new Date(n.getFullYear(),m-1,d);var diff=Math.ceil((t-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);return diff;}
function greetText(){if(!S)return '';var g=S.greet,sub='';
  if(ID==='weihnachten'){var k=daysTo(12,24);sub=k>1?'Noch '+k+' Tage bis Heiligabend':k===1?'Morgen ist Heiligabend!':k===0?'Heute ist Heiligabend! ✨':'Schöne Feiertage!';}
  else if(ID==='silvester'){var n=new Date();if(n.getMonth()===0){g='🎉 Frohes neues Jahr '+n.getFullYear()+'!';sub='Viel Spaß mit neuen Rekorden!';}else{var k2=daysTo(12,31);sub=k2>0?'Noch '+k2+(k2===1?' Tag':' Tage')+' bis Silvester':'Heute ist Silvester!';}}
  else if(ID==='halloween'){var k3=daysTo(10,31);sub=k3>0?'Noch '+k3+(k3===1?' Tag':' Tage')+' bis Halloween':k3===0?'Heute ist Halloween! 👻':'Süßes oder Saures!';}
  else if(ID==='ostern'){sub='Viel Spaß beim Eiersuchen!';}else if(ID==='sommer'){sub='Ab ans Wasser – oder an die Spiele!';}else if(ID==='herbst'){sub='Perfekt für einen Spieleabend';}else if(ID==='winter'){sub='Kakao, Decke, Spiele!';}else if(ID==='fruehling'){sub='Alles blüht auf';}else if(ID==='fasching'){sub='Kostüm an und losspielen!';}
  return {g:g,sub:sub};}
function buildBar(){var main=document.querySelector('main');var pc=document.getElementById('pcard');if(!main||!pc)return;var bar=document.createElement('div');bar.className='seasonBar';bar.id='seasonBar';
  var ch=getChoice();var opts=ORDER.map(function(k){var l=k==='auto'?'🗓️ Automatisch':k==='aus'?'🚫 Aus':SEASONS[k].e+' '+SEASONS[k].n;return '<option value="'+k+'"'+(k===ch?' selected':'')+'>'+l+'</option>';}).join('');
  if(S){var gt=greetText();bar.innerHTML='<span class="sgE">'+S.e+'</span><span>'+gt.g+(gt.sub?'<small>'+gt.sub+'</small>':'')+'</span><select aria-label="Jahreszeit-Design" title="Jahreszeit-Design">'+opts+'</select>';}
  else{bar.innerHTML='<span>🎨 Jahreszeit-Design ist aus</span><select aria-label="Jahreszeit-Design">'+opts+'</select>';bar.style.setProperty('--sg1','#888');bar.style.setProperty('--sg2','#888');}
  main.insertBefore(bar,pc);bar.querySelector('select').onchange=function(){window.SEASON.set(this.value);};}
function decoHeader(){if(startPage||!S)return;var h=document.querySelector('#app > header h1, header h1');if(h&&!h.querySelector('.sgDeco')){var s=document.createElement('span');s.className='sgDeco';s.textContent=S.deco;s.title=S.n;h.appendChild(s);}}
function garland(){var g=document.createElement('div');g.id='seasonGarland';var cols=['#ff3b3b','#ffd23f','#3ea0ff','#2fbf55','#ff4fd8'];var n=Math.ceil(innerWidth/34);var h='';for(var i=0;i<n;i++){var c=cols[i%5];h+='<i style="left:'+(i*34+10)+'px;background:'+c+';color:'+c+';animation-delay:'+(i%5*.3)+'s;top:'+(5+Math.sin(i*.9)*3)+'px"></i>';}g.innerHTML=h;document.body.appendChild(g);document.body.classList.add('seasonLights');}
function web(){var s='<svg id="seasonWeb" viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg"><g stroke="#cfcfcf" stroke-width="1" fill="none">';var A=[];for(var a=0;a<=6;a++)A.push(a*Math.PI/12);
  A.forEach(function(an){s+='<line x1="150" y1="0" x2="'+(150-Math.cos(an)*170).toFixed(1)+'" y2="'+(Math.sin(an)*170).toFixed(1)+'"/>';});
  for(var r=25;r<=150;r+=25){var p='';A.forEach(function(an,i){var rr=r*(i%2?.92:1);p+=(i?'L':'M')+(150-Math.cos(an)*rr).toFixed(1)+' '+(Math.sin(an)*rr).toFixed(1)+' ';});s+='<path d="'+p+'"/>';}
  s+='</g><line x1="104" y1="0" x2="104" y2="72" stroke="#cfcfcf"/><text x="92" y="90" font-size="22">🕷️</text></svg>';var d=document.createElement('div');d.innerHTML=s;document.body.appendChild(d.firstChild);}
/* ---------- Teilchen ---------- */
var cv,ctx,W=0,H=0,DPR=1,P=[],FW=[],last=0,SPR={};
function emo(ch,sz){var k=ch+sz;if(SPR[k])return SPR[k];var c=document.createElement('canvas');c.width=c.height=sz*1.4;var x=c.getContext('2d');x.font=sz+'px "Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,sz*.7,sz*.75);SPR[k]=c;return c;}
function light(){return document.documentElement.dataset.theme==='light';}
function mk(kind,init){var p={k:kind,x:Math.random()*W,y:init?Math.random()*H:-30,s:1,r:Math.random()*6.28,vr:(Math.random()-.5)*2,ph:Math.random()*6.28};
  switch(kind){case 'snow':p.s=1.5+Math.random()*3;p.vy=18+p.s*10;p.vx=0;break;case 'star':p.s=10+Math.random()*6;p.vy=14;p.vx=0;break;
  case 'confetti':p.s=4+Math.random()*4;p.vy=40+Math.random()*40;p.c=['#ff4fd8','#ffd23f','#3ef0ff','#7dff6a','#ff6a3d','#a070ff'][Math.random()*6|0];break;
  case 'streamer':p.s=3;p.vy=35;p.c=['#ff4fd8','#ffd23f','#3ef0ff'][Math.random()*3|0];p.len=30+Math.random()*30;break;
  case 'egg':p.s=16+Math.random()*8;p.vy=22;p.c=['#ffb3d9','#b3e1ff','#c8ffb3','#fff1a8','#e0c3ff'][Math.random()*5|0];break;
  case 'petal':p.s=5+Math.random()*4;p.vy=22+Math.random()*20;p.c=['#ffc0dc','#ff9ec8','#ffe0ef','#fff'][Math.random()*4|0];break;
  case 'butterfly':p.s=16;p.vy=-6;p.y=init?Math.random()*H:H+20;break;
  case 'bubble':p.s=4+Math.random()*10;p.vy=-(14+Math.random()*20);p.y=init?Math.random()*H:H+20;break;
  case 'firefly':p.s=2+Math.random()*2;p.vy=(Math.random()-.5)*8;p.y=H*(.4+Math.random()*.6);break;
  case 'leaf':p.s=8+Math.random()*7;p.vy=26+Math.random()*24;p.c=['#e8721c','#c0392b','#f0b429','#a0521c'][Math.random()*4|0];break;
  case 'bat':p.s=18+Math.random()*10;p.y=40+Math.random()*H*.5;p.x=init?Math.random()*W:-40;p.vx=40+Math.random()*50;p.vy=0;break;
  case 'spark':p.s=1.5;p.vy=10;break;}
  return p;}
function size(){DPR=Math.min(window.devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);}
function count(){var a=W*H/1e4;return Math.max(14,Math.min(60,Math.round(a*(startPage?.55:.35))));}
function drawP(p,t){var L=light();ctx.save();ctx.translate(p.x,p.y);
  switch(p.k){
  case 'snow':ctx.globalAlpha=.85;ctx.fillStyle=L?'#7fb2e8':'#ffffff';ctx.beginPath();ctx.arc(0,0,p.s,0,7);ctx.fill();break;
  case 'star':ctx.globalAlpha=.6+.4*Math.sin(t*3+p.ph);ctx.drawImage(emo('⭐',22),-p.s/2,-p.s/2,p.s,p.s);break;
  case 'confetti':ctx.rotate(p.r);ctx.scale(1,Math.cos(t*4+p.ph));ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);break;
  case 'streamer':ctx.strokeStyle=p.c;ctx.lineWidth=3;ctx.beginPath();for(var i=0;i<=8;i++){var yy=-i*p.len/8;ctx.lineTo(Math.sin(t*3+p.ph+i*.8)*6,yy);}ctx.stroke();break;
  case 'egg':ctx.rotate(Math.sin(t+p.ph)*.4);ctx.globalAlpha=.8;ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.s*.38,p.s*.5,0,0,7);ctx.fill();ctx.strokeStyle='#ffffffaa';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-p.s*.35,0);for(var j=0;j<6;j++)ctx.lineTo(-p.s*.35+j*p.s*.14,(j%2?-1:1)*p.s*.08);ctx.stroke();break;
  case 'petal':ctx.rotate(p.r);ctx.globalAlpha=.8;ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.55,0,0,7);ctx.fill();break;
  case 'butterfly':ctx.globalAlpha=.85;ctx.scale(Math.abs(Math.sin(t*8+p.ph))*.6+.4,1);ctx.drawImage(emo('🦋',28),-p.s/2,-p.s/2,p.s,p.s);break;
  case 'bubble':ctx.globalAlpha=.5;ctx.strokeStyle=L?'#3aa0e8':'#bfefff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,p.s,0,7);ctx.stroke();ctx.fillStyle='#ffffff88';ctx.beginPath();ctx.arc(-p.s*.35,-p.s*.35,p.s*.22,0,7);ctx.fill();break;
  case 'firefly':ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+p.ph));ctx.shadowColor='#fff27a';ctx.shadowBlur=12;ctx.fillStyle='#fff27a';ctx.beginPath();ctx.arc(0,0,p.s,0,7);ctx.fill();break;
  case 'leaf':ctx.rotate(p.r);ctx.globalAlpha=.85;ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(0,-p.s);ctx.quadraticCurveTo(p.s*.8,0,0,p.s);ctx.quadraticCurveTo(-p.s*.8,0,0,-p.s);ctx.fill();ctx.strokeStyle='#00000040';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-p.s);ctx.lineTo(0,p.s);ctx.stroke();break;
  case 'bat':var fl=Math.sin(t*14+p.ph);ctx.fillStyle=L?'#3a2a4a':'#140a1e';ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(0,0,p.s*.16,p.s*.22,0,0,7);ctx.fill();[-1,1].forEach(function(sd){ctx.beginPath();ctx.moveTo(0,-2);ctx.quadraticCurveTo(sd*p.s*.4,-p.s*.35*fl-4,sd*p.s*.75,-p.s*.1*fl);ctx.quadraticCurveTo(sd*p.s*.45,p.s*.05,0,3);ctx.fill();});break;
  }
  ctx.restore();}
function firework(){var x=W*(.15+Math.random()*.7),y=H*(.12+Math.random()*.35);var cols=['#ff3d3d','#ffd23f','#3ea0ff','#7dff6a','#ff4fd8','#ffffff'];var c=cols[Math.random()*cols.length|0];for(var i=0;i<46;i++){var a=i/46*6.28,s=60+Math.random()*90;FW.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:1.2+Math.random()*.4,c:c});}}
function loop(ts){requestAnimationFrame(loop);if(document.hidden||document.body.classList.contains('ingame'))return;var t=ts/1000,dt=Math.min(.05,t-(last||t));last=t;ctx.clearRect(0,0,W,H);
  if(S.sun){var g=ctx.createRadialGradient(W*.92,H*.04,10,W*.92,H*.04,Math.min(W,H)*.5);g.addColorStop(0,'rgba(255,214,90,.45)');g.addColorStop(.3,'rgba(255,200,60,.15)');g.addColorStop(1,'rgba(255,200,60,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
  for(var i=0;i<P.length;i++){var p=P[i];p.ph+=dt;p.r+=p.vr*dt;
    if(p.k==='bat'){p.x+=p.vx*dt;p.y+=Math.sin(t*2+p.ph)*20*dt;}else if(p.k==='firefly'){p.x+=Math.sin(t*.7+p.ph)*14*dt;p.y+=Math.cos(t*.5+p.ph)*10*dt;}else{p.y+=p.vy*dt;p.x+=Math.sin(t*.8+p.ph)*(p.k==='leaf'||p.k==='petal'?28:12)*dt;}
    drawP(p,t);
    if(p.y>H+40||p.y<-60&&p.vy<0||p.x>W+60||p.x<-80)P[i]=mk(S.parts[Math.random()*S.parts.length|0],false);}
  if(S.fireworks){if(Math.random()<dt*.8)firework();for(var j=FW.length-1;j>=0;j--){var f=FW[j];f.t-=dt;f.vy+=60*dt;f.vx*=.985;f.vy*=.985;f.x+=f.vx*dt;f.y+=f.vy*dt;ctx.globalAlpha=Math.max(0,f.t);ctx.fillStyle=f.c;ctx.fillRect(f.x,f.y,2.5,2.5);if(f.t<=0)FW.splice(j,1);}ctx.globalAlpha=1;}}
function start(){if(!S){if(startPage)buildBar();return;}addStyle();document.body.classList.add('seasonOn');document.body.style.setProperty('--sg1',S.glow[0]);document.body.style.setProperty('--sg2',S.glow[1]);
  if(startPage)buildBar();decoHeader();if(S.garland)garland();if(S.web)web();
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  cv=document.createElement('canvas');cv.id='seasonFx';document.body.insertBefore(cv,document.body.firstChild);ctx=cv.getContext('2d');size();addEventListener('resize',size);
  var n=count();for(var i=0;i<n;i++)P.push(mk(S.parts[i%S.parts.length],true));requestAnimationFrame(loop);}
if(!S&&startPage){addStyle();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
