# Knöpfe für Kamera-Ansicht und Maus-Blick: ix6.py <quelle> <ziel>
import sys
s=open(sys.argv[1]).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R("@media(prefers-reduced-motion:reduce){*{animation:none!important}}","#opt{position:absolute;right:12px;top:62px;display:grid;gap:6px;justify-items:end;pointer-events:none}#opt button{font-size:14px;min-height:38px;padding:4px 12px}\n@media(prefers-reduced-motion:reduce){*{animation:none!important}}")
R('<div id="low">','<div id="opt"><button id="cam" class="q" aria-label="Kamera wechseln"></button><button id="mau" class="q" hidden></button></div>\n<div id="low">')
R("$('joy').hidden=o||!!Lab.focused};","$('joy').hidden=o||!!Lab.focused;$('opt').hidden=o||!!Lab.focused};")
R("$('back').onclick=back;","""$('back').onclick=back;
/* Kamera-Ansicht und Maus-Blick: wird gemerkt, auch nach „Neu“ */
const SICHT=['Ich','Hinten','Links','Rechts'],MAUS=matchMedia('(hover:hover) and (pointer:fine)').matches;let opt={v:0,m:1};try{opt={...opt,...JSON.parse(localStorage.getItem('quarklabor-opt'))}}catch(e){}opt.v=(opt.v|0)%4;
const optShow=()=>{$('cam').textContent='Sicht: '+SICHT[opt.v];$('mau').hidden=!MAUS;$('mau').textContent=opt.m?'Maus: frei':'Maus: ziehen';$('mau').setAttribute('aria-label',opt.m?'Maus-Blick ohne Klicken ist an':'Maus-Blick nur beim Ziehen');Lab.view(opt.v);Lab.hover(MAUS&&opt.m);try{localStorage.setItem('quarklabor-opt',JSON.stringify(opt))}catch(e){}};
const camNext=()=>{opt.v=(opt.v+1)%4;optShow();tone(520,.06);say(['Du schaust wieder mit deinen eigenen Augen.','Die Kamera ist jetzt hinter dir.','Die Kamera schaut über deine linke Schulter.','Die Kamera schaut über deine rechte Schulter.'][opt.v])},mauNext=()=>{opt.m=opt.m?0:1;optShow();tone(520,.06);say(opt.m?'Bewege einfach die Maus, dann schaust du dich um. Am Rand dreht sich das Bild weiter.':'Halte die Maustaste gedrückt und ziehe, um dich umzuschauen.')};
$('cam').onclick=camNext;$('mau').onclick=mauNext;addEventListener('contextmenu',e=>{if(!e.target.closest('input,select'))e.preventDefault()});""")
R("if(keyFn)return keyFn(e);if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();","if(keyFn)return keyFn(e);if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(!isOpen()&&!e.repeat&&k==='c')return camNext();if(!isOpen()&&!e.repeat&&k==='m'&&MAUS)return mauNext();")
R("'Laufe mit den Tasten W, A, S, D oder klicke auf den Boden.')+' Ziehe im Bild, um dich umzuschauen, und tippe Sachen an.');","'Laufe mit den Tasten W, A, S, D oder klicke auf den Boden.')+(MAUS&&opt.m?' Bewege die Maus, um dich umzuschauen, und klicke Sachen an.':' Ziehe im Bild, um dich umzuschauen, und tippe Sachen an.')+' Mit dem Knopf „Sicht“ wechselst du die Kamera.');")
R("window.Lab=Lab;","window.Lab=Lab;optShow();")
if '?v=5' in s:
    s=s.replace('?v=5','?v=6')
open(sys.argv[2],'w').write(s);print('ok')
