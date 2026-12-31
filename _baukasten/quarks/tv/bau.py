import re,subprocess,os,sys,shutil,json
W=os.path.dirname(os.path.abspath(__file__));Q='/home/user/spiele/quarks-geheimlabor';Z=W+'/out';V='2'
s=open(Q+'/index.html').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
def es(t,loader,ziel='chrome53',mini=True):
    r=subprocess.run([W+'/node_modules/.bin/esbuild','--loader='+loader,'--target='+ziel,'--charset=utf8','--log-level=error']+(['--minify-whitespace','--minify-syntax'] if mini else []),input=t,capture_output=True,text=True)
    if r.returncode or r.stderr: print(r.stderr[:1500]);sys.exit(1)
    return r.stdout
mn=lambda c:re.sub(r'width:min\((\d+)px,100%\)',r'width:100%;max-width:\1px',re.sub(r'width:min\(100% - 30px,(\d+)px\)',r'width:calc(100% - 30px);max-width:\1px',re.sub(r'width:min\(100%,(\d+)px(?:,40vh)?\)',r'width:100%;max-width:\1px',c)))
# Aussehen
css=re.search(r'<style>\n(.*?)</style>',s,re.S).group(1);css0=css
css=re.sub(r'\.mfr:not\(:has\(\.on-card\)\)\{display:none\}','.mfr{display:none}',mn(css))+open(W+'/tv.css').read()
css=es(css,'css').replace(':focus-visible',':focus')
head='''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Quarks Geheimlabor für den Fernseher: das Escape-Room-Spiel mit achtzehn Räumen in einer leichten Fassung für TV-Browser. Spielbar mit Fernbedienung, Maus oder Gamepad.">
<meta name="robots" content="noindex">
<title>Quarks Geheimlabor am Fernseher</title>
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;800&display=swap" rel="stylesheet">
<style>'''+css+'''</style></head><body class="tv">
'''
body=s[s.index('<main>'):s.index('<script>try{const id=')]
def B(a,b):
    global body
    assert body.count(a)==1,a[:80];body=body.replace(a,b)
