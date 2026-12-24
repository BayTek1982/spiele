# Setzt DIEBESFALLE zusammen → src/diebesfalle.html (danach: python3 _baukasten/build.py diebesfalle)
import os
D=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(D,f)).read()
js='\n'.join(rd(f) for f in ['h.js','sky.js','base.js','data.js','world.js','fx.js','sound.js','figs.js','game.js','view.js','ui.js','net.js','main.js'] if os.path.exists(os.path.join(D,f)))
open(os.path.join(D,'..','src','diebesfalle.html'),'w').write(rd('head.html')+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
