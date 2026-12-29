# Spielseite: 18 Räume, Haken-Regel bis zur Rettungskapsel, Grafik-Stufen, Absturz-Schutz: ix10.py <quelle> <ziel>
import sys,re
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def RX(a,b,n=None):
    global s
    c=s.count(a);assert c>=1 and (n is None or c==n),(c,a[:90]); s=s.replace(a,b)
# ---- Texte für Suchmaschinen ----
RX("in realistischem 3D mit dreizehn Räumen","in realistischem 3D mit achtzehn Räumen")
RX("Schaltzentrale, Reaktor-Raum und das Tiefenlabor von Professor Quark","Schaltzentrale, Reaktor-Raum, das Tiefenlabor und die Raumstation von Professor Quark")
RX("und ganz unten fünf fast unlösbare Denkrätsel.","ganz unten fünf fast unlösbare Denkrätsel und auf der Raumstation fünf lange Geduldsrätsel: Zahlengitter, Bilderrätsel, Farben sortieren, Eisbahn und Schalterkette.")
RX("Mit Tipps und Stoppuhr.","Mit Tipps, Stoppuhr und drei Grafik-Stufen für schwächere Handys.")
# ---- Grafik-Stufen: Knopf im Spiel und auf dem Ladebild ----
R("#load p{margin:0 0 14px}","#load p{margin:0 0 14px}.gq{margin:26px 0 0!important;font-size:15px;line-height:1.5;text-align:center}.gq button{font-size:14px;min-height:38px;padding:4px 12px;margin:6px 3px 0}.gq button[aria-current]{background:var(--y);color:#111}.ab{font-size:16px;color:var(--y);max-width:440px;margin:14px auto 0!important;text-align:center}.mbox .gq{margin:0!important}\n.gw3{display:grid;gap:8px;margin-bottom:10px}.gw3 button{text-align:left;padding:8px 14px;font-size:16px}.gw3 button small{display:block;font-weight:400;font-size:14px;opacity:.9}.gw3 button[aria-current]{outline:3px solid var(--y)}")
R('<button id="mau" class="q" hidden></button>','<button id="mau" class="q" hidden></button><button id="gra" class="q" aria-label="Grafik einstellen"></button>')
GQ='<p class="ab" id="ab" hidden></p><p class="gq" id="gq">Bleibt das Spiel hängen oder stürzt es ab?<br>Dann wähle hier eine sparsamere Grafik:<br><button class="q" data-g="0">Fein</button><button class="q" data-g="1">Mittel</button><button class="q" data-g="2">Sparsam</button></p>'
if 'id="menu"' in s:
    # Internetseite mit Startmenü: Die Grafik-Wahl steht im Menü, das auch beim Laden zu sehen ist
    R('<button id="mVr" class="vr" hidden>',GQ+'<button id="mVr" class="vr" hidden>')
    R("Dreizehn Räume voller Rätsel. Findest du den Weg nach draußen?","Achtzehn Räume voller Rätsel. Findest du den Weg nach Hause?")
else:
    R('<progress id="pg" max="1" value="0" aria-label="Ladefortschritt"></progress>','<progress id="pg" max="1" value="0" aria-label="Ladefortschritt"></progress>'+GQ)
