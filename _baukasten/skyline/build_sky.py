# Setzt SKYLINE AIRLINES aus den Teilen zusammen → src/skyline.html (danach: python3 _baukasten/build.py skyline)
import os
D=os.path.dirname(os.path.abspath(__file__))
head=open(os.path.join(D,'head.html')).read()
js='\n'.join(open(os.path.join(D,f)).read() for f in ['l.js','a.js','h.js','e.js','p.js','w.js','f.js','fh.js','u.js','n.js','v.js'])
open(os.path.join(D,'..','src','skyline.html'),'w').write(head+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
