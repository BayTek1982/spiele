# index.html auf acht Räume erweitern: ix5.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
import re
m=re.search(r'<meta name="(claude:search|description)" content="[^"]*">',s);assert m
T="Escape-Room-Spiel auf Deutsch in realistischem 3D mit acht Räumen, die immer schwerer werden. Man läuft durch Labor, Sternwarte, Maschinenkeller, Laser-Labor, Archiv, Lager, Schaltzentrale und Reaktor-Raum von Professor Quark, tippt Gegenstände an, sammelt Sachen in einer Tasche und löst über dreißig Rätsel: Zahlencodes, Laser und Spiegel, Scheibenturm, Logikrätsel, Geheimschrift, Waage, Kisten schieben, Leitungen legen, ein Kugelspiel gegen eine Rechenmaschine und einen Farbcode. Mit Tipps und Stoppuhr. Point-and-Click-Adventure aus der Ich-Perspektive."
for k in re.findall(r'<meta name="(claude:search|description)" content="[^"]*">',s):pass
s=re.sub(r'(<meta name="(?:claude:search|description)" content=")[^"]*(">)',lambda q:q.group(1)+T+q.group(2),s)
if '<script src="scene.js"></script>' in s:R('<script src="scene.js"></script>','<script src="rooms.js"></script>\n<script src="scene.js"></script>\n<script src="raetsel.js"></script>')
else:R('<script>window.QV="?v=4"</script><script src="scene.js?v=4"></script>','<script>window.QV="?v=5"</script><script src="rooms.js?v=5"></script><script src="scene.js?v=5"></script><script src="raetsel.js?v=5"></script>')
R("if(f.k2&&!f.v2)a.push('rot');return a};","if(f.k2&&!f.v2)a.push('rot');MEHR.items(f,a);return a};")
R("if(R2.includes(id)&&!S.f.door||R3.includes(id)&&!S.f.haus)return;","if(R2.includes(id)&&!S.f.door||R3.includes(id)&&!S.f.haus||MEHR.locked(id))return;")
R("Lab.jugs(...(S.f.k1?[4,0]:[0,0]))}","Lab.jugs(...(S.f.k1?[4,0]:[0,0]));MEHR.idle()}")
R("function win(){\n S.f.frei=1;S.dark=0;good();draw();Lab.focus('tresor');say('Du bist frei! Tippe auf „Neu“, um noch einmal zu spielen.');","function frei(){MEHR.through('frei',4,'Die Tresortür schwingt auf! Aber dahinter ist kein Garten …','Die Tresortür ist offen!','Aber halt: Dahinter liegt nicht der Ausgang, sondern das geheime Laser-Labor. Ab hier wird es richtig knifflig. Fünf Räume liegen noch vor dir!','Durch die Tresortür steigen')}\nfunction win(){\n S.f.ende=1;S.dark=0;good();draw();Lab.focus('tor');say('Du bist frei! Tippe auf „Neu“, um noch einmal zu spielen.');")
R("[3,6,9,2],win)}","[3,6,9,2],frei)}")
R("tresor(){const f=S.f;if(f.frei)return win();","tresor(){const f=S.f;if(f.frei)return MEHR.enter(4);")
R("const nopower=()=>","const MEHR=window.mehrRaetsel({get S(){return S},get Lab(){return Lab},$,open,shut,done,say,wrong,good,bad,tone,lock,need,fit,isOpen,save,draw,win,sub(m,fn){Lab.mode(m);subFn=fn},key(fn){keyFn=fn}});Object.assign(ACT,MEHR.ACT);Object.assign(ITEMS,MEHR.ITEMS);\nconst nopower=()=>")
R("$('hint').onclick=()=>{const h=HINTS.find(([k])=>!S.f[k]);if(!h||S.f.frei)return","HINTS.push(...MEHR.HINTS);\n$('hint').onclick=()=>{const h=HINTS.find(([k])=>!S.f[k]);if(!h||S.f.ende)return")
R("tresor:'Tresortür'};","tresor:'Tresortür',...MEHR.NAMES};")
R("if(k==='zettel')return note();","if(k==='zettel')return note();if(MEHR.bag(k))return;")
R("lo=LO0();S=fresh();sel=null;back();Lab.reset();","lo=LO0();S=fresh();sel=null;MEHR.reset();back();Lab.reset();")
R("if(S.go&&!S.f.frei&&!document.hidden)","if(S.go&&!S.f.ende&&!document.hidden)")
R("draw();if(S.f.haus&&!S.f.frei)Lab.focus('haus');","draw();if(MEHR.resume())return;if(S.f.haus&&!S.f.frei)Lab.focus('haus');")
R("Geschafft, du bist frei!',`","Geschafft, du bist frei!',`<p>Du hast alle acht Räume von Professor Quark bezwungen. Draußen geht gerade die Sonne auf!</p>")
R("const open=(t,html)=>{","const open=(t,html,big)=>{dlg.classList.toggle('gross',!!big);")
open(sys.argv[2],'w').write(s);print('ok')