R("opt.v=(opt.v|0)%4;","""opt.v=(opt.v|0)%4;
/* Grafik-Stufe: 0 Fein, 1 Mittel, 2 Sparsam. Ohne eigene Wahl bekommen Handys und Tablets „Mittel“, sehr schwache Geräte „Sparsam“, alle anderen „Fein“.
   Absturz-Schutz: Solange das Spiel sichtbar läuft, steht eine Marke im Speicher. Steht sie beim nächsten Start noch da, ist das Spiel abgestürzt: Dann geht es eine Stufe sparsamer weiter. */
const GRAF=['Fein','Mittel','Sparsam'],LAUF='quarklabor-lauf';let gAuto=!(opt.g>=0&&opt.g<3),abNote='',aktiv=0;
if(gAuto)opt.g=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=900?(navigator.deviceMemory<=2?2:1):navigator.deviceMemory<=2?1:0;
const optSave=()=>{try{localStorage.setItem('quarklabor-opt',JSON.stringify(gAuto?{...opt,g:undefined}:opt))}catch(e){}},
 lauf=an=>{try{an?localStorage.setItem(LAUF,'1'):localStorage.removeItem(LAUF)}catch(e){}},
 grafik=n=>{opt.g=n;opt.gm=1;gAuto=false;optSave();lauf(0);location.reload()};
try{if(localStorage.getItem(LAUF)){if(opt.g<2&&!opt.gm){opt.g++;gAuto=false;optSave();abNote=`Beim letzten Mal ist das Spiel wohl abgestürzt. Darum läuft es jetzt mit der Grafik „${GRAF[opt.g]}“. Das braucht weniger Speicher. Mit dem Knopf „Grafik“ kannst du das jederzeit ändern.`}else if(opt.g<2)abNote='Beim letzten Mal ist das Spiel wohl abgestürzt. Wenn das öfter passiert, wähle mit dem Knopf „Grafik“ eine sparsamere Stufe.'}}catch(e){}
{const q=$('gq');q.querySelectorAll('button').forEach(b=>{if(+b.dataset.g===opt.g)b.setAttribute('aria-current','true')});q.onclick=e=>{const g=e.target.dataset?.g;if(g!==undefined&&+g!==opt.g)grafik(+g)};if(abNote){$('ab').textContent=abNote;$('ab').hidden=false}}
addEventListener('pagehide',()=>lauf(0));document.addEventListener('visibilitychange',()=>{if(aktiv)lauf(!document.hidden)});
const grafikWahl=()=>{open('Grafik',`<p>Ruckelt das Spiel, bleibt es hängen oder stürzt es ab? Dann wähle eine sparsamere Grafik. Das Spiel lädt danach einmal neu. Dein Spielstand bleibt.</p><div class="gw3">${[['Fein','Am schönsten. Für PCs und starke Handys.'],['Mittel','Kleinere Bilder. Für die meisten Handys.'],['Sparsam','Für ältere Handys: wenig Speicher, keine Spiegelungen.']].map(([n,t],i)=>`<button class="q" data-g="${i}"${i===opt.g?' aria-current="true"':''}><b>${n}${i===opt.g?' (jetzt)':''}</b><small>${t}</small></button>`).join('')}</div><div class="row"><button id="no" class="q">Zurück</button></div>`);$('body').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='no')return back();if(b.dataset.g!==undefined){if(+b.dataset.g===opt.g)return back();grafik(+b.dataset.g)}}},
 grafikAus=()=>{aktiv=0;lauf(0);open('Das Bild ist ausgegangen',`<p>Dein Gerät hatte nicht mehr genug Speicher für das 3D-Bild. Keine Sorge: Dein Spielstand ist gespeichert.</p><div class="row">${opt.g<2?'<button id="gsp">Mit sparsamer Grafik neu laden</button>':''}<button id="gnl" class="q">Neu laden</button></div>`);$('body').onclick=e=>{if(e.target.id==='gsp')grafik(2);if(e.target.id==='gnl')location.reload()}};""")