B('href="../"','href="/"')
B('Findest du den Weg nach Hause?</p>','Findest du den Weg nach Hause?</p>\n<p class="tvh">📺 <b>Fernbedienung:</b> Pfeile = laufen und drehen · OK = benutzen · Zurück = Menü</p>')
B('data-g="0">Fein<','data-g="0">Full HD<');B('data-g="1">Mittel<','data-g="1">HD<');B('data-g="2">Sparsam<','data-g="2">Klein<')
B('Dann wähle hier eine sparsamere Grafik:','Dann wähle hier eine kleinere Auflösung:')
B('<button id="mVr" class="vr" hidden>🥽 Mit der VR-Brille spielen</button>','<button id="mVr" hidden></button>')
B('</main>','''<div id="tvz" hidden></div>
<div id="tvp" hidden><button data-l="arrowleft" aria-label="Nach links drehen">⟲</button><button data-l="w" aria-label="Vorwärts">▲</button><button data-l="arrowright" aria-label="Nach rechts drehen">⟳</button><button id="tvq0" class="q" onclick="TVX.menue()" aria-label="TV-Menü">☰</button><button data-l="s" aria-label="Rückwärts">▼</button><button id="tvo" class="q">OK</button></div>
<section id="tvm" class="deck" hidden><div class="mbox"><h2>Menü</h2><div id="tvb"></div><button id="tvw" class="gr">▶ Weiterspielen</button><div class="m2"><button class="q" data-k="hint">💡 Tipp</button><button class="q" data-k="new">🚪 Räume</button><button class="q" data-k="cam">🎥 Sicht wechseln</button><button class="q" data-k="snd">🔊 Ton an / aus</button><button class="q" data-k="gra">🖥️ Grafik</button><button class="q" data-k="mAuf">🏠 Startmenü</button></div><button id="tvpad" class="q">🎮 Controller testen und einstellen</button></div></section>
<section id="tvc" class="deck" hidden><div class="mbox"><h2>Controller</h2><p id="tvct"></p><div class="m2"><button id="tvcz">Schließen</button><button id="tvcl" class="q">Knöpfe festlegen</button><button id="tvcs" class="q">Zurücksetzen</button></div></div></section>
<section id="abc" class="deck" hidden><div class="mbox"><output id="abt"></output><div id="abk"></div></div></section>
<section id="tvf" class="deck" style="display:none"><div class="mbox"><h2>Das hat nicht geklappt</h2><p>Bitte mach ein Foto von diesem Text:</p><pre id="tvt"></pre></div></section>
</main>''')
# Fehlerbericht: bewusst in ganz altem JavaScript, damit er auf jedem Fernseher erscheint
melder='''<script>
var TVS='Start',TVK='',TVE=0,TVF=0;
function tvBericht(m){if(TVE++)return;var c='',g='';try{var k=document.createElement('canvas'),x=k.getContext('webgl2'),v=x?2:1;x=x||k.getContext('webgl')||k.getContext('experimental-webgl');if(x){var i=x.getExtension('WEBGL_debug_renderer_info');g='WebGL '+v+', '+x.getParameter(i?i.UNMASKED_RENDERER_WEBGL:x.RENDERER)+', max '+x.getParameter(x.MAX_TEXTURE_SIZE)}else g='kein WebGL (3D geht in diesem Browser nicht)'}catch(e){g='WebGL-Fehler: '+e}
var t='Schritt: '+TVS+'\\nFehler: '+m+'\\n3D: '+g+'\\nBild: '+innerWidth+' x '+innerHeight+' x '+(window.devicePixelRatio||1)+'\\nSpeicher: '+(navigator.deviceMemory||'?')+' GB\\nBrowser: '+navigator.userAgent;document.getElementById('tvt').textContent=t;document.getElementById('tvf').style.display='block'}
window.onerror=function(m,u,l,c){if(!TVF)tvBericht(m+' ('+String(u||'').split('/').pop()+':'+l+':'+c+')')};
</script>
'''
js=re.findall(r'<script>\n(\{\nconst \$=.*?)</script>',s,re.S);assert len(js)==1;s=js[0]
R("KEY0='quarklabor1'","KEY0='quarklabor1'")
R("localStorage.getItem('quarklabor-opt')","localStorage.getItem('quarklabor-tv')");R("localStorage.setItem('quarklabor-opt'","localStorage.setItem('quarklabor-tv'")
R("LAUF='quarklabor-lauf'","LAUF='quarklabor-tv-lauf'");R("GRAF=['Fein','Mittel','Sparsam']","GRAF=['Full HD','HD','Klein']")
R(">Fein</button>",">Fein</button>",0)
i=s.index("if(gAuto)opt.g=");j=s.index("\n",i);s=s[:i]+"if(gAuto)opt.g=1;"+s[j:]
R("MAUS=matchMedia('(hover:hover) and (pointer:fine)').matches","MAUS=false")
R("[['Fein','Am schönsten. Für PCs und starke Handys.'],['Mittel','Kleinere Bilder. Für die meisten Handys.'],['Sparsam','Für ältere Handys: wenig Speicher, keine Spiegelungen.']]","[['Full HD','Am schärfsten. Nur für schnelle Fernseher.'],['HD','Passt für die meisten Fernseher.'],['Klein','Am schnellsten. Wenn es ruckelt oder abstürzt.']]")
i=s.index("+(matchMedia('(any-pointer:coarse)')");j=s.index(");\nfunction restart",i);s=s[:i]+"+'Laufe mit den Pfeiltasten. Steht an einer Sache ein gelbes Schild, drücke OK. Mit der Zurück-Taste öffnest du das Menü mit deiner Tasche und den Tipps.'"+s[j:]
R("Mit dem Knopf „Grafik“ kannst du das jederzeit ändern.","Im Menü unter „Grafik“ kannst du das jederzeit ändern.");R("Zieh die Schublade mit dem Finger oder der Maus zu dir heran!","Drück noch einmal OK, dann geht die Schublade auf!")
R("wähle mit dem Knopf „Grafik“ eine sparsamere Stufe","wähle im Menü unter „Grafik“ eine kleinere Stufe")
R("Lab.hover(MAUS&&opt.m)","Lab.hover(0)")
R("{g:opt.g,lost:","{g:opt.g,raum:raum0,schritt:t=>{TVS=t},lost:")
R("aktiv=1;lauf(!document.hidden);try{Lab=","aktiv=1;lauf(!document.hidden);let raum0=1;try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.f){const s0=S;S=o;const n=jetzt();S=s0;raum0=n<4?Math.max(1,n-1):n}}catch(e){}TVS='Bilder laden';try{Lab=")
R("console.error(e);$('load').hidden=false;$('menu').hidden=true;$('load').firstElementChild.textContent='Dein Browser kann das 3D-Labor leider nicht anzeigen. Versuche es mit einem anderen Gerät oder Browser.';return}","console.error(e);tvBericht(e&&e.message||e);return}")
i=s.index("try{const f0=JSON.parse");j=s.index("\nconst go=d",i);s=s[:i]+s[j+1:]
R("start(d);fit();menue()}","TVS='Spiel starten';start(d);fit();menue();TVS='Spiel';TVF=1}")
R("\nboot();\n","\nwindow.TVX={back,isOpen,pick,namen:NAMES,go:started,get S(){return S},draw,get keyFn(){return keyFn}};\n"+open(W+'/steuer.js').read()+"\nboot();\n")
s=s.replace("Hausaufgaben","Hausaufgaben")
R("$('joy').hidden=o||!!Lab.focused;","$('joy').hidden=true;")
main=s
st=open(W+'/steuer.js').read();assert 'X.menue' not in st or True
main=main.replace("$('tvo').onclick=()=>ok();","X.menue=menue;$('tvo').onclick=()=>ok();")
teile=[('alt',open(W+'/alt.js').read()),('three',open(Q+'/three.min.js').read()),('rooms',open(Q+'/rooms.js').read()),('scene',open(W+'/scene-tv.js').read())]
ra=mn(open(Q+'/raetsel.js').read())
def cssin(m):
    c=m.group(1);assert '${' not in c and '\\' not in c;return ".textContent=`"+es(c,'css').strip()+"`"
ra,n=re.subn(r"\.textContent=`(\s*[.#][^`]*\{[^`]*)`",cssin,ra);print('CSS-Blöcke in raetsel.js:',n)
teile+=[('raetsel',ra),('feier',open(Q+'/feier.js').read()),('spiel',main)]
out='window.QV="?v='+V+'";\n'
for n,t in teile: out+='TVS="Code: %s";\n'%n+es(t,'js',mini=n!='three')+'\n'
open(Z+'/spiel.js','w').write(out)
open(Z+'/index.html','w').write(head+body+melder+'<script src="spiel.js?v='+V+'"></script>\n</body></html>\n')
print(len(out)//1000,'kB',subprocess.run(['node','--check',Z+'/spiel.js'],capture_output=True,text=True).stderr[:500] or 'ok')
for z in ['?.','??']: print(z,len(re.findall(re.escape(z)+r'[a-z(\[]',out)))
print(re.findall(r'(?:min|max|clamp)\([^)]*(?:vh|%|px)[^)]*\)',css)[:5],'aspect',css.count('aspect'))
