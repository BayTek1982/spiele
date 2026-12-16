# Setzt IRON LEGACY aus den Teilen zusammen → src/ironlegacy.html (danach: python3 _baukasten/build.py ironlegacy)
import os
D=os.path.dirname(os.path.abspath(__file__))
head=open(os.path.join(D,'head.html')).read()
js='\n'.join(open(os.path.join(D,f)).read() for f in ['a.js','h.js','r.js','m.js','w.js','g.js','p.js','an.js','k.js','s.js','u.js'])
open(os.path.join(D,'..','src','ironlegacy.html'),'w').write(head+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