R("Lab.view(opt.v);Lab.hover(MAUS&&opt.m);try{localStorage.setItem('quarklabor-opt',JSON.stringify(opt))}catch(e){}};","$('gra').textContent='Grafik: '+GRAF[opt.g];Lab.view(opt.v);Lab.hover(MAUS&&opt.m);optSave()};\n$('gra').onclick=grafikWahl;")
R("$('cam').hidden=on;$('mau').hidden=on||!MAUS;","$('cam').hidden=on;$('gra').hidden=on;$('mau').hidden=on||!MAUS;")
R("const boot=async()=>{try{Lab=await makeLab($('room'),pick,(m,i)=>subFn?.(i),{canPull:","const boot=async()=>{aktiv=1;lauf(!document.hidden);try{Lab=await makeLab($('room'),pick,(m,i)=>subFn?.(i),{g:opt.g,lost:()=>grafikAus(),canPull:")
R("}catch(e){console.error(e);$('load')","}catch(e){aktiv=0;lauf(0);console.error(e);$('load')")
R("try{if(JSON.parse(localStorage.getItem(KEY))?.f?.ende)await Lab.deep()}catch(e){}","try{const f0=JSON.parse(localStorage.getItem(KEY))?.f;if(f0?.t13||f0?.ziel||f0?.code)await Lab.need(14);else if(f0?.ende)await Lab.need(9)}catch(e){}")
R("h?.ready?h.ready(go):go(h?.data);$('load').remove()};","h?.ready?h.ready(go):go(h?.data);$('load').remove();if(abNote)say(abNote)};")
# ---- 18 Räume ----
R("fresh=()=>({t:0,h:0,f:{},dark:0,go:0,step:'',lvl:0,n:{},ok:{},sk:{}});","fresh=()=>({t:0,h:0,f:{},dark:0,go:0,step:'',lvl:0,n:{},ok:{},sk:{},r18:1});")
R("S.f.ziel=1;S.dark=0;draw();Lab.focus('ausgang');\n const schnell=S.t<3600,","S.f.ziel=1;S.dark=0;draw();Lab.focus('kapsel');\n const schnell=S.t<7200,")
R("feier({sek:S.t,tone,ende:zeig})","feier({sek:S.t,tone,ende:zeig,zeile:'2 STUNDEN!'})")
R("Du hast alle dreizehn Räume von Professor Quark selbst bezwungen, sogar das Tiefenlabor! Das schafft fast niemand. Draußen funkeln die Sterne.","Du hast alle achtzehn Räume von Professor Quark selbst bezwungen, sogar das Tiefenlabor und die Raumstation! Das schafft fast niemand. Die Rettungskapsel bringt dich sicher nach Hause.")
R("Du warst schneller als eine Stunde.","Du warst schneller als zwei Stunden.")
R("Schaffst du es beim nächsten Mal in unter einer Stunde? Dann wartet eine Überraschung! ","Schaffst du es beim nächsten Mal in unter zwei Stunden? Dann wartet eine Überraschung! ")
R("return say(`Tipp: Das Tor geht erst auf, wenn alle 13 Räume einen Haken haben.","return say(`Tipp: Die Luke zur Rettungskapsel geht erst auf, wenn alle 18 Räume einen Haken haben.")
R("'Lichterraum','Tresorhalle'],STUFE={1:'Das Labor: leicht bis schwer',4:'Hinter dem Tresor: sehr schwer',9:'Das Tiefenlabor: fast unmöglich'},","'Lichterraum','Tresorhalle','Rechenkern','Bildersaal','Farblabor','Eiskammer','Kommandobrücke'],STUFE={1:'Das Labor: leicht bis schwer',4:'Hinter dem Tresor: sehr schwer',9:'Das Tiefenlabor: fast unmöglich',14:'Die Raumstation: nur mit viel Geduld'},")
R("jetzt=()=>{const f=S.f;return f.t12?13:","jetzt=()=>{const f=S.f;return f.t17?18:f.t16?17:f.t15?16:f.t14?15:f.t13?14:f.t12?13:")
R("   Das allerletzte Tor geht erst auf, wenn alle 13 Räume einen Haken haben. */","   Die Luke zur Rettungskapsel (Raum 18) geht erst auf, wenn alle 18 Räume einen Haken haben. */")
R("'ende','t9','t10','t11','t12'],","'ende','t9','t10','t11','t12','t13','t14','t15','t16','t17'],")
R("Haken: ${13-fehlt().length} von 13`","Haken: ${18-fehlt().length} von 18`")
R("function warn(){const m=fehlt().filter(n=>n<13);return m.length?` Achtung: Dieses Tor geht nur auf, wenn du alle 13 Räume selbst geschafft hast.","function warn(){const m=fehlt().filter(n=>n<18);return m.length?` Achtung: Diese Luke geht nur auf, wenn du alle 18 Räume selbst geschafft hast.")
a=s.index("/* Raum 13: Der Code stimmt.");b=s.index("function springe(n){")
s=s[:a]+"""/* Raum 18: Der Code stimmt. Fehlen noch Räume, bleibt die Luke zu und zeigt, welche. */
function ziel(){const neu=!S.ok[18];S.ok[18]=1;S.f.code=1;const m=fehlt();if(!m.length)return win();draw();if(neu)stempel(18);bad();Lab.focus('kapsel');say('Der Code stimmt, aber die Luke bleibt zu.');
 open('Die Luke bleibt zu!',`<p>Der Code stimmt, und die Kommandobrücke hat jetzt ihren Haken. Aber an der Luke leuchten erst <b>${18-m.length} von 18</b> Lämpchen: eins für jeden Raum, den du selbst geschafft hast. Du bist mit der Raumwahl vorgesprungen. Es ${m.length===1?'fehlt noch dieser Raum':'fehlen noch diese Räume'}:</p><div class="rw">${m.map(n=>`<button class="q" data-r="${n}"><b>${n}</b> ${RAUM[n-1]}</button>`).join('')}</div><p>Tippe einen an und schaffe ihn. Sobald alle Haken da sind, geht die Luke auf.</p>`,1);
 $('body').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.r)springe(+b.dataset.r)}}
/* Der letzte fehlende Haken ist da: Jetzt öffnet sich die Luke zur Rettungskapsel. */
function finale(){if(fin||S.f.ziel||fehlt().length)return false;good();
 open('Alle 18 Räume geschafft!','<p>Jetzt hat jeder Raum seinen Haken. Oben auf der Raumstation zischt es: Die Luke zur Rettungskapsel geht auf!</p><div class="row"><button id="thru">Zur Rettungskapsel</button></div>');
 $('body').onclick=e=>{if(e.target.id==='thru')zumTor()};return true}
function zumTor(){fin=1;shut();say('Die Rakete fliegt zur Raumstation …');Lab.need(18).then(()=>{for(let i=1;i<18;i++)for(const k of VOR[i].split(' '))S.f[k]=1;S.f.kt=S.f.code=S.f.ziel=1;S.lvl=3;S.tief=1;back();Lab.reset();Lab.digits('');draw();MEHR.enter(18);win()},()=>{fin=0;say('Die Raumstation konnte nicht geladen werden. Prüfe dein Internet und versuche es gleich noch einmal.')})}
"""+s[b:]
R("const da=jetzt(),n=13-fehlt().length;","const da=jetzt(),n=18-fehlt().length;")
R("hast du selbst geschafft: <b>${n} von 13</b>. Das allerletzte Tor geht erst auf, wenn alle 13 einen Haken haben. Übersprungene Räume musst du also nachholen. Die Zeit läuft dabei weiter. Schaffst du alles in unter einer Stunde, wartet eine Überraschung!","hast du selbst geschafft: <b>${n} von 18</b>. Die Luke zur Rettungskapsel ganz am Ende geht erst auf, wenn alle 18 einen Haken haben. Übersprungene Räume musst du also nachholen. Die Zeit läuft dabei weiter. Schaffst du alles in unter zwei Stunden, wartet eine Überraschung!")
# alte Spielstände (13 Räume): Wer schon am oder durch das Tor von Raum 13 war, steigt jetzt in die Rakete
R("if(S.f.ziel)for(let i=1;i<14;i++)S.ok[i]=1}}haken(1);","if(S.f.ziel)for(let i=1;i<14;i++)S.ok[i]=1}if(!o.r18&&(S.f.ziel||S.f.code)){S.f.t13=1;S.neu18=1;delete S.f.ziel;delete S.f.code;delete S.fete}}haken(1);")
# Internetseite: neue Versionsnummer, damit niemand alte Dateien aus dem Zwischenspeicher bekommt
if '?v=10"' in s or "?v=10'" in s: s=s.replace('?v=10"','?v=11"')
assert '?v=9' not in s
open(sys.argv[2],'w').write(s);print('ok')
