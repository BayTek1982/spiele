# Setzt STAHLGIGANTEN zusammen → src/stahlgiganten.html (danach: python3 _baukasten/build.py stahlgiganten)
import os
D=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(D,f)).read()
js='\n'.join(rd(f) for f in ['h.js','sky.js','base.js','world.js','objects.js','tanks.js','fx.js','scene.js','sound.js','game.js','ui.js','net.js','main.js'] if os.path.exists(os.path.join(D,f)))
open(os.path.join(D,'..','src','stahlgiganten.html'),'w').write(rd('head.html')+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
