# Raumwahl und Tiefenlabor (Räume 9-13) in index.html einbauen: ix8.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("mit acht Räumen, die immer schwerer werden.","mit dreizehn Räumen, die immer schwerer werden.")
R("Lager, Schaltzentrale und Reaktor-Raum von Professor Quark,","Lager, Schaltzentrale, Reaktor-Raum und das Tiefenlabor von Professor Quark,")
R("ein Kugelspiel gegen eine Rechenmaschine und einen Farbcode. Mit Tipps und Stoppuhr.","ein Kugelspiel gegen eine Rechenmaschine, einen Farbcode und ganz unten fünf fast unlösbare Denkrätsel. Jeder Raum ist einzeln wählbar. Mit Tipps und Stoppuhr.")
R('<button id="new" class="q">Neu</button>','<button id="new" class="q">Räume</button>')
R("#opt{position:absolute;",".rw{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:6px;margin-bottom:12px}.rw h3{grid-column:1/-1;margin:6px 0 0;font-size:14px;color:var(--y)}.rw button{justify-content:flex-start;text-align:left;padding:6px 10px;font-size:15px;min-height:40px}.rw button b{min-width:20px}.rw button[aria-current]{outline:2px solid var(--y)}\n#opt{position:absolute;")
# Ende des Spiels ist jetzt das Tor in Raum 13
R(" S.f.ende=1;S.dark=0;good();draw();Lab.focus('tor');say('Du bist frei! Tippe auf „Neu“, um noch einmal zu spielen.');"," S.f.ziel=1;S.dark=0;good();draw();Lab.focus('ausgang');say('Du bist frei! Tippe auf „Räume“, um noch einmal zu spielen.');")
R("<p>Du hast alle acht Räume von Professor Quark bezwungen. Draußen geht gerade die Sonne auf!</p>","<p>Du hast alle dreizehn Räume von Professor Quark bezwungen, sogar das Tiefenlabor! Das schafft fast niemand. Draußen funkeln die Sterne.</p>")
R("Kann jemand aus deiner Familie das schneller?</p>","${S.ab>1?`Du bist bei Raum ${S.ab} eingestiegen. `:''}Kann jemand aus deiner Familie das schneller?</p>")
R("if(!h||S.f.ende)return say(","if(!h||S.f.ziel)return say(")
R("if(S.go&&!S.f.ende&&!document.hidden)","if(S.go&&!S.f.ziel&&!document.hidden)")
R("Fünf Räume liegen noch vor dir!","Viele Räume liegen noch vor dir!")
# Raumwahl
R("$('new').onclick=()=>{open('Von vorne anfangen?','<p>Dann sind alle gelösten Rätsel wieder zu.</p><div class=\"row\"><button id=\"yes\">Ja, neu starten</button><button id=\"no\" class=\"q\">Weiterspielen</button></div>');$('body').onclick=e=>{if(e.target.id==='yes')restart();if(e.target.id==='no')back()}};",
"""/* Raumwahl: Man kann in jedem Raum neu anfangen. Alles davor gilt dann als gelöst. */
const RAUM=['Labor','Sternwarte','Maschinenkeller','Laser-Labor','Archiv','Lager','Schaltzentrale','Reaktor','Rangierhalle','Kugelkammer','Springersaal','Lichterraum','Tresorhalle'],STUFE={1:'Das Labor: leicht bis schwer',4:'Hinter dem Tresor: sehr schwer',9:'Das Tiefenlabor: fast unmöglich'},
 VOR={1:'lock drawer bat robot simon cab mix plant clock door',2:'tele klang waage truhe key haus',3:'strom k1 k2 v1 v2 frei',...MEHR.VOR},
 jetzt=()=>{const f=S.f;return f.t12?13:f.t11?12:f.t10?11:f.t9?10:f.ende?9:f.t7?8:f.t6?7:f.t5?6:f.t4?5:f.frei?4:f.haus?3:f.door?2:1};
function springe(n){clearTimeout(gt);$('got').hidden=true;lo=LO0();S=fresh();sel=null;MEHR.reset();for(let i=1;i<n;i++)for(const k of VOR[i].split(' '))S.f[k]=1;if(n>1){S.go=1;S.lvl=3;S.ab=n;S.tief=1}back();Lab.reset();Lab.digits('');draw();save();n===1?intro():n===2?enter():n===3?enter3():MEHR.enter(n)}
$('new').onclick=()=>{const da=jetzt();open('Räume',`<p>Du bist gerade in Raum ${da}. Wähle einen Raum: Dann fängst du genau dort neu an. Alle Rätsel davor gelten als gelöst, und die Zeit beginnt bei null.</p><div class="rw">${RAUM.map((r,i)=>(STUFE[i+1]?`<h3>${STUFE[i+1]}</h3>`:'')+`<button class="q" data-r="${i+1}"${i+1===da?' aria-current="true"':''}><b>${i+1}</b> ${r}</button>`).join('')}</div><div class="row"><button id="yes">Alles neu ab Raum 1</button><button id="no" class="q">Weiterspielen</button></div>`,1);$('body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='yes')return restart();if(b.id==='no')return back();if(b.dataset.r)springe(+b.dataset.r)}};""")
R("@media(max-width:480px){h1{font-size:17px}header{gap:6px}header button{padding:6px 10px}","@media(max-width:480px){h1{font-size:15px;line-height:1.1}header{gap:5px}header button{padding:6px 9px}")
# wer schon im Tiefenlabor ist, wartet beim Start, bis es geladen ist
R("const go=d=>{start(d);fit()};h?.ready?h.ready(go):go(h?.data);$('load').remove()};","try{if(JSON.parse(localStorage.getItem(KEY))?.f?.ende)await Lab.deep()}catch(e){}\nconst go=d=>{start(d);fit()};h?.ready?h.ready(go):go(h?.data);$('load').remove()};")
if '?v=7' in s:s=s.replace('?v=7','?v=8')
open(sys.argv[2],'w').write(s);print('ok')
