# Maus im Spiel festhalten: Zielkreuz, Hinweise, Tasten T und 1-9: ix7.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("#opt{position:absolute;","#kreuz{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #000a,0 0 6px #000;pointer-events:none;transition:transform .12s,background .12s}#kreuz.an{background:var(--y);transform:scale(1.7)}\n#esc{margin:0;padding:6px 10px;border-radius:10px;background:#0b1716d9;border:1px solid #ffffff26;font-size:14px;text-align:right}\n#opt{position:absolute;")
R('<div id="opt"><button id="cam" class="q" aria-label="Kamera wechseln"></button><button id="mau" class="q" hidden></button></div>','<i id="kreuz" hidden aria-hidden="true"></i>\n<div id="opt"><button id="cam" class="q" aria-label="Kamera wechseln"></button><button id="mau" class="q" hidden></button><p id="esc" hidden>Maus ist im Spiel<br><b>Esc</b> = Maus frei · <b>T</b> = Tipp<br><b>C</b> = Sicht · <b>1–9</b> = Tasche</p></div>')
R("$('opt').hidden=o||!!Lab.focused};","$('opt').hidden=o||!!Lab.focused;Lab.hold(o||!!Lab.focused);if(o||Lab.focused)$('kreuz').hidden=true};")
R("$('mau').textContent=opt.m?'Maus: frei':'Maus: ziehen';","$('mau').textContent=opt.m?'Maus: schauen':'Maus: ziehen';")
R("say(opt.m?'Bewege einfach die Maus, dann schaust du dich um. Am Rand dreht sich das Bild weiter.':'Halte die Maustaste gedrückt und ziehe, um dich umzuschauen.')","say(opt.m?'Klicke einmal ins Spiel. Dann bleibt die Maus im Spiel, und du schaust dich einfach durch Bewegen um.':'Halte die Maustaste gedrückt und ziehe, um dich umzuschauen.')")
R("if(!isOpen()&&!e.repeat&&k==='c')return camNext();","if(!isOpen()&&!e.repeat&&k==='c')return camNext();if(!isOpen()&&!e.repeat&&k==='t')return $('hint').click();if(!isOpen()&&!e.repeat&&/^[1-9]$/.test(k)){const b=$('bag').querySelectorAll('button')[k-1];if(b)b.click();return}")
R("(MAUS&&opt.m?' Bewege die Maus, um dich umzuschauen, und klicke Sachen an.':","(MAUS&&opt.m?' Klicke einmal ins Spiel: Dann bleibt die Maus im Spiel, und du schaust dich durch Bewegen um. Ziele mit dem Punkt in der Mitte und klicke Sachen an.':")
R("step:()=>{tone(70+Math.random()*14,.07,0,'sine')}})","step:()=>{tone(70+Math.random()*14,.07,0,'sine')},aim:a=>$('kreuz').classList.toggle('an',a),locked:(on,user)=>{$('kreuz').hidden=!on;$('esc').hidden=!on;$('cam').hidden=on;$('mau').hidden=on||!MAUS;if(on&&!gefangen){gefangen=1;say('Die Maus ist jetzt im Spiel. Ziele mit dem Punkt in der Mitte und klicke. Mit der Taste Esc bekommst du die Maus wieder frei.')}else if(user&&!isOpen())say('Die Maus ist wieder frei. Klicke ins Spiel, um weiterzuspielen.')}})")
R("let subFn=null,keyFn=null;","let subFn=null,keyFn=null,gefangen=0;")
if '?v=6' in s:s=s.replace('?v=6','?v=7')
open(sys.argv[2],'w').write(s);print('ok')
