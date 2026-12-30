# Setzt VOLTSTURM zusammen → src/voltsturm.html (danach: python3 _baukasten/build.py voltsturm)
import os,sys,time
D=os.path.dirname(os.path.abspath(__file__));rd=lambda f:open(os.path.join(D,f)).read()
dev='--dev' in sys.argv
F=['bau.js','teile.js','arenen.js','daten.js','view.js','geraet.js','fig.js']+(['dev.js'] if dev else ['fx.js','sound.js','spiel.js','bot.js','steuerung.js','ansicht.js','netz.js','menue.js','main.js'])
js='\n'.join(rd(f) for f in F)
js="const LV='"+str(int(max(os.path.getmtime(os.path.join(D,'..','..','voltsturm','licht',f)) for f in os.listdir(os.path.join(D,'..','..','voltsturm','licht')))))+"';\n"+js
open(os.path.join(D,'..','src','voltsturm'+('_dev' if dev else '')+'.html'),'w').write((rd('head.html') if not dev else rd('head.html').replace('@folder=voltsturm','@folder=voltsturm/_dev'))+'\n<!--js-->\n'+js+'\n<!--/js-->\n');print('ok',len(js))
