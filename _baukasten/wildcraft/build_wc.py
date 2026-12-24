# Setzt WILDCRAFT zusammen → src/wildcraft.html (danach: python3 _baukasten/build.py wildcraft)
import os
D=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(D,f)).read()
js='\n'.join(rd(f) for f in ['h.js','core.js','t.js','r.js','a.js','g.js','e.js','u.js','n.js','help.js','m.js'])
open(os.path.join(D,'..','src','wildcraft.html'),'w').write(rd('head.html')+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
