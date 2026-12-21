# Setzt Speedboot-Rennen 3D zusammen → src/speedboot.html (danach: python3 _baukasten/build.py speedboot)
import os
D=os.path.dirname(os.path.abspath(__file__))
head=open(os.path.join(D,'head.html')).read()
js='\n'.join(open(os.path.join(D,f)).read() for f in ['h.js','a.js','w.js','g.js','u.js'])
open(os.path.join(D,'..','src','speedboot.html'),'w').write(head+'\n<!--js-->\n'+js+'\n<!--/js-->\n')
print('ok',len(js))
