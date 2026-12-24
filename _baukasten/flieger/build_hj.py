# Setzt HIMMELSJÄGER zusammen → src/himmelsjaeger.html (danach: python3 _baukasten/build.py himmelsjaeger)
import os
D=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(D,f)).read()
js='\n'.join(rd(f) for f in ['h.js','sea.js','base.js','terrain.js','planes.js','fx.js','sound.js','game.js','ui.js','net.js','main.js'] if os.path.exists(os.path.join(D,f)))
open(os.path.join(D,'..','src','himmelsjaeger.html'),'w').write(rd('head.html')+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
