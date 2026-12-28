# Haken je Raum, letztes Tor nur mit allen 13 Haken, große Feier unter einer Stunde: ix9.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
if '?v=8' in s:
    s=s.replace('?v=8','?v=9')
    R('<script src="raetsel.js?v=9"></script>','<script src="raetsel.js?v=9"></script><script src="feier.js?v=9"></script>')
else:
    R('<script src="raetsel.js"></script>','<script src="raetsel.js"></script>\n<script src="feier.js"></script>')
R(".rw button{",".hk{color:#6fe08a;font-weight:800;margin-left:auto;padding-left:6px}.kl{font-size:14px;opacity:.85;text-align:center}.bm{background:#ffc92822;border:1px solid var(--y);border-radius:12px;padding:8px 12px;text-align:center}.rw button{")
R("const fresh=()=>({t:0,h:0,f:{},dark:0,go:0,step:'',lvl:0,n:{}});","const fresh=()=>({t:0,h:0,f:{},dark:0,go:0,step:'',lvl:0,n:{},ok:{},sk:{}});")
R("const found=k=>{clearTimeout(gt);Lab.got(k);const g=$('got');g.hidden=true;","const found=k=>{clearTimeout(gt);Lab.got(k);const g=$('got');g.style.top='';g.hidden=true;")
# Haken setzen, sobald ein Raum-Tor durch eigenes Spielen aufgeht
R(" $('time').textContent=clockStr();save();\n}"," haken();$('time').textContent=clockStr();save();\n}")
R("function enter(){shut();Lab.enter();","function enter(){if(finale())return;shut();Lab.enter();")
R("function enter3(){shut();Lab.enter3();","function enter3(){if(finale())return;shut();Lab.enter3();")
R("lock,need,fit,isOpen,save,draw,win,sub(m,fn)","lock,need,fit,isOpen,save,draw,win,ziel,warn,finale,sub(m,fn)")
# Sieg: unter einer Stunde läuft erst die große Feier
a=s.index("function win(){");b=s.index("\n}",a)+2
s=s[:a]+r"""function win(){
 S.f.ziel=1;S.dark=0;draw();Lab.focus('ausgang');
 const schnell=S.t<3600,
  feiern=()=>{window.FE=window.feier?feier({sek:S.t,tone,ende:zeig}):zeig()},
  zeig=()=>{good();say('Du bist frei! Tippe auf „Räume“, um noch einmal zu spielen.');
   let c='';for(let i=0;i<60;i++)c+=`<rect x="${i*53%400}" y="${i*37%170}" width="9" height="14" rx="2" fill="${Object.values(C)[i%4]}" transform="rotate(${i*41} ${i*53%400} ${i*37%170})"/>`;
   open('Geschafft, du bist frei!',`<p>Du hast alle dreizehn Räume von Professor Quark selbst bezwungen, sogar das Tiefenlabor! Das schafft fast niemand. Draußen funkeln die Sterne.</p>${schnell?'<p class="bm"><b>Blitz-Meister!</b> Du warst schneller als eine Stunde.</p>':''}<svg viewBox="0 0 400 180" width="400" role="img" aria-label="Pokal mit Konfetti">${c}<path d="M150 30H250Q250 105 200 112 150 105 150 30Z" fill="#ffc928"/><path d="M225 30H250Q250 105 200 112 225 90 225 30Z" fill="#dc9d10"/><path d="M150 44q-32 0-26 24 6 20 34 20M250 44q32 0 26 24-6 20-34 20" fill="none" stroke="#dc9d10" stroke-width="9"/><path d="M191 110h18v26h-18z" fill="#dc9d10"/><path d="M160 136h80v22h-80z" fill="#8a4f26"/>${at('star',200,66,1.5)}</svg><p>Du hast <b>${clockStr()} Minuten</b> gebraucht und <b>${S.h} ${S.h===1?'Tipp':'Tipps'}</b> benutzt. ${schnell?'':'Schaffst du es beim nächsten Mal in unter einer Stunde? Dann wartet eine Überraschung! '}Kann jemand aus deiner Familie das schneller?</p><div class="row"><button id="again">Nochmal spielen</button>${schnell?'<button id="fete" class="q">Feier ansehen</button>':''}</div>`);
   $('body').onclick=e=>{if(e.target.id==='again')restart();if(e.target.id==='fete'){shut();feiern()}}};
 if(schnell&&!S.fete){S.fete=1;save();shut();feiern()}else zeig();
}
"""+s[b:]
R("$('hint').onclick=()=>{const h=HINTS.find(([k])=>!S.f[k]);","$('hint').onclick=()=>{if(S.f.code&&!S.f.ziel&&fehlt().length)return say(`Tipp: Das Tor geht erst auf, wenn alle 13 Räume einen Haken haben. Dir ${fehlt().length===1?'fehlt':'fehlen'} noch Raum ${und(fehlt())}. Tippe auf „Räume“.`);const h=HINTS.find(([k])=>!S.f[k]);")
R("function restart(){clearTimeout(gt);","function restart(){fin=0;clearTimeout(gt);")
# Raumwahl: Haken und Zeit bleiben beim Springen erhalten
a=s.index("function springe(n){");b=s.index("\n",s.index("$('new').onclick=()=>{"))
s=s[:a]+r"""/* Haken: Nur Räume, die man selbst geschafft hat, zählen. S.ok = geschafft, S.sk = durch die Raumwahl übersprungen.
   Das allerletzte Tor geht erst auf, wenn alle 13 Räume einen Haken haben. */
const ZIELE=['door','haus','frei','t4','t5','t6','t7','ende','t9','t10','t11','t12'],
 fehlt=()=>RAUM.map((r,i)=>i+1).filter(n=>!S.ok[n]),
 und=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' und '+a[a.length-1],
 stempel=n=>{clearTimeout(gt);const g=$('got');g.hidden=true;void g.offsetWidth;g.style.top='84px';g.textContent=`✓ Raum ${n} geschafft! Haken: ${13-fehlt().length} von 13`;g.hidden=false;gt=setTimeout(()=>{g.hidden=true},3400)};
let fin=0;
function warn(){const m=fehlt().filter(n=>n<13);return m.length?` Achtung: Dieses Tor geht nur auf, wenn du alle 13 Räume selbst geschafft hast. Dir ${m.length===1?'fehlt':'fehlen'} noch Raum ${und(m)}.`:''}
function haken(leise){if(!S.ok)S.ok={};if(!S.sk)S.sk={};let neu=0;ZIELE.forEach((k,i)=>{if(S.f[k]&&!S.sk[i+1]&&!S.ok[i+1]){S.ok[i+1]=1;neu=i+1}});if(neu&&!leise)stempel(neu)}
/* Raum 13: Der Code stimmt. Fehlen noch Räume, bleibt das Tor zu und zeigt, welche. */
function ziel(){const neu=!S.ok[13];S.ok[13]=1;S.f.code=1;const m=fehlt();if(!m.length)return win();draw();if(neu)stempel(13);bad();Lab.focus('ausgang');say('Der Code stimmt, aber das Tor bleibt zu.');
 open('Das Tor bleibt zu!',`<p>Der Code stimmt, und die Tresorhalle hat jetzt ihren Haken. Aber am Tor leuchten erst <b>${13-m.length} von 13</b> Lämpchen: eins für jeden Raum, den du selbst geschafft hast. Du bist mit der Raumwahl vorgesprungen. Es ${m.length===1?'fehlt noch dieser Raum':'fehlen noch diese Räume'}:</p><div class="rw">${m.map(n=>`<button class="q" data-r="${n}"><b>${n}</b> ${RAUM[n-1]}</button>`).join('')}</div><p>Tippe einen an und schaffe ihn. Sobald alle Haken da sind, geht das Tor auf.</p>`,1);
 $('body').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.r)springe(+b.dataset.r)}}
/* Der letzte fehlende Haken ist da: Jetzt öffnet sich das allerletzte Tor. */
function finale(){if(fin||S.f.ziel||fehlt().length)return false;good();
 open('Alle 13 Räume geschafft!','<p>Jetzt hat jeder Raum seinen Haken. Tief unten in der Tresorhalle rumpelt es: Das allerletzte Tor geht auf!</p><div class="row"><button id="thru">Zum letzten Tor</button></div>');
 $('body').onclick=e=>{if(e.target.id==='thru')zumTor()};return true}
function zumTor(){fin=1;shut();say('Der Aufzug rattert in die Tiefe …');Lab.deep().then(()=>{for(let i=1;i<13;i++)for(const k of VOR[i].split(' '))S.f[k]=1;S.f.sp=S.f.code=S.f.ziel=1;S.lvl=3;S.tief=1;back();Lab.reset();Lab.digits('');draw();MEHR.enter(13);win()},()=>{fin=0;say('Das Tiefenlabor konnte nicht geladen werden. Prüfe dein Internet und versuche es gleich noch einmal.')})}
function springe(n){fin=0;clearTimeout(gt);$('got').hidden=true;const alt=S;lo=LO0();S=fresh();if(!alt.f.ziel){S.ok=alt.ok||{};S.t=alt.t;S.h=alt.h}sel=null;MEHR.reset();for(let i=1;i<n;i++){for(const k of VOR[i].split(' '))S.f[k]=1;S.sk[i]=1}if(n>1){S.lvl=3;S.ab=n;S.tief=1}S.go=n>1||S.t>0?1:0;back();Lab.reset();Lab.digits('');draw();save();n===1?intro():n===2?enter():n===3?enter3():MEHR.enter(n)}
$('new').onclick=()=>{const da=jetzt(),n=13-fehlt().length;open('Räume',`<p>Du bist gerade in Raum ${da}. Wähle einen Raum: Dann fängst du genau dort neu an.</p>${S.f.ziel?'<p>Du hast schon gewonnen. Wählst du einen Raum, beginnt ein neues Spiel: Haken und Zeit fangen von vorne an.</p>':`<p>Räume mit <b class="hk">✓</b> hast du selbst geschafft: <b>${n} von 13</b>. Das allerletzte Tor geht erst auf, wenn alle 13 einen Haken haben. Übersprungene Räume musst du also nachholen. Die Zeit läuft dabei weiter. Schaffst du alles in unter einer Stunde, wartet eine Überraschung!</p>`}<div class="rw">${RAUM.map((r,i)=>(STUFE[i+1]?`<h3>${STUFE[i+1]}</h3>`:'')+`<button class="q" data-r="${i+1}"${i+1===da?' aria-current="true"':''}><b>${i+1}</b> ${r}${S.ok[i+1]?'<span class="hk" aria-label="geschafft">✓</span>':''}</button>`).join('')}</div><div class="row"><button id="yes">Alles neu ab Raum 1</button><button id="no" class="q">Weiterspielen</button></div><p class="kl">„Alles neu“ löscht auch alle Haken und die Zeit.</p>`,1);$('body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='yes'){if(n&&!b.dataset.ja){b.dataset.ja=1;b.textContent='Wirklich alles löschen?';return}return restart()}if(b.id==='no')return back();if(b.dataset.r)springe(+b.dataset.r)}};"""+s[b:]
# Sicherheitsnetz: Sind alle Haken da und kein Fenster offen, kommt das Finale
R("if(S.go&&!S.f.ziel&&!document.hidden){S.t++;$('time').textContent=clockStr();save()}","if(S.go&&!S.f.ziel&&!document.hidden){S.t++;$('time').textContent=clockStr();save();if(!isOpen())finale()}")
# alte Spielstände: Räume vor dem Einstieg gelten als übersprungen, der Rest als selbst geschafft
R("if(o?.f)S={...fresh(),...o};","if(o?.f){S={...fresh(),...o};if(!o.ok){S.ok={};S.sk={};for(let i=1;i<(S.ab||1);i++)S.sk[i]=1;if(S.f.ziel)for(let i=1;i<14;i++)S.ok[i]=1}}haken(1);")
open(sys.argv[2],'w').write(s)
print('ok')
